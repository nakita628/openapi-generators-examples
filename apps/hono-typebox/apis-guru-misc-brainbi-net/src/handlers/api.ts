import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/analyze/pricing',
    tbValidator(
      'query',
      Type.Object({
        url: Type.Optional(
          Type.String({ examples: ['https://www.apple.com/de/shop/buy-homepod/homepod-mini'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers',
    tbValidator('query', Type.Object({ '': Type.Optional(Type.String({ examples: [''] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/login',
    tbValidator(
      'query',
      Type.Object({
        email: Type.Optional(Type.String({ examples: ['{{email}}'] })),
        password: Type.Optional(Type.String({ examples: ['{{password}}'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logout',
    tbValidator(
      'query',
      Type.Object({ email: Type.Optional(Type.String({ examples: ['{{email}}'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders',
    tbValidator('query', Type.Object({ '': Type.Optional(Type.String({ examples: [''] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/orders/1137',
    tbValidator('query', Type.Object({ '': Type.Optional(Type.String({ examples: [''] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/products',
    tbValidator('query', Type.Object({ '': Type.Optional(Type.String({ examples: [''] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/products/1137',
    tbValidator('query', Type.Object({ '': Type.Optional(Type.String({ examples: [''] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/register',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/register_woocommerce',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rule',
    tbValidator('query', Type.Object({ '': Type.Optional(Type.String({ examples: [''] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rule/ruleData/1',
    tbValidator('query', Type.Object({ '': Type.Optional(Type.String({ examples: [''] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rule/ruleData/1/latest',
    tbValidator('query', Type.Object({ '': Type.Optional(Type.String({ examples: [''] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/seo/ranking/latest',
    tbValidator('query', Type.Object({ '': Type.Optional(Type.String({ examples: [''] })) })),
    (c) => { throw new Error('Not implemented') },
  )
