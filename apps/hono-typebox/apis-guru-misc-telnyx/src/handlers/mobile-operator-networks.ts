import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const mobileOperatorNetworksHandler = new Hono().get(
  '/mobile_operator_networks',
  tbValidator(
    'query',
    Type.Object({
      'page[number]': Type.Optional(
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
      'page[size]': Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 250,
            () => 'must be <= 250',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      'filter[name][starts_with]': Type.Optional(Type.String({ examples: ['AT'] })),
      'filter[name][contains]': Type.Optional(Type.String({ examples: ['T&T'] })),
      'filter[name][ends_with]': Type.Optional(Type.String({ examples: ['T'] })),
      'filter[country_code]': Type.Optional(Type.String({ examples: ['US'] })),
      'filter[mcc]': Type.Optional(Type.String({ examples: ['310'] })),
      'filter[mnc]': Type.Optional(Type.String({ examples: ['410'] })),
      'filter[tadig]': Type.Optional(Type.String({ examples: ['USACG'] })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
