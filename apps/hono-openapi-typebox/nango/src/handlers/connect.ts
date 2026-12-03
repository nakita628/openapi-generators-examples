import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConnectSessionInputSchema,
  ConnectSessionReconnectInputSchema,
  ConnectSessionSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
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

export const connectHandler = new Hono()
  .post(
    '/connect/sessions',
    describeRoute({
      summary: 'Create connect session',
      description: 'Create a new connect session',
      responses: {
        '201': {
          description: 'Successfully created a connect session',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ data: ConnectSessionSchema }))),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    validator('json', toStandardSchemaV1(ConnectSessionInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connect/sessions/reconnect',
    describeRoute({
      summary: 'Reconnect with connect session',
      description:
        "Create a new connect session to reconnect to a specific integration. The token is used like a standard connect session.\nOnly connections created with a connect session are compatible with this endpoint.\nUse this method when a user needs to input new credentials or to manually refresh token.\nThe connection keeps its connection ID. When the user authorizes, the connection's tags are replaced by the ones built from `tags` and `end_user`. If that leaves no tags, for example when neither is passed or `tags` is `{}`, the connection keeps its existing tags.\n",
      responses: {
        '201': {
          description: 'Successfully created a connect session',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ data: ConnectSessionSchema }))),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    validator('json', toStandardSchemaV1(ConnectSessionReconnectInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connect/session',
    describeRoute({
      summary: 'Get connect session',
      description: 'Retrieve a connect session',
      responses: {
        '200': {
          description: 'Successfully retrieved a connect session',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ data: ConnectSessionSchema }))),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connect/session',
    describeRoute({
      summary: 'Delete connect session',
      description: 'Delete a connect session',
      responses: {
        '204': { description: 'Successfully deleted a connect session' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
