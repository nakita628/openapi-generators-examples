import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ApiKeyParamSchema, FilterParamSchema, PafPostcodeSchema } from '../components'

export const postcodesHandler = new Hono().get(
  '/postcodes/:postcode',
  tbValidator('param', Type.Object({ postcode: PafPostcodeSchema })),
  tbValidator(
    'query',
    Type.Object({
      api_key: Type.Optional(ApiKeyParamSchema),
      filter: Type.Optional(FilterParamSchema),
      page: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 0,
            () => 'must be >= 0',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
