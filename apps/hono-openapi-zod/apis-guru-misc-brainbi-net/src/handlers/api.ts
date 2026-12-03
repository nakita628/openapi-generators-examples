import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
      z.object({
        url: z
          .string()
          .meta({ examples: ['https://www.apple.com/de/shop/buy-homepod/homepod-mini'] })
          .exactOptional(),
      }),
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
      z.object({
        '': z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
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
      z.object({
        email: z
          .string()
          .meta({ examples: ['{{email}}'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ examples: ['{{password}}'] })
          .exactOptional(),
      }),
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
      z.object({
        email: z
          .string()
          .meta({ examples: ['{{email}}'] })
          .exactOptional(),
      }),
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
      z.object({
        '': z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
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
      z.object({
        '': z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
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
      z.object({
        '': z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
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
      z.object({
        '': z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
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
      z.object({
        first_name: z
          .string()
          .meta({ examples: ['Felix'] })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ examples: ['Weber'] })
          .exactOptional(),
        company_name: z
          .string()
          .meta({ examples: ['Fiverr'] })
          .exactOptional(),
        shop_url: z
          .string()
          .meta({ examples: ['https;//www.fiverr.de'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ examples: ['fiverr2@fiverr.de'] })
          .exactOptional(),
        store_name: z
          .string()
          .meta({ examples: ['Fiverr Store'] })
          .exactOptional(),
        store_url: z
          .string()
          .meta({ examples: ['https;//www.fiverr.de'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ examples: ['12345678'] })
          .exactOptional(),
        fromuser: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
      }),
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
      z.object({
        first_name: z
          .string()
          .meta({ examples: ['Felix'] })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ examples: ['Weber'] })
          .exactOptional(),
        company_name: z
          .string()
          .meta({ examples: ['Fiverr'] })
          .exactOptional(),
        shop_url: z
          .string()
          .meta({ examples: ['https;//www.fiverr.de'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ examples: ['fiver3r23@fiverr.de'] })
          .exactOptional(),
        store_name: z
          .string()
          .meta({ examples: ['Fiverr Store'] })
          .exactOptional(),
        store_url: z
          .string()
          .meta({ examples: ['https;//www.fiverr.de'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ examples: ['12345678'] })
          .exactOptional(),
        fromuser: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        api_url: z
          .string()
          .meta({ examples: ['https://woocommerce-351439-1090797.cloudwaysapps.com/'] })
          .exactOptional(),
        consumer_key: z
          .string()
          .meta({ examples: ['ck_59b23d313ae372feaf211652c318fbe4501abda2'] })
          .exactOptional(),
        consumer_secret: z
          .string()
          .meta({ examples: ['cs_acc202d648bfa6b69efe553bb25086230ba116a7'] })
          .exactOptional(),
      }),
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
      z.object({
        '': z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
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
      z.object({
        '': z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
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
      z.object({
        '': z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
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
      z.object({
        '': z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
