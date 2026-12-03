import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DeployKeySchema, ErrorResponse } from '../components'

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

export const deployKeysHandler = new Hono()
  .get(
    '/deploy_keys',
    describeRoute({
      operationId: 'listDeployKeys',
      summary: 'List deploy keys',
      tags: ['deployKey'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DeployKeySchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deploy_keys',
    describeRoute({
      operationId: 'createDeployKey',
      summary: 'Create a deploy key',
      tags: ['deployKey'],
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeployKeySchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy_keys/:key_id',
    describeRoute({
      operationId: 'getDeployKey',
      summary: 'Get a deploy key',
      tags: ['deployKey'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeployKeySchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/deploy_keys/:key_id',
    describeRoute({
      operationId: 'deleteDeployKey',
      summary: 'Delete a deploy key',
      tags: ['deployKey'],
      responses: { '204': { description: 'Not Content' }, default: ErrorResponse },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
