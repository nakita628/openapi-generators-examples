import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const suggestHandler = new Hono().get(
  '/suggest/v1/:type',
  describeRoute({
    description: '',
    operationId: 'Get suggestions',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  options: [
                    { id: '310M200US42660', name: 'Seattle Metro Area (WA)', type: 'regions.msa' },
                    { id: '1600000US5363000', name: 'Seattle, WA', type: 'regions.place' },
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
    summary: 'Get suggestions',
    tags: [],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        type: Type.Union([
          Type.Literal('entity'),
          Type.Literal('category'),
          Type.Literal('publisher'),
          Type.Literal('dataset'),
          Type.Literal('question'),
        ]),
      }),
    ),
  ),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        query: Type.String(),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '5',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        variable_id: Type.Optional(Type.String()),
        app_token: Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'x-app-token': Type.Optional(Type.String()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
