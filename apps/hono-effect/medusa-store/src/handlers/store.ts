import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  SearchOptionsSchema,
  SearchPaginationSchema,
  StoreAcceptOrderTransferSchema,
  StoreAddCartShippingMethodsBaseSchema,
  StoreAddGiftCardToCartSchema,
  StoreAddStoreCreditsToCartSchema,
  StoreCartAddPromotionSchema,
  StoreCartRemovePromotionSchema,
  StoreClaimStoreCreditAccountParamsSchema,
  StoreCreateCartSchema,
  StoreCreateCustomerSchema,
  StoreCreateCustomerAddressSchema,
  StoreCreatePaymentCollectionSchema,
  StoreCreateReturnSchema,
  StoreDeclineOrderTransferSchema,
  StoreInitializePaymentSessionSchema,
  StoreRemoveGiftCardFromCartSchema,
  StoreRequestOrderTransferSchema,
  StoreUpdateCustomerSchema,
  StoreUpdateCustomerAddressSchema,
  StoreUpdatePaymentSessionSchema,
  UpdateCartDataSchema,
} from '../components'

export const storeHandler = new Hono()
  .post(
    '/store/carts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = StoreCreateCartSchema
          const M1 = Schema.Struct({
            additional_data: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
              }),
            ),
          }).annotate({ description: "The cart's details." })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({ description: "The cart's details." }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/carts/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = UpdateCartDataSchema
          const M1 = Schema.Struct({
            additional_data: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
              }),
            ),
          }).annotate({ description: 'The properties to update in the cart item.' })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({ description: 'The properties to update in the cart item.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/complete',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/customer',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          additional_data: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
            }),
          ),
        }).annotate({
          description: 'Optional additional data to pass to the underlying workflow.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/gift-cards',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StoreAddGiftCardToCartSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/carts/:id/gift-cards',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StoreRemoveGiftCardFromCartSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/line-items',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            variant_id: Schema.String.annotate({
              description: 'The ID of the product variant to add as a line item.',
            }),
            quantity: Schema.Number.annotate({ description: "The item's quantity." }),
            metadata: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description: "The item's metadata, can hold custom key-value pairs.",
              }),
            ),
          }).annotate({ description: 'The details of the line item to add.' }).fields,
          ...Schema.Struct({
            additional_data: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
              }),
            ),
          }).annotate({ description: 'The details of the line item to add.' }).fields,
        }).annotate({ description: 'The details of the line item to add.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/line-items/:line_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, line_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            quantity: Schema.Number.annotate({ description: "The item's quantity." }),
            metadata: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description: "The item's metadata, can hold custom key-value pairs.",
              }),
            ),
          }).annotate({ description: 'The details to update in the line item.' }).fields,
          ...Schema.Struct({
            additional_data: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
              }),
            ),
          }).annotate({ description: 'The details to update in the line item.' }).fields,
        }).annotate({ description: 'The details to update in the line item.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/carts/:id/line-items/:line_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, line_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/promotions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StoreCartAddPromotionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/carts/:id/promotions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StoreCartRemovePromotionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/shipping-methods',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = StoreAddCartShippingMethodsBaseSchema
            const M1 = Schema.Struct({
              additional_data: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                }),
              ),
            }).annotate({ description: "The shipping method's details." })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          Schema.Array(StoreAddCartShippingMethodsBaseSchema)
            .annotate({ description: 'An array of shipping methods to add to the cart.' })
            .check(
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.Struct({
                    additional_data: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description:
                          'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                      }),
                    ),
                  }).annotate({ description: "The shipping method's details." }),
                )(input),
              ),
            ),
        ]).annotate({ description: "The shipping method's details." }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/store-credits',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StoreAddStoreCreditsToCartSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/taxes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/collections',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a collection's title." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String.annotate({ description: 'A title.' }))),
              ).annotate({ description: 'Filter by collection titles.' }),
            ]),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ description: 'An exact match.' })),
                    ),
                  ).annotate({ description: 'Filter by multiple exact matches.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The value to match.' })),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'The value not to match.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The value to match.' }),
                            ),
                          ),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to not match' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The values to not match.' }),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .annotate({
                          description:
                            'Filter by whether a value for this parameter exists (not `null`).',
                        }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to not match.' }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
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
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by the collection's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ description: 'An exact match.' })),
                    ),
                  ).annotate({ description: 'Filter by multiple exact matches.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The value to match.' })),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'The value not to match.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The value to match.' }),
                            ),
                          ),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to not match' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The values to not match.' }),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .annotate({
                          description:
                            'Filter by whether a value for this parameter exists (not `null`).',
                        }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to not match.' }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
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
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by the collection's update date." }),
          ),
          handle: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a collection's handle." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String.annotate({ description: 'A handle.' }))),
              ).annotate({ description: 'Filter by collection handles.' }),
            ]),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Search term to filter the collection's searchable properties.",
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          with_deleted: Schema.optionalKey(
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
              .annotate({ description: 'Whether to include deleted records in the result.' }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a collection's ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "The collection's ID." })),
                ),
              ).annotate({ description: 'Filter by collection IDs.' }),
            ]),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a collection's external id." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.annotate({ description: "A collection's external id." }),
                  ),
                ),
              ).annotate({ description: 'Filter by collection external ids.' }),
            ]),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/collections/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/currencies',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Search term to filter the currency's searchable properties.",
            }),
          ),
          code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a currency code.' }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A currency code.' })),
                ),
              ).annotate({ description: 'Filter by currency codes.' }),
            ]),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          with_deleted: Schema.optionalKey(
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
              .annotate({ description: 'Whether to include deleted records in the result.' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/currencies/:code',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/customers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StoreCreateCustomerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/customers/me',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/customers/me',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StoreUpdateCustomerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/customers/me/addresses',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          city: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a city.' }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String.annotate({ description: 'A city.' }))),
              ).annotate({ description: 'Filter by cities.' }),
            ]),
          ),
          postal_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a postal code.' }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A postal code.' })),
                ),
              ).annotate({ description: 'Filter by postal codes.' }),
            ]),
          ),
          country_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a country code.' }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A country code.' })),
                ),
              ).annotate({ description: 'Filter by country codes.' }),
            ]),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Search term to filter the address's searchable properties.",
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          with_deleted: Schema.optionalKey(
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
              .annotate({ description: "The customer's with deleted." }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/customers/me/addresses',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StoreCreateCustomerAddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/customers/me/addresses/:address_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/customers/me/addresses/:address_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StoreUpdateCustomerAddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/customers/me/addresses/:address_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/gift-cards/:idOrCode',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrCode: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/locales',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/orders',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by an order ID.' }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'An order ID.' })),
                ),
              ).annotate({ description: 'Filter by order IDs.' }),
            ]),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({ description: "The order's $and." }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({ description: "The order's $or." }),
          ),
          status: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'canceled',
                'requires_action',
                'pending',
                'completed',
                'draft',
                'archived',
              ]).annotate({ description: "The order's status." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Literals([
                      'canceled',
                      'requires_action',
                      'pending',
                      'completed',
                      'draft',
                      'archived',
                    ]).annotate({ description: "The status's details." }),
                  ),
                ),
              ).annotate({ description: "The order's status." }),
            ]),
          ),
          with_deleted: Schema.optionalKey(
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
              .annotate({ description: 'Whether to include deleted records in the result.' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/orders/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/orders/:id/transfer/accept',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StoreAcceptOrderTransferSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/orders/:id/transfer/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/orders/:id/transfer/decline',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StoreDeclineOrderTransferSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/orders/:id/transfer/request',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StoreRequestOrderTransferSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/payment-collections',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StoreCreatePaymentCollectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/payment-collections/:id/payment-sessions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StoreInitializePaymentSessionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/payment-collections/:id/payment-sessions/:session_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, session_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store/publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StoreUpdatePaymentSessionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/payment-providers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          region_id: Schema.String.annotate({ description: 'Filter by a region ID.' }),
          with_deleted: Schema.optionalKey(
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
              .annotate({ description: 'Whether to include deleted records in the result.' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-categories',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Search term to filter the product category's properties.",
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product category's ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A product category ID.' })),
                ),
              ).annotate({ description: 'Filter by product category IDs.' }),
            ]),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  'Filter by a description. This only matches categories with the exact description. To search by a term or keyword, use the `q` query parameter instead.',
              }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A description.' })),
                ),
              ).annotate({
                description:
                  'Filter by descriptions. This only matches categories that have one of the provided descriptions. To search by a term or keyword, use the `q` query parameter instead.',
              }),
            ]),
          ),
          handle: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a category's handle." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String.annotate({ description: 'A handle.' }))),
              ).annotate({ description: 'Filter by category handles.' }),
            ]),
          ),
          parent_category_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: 'The ID of a category to retrieve its child categories.',
              }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "A product category's ID." })),
                ),
              ).annotate({
                description: 'The ID of categories to retrieve their child categories.',
              }),
            ]),
          ),
          include_ancestors_tree: Schema.optionalKey(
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
              .annotate({
                description:
                  "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
              }),
          ),
          include_descendants_tree: Schema.optionalKey(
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
              .annotate({
                description:
                  'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the child of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
              }),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ description: 'An exact match.' })),
                    ),
                  ).annotate({ description: 'Filter by multiple exact matches.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The value to match.' })),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'The value not to match.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The value to match.' }),
                            ),
                          ),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to not match' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The values to not match.' }),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .annotate({
                          description:
                            'Filter by whether a value for this parameter exists (not `null`).',
                        }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to not match.' }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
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
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by the category's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ description: 'An exact match.' })),
                    ),
                  ).annotate({ description: 'Filter by multiple exact matches.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The value to match.' })),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'The value not to match.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The value to match.' }),
                            ),
                          ),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to not match' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The values to not match.' }),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .annotate({
                          description:
                            'Filter by whether a value for this parameter exists (not `null`).',
                        }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to not match.' }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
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
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by the category's update date." }),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({ description: "The product category's $or." }),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a product category name.' }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A product category name.' })),
                ),
              ).annotate({ description: 'Filter by product category names.' }),
            ]),
          ),
          with_deleted: Schema.optionalKey(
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
              .annotate({ description: 'Whether to include deleted records in the result.' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Filter by a product category's external id.",
              }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.annotate({ description: "A product category's external id." }),
                  ),
                ),
              ).annotate({ description: 'Filter by product category external ids.' }),
            ]),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-categories/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          include_ancestors_tree: Schema.optionalKey(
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
              .annotate({
                description:
                  "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
              }),
          ),
          include_descendants_tree: Schema.optionalKey(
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
              .annotate({
                description:
                  'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the children of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
              }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-options',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "A search term to filter the product option's searchable fields.",
            }),
          ),
          title: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by the product option's title." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A product option title.' })),
                ),
              ).annotate({ description: 'Filter by multiple product option titles.' }),
            ]),
          ),
          is_exclusive: Schema.optionalKey(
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
              .annotate({
                description:
                  'Filter by whether the product option is exclusive to a product or global.',
              }),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                      ),
                    ),
                  ).annotate({ description: 'Filter by an exact match.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'Filter by values in this array.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Filter by values not in this array.',
                      }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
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
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by a product option's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                      ),
                    ),
                  ).annotate({ description: 'Filter by an exact match.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'Filter by values in this array.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Filter by values not in this array.',
                      }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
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
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by a product option's update date." }),
          ),
          deleted_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                      ),
                    ),
                  ).annotate({ description: 'Filter by an exact match.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'Filter by values in this array.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Filter by values not in this array.',
                      }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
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
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by a product option's deletion date." }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          with_deleted: Schema.optionalKey(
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
              .annotate({ description: "The product option's with deleted." }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product option's ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "The product option's ID." })),
                ),
              ).annotate({ description: 'Filter by product option IDs.' }),
            ]),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-options/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-tags',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Query to search product tag's searchable fields.",
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product tag's ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "A product tag's ID." })),
                ),
              ).annotate({ description: 'Filter by product tag IDs.' }),
            ]),
          ),
          value: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product tag's value." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "A product tag's value." })),
                ),
              ).annotate({ description: 'Filter by product tag values.' }),
            ]),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ description: 'An exact match.' })),
                    ),
                  ).annotate({ description: 'Filter by multiple exact matches.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The value to match.' })),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'The value not to match.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The value to match.' }),
                            ),
                          ),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to not match' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The values to not match.' }),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .annotate({
                          description:
                            'Filter by whether a value for this parameter exists (not `null`).',
                        }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to not match.' }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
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
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by the tag's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ description: 'An exact match.' })),
                    ),
                  ).annotate({ description: 'Filter by multiple exact matches.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The value to match.' })),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'The value not to match.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The value to match.' }),
                            ),
                          ),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to not match' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The values to not match.' }),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .annotate({
                          description:
                            'Filter by whether a value for this parameter exists (not `null`).',
                        }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to not match.' }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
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
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by the tag's update date." }),
          ),
          with_deleted: Schema.optionalKey(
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
              .annotate({ description: 'Whether to include deleted records in the result.' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product tag's external ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.annotate({ description: "A product tag's external ID." }),
                  ),
                ),
              ).annotate({ description: 'Filter by product tag external IDs.' }),
            ]),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-tags/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-types',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Query to search the product type's searchable fields.",
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product type's ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "A product type's ID." })),
                ),
              ).annotate({ description: 'Filter by product type IDs.' }),
            ]),
          ),
          value: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product type's value." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "A product type's value." })),
                ),
              ).annotate({ description: 'Filter by product type values.' }),
            ]),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ description: 'An exact match.' })),
                    ),
                  ).annotate({ description: 'Filter by multiple exact matches.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The value to match.' })),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'The value not to match.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The value to match.' }),
                            ),
                          ),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to not match' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The values to not match.' }),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .annotate({
                          description:
                            'Filter by whether a value for this parameter exists (not `null`).',
                        }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to not match.' }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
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
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by the type's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ description: 'An exact match.' })),
                    ),
                  ).annotate({ description: 'Filter by multiple exact matches.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The value to match.' })),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'The value not to match.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The value to match.' }),
                            ),
                          ),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to not match' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The values to not match.' }),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .annotate({
                          description:
                            'Filter by whether a value for this parameter exists (not `null`).',
                        }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to not match.' }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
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
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by the type's update date." }),
          ),
          with_deleted: Schema.optionalKey(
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
              .annotate({ description: 'Whether to include deleted records in the result.' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product type's external ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.annotate({ description: "A product type's external ID." }),
                  ),
                ),
              ).annotate({ description: 'Filter by product type external IDs.' }),
            ]),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-types/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-variants',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          sku: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product variant's sku." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.annotate({ description: "The product variant's sku." }),
                  ),
                ),
              ).annotate({ description: 'Filter by product variant skus.' }),
            ]),
          ),
          manage_inventory: Schema.optionalKey(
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
              .annotate({
                description: 'Filter by whether Medusa manages inventory for the product variant.',
              }),
          ),
          allow_backorder: Schema.optionalKey(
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
              .annotate({
                description: 'Filter by whether backorders are allowed for the product variant.',
              }),
          ),
          product_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: 'Filter by a product ID to retrieve its variants.',
              }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "The product's ID." })),
                ),
              ).annotate({ description: 'Filter by product IDs to retrieve their variants.' }),
            ]),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Query to search variants by their searchable fields.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product variant's ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.annotate({ description: "The product variant's ID." }),
                  ),
                ),
              ).annotate({ description: 'Filter by product variant IDs.' }),
            ]),
          ),
          options: Schema.optionalKey(
            Schema.Struct({
              value: Schema.optionalKey(
                Schema.String.annotate({ description: "The option's value." }),
              ),
              option_id: Schema.optionalKey(
                Schema.String.annotate({ description: "The option's ID." }),
              ),
            }).annotate({ description: "Apply filters on the product variant's options." }),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by exact value.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ).annotate({ description: 'Filter by exact value.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter by not equal to the given value.' }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({ description: 'Filter by values included in the given array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({ description: 'Filter by values not included in the given array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by not equal to the given value.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values greater than the given value.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values greater than or equal to the given value.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values less than the given value.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values less than or equal to the given value.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({
                  description: 'Filter to apply on array properties to find overlapping values.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({
                  description: 'Filter to apply on array properties to find contained values.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({
                  description: 'Filter to apply on array properties to find contained values.',
                }),
              ),
              $exists: Schema.optionalKey(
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
                  .annotate({ description: 'Filter by whether a value exists or not.' }),
              ),
            }).annotate({ description: "Filter by the product variant's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by exact value.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ).annotate({ description: 'Filter by exact value.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter by not equal to the given value.' }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({ description: 'Filter by values included in the given array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({ description: 'Filter by values not included in the given array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by not equal to the given value.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values greater than the given value.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values greater than or equal to the given value.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values less than the given value.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values less than or equal to the given value.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({
                  description: 'Filter to apply on array properties to find overlapping values.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({
                  description: 'Filter to apply on array properties to find contained values.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({
                  description: 'Filter to apply on array properties to find contained values.',
                }),
              ),
              $exists: Schema.optionalKey(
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
                  .annotate({ description: 'Filter by whether a value exists or not.' }),
              ),
            }).annotate({ description: "Filter by the product variant's last update date." }),
          ),
          deleted_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by exact value.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ).annotate({ description: 'Filter by exact value.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter by not equal to the given value.' }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({ description: 'Filter by values included in the given array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({ description: 'Filter by values not included in the given array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by not equal to the given value.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values greater than the given value.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values greater than or equal to the given value.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values less than the given value.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values less than or equal to the given value.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({
                  description: 'Filter to apply on array properties to find overlapping values.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({
                  description: 'Filter to apply on array properties to find contained values.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({
                  description: 'Filter to apply on array properties to find contained values.',
                }),
              ),
              $exists: Schema.optionalKey(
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
                  .annotate({ description: 'Filter by whether a value exists or not.' }),
              ),
            }).annotate({ description: "Filter by the product variant's deletion date." }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          with_deleted: Schema.optionalKey(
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
              .annotate({ description: "The product variant's with deleted." }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/products',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Search term to filter the product's searchable properties.",
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a product ID.' }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A product ID.' })),
                ),
              ).annotate({ description: 'Filter by product IDs.' }),
            ]),
          ),
          title: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a title.' }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String.annotate({ description: 'A title.' }))),
              ).annotate({ description: 'Filter by titles.' }),
            ]),
          ),
          handle: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a product handle.' }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A product handle.' })),
                ),
              ).annotate({ description: 'Filter by product handles.' }),
            ]),
          ),
          is_giftcard: Schema.optionalKey(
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
              .annotate({ description: 'Whether the product is a gift card.' }),
          ),
          collection_id: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: "Filter by a collection's ID to retrieve the products in it.",
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/storefront-development/products/collections/products',
                description: "Storefront guide: Retrieve a collection's products.",
              },
            }),
          ),
          tag_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product tag's ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A product tag ID.' })),
                ),
              ).annotate({ description: 'Filter by product tag IDs.' }),
            ]),
          ),
          type_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product type's ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A product type ID.' })),
                ),
              ).annotate({ description: 'Filter by product type IDs.' }),
            ]),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ description: 'An exact match.' })),
                    ),
                  ).annotate({ description: 'Filter by multiple exact matches.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The value to match.' })),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'The value not to match.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The value to match.' }),
                            ),
                          ),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to not match' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The values to not match.' }),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .annotate({
                          description:
                            'Filter by whether a value for this parameter exists (not `null`).',
                        }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to not match.' }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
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
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by the product's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ description: 'An exact match.' })),
                    ),
                  ).annotate({ description: 'Filter by multiple exact matches.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The value to match.' })),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'The value not to match.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The value to match.' }),
                            ),
                          ),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to not match' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The values to not match.' }),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .annotate({
                          description:
                            'Filter by whether a value for this parameter exists (not `null`).',
                        }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to not match.' }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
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
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by the product's update date." }),
          ),
          region_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of the region the products are being viewed from. This is required if you're retrieving product variant prices with taxes.",
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/storefront-development/products/price/examples/tax-price',
                description: "Storefront guide: How to show product variants' prices with taxes.",
              },
            }),
          ),
          province: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The lower-case ISO 3166-2 province code the products are being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
              jsonSchemaExamples: ['us-ca'],
              jsonSchemaExternalDocs: {
                url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                description: 'Learn more about ISO 3166-2',
              },
            }),
          ),
          sales_channel_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: 'The ID of a sales channel to retrieve products in it.',
              }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "A sales channel's ID." })),
                ),
              ).annotate({
                description: 'The IDs of sales channels to retrieve products in them.',
              }),
            ]),
          ),
          category_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: 'The ID of a product category to retrieve products in it.',
              }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "A product category's ID." })),
                ),
              ).annotate({
                description: 'The ID of product categories to retrieve products in them.',
              }),
            ]),
          ),
          variants: Schema.optionalKey(
            Schema.Struct({
              ...Schema.Struct({
                sku: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "The variant's SKU." }),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(Schema.String.annotate({ description: 'A variant SKU.' })),
                      ),
                    ).annotate({ description: "The variant's SKUs." }),
                  ]),
                ),
                manage_inventory: Schema.optionalKey(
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
                    .annotate({
                      description: "Filter by whether Medusa manages the variant's inventory.",
                    }),
                ),
                allow_backorder: Schema.optionalKey(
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
                    .annotate({
                      description: 'Filter by whether backorders are allowed for the variant.',
                    }),
                ),
                product_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "Filter by the variant's product ID." }),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(
                          Schema.String.annotate({ description: "A variant's product ID." }),
                        ),
                      ),
                    ).annotate({ description: "Filter by the variant's product IDs." }),
                  ]),
                ),
                q: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Search term to filter the variant's searchable properties.",
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "Filter by the variant's ID." }),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(Schema.String.annotate({ description: "A variant's ID." })),
                      ),
                    ).annotate({ description: "Filter by the variant's IDs." }),
                  ]),
                ),
                options: Schema.optionalKey(
                  Schema.Struct({
                    value: Schema.optionalKey(
                      Schema.String.annotate({ description: "Filter by the option's value." }),
                    ),
                    option_id: Schema.optionalKey(
                      Schema.String.annotate({ description: "Filter by the option's option ID." }),
                    ),
                  }).annotate({ description: "Filter by the variant's options." }),
                ),
                created_at: Schema.optionalKey(
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by exact value.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(Schema.String)),
                        ).annotate({ description: 'Filter by exact value.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by not equal to the given value.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({ description: 'Filter by values included in the given array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description: 'Filter by values not included in the given array.',
                      }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by not equal to the given value.',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(Schema.String)),
                        ).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values greater than the given value.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values greater than or equal to the given value.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values less than the given value.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values less than or equal to the given value.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Filter to apply on array properties to find overlapping values.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .annotate({ description: 'Filter by whether a value exists or not.' }),
                    ),
                  }).annotate({ description: "The variant's created at." }),
                ),
                updated_at: Schema.optionalKey(
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by exact value.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(Schema.String)),
                        ).annotate({ description: 'Filter by exact value.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by not equal to the given value.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({ description: 'Filter by values included in the given array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description: 'Filter by values not included in the given array.',
                      }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by not equal to the given value.',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(Schema.String)),
                        ).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values greater than the given value.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values greater than or equal to the given value.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values less than the given value.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values less than or equal to the given value.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Filter to apply on array properties to find overlapping values.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .annotate({ description: 'Filter by whether a value exists or not.' }),
                    ),
                  }).annotate({ description: "The variant's updated at." }),
                ),
                deleted_at: Schema.optionalKey(
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by exact value.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(Schema.String)),
                        ).annotate({ description: 'Filter by exact value.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by not equal to the given value.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({ description: 'Filter by values included in the given array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description: 'Filter by values not included in the given array.',
                      }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by not equal to the given value.',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(Schema.String)),
                        ).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values greater than the given value.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values greater than or equal to the given value.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values less than the given value.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values less than or equal to the given value.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Filter to apply on array properties to find overlapping values.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .annotate({ description: 'Filter by whether a value exists or not.' }),
                    ),
                  }).annotate({ description: "The variant's deleted at." }),
                ),
                limit: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Limit the number of items returned in the list.',
                      jsonSchemaExternalDocs: { url: '#pagination' },
                    }),
                ),
                offset: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'The number of items to skip when retrieving a list.',
                      jsonSchemaExternalDocs: { url: '#pagination' },
                    }),
                ),
                order: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
                    jsonSchemaExternalDocs: { url: '#pagination' },
                  }),
                ),
                with_deleted: Schema.optionalKey(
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
                    .annotate({ description: "The variant's with deleted." }),
                ),
                fields: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
                    jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
                  }),
                ),
                $and: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                  ).annotate({
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $or: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                  ).annotate({
                    description:
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
              }).annotate({ description: "The product's variants." }).fields,
              ...Schema.Struct({
                sku: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "Filter by the variant's sku." }),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(Schema.String.annotate({ description: "A variant's sku." })),
                      ),
                    ).annotate({ description: "Filter by the variant's skus." }),
                  ]),
                ),
                ean: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "Filter by the variant's ean." }),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(Schema.String.annotate({ description: "A variant's ean." })),
                      ),
                    ).annotate({ description: "Filter by the variant's eans." }),
                  ]),
                ),
                upc: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "Filter by the variant's upc." }),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(Schema.String.annotate({ description: "A variant's upc." })),
                      ),
                    ).annotate({ description: "Filter by the variant's upcs." }),
                  ]),
                ),
                barcode: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "Filter by the variant's barcode." }),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(
                          Schema.String.annotate({ description: "A variant's barcode." }),
                        ),
                      ),
                    ).annotate({ description: "Filter by the variant's barcodes." }),
                  ]),
                ),
              }).annotate({ description: 'Filter the products by their variants.' }).fields,
            }),
          ),
          country_code: Schema.optionalKey(
            Schema.String.annotate({ description: "The product's country code." }),
          ),
          cart_id: Schema.optionalKey(
            Schema.String.annotate({ description: "The product's cart id." }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product's external ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'The external ID.' })),
                ),
              ).annotate({ description: 'Filter by external IDs.' }),
            ]),
          ),
          option_value_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  'Filter by a product option value ID to retrieve products that have variants with that option value.',
              }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.annotate({ description: 'The product option value ID.' }),
                  ),
                ),
              ).annotate({
                description:
                  'Filter by product option value IDs to retrieve products that have variants with those option values.',
              }),
            ]),
          ),
          option_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  'Filter by a product option ID to retrieve products that have variants with that option.',
              }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'The product option ID.' })),
                ),
              ).annotate({
                description:
                  'Filter by product option IDs to retrieve products that have variants with those options.',
              }),
            ]),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/products/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          region_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of the region the product is being viewed from. This is required if you're retrieving product variant prices with taxes.",
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/storefront-development/products/price/examples/tax-price',
                description: "Storefront guide: How to show product variants' prices with taxes.",
              },
            }),
          ),
          country_code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The country code the product is being viewed from. This is required if you're retrieving product variant prices with taxes.",
            }),
          ),
          province: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The lower-case ISO 3166-2 province code the product is being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
              jsonSchemaExamples: ['us-ca'],
              jsonSchemaExternalDocs: {
                url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                description: 'Learn more about ISO 3166-2',
              },
            }),
          ),
          cart_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of the customer's cart. If set, the cart's region and shipping address's country code and province are used instead of the `region_id`, `country_code`, and `province` properties.",
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/regions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Search term to filter the region's searchable properties.",
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a region's ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "A region's ID." })),
                ),
              ).annotate({ description: 'Filter by region IDs.' }),
            ]),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a region name.' }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "A region's name." })),
                ),
              ).annotate({ description: 'Filter by region names.' }),
            ]),
          ),
          currency_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: 'Filter by a currency code to retrieve regions that use that code.',
              }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A currency code.' })),
                ),
              ).annotate({
                description:
                  'Filter by currency codes to retrieve regions that use one of these codes.',
              }),
            ]),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          with_deleted: Schema.optionalKey(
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
              .annotate({ description: 'Whether to include deleted records in the result.' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/regions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/return-reasons',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          with_deleted: Schema.optionalKey(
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
              .annotate({ description: 'Whether to include deleted records in the result.' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/return-reasons/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/returns',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StoreCreateReturnSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store/publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            queries: Schema.Array(
              Schema.Struct({
                ...Schema.Struct({
                  entity: Schema.String.annotate({
                    description:
                      'The name of the index to query, which defaults to the index whose name\nequals the entity.',
                  }),
                  fields: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.annotate({ description: "A field's dotted path." }),
                    ).annotate({
                      description:
                        'The dotted paths of the fields the search engine returns. Only fields stored in the search index can be passed here.',
                    }),
                  ),
                  filters: Schema.optionalKey(
                    Schema.Struct({
                      ...Schema.Struct({
                        $and: Schema.optionalKey(
                          Schema.Array(Schema.Struct({})).annotate({
                            description:
                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $or: Schema.optionalKey(
                          Schema.Array(Schema.Struct({})).annotate({
                            description:
                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $not: Schema.optionalKey(
                          Schema.Struct({
                            ...Schema.Struct({
                              $and: Schema.optionalKey(
                                Schema.Array(Schema.Struct({})).annotate({
                                  description:
                                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                }),
                              ),
                              $or: Schema.optionalKey(
                                Schema.Array(Schema.Struct({})).annotate({
                                  description:
                                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                }),
                              ),
                              $not: Schema.optionalKey(
                                Schema.Struct({
                                  ...Schema.Struct({
                                    $and: Schema.optionalKey(
                                      Schema.Array(Schema.Struct({})).annotate({
                                        description:
                                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                      }),
                                    ),
                                    $or: Schema.optionalKey(
                                      Schema.Array(Schema.Struct({})).annotate({
                                        description:
                                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                      }),
                                    ),
                                    $not: Schema.optionalKey(
                                      Schema.Struct({
                                        ...Schema.Struct({
                                          $and: Schema.optionalKey(
                                            Schema.Array(Schema.Struct({})).annotate({
                                              description:
                                                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                            }),
                                          ),
                                          $or: Schema.optionalKey(
                                            Schema.Array(Schema.Struct({})).annotate({
                                              description:
                                                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                            }),
                                          ),
                                          $not: Schema.optionalKey(
                                            Schema.Struct({
                                              ...Schema.Struct({}).annotate({
                                                description:
                                                  'Filter by values not matching the conditions in this parameter.',
                                              }).fields,
                                              ...Schema.Struct({}).annotate({
                                                description:
                                                  'Filter by values not matching the conditions in this parameter.',
                                              }).fields,
                                            }),
                                          ),
                                          q: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                'The free-text query to match the documents against.',
                                            }),
                                          ),
                                        }).annotate({
                                          description:
                                            'Filter by values not matching the conditions in this parameter.',
                                        }).fields,
                                        ...Schema.Struct({}).annotate({
                                          description:
                                            'Filter by values not matching the conditions in this parameter.',
                                        }).fields,
                                      }),
                                    ),
                                    q: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'The free-text query to match the documents against.',
                                      }),
                                    ),
                                  }).annotate({
                                    description:
                                      'Filter by values not matching the conditions in this parameter.',
                                  }).fields,
                                  ...Schema.Struct({}).annotate({
                                    description:
                                      'Filter by values not matching the conditions in this parameter.',
                                  }).fields,
                                }),
                              ),
                              q: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The free-text query to match the documents against.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Filter by values not matching the conditions in this parameter.',
                            }).fields,
                            ...Schema.Struct({}).annotate({
                              description:
                                'Filter by values not matching the conditions in this parameter.',
                            }).fields,
                          }),
                        ),
                        q: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The free-text query to match the documents against.',
                          }),
                        ),
                      }).annotate({
                        description: 'The filters to apply, including the free-text query as `q`.',
                      }).fields,
                      ...Schema.Struct({}).annotate({
                        description: 'The filters to apply, including the free-text query as `q`.',
                      }).fields,
                    }),
                  ),
                  pagination: Schema.optionalKey(SearchPaginationSchema),
                }).annotate({
                  description: "A single query to run against one of the store's search indexes.",
                }).fields,
                ...Schema.Struct({
                  search_options: Schema.optionalKey(SearchOptionsSchema),
                }).annotate({
                  description:
                    'The options changing how the query is matched, scored, and aggregated.',
                }).fields,
              }),
            ).annotate({
              description: 'The queries to run, in the order their results are returned in.',
            }),
          }).annotate({
            description: 'A batch of queries to run in one round-trip to the search engine.',
          }),
          Schema.Struct({
            ...Schema.Struct({
              entity: Schema.String.annotate({
                description:
                  'The name of the index to query, which defaults to the index whose name\nequals the entity.',
              }),
              fields: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: "A field's dotted path." }),
                ).annotate({
                  description:
                    'The dotted paths of the fields the search engine returns. Only fields stored in the search index can be passed here.',
                }),
              ),
              filters: Schema.optionalKey(
                Schema.Struct({
                  ...Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Struct({
                        ...Schema.Struct({
                          $and: Schema.optionalKey(
                            Schema.Array(Schema.Struct({})).annotate({
                              description:
                                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                            }),
                          ),
                          $or: Schema.optionalKey(
                            Schema.Array(Schema.Struct({})).annotate({
                              description:
                                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                            }),
                          ),
                          $not: Schema.optionalKey(
                            Schema.Struct({
                              ...Schema.Struct({
                                $and: Schema.optionalKey(
                                  Schema.Array(Schema.Struct({})).annotate({
                                    description:
                                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                  }),
                                ),
                                $or: Schema.optionalKey(
                                  Schema.Array(Schema.Struct({})).annotate({
                                    description:
                                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                  }),
                                ),
                                $not: Schema.optionalKey(
                                  Schema.Struct({
                                    ...Schema.Struct({
                                      $and: Schema.optionalKey(
                                        Schema.Array(Schema.Struct({})).annotate({
                                          description:
                                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                        }),
                                      ),
                                      $or: Schema.optionalKey(
                                        Schema.Array(Schema.Struct({})).annotate({
                                          description:
                                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                        }),
                                      ),
                                      $not: Schema.optionalKey(
                                        Schema.Struct({
                                          ...Schema.Struct({
                                            $and: Schema.optionalKey(
                                              Schema.Array(Schema.Struct({})).annotate({
                                                description:
                                                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                              }),
                                            ),
                                            $or: Schema.optionalKey(
                                              Schema.Array(Schema.Struct({})).annotate({
                                                description:
                                                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                              }),
                                            ),
                                            $not: Schema.optionalKey(
                                              Schema.Struct({
                                                ...Schema.Struct({}).annotate({
                                                  description:
                                                    'Filter by values not matching the conditions in this parameter.',
                                                }).fields,
                                                ...Schema.Struct({}).annotate({
                                                  description:
                                                    'Filter by values not matching the conditions in this parameter.',
                                                }).fields,
                                              }),
                                            ),
                                            q: Schema.optionalKey(
                                              Schema.String.annotate({
                                                description:
                                                  'The free-text query to match the documents against.',
                                              }),
                                            ),
                                          }).annotate({
                                            description:
                                              'Filter by values not matching the conditions in this parameter.',
                                          }).fields,
                                          ...Schema.Struct({}).annotate({
                                            description:
                                              'Filter by values not matching the conditions in this parameter.',
                                          }).fields,
                                        }),
                                      ),
                                      q: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            'The free-text query to match the documents against.',
                                        }),
                                      ),
                                    }).annotate({
                                      description:
                                        'Filter by values not matching the conditions in this parameter.',
                                    }).fields,
                                    ...Schema.Struct({}).annotate({
                                      description:
                                        'Filter by values not matching the conditions in this parameter.',
                                    }).fields,
                                  }),
                                ),
                                q: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'The free-text query to match the documents against.',
                                  }),
                                ),
                              }).annotate({
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              }).fields,
                              ...Schema.Struct({}).annotate({
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              }).fields,
                            }),
                          ),
                          q: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The free-text query to match the documents against.',
                            }),
                          ),
                        }).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }).fields,
                        ...Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }).fields,
                      }),
                    ),
                    q: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The free-text query to match the documents against.',
                      }),
                    ),
                  }).annotate({
                    description: 'The filters to apply, including the free-text query as `q`.',
                  }).fields,
                  ...Schema.Struct({}).annotate({
                    description: 'The filters to apply, including the free-text query as `q`.',
                  }).fields,
                }),
              ),
              pagination: Schema.optionalKey(SearchPaginationSchema),
            }).annotate({
              description: "A single query to run against one of the store's search indexes.",
            }).fields,
            ...Schema.Struct({ search_options: Schema.optionalKey(SearchOptionsSchema) }).annotate({
              description: 'The options changing how the query is matched, scored, and aggregated.',
            }).fields,
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/shipping-options',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          cart_id: Schema.String.annotate({
            description: 'The ID of the cart to retrieve its shipping options.',
          }),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          is_return: Schema.optionalKey(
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
              .annotate({ description: 'Whether the shipping option can be used for returns.' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/shipping-options/:id/calculate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cart_id: Schema.String.annotate({
            description: 'The ID of the cart the shipping option is used in.',
          }),
          data: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                "Custom data that's useful for the fulfillment provider to calculate the price.",
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
              },
            }),
          ),
        }).annotate({ description: "The calculation's details." }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/store-credit-accounts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency_code: Schema.optionalKey(
            Schema.String.annotate({
              description: "Filter by the store credit account's currency code.",
              jsonSchemaExamples: ['usd'],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                      ),
                    ),
                  ).annotate({ description: 'Filter by an exact match.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'Filter by values in this array.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Filter by values not in this array.',
                      }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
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
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by a store credit account's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                      ),
                    ),
                  ).annotate({ description: 'Filter by an exact match.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'Filter by values in this array.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Filter by values not in this array.',
                      }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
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
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by a store credit account's update date." }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          with_deleted: Schema.optionalKey(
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
              .annotate({ description: 'Whether to include deleted records in the result.' }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/store-credit-accounts/claim',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StoreClaimStoreCreditAccountParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/store-credit-accounts/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
