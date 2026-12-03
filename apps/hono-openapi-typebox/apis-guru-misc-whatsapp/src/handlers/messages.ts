import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  MarkMessageAsReadRequestBodySchema,
  MessageResponseSchema,
  SendMessageRequestBodySchema,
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
  .post(
    '/messages',
    describeRoute({
      deprecated: false,
      operationId: 'SendMessage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageResponseSchema)) },
          },
          description: '',
        },
      },
      summary: 'Send-Message',
      tags: ['Messages'],
    }),
    validator('json', toStandardSchemaV1(SendMessageRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/messages/:MessageID',
    describeRoute({
      deprecated: false,
      operationId: 'MarkMessageAsRead',
      responses: { '200': { description: '' } },
      summary: 'Mark-Message-As-Read',
      tags: ['Messages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ MessageID: Type.String() }))),
    validator('json', toStandardSchemaV1(MarkMessageAsReadRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
