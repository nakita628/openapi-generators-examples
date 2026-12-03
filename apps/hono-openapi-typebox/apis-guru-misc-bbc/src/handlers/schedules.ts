import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorModelSchema, NitroSchema } from '../components'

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

export const schedulesHandler = new Hono().get(
  '/schedules',
  describeRoute({
    description: 'Dates, Times, Schedules: when and where are programmes being shown?',
    operationId: 'listSchedules',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
        },
        description: 'Nitro response',
      },
      default: {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
        },
        description: 'Unexpected error',
      },
    },
    summary: 'Build schedules and find metadata for TV and radio broadcasts and webcasts',
    tags: ['feeds'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        sort: Type.Optional(Type.Literal('start_date')),
        sort_direction: Type.Optional(
          Type.Union([Type.Literal('ascending'), Type.Literal('descending')]),
        ),
        mixin: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ancestor_titles'),
              Type.Literal('images'),
              Type.Literal('titles'),
            ]),
          ),
        ),
        authority: Type.Optional(Type.Array(Type.String())),
        descendants_of: Type.Optional(
          Type.Array(Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
        ),
        end_from: Type.Optional(Type.String({ format: 'date-time' })),
        end_to: Type.Optional(Type.String({ format: 'date-time' })),
        format: Type.Optional(Type.Array(Type.String())),
        genre: Type.Optional(Type.Array(Type.String())),
        group: Type.Optional(
          Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
        ),
        id: Type.Optional(Type.Array(Type.String())),
        id_type: Type.Optional(Type.Array(Type.String())),
        item: Type.Optional(
          Type.Array(Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        partner_id: Type.Optional(
          Type.Array(Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
        ),
        partner_pid: Type.Optional(
          Type.Array(
            Type.Optional(
              Type.String({
                pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$',
                minLength: 8,
                default: 's0000001',
              }),
            ),
          ),
        ),
        people: Type.Optional(Type.String()),
        pid: Type.Optional(
          Type.Array(Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
        ),
        q: Type.Optional(Type.String()),
        repeat: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        schedule_day: Type.Optional(Type.String({ format: 'date' })),
        schedule_day_from: Type.Optional(Type.String({ format: 'date' })),
        schedule_day_to: Type.Optional(Type.String({ format: 'date' })),
        service_master_brand: Type.Optional(Type.Array(Type.String())),
        sid: Type.Optional(Type.Array(Type.String())),
        start_from: Type.Optional(Type.String({ format: 'date-time' })),
        start_to: Type.Optional(Type.String({ format: 'date-time' })),
        version: Type.Optional(
          Type.Array(Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
