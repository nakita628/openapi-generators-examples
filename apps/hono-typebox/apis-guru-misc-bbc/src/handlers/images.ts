import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const imagesHandler = new Hono().get(
  '/images',
  tbValidator(
    'query',
    Type.Object({
      sort: Type.Optional(Type.Union([Type.Literal('group_position'), Type.Literal('pid')])),
      sort_direction: Type.Optional(
        Type.Union([Type.Literal('ascending'), Type.Literal('descending')]),
      ),
      group: Type.Optional(
        Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
      ),
      image_type: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('standard'),
            Type.Literal('podcast'),
            Type.Literal('store'),
            Type.Literal('portrait'),
            Type.Literal('letterbox'),
          ]),
        ),
      ),
      is_alternate_image_for: Type.Optional(
        Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
      ),
      is_image_for: Type.Optional(
        Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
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
      pid: Type.Optional(
        Type.Array(Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
      ),
      q: Type.Optional(Type.String()),
      embargoed: Type.Optional(
        Type.Union([Type.Literal('include'), Type.Literal('exclude'), Type.Literal('only')]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
