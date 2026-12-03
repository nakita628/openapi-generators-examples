import { t, type UnwrapSchema } from 'elysia'

export const RateModel = {
  getRateQuery: t.Object({
    from: t.String({
      pattern: '^[A-Z]{3}$',
      description:
        '[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.',
    }),
    amount: t.Optional(t.Number({ format: 'double', default: '1.00' })),
    to: t.String({
      pattern: '^[A-Z]{3}$',
      description:
        '[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.',
    }),
  }),
  getRateHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
} as const

export type RateModel = { [k in keyof typeof RateModel]: UnwrapSchema<(typeof RateModel)[k]> }
