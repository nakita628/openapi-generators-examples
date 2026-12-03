import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const skuBindingHandler = new Hono()
  .post(
    '/sku-binding/pvt/skuseller/activate/:sellerId/:skuSellerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.annotate({ jsonSchemaExamples: ['vtxkfj7352'] }),
          skuSellerId: Schema.String.annotate({ jsonSchemaExamples: ['71'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sku-binding/pvt/skuseller/admin',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['vtxkfj7352'] }),
          ),
          skuId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          sellerSkuId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['71'] })),
          isActive: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [true] }),
          ),
          size: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sku-binding/pvt/skuseller/changenotification/:sellerId/:sellerSkuId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.annotate({ jsonSchemaExamples: ['101'] }),
          sellerSkuId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sku-binding/pvt/skuseller/changenotification/:skuId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ skuId: Schema.String.annotate({ jsonSchemaExamples: ['10'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sku-binding/pvt/skuseller/inactivate/:sellerId/:skuSellerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.annotate({ jsonSchemaExamples: ['vtxkfj7352'] }),
          skuSellerId: Schema.String.annotate({ jsonSchemaExamples: ['71'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sku-binding/pvt/skuseller/insertion',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IsActive: Schema.Boolean.annotate({
            description: 'Defines if the SKU binding is active.',
          }),
          SellerId: Schema.String.annotate({
            description:
              'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
          }),
          SellerStockKeepingUnitId: Schema.String.annotate({ description: 'SKU seller ID.' }),
          StockKeepingUnitId: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'SKU ID in the marketplace.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sku-binding/pvt/skuseller/list/bysellerId/:sellerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sellerId: Schema.String.annotate({ jsonSchemaExamples: ['vtxkfj7352'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sku-binding/pvt/skuseller/paged/sellerid/:sellerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sellerId: Schema.String.annotate({ jsonSchemaExamples: ['vtxkfj7352'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
          size: Schema.String.annotate({ jsonSchemaExamples: ['2'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sku-binding/pvt/skuseller/remove/:sellerId/:sellerSkuId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.annotate({ jsonSchemaExamples: ['vtxkfj7352'] }),
          sellerSkuId: Schema.String.annotate({ jsonSchemaExamples: ['71'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sku-binding/pvt/skuseller/:sellerId/:sellerSkuId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.annotate({ jsonSchemaExamples: ['101'] }),
          sellerSkuId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sku-binding/pvt/skuseller/:sellerId/:sellerSkuId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.annotate({ jsonSchemaExamples: ['101'] }),
          sellerSkuId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StockKeepingUnitId: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'SKU ID in the marketplace.',
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
