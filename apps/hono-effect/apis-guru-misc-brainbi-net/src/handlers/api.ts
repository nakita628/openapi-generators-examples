import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/analyze/pricing',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['https://www.apple.com/de/shop/buy-homepod/homepod-mini'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/login',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{email}}'] })),
          password: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{password}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logout',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{email}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/orders/1137',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/products',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/products/1137',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/register',
    sValidator(
      'query',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/register_woocommerce',
    sValidator(
      'query',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rule',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rule/ruleData/1',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rule/ruleData/1/latest',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/seo/ranking/latest',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
