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

export const groupsHandler = new Hono()
  .get(
    '/groups/popular/episodes',
    describeRoute({
      description: 'Get programmes popular',
      operationId: 'Get_Programmes popular_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IblSchema)) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get programmes popular',
      tags: ['Episodes'],
    }),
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
          sort: Type.String(),
          sort_direction: Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
          availability: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
          ),
          mixin: Type.Optional(Type.Union([Type.Literal('live'), Type.Literal('promotions')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:pid/episodes',
    describeRoute({
      description: 'Get episodes by group, brand or series',
      operationId: 'Get_Episodes by group_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IblSchema)) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get episodes by group, brand or series',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pid: Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
        }),
      ),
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
          sort: Type.String(),
          sort_direction: Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
          availability: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
          ),
          mixin: Type.Optional(Type.Union([Type.Literal('live'), Type.Literal('promotions')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
