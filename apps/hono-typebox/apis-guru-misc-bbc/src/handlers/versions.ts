import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const versionsHandler = new Hono().get(
  '/versions',
  tbValidator(
    'query',
    Type.Object({
      availability: Type.Optional(Type.Array(Type.Literal('available'))),
      descendants_of: Type.Optional(
        Type.Array(Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
      ),
      media_set: Type.Optional(Type.Array(Type.String())),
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
      payment_type: Type.Optional(
        Type.Array(
          Type.Union([Type.Literal('free'), Type.Literal('bbcstore'), Type.Literal('uscansvod')]),
        ),
      ),
      pid: Type.Optional(
        Type.Array(Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
      ),
      embargoed: Type.Optional(
        Type.Union([Type.Literal('include'), Type.Literal('exclude'), Type.Literal('only')]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
