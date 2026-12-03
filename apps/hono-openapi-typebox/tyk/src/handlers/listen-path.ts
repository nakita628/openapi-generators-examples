import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiStatusMessageSchema,
  BatchReplyUnitSchema,
  BatchRequestStructureSchema,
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

export const listenPathHandler = new Hono().post(
  '/:listen_path/tyk/batch',
  describeRoute({
    description: 'Endpoint to run batch request.',
    operationId: 'batch',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: [
              {
                body: '{"message": "success"}',
                code: 200,
                headers: {
                  'Access-Control-Allow-Credentials': ['true'],
                  'Content-Type': ['application/json'],
                },
                relative_url: 'get',
              },
            ],
            schema: resolver(toStandardSchemaV1(Type.Array(BatchReplyUnitSchema))),
          },
        },
        description: 'Success.',
      },
      '400': {
        content: {
          'application/json': {
            example: { message: 'Batch request malformed', status: 'error' },
            schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
          },
        },
        description: 'Bad Request',
      },
      '403': {
        content: {
          'application/json': {
            example: {
              message: 'Attempted administrative access with invalid or missing key!',
              status: 'error',
            },
            schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
          },
        },
        description: 'Forbidden',
      },
    },
    summary: 'Run batch request.',
    tags: ['Batch requests'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ listen_path: Type.String() }))),
  validator('json', toStandardSchemaV1(BatchRequestStructureSchema)),
  (c) => { throw new Error('Not implemented') },
)
