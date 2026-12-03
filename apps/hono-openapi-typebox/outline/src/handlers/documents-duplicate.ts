import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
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

export const documentsDuplicateHandler = new Hono().post(
  '/documents.duplicate',
  describeRoute({
    tags: ['Documents'],
    summary: 'Duplicate a document',
    description:
      'This method allows you to duplicate an existing document and optionally all of its child documents.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(
                    Type.Object({ documents: Type.Optional(Type.Array(DocumentSchema)) }),
                  ),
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
      '429': RateLimitedResponse,
    },
    operationId: 'documentsDuplicate',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        id: Type.String({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
        title: Type.Optional(
          Type.String({ maxLength: 100, description: 'New title for the duplicated document' }),
        ),
        recursive: Type.Optional(
          Type.Boolean({ description: 'Whether child documents should also be duplicated' }),
        ),
        publish: Type.Optional(
          Type.Boolean({ description: 'Whether the new document should be published' }),
        ),
        collectionId: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Identifier for the collection the document should be copied to',
          }),
        ),
        parentDocumentId: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Identifier for the parent document the document should be copied to',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
