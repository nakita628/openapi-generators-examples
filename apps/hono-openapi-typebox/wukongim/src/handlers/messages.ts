import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { MessageResponseSchema, MessagesSearchRequestSchema } from '../components'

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

export const messagesHandler = new Hono().post(
  '/messages',
  describeRoute({
    summary: 'Search Messages',
    description: 'Search for multiple messages',
    tags: ['Message'],
    responses: {
      '200': {
        description: 'Messages found',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Array(MessageResponseSchema))),
          },
        },
      },
    },
  }),
  validator('json', toStandardSchemaV1(MessagesSearchRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
