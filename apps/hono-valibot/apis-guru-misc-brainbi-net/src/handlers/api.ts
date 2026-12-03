import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/analyze/pricing',
    sValidator(
      'query',
      v.partial(
        v.object({
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://www.apple.com/de/shop/buy-homepod/homepod-mini'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers',
    sValidator(
      'query',
      v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/login',
    sValidator(
      'query',
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['{{email}}'] })),
          password: v.pipe(v.string(), v.metadata({ examples: ['{{password}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logout',
    sValidator(
      'query',
      v.partial(v.object({ email: v.pipe(v.string(), v.metadata({ examples: ['{{email}}'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders',
    sValidator(
      'query',
      v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/orders/1137',
    sValidator(
      'query',
      v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/products',
    sValidator(
      'query',
      v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/products/1137',
    sValidator(
      'query',
      v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/register',
    sValidator(
      'query',
      v.partial(
        v.object({
          first_name: v.pipe(v.string(), v.metadata({ examples: ['Felix'] })),
          last_name: v.pipe(v.string(), v.metadata({ examples: ['Weber'] })),
          company_name: v.pipe(v.string(), v.metadata({ examples: ['Fiverr'] })),
          shop_url: v.pipe(v.string(), v.metadata({ examples: ['https;//www.fiverr.de'] })),
          email: v.pipe(v.string(), v.metadata({ examples: ['fiverr2@fiverr.de'] })),
          store_name: v.pipe(v.string(), v.metadata({ examples: ['Fiverr Store'] })),
          store_url: v.pipe(v.string(), v.metadata({ examples: ['https;//www.fiverr.de'] })),
          password: v.pipe(v.string(), v.metadata({ examples: ['12345678'] })),
          fromuser: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/register_woocommerce',
    sValidator(
      'query',
      v.partial(
        v.object({
          first_name: v.pipe(v.string(), v.metadata({ examples: ['Felix'] })),
          last_name: v.pipe(v.string(), v.metadata({ examples: ['Weber'] })),
          company_name: v.pipe(v.string(), v.metadata({ examples: ['Fiverr'] })),
          shop_url: v.pipe(v.string(), v.metadata({ examples: ['https;//www.fiverr.de'] })),
          email: v.pipe(v.string(), v.metadata({ examples: ['fiver3r23@fiverr.de'] })),
          store_name: v.pipe(v.string(), v.metadata({ examples: ['Fiverr Store'] })),
          store_url: v.pipe(v.string(), v.metadata({ examples: ['https;//www.fiverr.de'] })),
          password: v.pipe(v.string(), v.metadata({ examples: ['12345678'] })),
          fromuser: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          api_url: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://woocommerce-351439-1090797.cloudwaysapps.com/'] }),
          ),
          consumer_key: v.pipe(
            v.string(),
            v.metadata({ examples: ['ck_59b23d313ae372feaf211652c318fbe4501abda2'] }),
          ),
          consumer_secret: v.pipe(
            v.string(),
            v.metadata({ examples: ['cs_acc202d648bfa6b69efe553bb25086230ba116a7'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rule',
    sValidator(
      'query',
      v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rule/ruleData/1',
    sValidator(
      'query',
      v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rule/ruleData/1/latest',
    sValidator(
      'query',
      v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/seo/ranking/latest',
    sValidator(
      'query',
      v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
