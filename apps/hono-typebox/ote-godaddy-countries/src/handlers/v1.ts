import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v1Handler = new Hono()
  .get(
    '/v1/countries',
    tbValidator(
      'query',
      Type.Object({
        marketId: Type.String(),
        regionTypeId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        regionName: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([Type.Literal('key'), Type.Literal('label')], { default: 'key' }),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('ascending'), Type.Literal('descending')], {
            default: 'ascending',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/countries/:countryKey',
    tbValidator('param', Type.Object({ countryKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        marketId: Type.String(),
        sort: Type.Optional(
          Type.Union([Type.Literal('key'), Type.Literal('label')], { default: 'key' }),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('ascending'), Type.Literal('descending')], {
            default: 'ascending',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
