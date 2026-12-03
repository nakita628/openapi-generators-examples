import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TextEditModeSchema,
  DocumentSchema,
  PolicySchema,
  NotFoundResponse,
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

export const documentsUpdateHandler = new Hono().post(
  '/documents.update',
  describeRoute({
    tags: ['Documents'],
    summary: 'Update a document',
    description: 'This method allows you to modify an already created document',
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
      '404': NotFoundResponse,
      '409': {
        description:
          "The provided `lastRevision` did not match the document's current revision, indicating a conflicting update.",
      },
      '429': RateLimitedResponse,
    },
    operationId: 'documentsUpdate',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        id: Type.String({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          examples: ['hDYep1TPAM'],
        }),
        title: Type.Optional(
          Type.String({ maxLength: 100, description: 'The title of the document.' }),
        ),
        text: Type.Optional(
          Type.String({ maxLength: 1536000, description: 'The body of the document in markdown.' }),
        ),
        icon: Type.Optional(
          Type.Union([
            Type.String({ description: 'Icon displayed alongside the document title' }),
            Type.Null(),
          ]),
        ),
        color: Type.Optional(
          Type.Union([
            Type.String({ description: 'Color for the document icon (hex format)' }),
            Type.Null(),
          ]),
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
        templateId: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description: 'Identifier for the template this document is based on',
            }),
            Type.Null(),
          ]),
        ),
        collectionId: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description: 'Identifier for the collection to move the document to',
            }),
            Type.Null(),
          ]),
        ),
        insightsEnabled: Type.Optional(
          Type.Boolean({ description: 'Whether insights should be visible on the document' }),
        ),
        editMode: Type.Optional(TextEditModeSchema),
        findText: Type.Optional(
          Type.String({
            description:
              'The text to find within the document when using `patch` editMode. This text will be replaced with the value of `text`. Required when `editMode` is `patch`.',
          }),
        ),
        publish: Type.Optional(
          Type.Boolean({
            description:
              'Whether this document should be published and made visible to other workspace members, if a draft',
          }),
        ),
        lastRevision: Type.Optional(
          Type.Integer({
            minimum: 0,
            description:
              "If set, the update is rejected with a 409 response when the document's current revision number does not match this value. Use this for optimistic concurrency control to avoid overwriting changes made since the client last loaded the document.",
          }),
        ),
        dataAttributes: Type.Optional(
          Type.Union([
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
              {
                description:
                  'Data attributes to be updated. Attributes not included will be removed from the document.',
              },
            ),
            Type.Null(),
          ]),
        ),
        deprecatedReason: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 2000,
              description:
                'The reason the document was archived or deleted. Can only be updated on an archived or deleted document.',
            }),
            Type.Null(),
          ]),
        ),
        ownerIds: Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            maxItems: 5,
            description:
              'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access. Replaces the existing set of owners.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
