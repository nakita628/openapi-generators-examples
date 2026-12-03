import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getApiAnalyzePricingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['https://www.apple.com/de/shop/buy-homepod/homepod-mini'],
        }),
      ),
    }),
  ),
})

export const getApiCustomersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })) }),
  ),
})

export const postApiLoginHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{email}}'] })),
      password: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{password}}'] }),
      ),
    }),
  ),
})

export const postApiLogoutHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{email}}'] })),
    }),
  ),
})

export const getApiOrdersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })) }),
  ),
})

export const deleteApiOrders1137Handler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })) }),
  ),
})

export const getApiProductsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })) }),
  ),
})

export const deleteApiProducts1137Handler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })) }),
  ),
})

export const postApiRegisterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      first_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Felix'] })),
      last_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Weber'] })),
      company_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Fiverr'] })),
      shop_url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['https;//www.fiverr.de'] }),
      ),
      email: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['fiverr2@fiverr.de'] }),
      ),
      store_name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Fiverr Store'] }),
      ),
      store_url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['https;//www.fiverr.de'] }),
      ),
      password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345678'] })),
      fromuser: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
    }),
  ),
})

export const postApiRegisterWoocommerceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      first_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Felix'] })),
      last_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Weber'] })),
      company_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Fiverr'] })),
      shop_url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['https;//www.fiverr.de'] }),
      ),
      email: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['fiver3r23@fiverr.de'] }),
      ),
      store_name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Fiverr Store'] }),
      ),
      store_url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['https;//www.fiverr.de'] }),
      ),
      password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345678'] })),
      fromuser: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
      api_url: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['https://woocommerce-351439-1090797.cloudwaysapps.com/'],
        }),
      ),
      consumer_key: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['ck_59b23d313ae372feaf211652c318fbe4501abda2'],
        }),
      ),
      consumer_secret: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['cs_acc202d648bfa6b69efe553bb25086230ba116a7'],
        }),
      ),
    }),
  ),
})

export const getApiRuleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })) }),
  ),
})

export const getApiRuleRuleData1Handler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })) }),
  ),
})

export const getApiRuleRuleData1LatestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })) }),
  ),
})

export const getApiSeoRankingLatestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })) }),
  ),
})
