import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ResourceTokenListSchema, ResourceTokenSchema } from '../components'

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

export const tokensHandler = new Hono()
  .get(
    '/tokens/buckets/:bucketId/files/:fileId',
    describeRoute({
      summary: 'List tokens',
      operationId: 'tokensList',
      tags: ['tokens'],
      description:
        'List all the tokens created for a specific file or bucket. You can use the query params to filter your results.',
      responses: {
        '200': {
          description: 'Resource Tokens List',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceTokenListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ bucketId: Type.String(), fileId: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ queries: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tokens/buckets/:bucketId/files/:fileId',
    describeRoute({
      summary: 'Create file token',
      operationId: 'tokensCreateFileToken',
      tags: ['tokens'],
      description:
        'Create a new token. A token is linked to a file. Token can be passed as a request URL search parameter.',
      responses: {
        '201': {
          description: 'ResourceToken',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceTokenSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ bucketId: Type.String(), fileId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ expire: Type.Optional(Type.String({ description: 'Token expiry date' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:tokenId',
    describeRoute({
      summary: 'Get token',
      operationId: 'tokensGet',
      tags: ['tokens'],
      description: 'Get a token by its unique ID.',
      responses: {
        '200': {
          description: 'ResourceToken',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceTokenSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tokenId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tokens/:tokenId',
    describeRoute({
      summary: 'Delete token',
      operationId: 'tokensDelete',
      tags: ['tokens'],
      description: 'Delete a token by its unique ID.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tokenId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tokens/:tokenId',
    describeRoute({
      summary: 'Update token',
      operationId: 'tokensUpdate',
      tags: ['tokens'],
      description:
        "Update a token by its unique ID. Use this endpoint to update a token's expiry date.",
      responses: {
        '200': {
          description: 'ResourceToken',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceTokenSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tokenId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          expire: Type.Optional(Type.String({ description: 'File token expiry date' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
