import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SuccessResponseSchema, ConnectionRequestSchema } from '../components'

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

export const connHandler = new Hono()
  .post(
    '/conn/remove',
    describeRoute({
      summary: 'Remove Connection',
      description: 'Remove a specific user connection',
      tags: ['Connection'],
      responses: {
        '200': {
          description: 'Connection removed successfully',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SuccessResponseSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ConnectionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conn/kick',
    describeRoute({
      summary: 'Kick Connection',
      description: 'Kick/disconnect a specific user connection',
      tags: ['Connection'],
      responses: {
        '200': {
          description: 'Connection kicked successfully',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SuccessResponseSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ConnectionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
