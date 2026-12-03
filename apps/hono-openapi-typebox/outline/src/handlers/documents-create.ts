import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DocumentSchema,
  PolicySchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const documentsCreateHandler = new Hono().post(
  '/documents.create',
  describeRoute({
    tags: ['Documents'],
    summary: 'Create a document',
    description:
      'This method allows you to create or publish a new document. By default a document is set to the collection root. If you want to create a nested/child document, you should pass parentDocumentId to set the parent document.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(DocumentSchema),
                  policies: Type.Optional(Type.Array(PolicySchema)),
                }),
              ),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'documentsCreate',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        id: Type.Optional(
          Type.String({ format: 'uuid', description: 'Optional identifier for the document' }),
        ),
        title: Type.Optional(Type.String({ maxLength: 100, examples: ['Welcome to Acme Inc'] })),
        text: Type.Optional(
          Type.String({ maxLength: 1536000, description: 'The body of the document in markdown' }),
        ),
        icon: Type.Optional(
          Type.String({ description: 'Icon displayed alongside the document title' }),
        ),
        color: Type.Optional(
          Type.Union([
            Type.String({ description: 'Color for the document icon (hex format)' }),
            Type.Null(),
          ]),
        ),
        collectionId: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "Identifier for the collection. Required to publish unless parentDocumentId is provided. Pass the literal string `personal` to create the document in the authenticated user's personal collection.",
            }),
            Type.Null(),
          ]),
        ),
        parentDocumentId: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description:
                'Identifier for the parent document. Required to publish unless collectionId is provided',
            }),
            Type.Null(),
          ]),
        ),
        templateId: Type.Optional(Type.String({ format: 'uuid' })),
        publish: Type.Optional(
          Type.Boolean({
            description:
              'Whether this document should be immediately published and made visible to other workspace members.',
          }),
        ),
        fullWidth: Type.Optional(
          Type.Boolean({ description: 'Whether the document should be displayed in full width' }),
        ),
        preferences: Type.Optional(
          Type.Union([
            Type.Object(
              {
                headingPrefix: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('none'),
                      Type.Literal('numeric'),
                      Type.Literal('alphanumeric'),
                      Type.Literal('outline'),
                    ],
                    {
                      description:
                        "Numbering style applied to the document's headings when rendered.",
                    },
                  ),
                ),
              },
              {
                description:
                  'Document-level display preferences. Only the fields supplied are updated; existing values for other preferences are preserved. Pass `null` to clear all preferences.',
              },
            ),
            Type.Null(),
          ]),
        ),
        createdAt: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'Optionally set the created date in the past',
          }),
        ),
        dataAttributes: Type.Optional(
          Type.Array(
            Type.Object({
              dataAttributeId: Type.String({
                format: 'uuid',
                description: 'Unique identifier for the data attribute.',
              }),
              value: Type.Union([Type.String(), Type.Boolean(), Type.Number()], {
                description:
                  'The value of the data attribute. Can be a string, boolean, or number depending on the data attribute type.',
                examples: ['In Progress'],
              }),
            }),
            { description: 'Data attributes to be included on the document.' },
          ),
        ),
        ownerIds: Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            maxItems: 5,
            description:
              'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
