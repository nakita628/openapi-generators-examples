import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BulkImportRequestSchema,
  CreateCategoriesRequestSchema,
  CreateSlugRequestSchema,
  DiscountRequestSchema,
  FullProductUpdateRequestSchema,
  ProductCreateRequestSchema,
  RenameCategoryRequestSchema,
} from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/:organizationUuid/categories/v2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/categories/v2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateCategoriesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationUuid/categories/v2/:categoryUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          categoryUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationUuid/categories/v2/:categoryUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          categoryUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RenameCategoryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/discounts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/discounts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DiscountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/discounts/:discountUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          discountUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationUuid/discounts/:discountUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          discountUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DiscountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationUuid/discounts/:discountUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          discountUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/images',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/import/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/import/status/:importUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          importUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/import/v2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BulkImportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/library',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventLogUuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(500))),
          offset: Schema.optionalKey(Schema.String),
          all: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/products',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          returnEntity: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProductCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationUuid/products',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/products/online/slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateSlugRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products/options',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products/v2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products/v2/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationUuid/products/v2/:productUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          productUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FullProductUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products/:productUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          productUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationUuid/products/:productUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          productUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
