import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/analyze/pricing',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
