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

export const clientHandler = new Hono()
  .get(
    '/client/configure/get',
    describeRoute({
      description: 'get client filters',
      operationId: 'get',
      responses: {
        '200': {
          content: {
            'text/csv': {
              examples: {
                response: {
                  value: 'rule_type,field,value,factor\nexclude,source,arnoldclark.com,',
                },
              },
            },
          },
          description: 'Successfully get client filters',
        },
      },
      summary: 'get client filters',
      tags: ['client filters'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          country: Type.Union([Type.Literal('US'), Type.Literal('CA'), Type.Literal('UK')]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/client/configure/set',
    describeRoute({
      description: 'set client filters',
      operationId: 'set',
      responses: { '200': { description: 'Successfully set client filters' } },
      summary: 'set client filters',
      tags: ['client filters'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          country: Type.Union([Type.Literal('US'), Type.Literal('CA'), Type.Literal('UK')]),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({ csvfile: Type.String({ description: 'csv file with filters' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
