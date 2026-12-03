import { t, type UnwrapSchema } from 'elysia'

export const GetFullPricingModel = {
  retrievePricingAllCountriesParams: t.Object({ type: t.String() }),
  retrievePricingAllCountriesQuery: t.Object({ api_key: t.String(), api_secret: t.String() }),
  retrievePricingAllCountriesResponse400: t.Object({
    error_title: t.String({ example: 'Bad Request' }),
    invalid_parameters: t.Object({
      message: t.Optional(t.String({ example: 'Is required' })),
      parameter: t.Optional(t.String({ example: 'country' })),
    }),
    type: t.String({ example: 'BAD_REQUEST' }),
  }),
  retrievePricingAllCountriesResponse401: t.Object({
    code: t.String({ example: '401' }),
    currency: t.String({ example: 'EUR' }),
    'error-code-label': t.String({ example: 'authentication failed' }),
  }),
} as const

export type GetFullPricingModel = {
  [k in keyof typeof GetFullPricingModel]: UnwrapSchema<(typeof GetFullPricingModel)[k]>
}
