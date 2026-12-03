import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/catalog_system/pub/facets/category/:categoryId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ categoryId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          _to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/facets/search/:term',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ term: Schema.String.annotate({ jsonSchemaExamples: ['2'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          map: Schema.String.annotate({ jsonSchemaExamples: ['c'] }),
          _from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          _to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/accessories/:productId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/showtogether/:productId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/similars/:productId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/suggestions/:productId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/whoboughtalsobought/:productId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ productId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/whosawalsobought/:productId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ productId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/whosawalsosaw/:productId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/offers/:productId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ productId: Schema.String.annotate({ jsonSchemaExamples: ['3'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/offers/:productId/sku/:skuId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productId: Schema.String.annotate({ jsonSchemaExamples: ['3'] }),
          skuId: Schema.String.annotate({ jsonSchemaExamples: ['5'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          _to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          ft: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['television'] })),
          fq: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['C:/1000041/1000049/'] }),
          ),
          O: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OrderByNameASC'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/search/:product-text-link/p',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'product-text-link': Schema.String.annotate({ jsonSchemaExamples: ['blue-shirt'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/search/:search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ search: Schema.String.annotate({ jsonSchemaExamples: ['jacket'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
