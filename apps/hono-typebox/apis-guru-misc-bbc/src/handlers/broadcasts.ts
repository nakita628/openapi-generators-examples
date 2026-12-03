import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const broadcastsHandler = new Hono().get(
  '/broadcasts',
  tbValidator(
    'query',
    Type.Object({
      sort: Type.Optional(Type.Literal('start_date')),
      sort_direction: Type.Optional(
        Type.Union([Type.Literal('ascending'), Type.Literal('descending')]),
      ),
      mixin: Type.Optional(Type.Array(Type.Literal('titles'))),
      authority: Type.Optional(Type.Array(Type.String())),
      descendants_of: Type.Optional(
        Type.Array(Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
      ),
      end_from: Type.Optional(Type.String({ format: 'date-time' })),
      end_to: Type.Optional(Type.String({ format: 'date-time' })),
      format: Type.Optional(Type.Array(Type.String())),
      genre: Type.Optional(Type.Array(Type.String())),
      id: Type.Optional(Type.Array(Type.String())),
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
      people: Type.Optional(Type.String()),
      pid: Type.Optional(
        Type.Array(Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
      ),
      q: Type.Optional(Type.String()),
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
  (c) => { throw new Error('Not implemented') },
)
