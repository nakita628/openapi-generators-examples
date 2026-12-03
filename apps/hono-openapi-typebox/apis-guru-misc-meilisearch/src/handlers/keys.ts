import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const keysHandler = new Hono()
  .get(
    '/keys',
    describeRoute({
      description: 'Get keys',
      operationId: 'getKeys',
      responses: { '200': { description: '' } },
      summary: 'Get keys',
      tags: ['Key Management'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(Type.String({ examples: ['0'] })),
          limit: Type.Optional(Type.String({ examples: ['10'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys',
    describeRoute({
      description: 'Create a key',
      operationId: 'createAKey',
      responses: { '200': { description: '' } },
      summary: 'Create a key',
      tags: ['Key Management'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          actions: Type.Optional(
            Type.Array(Type.String({ examples: ['documents.add'] }), {
              examples: [['documents.add', 'documents.delete']],
            }),
          ),
          description: Type.Optional(
            Type.String({ examples: ['Key to add and delete documents, in `books` index.'] }),
          ),
          expiresAt: Type.Optional(Type.Union([Type.Any({ examples: [null] }), Type.Null()])),
          indexes: Type.Optional(
            Type.Array(Type.String({ examples: ['books'] }), { examples: [['books']] }),
          ),
          name: Type.Optional(Type.String({ examples: ['docs-key'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705',
    describeRoute({
      description: 'Get one key',
      operationId: 'getOneKey',
      responses: { '200': { description: '' } },
      summary: 'Get one key',
      tags: ['Key Management'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/kN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b',
    describeRoute({
      description: 'Delete a key',
      operationId: 'deleteAKey',
      responses: { '200': { description: '' } },
      summary: 'Delete a key',
      tags: ['Key Management'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/keys/wYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd',
    describeRoute({
      description: 'Update a key',
      operationId: 'updateAKey',
      responses: { '200': { description: '' } },
      summary: 'Update a key',
      tags: ['Key Management'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({
              examples: [
                'Key to add and delete documents, but also to create indexes, in `book` index.',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
