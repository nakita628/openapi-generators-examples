import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { InlineResponse200Schema, PerfectpdfApiBodySchema } from '../components'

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

export const perfectpdfHandler = new Hono().post(
  '/perfectpdf/api',
  describeRoute({
    responses: {
      '200': {
        content: { 'text/html': { schema: resolver(toStandardSchemaV1(InlineResponse200Schema)) } },
        description: 'Either a PDF document or an error message',
      },
    },
    summary: 'Returns PDF document.',
  }),
  validator('json', toStandardSchemaV1(PerfectpdfApiBodySchema)),
  (c) => { throw new Error('Not implemented') },
)
