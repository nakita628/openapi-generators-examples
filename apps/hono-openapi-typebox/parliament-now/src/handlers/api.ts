import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AnnunciatorMessageTypeSchema, MessageViewModelSchema } from '../components'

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

export const apiHandler = new Hono()
  .get(
    '/api/Message/message/:annunciator/current',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageViewModelSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageViewModelSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageViewModelSchema)) },
          },
          description: 'Success',
        },
        '404': { description: 'Not Found' },
      },
      summary: 'Return the current message by annunciator type',
      tags: ['Message'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ annunciator: AnnunciatorMessageTypeSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Message/message/:annunciator/:date',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageViewModelSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MessageViewModelSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MessageViewModelSchema)) },
          },
          description: 'Latest message for given annunciator was issued before specified date',
        },
        '400': { description: "Date provided wasn't in a valid format" },
        '404': { description: 'No message for given annunciator was issued before specified date' },
      },
      summary: 'Return the most recent message by annunciator after date time specified',
      tags: ['Message'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          annunciator: AnnunciatorMessageTypeSchema,
          date: Type.String({ format: 'date-time' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
