import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const apiHandler = new Hono()
  .get(
    '/api/analyze/pricing',
    describeRoute({
      description: 'To update a product, please use the listed attributes listed underneath. ',
      operationId: '[beta]ScrapeProductCopy',
      responses: { '200': { description: '' } },
      summary: '[BETA] Scrape Product Copy',
      tags: ['Products'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          url: Type.Optional(
            Type.String({ examples: ['https://www.apple.com/de/shop/buy-homepod/homepod-mini'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers',
    describeRoute({
      description: 'This resource lists all cusomters that are currently saved in your account.',
      operationId: 'customers',
      responses: { '200': { description: '' } },
      summary: 'Customers',
      tags: ['Customers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ '': Type.Optional(Type.String({ examples: [''] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/login',
    describeRoute({
      description:
        'Use this endpoint to make the initial call with your email and password (same as on brainbi.net) and get your bearer token in response.',
      operationId: 'loginAndGetBearerToken',
      responses: { '200': { description: '' } },
      summary: 'Login and get bearer token',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          email: Type.Optional(Type.String({ examples: ['{{email}}'] })),
          password: Type.Optional(Type.String({ examples: ['{{password}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logout',
    describeRoute({
      description: 'Once you are done, call this endpoint to lock your account!',
      operationId: 'logout',
      responses: { '200': { description: '' } },
      summary: 'Logout',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ email: Type.Optional(Type.String({ examples: ['{{email}}'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders',
    describeRoute({
      description: 'This resource lists all orders that are currently saved in your account.',
      operationId: 'orders',
      responses: { '200': { description: '' } },
      summary: 'Orders',
      tags: ['Orders'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ '': Type.Optional(Type.String({ examples: [''] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/orders/1137',
    describeRoute({
      description: 'Orders',
      operationId: 'orders1',
      responses: { '200': { description: '' } },
      summary: 'Orders',
      tags: ['Orders'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ '': Type.Optional(Type.String({ examples: [''] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/products',
    describeRoute({
      description: 'This resource lists all products that are currently saved in you account.',
      operationId: 'products',
      responses: { '200': { description: '' } },
      summary: 'Products',
      tags: ['Products'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ '': Type.Optional(Type.String({ examples: [''] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/products/1137',
    describeRoute({
      description: 'Products',
      operationId: 'products1',
      responses: { '200': { description: '' } },
      summary: 'Products',
      tags: ['Products'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ '': Type.Optional(Type.String({ examples: [''] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/register',
    describeRoute({
      description:
        'Use this endpoint to make the initial call with your email and password (same as on brainbi.net) and get your bearer token in response.',
      operationId: 'register',
      responses: { '200': { description: '' } },
      summary: 'Register',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          first_name: Type.Optional(Type.String({ examples: ['Felix'] })),
          last_name: Type.Optional(Type.String({ examples: ['Weber'] })),
          company_name: Type.Optional(Type.String({ examples: ['Fiverr'] })),
          shop_url: Type.Optional(Type.String({ examples: ['https;//www.fiverr.de'] })),
          email: Type.Optional(Type.String({ examples: ['fiverr2@fiverr.de'] })),
          store_name: Type.Optional(Type.String({ examples: ['Fiverr Store'] })),
          store_url: Type.Optional(Type.String({ examples: ['https;//www.fiverr.de'] })),
          password: Type.Optional(Type.String({ examples: ['12345678'] })),
          fromuser: Type.Optional(Type.String({ examples: ['1'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/register_woocommerce',
    describeRoute({
      description:
        'Use this endpoint to make the initial call with your email and password (same as on brainbi.net) and get your bearer token in response.',
      operationId: 'registerAndCreateStoreConnectionForWooCommerce',
      responses: { '200': { description: '' } },
      summary: 'Register and Create Store Connection for WooCommerce',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          first_name: Type.Optional(Type.String({ examples: ['Felix'] })),
          last_name: Type.Optional(Type.String({ examples: ['Weber'] })),
          company_name: Type.Optional(Type.String({ examples: ['Fiverr'] })),
          shop_url: Type.Optional(Type.String({ examples: ['https;//www.fiverr.de'] })),
          email: Type.Optional(Type.String({ examples: ['fiver3r23@fiverr.de'] })),
          store_name: Type.Optional(Type.String({ examples: ['Fiverr Store'] })),
          store_url: Type.Optional(Type.String({ examples: ['https;//www.fiverr.de'] })),
          password: Type.Optional(Type.String({ examples: ['12345678'] })),
          fromuser: Type.Optional(Type.String({ examples: ['1'] })),
          api_url: Type.Optional(
            Type.String({ examples: ['https://woocommerce-351439-1090797.cloudwaysapps.com/'] }),
          ),
          consumer_key: Type.Optional(
            Type.String({ examples: ['ck_59b23d313ae372feaf211652c318fbe4501abda2'] }),
          ),
          consumer_secret: Type.Optional(
            Type.String({ examples: ['cs_acc202d648bfa6b69efe553bb25086230ba116a7'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rule',
    describeRoute({
      description: 'This resource lists all pricing rules that are currently saved in you account.',
      operationId: 'rules',
      responses: { '200': { description: '' } },
      summary: 'Rules',
      tags: ['Pricing Rules'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ '': Type.Optional(Type.String({ examples: [''] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rule/ruleData/1',
    describeRoute({
      description: 'This resource lists all data that wa saved for pricing rules.',
      operationId: 'ruleData',
      responses: { '200': { description: '' } },
      summary: 'Rule Data',
      tags: ['Pricing Rules'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ '': Type.Optional(Type.String({ examples: [''] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rule/ruleData/1/latest',
    describeRoute({
      description:
        'This resource lists only the latest data point that wa saved for a pricing rule.',
      operationId: 'ruleDataLatest',
      responses: { '200': { description: '' } },
      summary: 'Rule Data Latest',
      tags: ['Pricing Rules'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ '': Type.Optional(Type.String({ examples: [''] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/seo/ranking/latest',
    describeRoute({
      description: 'This resource lists all pricing rules that are currently saved in you account.',
      operationId: 'seoLatestRankings',
      responses: { '200': { description: '' } },
      summary: 'SEO Latest Rankings',
      tags: ['SEO'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ '': Type.Optional(Type.String({ examples: [''] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
