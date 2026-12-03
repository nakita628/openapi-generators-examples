import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { IblSchema } from '../components'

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

export const atozHandler = new Hono().get(
  '/atoz/:letter/programmes',
  describeRoute({
    description: 'Get the Programmes whose title begins with the given initial character.',
    operationId: 'Get_Programmes AtoZ search_',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(IblSchema)) } },
        description: 'Default response',
      },
    },
    security: [],
    summary: 'Programmes by initial title character',
    tags: ['A to Z'],
  }),
  validator(
    'param',
    toStandardSchemaV1(Type.Object({ letter: Type.String({ pattern: '[a-z](0-9)' }) })),
  ),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        rights: Type.Optional(
          Type.Union([Type.Literal('mobile'), Type.Literal('tv'), Type.Literal('web')], {
            default: 'web',
          }),
        ),
        page: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        per_page: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        initial_child_count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 4,
              () => 'must be <= 4',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Literal('title'),
        sort_direction: Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
        availability: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
