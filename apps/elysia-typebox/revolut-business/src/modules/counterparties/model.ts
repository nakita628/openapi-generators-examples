import { t, type UnwrapSchema } from 'elysia'

export const CounterpartiesModel = {
  getCounterpartiesQuery: t.Object({
    name: t.Optional(t.String()),
    account_no: t.Optional(t.String()),
    sort_code: t.Optional(t.String()),
    iban: t.Optional(t.String()),
    bic: t.Optional(t.String()),
    created_before: t.Optional(t.Date({ default: 'the date-time at which the request is made' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
  }),
  getCounterpartiesHeaders: t.Object({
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
  getCounterpartyCountriesHeaders: t.Object({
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
  getCounterpartyRequirementsQuery: t.Object({
    country: t.String({
      pattern: '^[A-Z]{2}$',
      example: 'GB',
      description:
        'The country of the bank, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
    }),
    currency: t.String({
      pattern: '^[A-Z]{3}$',
      description:
        '[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.',
    }),
    recipient_type: t.UnionEnum(['personal', 'business'], { default: undefined }),
    route: t.Optional(t.String()),
  }),
  getCounterpartyRequirementsHeaders: t.Object({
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
  updateCounterpartyPaymentMethodParams: t.Object({
    counterparty_id: t.String({ format: 'uuid' }),
    payment_method_id: t.String({ format: 'uuid' }),
  }),
  updateCounterpartyPaymentMethodHeaders: t.Object({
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

export type CounterpartiesModel = {
  [k in keyof typeof CounterpartiesModel]: UnwrapSchema<(typeof CounterpartiesModel)[k]>
}
