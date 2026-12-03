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

export const cookiesHandler = new Hono()
  .get(
    '/cookies',
    describeRoute({
      responses: { '200': { description: 'Set cookies.' } },
      summary: 'Returns cookie data.',
      tags: ['Cookies'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cookies/delete',
    describeRoute({
      responses: { '200': { description: 'Redirect to cookie list' } },
      summary: 'Deletes cookie(s) as provided by the query string and redirects to cookie list.',
      tags: ['Cookies'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ freeform: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cookies/set',
    describeRoute({
      responses: { '200': { description: 'Redirect to cookie list' } },
      summary: 'Sets cookie(s) as provided by the query string and redirects to cookie list.',
      tags: ['Cookies'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ freeform: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cookies/set/:name/:value',
    describeRoute({
      responses: { '200': { description: 'Set cookies and redirects to cookie list.' } },
      summary: 'Sets a cookie and redirects to cookie list.',
      tags: ['Cookies'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String(), value: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
