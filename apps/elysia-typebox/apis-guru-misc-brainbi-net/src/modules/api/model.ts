import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  betaScrapeProductCopyQuery: t.Object({
    url: t.Optional(
      t.String({ example: 'https://www.apple.com/de/shop/buy-homepod/homepod-mini' }),
    ),
  }),
  customersQuery: t.Object({ '': t.Optional(t.String({ example: '' })) }),
  loginAndGetBearerTokenQuery: t.Object({
    email: t.Optional(t.String({ example: '{{email}}' })),
    password: t.Optional(t.String({ example: '{{password}}' })),
  }),
  logoutQuery: t.Object({ email: t.Optional(t.String({ example: '{{email}}' })) }),
  ordersQuery: t.Object({ '': t.Optional(t.String({ example: '' })) }),
  orders1Query: t.Object({ '': t.Optional(t.String({ example: '' })) }),
  productsQuery: t.Object({ '': t.Optional(t.String({ example: '' })) }),
  products1Query: t.Object({ '': t.Optional(t.String({ example: '' })) }),
  registerQuery: t.Object({
    first_name: t.Optional(t.String({ example: 'Felix' })),
    last_name: t.Optional(t.String({ example: 'Weber' })),
    company_name: t.Optional(t.String({ example: 'Fiverr' })),
    shop_url: t.Optional(t.String({ example: 'https;//www.fiverr.de' })),
    email: t.Optional(t.String({ example: 'fiverr2@fiverr.de' })),
    store_name: t.Optional(t.String({ example: 'Fiverr Store' })),
    store_url: t.Optional(t.String({ example: 'https;//www.fiverr.de' })),
    password: t.Optional(t.String({ example: '12345678' })),
    fromuser: t.Optional(t.String({ example: '1' })),
  }),
  registerAndCreateStoreConnectionForWooCommerceQuery: t.Object({
    first_name: t.Optional(t.String({ example: 'Felix' })),
    last_name: t.Optional(t.String({ example: 'Weber' })),
    company_name: t.Optional(t.String({ example: 'Fiverr' })),
    shop_url: t.Optional(t.String({ example: 'https;//www.fiverr.de' })),
    email: t.Optional(t.String({ example: 'fiver3r23@fiverr.de' })),
    store_name: t.Optional(t.String({ example: 'Fiverr Store' })),
    store_url: t.Optional(t.String({ example: 'https;//www.fiverr.de' })),
    password: t.Optional(t.String({ example: '12345678' })),
    fromuser: t.Optional(t.String({ example: '1' })),
    api_url: t.Optional(
      t.String({ example: 'https://woocommerce-351439-1090797.cloudwaysapps.com/' }),
    ),
    consumer_key: t.Optional(t.String({ example: 'ck_59b23d313ae372feaf211652c318fbe4501abda2' })),
    consumer_secret: t.Optional(
      t.String({ example: 'cs_acc202d648bfa6b69efe553bb25086230ba116a7' }),
    ),
  }),
  rulesQuery: t.Object({ '': t.Optional(t.String({ example: '' })) }),
  ruleDataQuery: t.Object({ '': t.Optional(t.String({ example: '' })) }),
  ruleDataLatestQuery: t.Object({ '': t.Optional(t.String({ example: '' })) }),
  seoLatestRankingsQuery: t.Object({ '': t.Optional(t.String({ example: '' })) }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
