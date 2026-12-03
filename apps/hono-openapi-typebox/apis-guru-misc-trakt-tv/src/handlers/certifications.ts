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

export const certificationsHandler = new Hono().get(
  '/certifications/:type',
  describeRoute({
    description: 'Get a list of all certifications, including names, slugs, and descriptions.',
    operationId: 'Get certifications',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  us: [
                    { description: 'All Ages', name: 'G', slug: 'g' },
                    { description: 'Parental Guidance Suggested', name: 'PG', slug: 'pg' },
                    {
                      description: 'Parents Strongly Cautioned - Ages 13+ Recommended',
                      name: 'PG-13',
                      slug: 'pg-13',
                    },
                    {
                      description: 'Mature Audiences - Ages 17+ Recommended',
                      name: 'R',
                      slug: 'r',
                    },
                    { description: 'Not Rated', name: 'Not Rated', slug: 'nr' },
                  ],
                },
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Get certifications',
    tags: ['Certifications'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({ type: Type.Union([Type.Literal('movies'), Type.Literal('shows')]) }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
