import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { MovieSchema } from '../components'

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

export const reviewsHandler = new Hono()
  .get(
    '/reviews/search.json',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    copyright: Type.Optional(Type.String()),
                    num_results: Type.Optional(Type.Integer()),
                    results: Type.Optional(Type.Array(MovieSchema)),
                    status: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
          description: 'An array of Movies',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.Optional(Type.String()),
          'critics-pick': Type.Optional(Type.Union([Type.Literal('Y'), Type.Literal('N')])),
          reviewer: Type.Optional(Type.String()),
          'publication-date': Type.Optional(Type.String()),
          'opening-date': Type.Optional(Type.String()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reviews/:resource-type.json',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    copyright: Type.Optional(Type.String()),
                    num_results: Type.Optional(Type.Integer()),
                    results: Type.Optional(Type.Array(MovieSchema)),
                    status: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
          description: 'An array of Movies',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ 'resource-type': Type.Union([Type.Literal('all'), Type.Literal('picks')]) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.Union(
              [
                Type.Literal('by-title'),
                Type.Literal('by-publication-date'),
                Type.Literal('by-opening-date'),
              ],
              { default: 'by-publication-date' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
