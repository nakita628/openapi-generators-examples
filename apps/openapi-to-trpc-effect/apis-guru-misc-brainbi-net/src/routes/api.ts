import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAnalyzePricing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['https://www.apple.com/de/shop/buy-homepod/homepod-mini'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{email}}'] })),
          password: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{password}}'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogout: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{email}}'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiOrders1137: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiProducts1137: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRegister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          first_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Felix'] })),
          last_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Weber'] })),
          company_name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Fiverr'] }),
          ),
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
          password: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345678'] }),
          ),
          fromuser: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRegisterWoocommerce: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          first_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Felix'] })),
          last_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Weber'] })),
          company_name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Fiverr'] }),
          ),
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
          password: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345678'] }),
          ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRuleRuleData1: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRuleRuleData1Latest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeoRankingLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
