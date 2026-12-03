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

export const itemsHandler = new Hono().get(
  '/items',
  describeRoute({
    description: 'Look inside programmes to find segments: chapters, tracks and more',
    operationId: 'listItems',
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
    summary: 'Look inside programmes to find segments: chapters, tracks and more',
    tags: ['feeds'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        sort: Type.Optional(Type.Literal('pid')),
        sort_direction: Type.Optional(Type.Literal('descending')),
        mixin: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contributions'),
              Type.Literal('images'),
              Type.Literal('offset'),
              Type.Literal('play_event'),
            ]),
          ),
        ),
        authority: Type.Optional(Type.String()),
        id: Type.Optional(Type.Array(Type.String())),
        id_type: Type.Optional(Type.String()),
        item_type: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('chapter'),
              Type.Literal('highlight'),
              Type.Literal('music'),
              Type.Literal('speech'),
              Type.Literal('other'),
            ]),
          ),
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
        programme: Type.Optional(
          Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
        ),
        q: Type.Optional(Type.String()),
        segment_event: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
