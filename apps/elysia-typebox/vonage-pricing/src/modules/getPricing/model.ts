import { t, type UnwrapSchema } from 'elysia'

export const GetPricingModel = {
  retrievePricingCountryParams: t.Object({ type: t.String() }),
  retrievePricingCountryQuery: t.Object({
    api_key: t.String(),
    api_secret: t.String(),
    country: t.String(),
  }),
  retrievePricingCountryResponse400: t.Object({
    error_title: t.String({ example: 'Bad Request' }),
    invalid_parameters: t.Object({
      message: t.Optional(t.String({ example: 'Is required' })),
      parameter: t.Optional(t.String({ example: 'country' })),
    }),
    type: t.String({ example: 'BAD_REQUEST' }),
  }),
  retrievePricingCountryResponse401: t.Object({
    code: t.String({ example: '401' }),
    currency: t.String({ example: 'EUR' }),
    'error-code-label': t.String({ example: 'authentication failed' }),
  }),
} as const

export type GetPricingModel = {
  [k in keyof typeof GetPricingModel]: UnwrapSchema<(typeof GetPricingModel)[k]>
}
