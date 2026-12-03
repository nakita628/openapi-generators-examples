import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const getDealersByRegionHandler = new Hono().get(
  '/getDealersByRegion',
  tbValidator(
    'query',
    Type.Object({
      jwt: Type.String(),
      regionName: Type.Optional(Type.String({ default: 'REGION_STATE_CA' })),
      page: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
