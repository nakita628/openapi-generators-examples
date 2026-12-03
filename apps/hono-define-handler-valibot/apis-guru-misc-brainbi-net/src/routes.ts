import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getApiAnalyzePricingHandler = defineHandler({
  query: v.partial(
    v.object({
      url: v.pipe(
        v.string(),
        v.metadata({ examples: ['https://www.apple.com/de/shop/buy-homepod/homepod-mini'] }),
      ),
    }),
  ),
})

export const getApiCustomersHandler = defineHandler({
  query: v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })),
})

export const postApiLoginHandler = defineHandler({
  query: v.partial(
    v.object({
      email: v.pipe(v.string(), v.metadata({ examples: ['{{email}}'] })),
      password: v.pipe(v.string(), v.metadata({ examples: ['{{password}}'] })),
    }),
  ),
})

export const postApiLogoutHandler = defineHandler({
  query: v.partial(
    v.object({ email: v.pipe(v.string(), v.metadata({ examples: ['{{email}}'] })) }),
  ),
})

export const getApiOrdersHandler = defineHandler({
  query: v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })),
})

export const deleteApiOrders1137Handler = defineHandler({
  query: v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })),
})

export const getApiProductsHandler = defineHandler({
  query: v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })),
})

export const deleteApiProducts1137Handler = defineHandler({
  query: v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })),
})

export const postApiRegisterHandler = defineHandler({
  query: v.partial(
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
})

export const postApiRegisterWoocommerceHandler = defineHandler({
  query: v.partial(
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
})

export const getApiRuleHandler = defineHandler({
  query: v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })),
})

export const getApiRuleRuleData1Handler = defineHandler({
  query: v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })),
})

export const getApiRuleRuleData1LatestHandler = defineHandler({
  query: v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })),
})

export const getApiSeoRankingLatestHandler = defineHandler({
  query: v.partial(v.object({ '': v.pipe(v.string(), v.metadata({ examples: [''] })) })),
})
