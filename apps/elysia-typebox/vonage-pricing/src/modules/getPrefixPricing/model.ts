import { t, type UnwrapSchema } from 'elysia'

export const GetPrefixPricingModel = {
  retrievePrefixPricingParams: t.Object({ type: t.String() }),
  retrievePrefixPricingQuery: t.Object({
    api_key: t.String(),
    api_secret: t.String(),
    prefix: t.String(),
  }),
  retrievePrefixPricingResponse400: t.Object({
    error_title: t.String({ example: 'Bad Request' }),
    invalid_parameters: t.Object({
      message: t.Optional(t.String({ example: 'Is required' })),
      parameter: t.Optional(t.String({ example: 'country' })),
    }),
    type: t.String({ example: 'BAD_REQUEST' }),
  }),
  retrievePrefixPricingResponse401: t.Object({
    code: t.String({ example: '401' }),
    currency: t.String({ example: 'EUR' }),
    'error-code-label': t.String({ example: 'authentication failed' }),
  }),
} as const

export type GetPrefixPricingModel = {
  [k in keyof typeof GetPrefixPricingModel]: UnwrapSchema<(typeof GetPrefixPricingModel)[k]>
}
