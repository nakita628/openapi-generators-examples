import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  MessageResponseSchema,
  MessageDecodedResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
  ServerErrorResponse,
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

export const messagesHandler = new Hono()
  .get(
    '/messages/:messageId',
    describeRoute({
      tags: ['Transactions'],
      summary: 'Message by ID',
      operationId: 'messagesGet',
      responses: {
        '200': {
          description: 'Message',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ messageId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:messageId/decoded',
    describeRoute({
      tags: ['Transactions'],
      summary: 'Decoded message',
      operationId: 'messagesGetDecoded',
      responses: {
        '200': {
          description: 'Decoded message',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MessageDecodedResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ messageId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
