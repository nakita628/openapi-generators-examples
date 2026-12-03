import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { PricebycontextRequestSchema, SavepriceRequestSchema } from '../components'

export const priceSheetHandler = new Hono()
  .post(
    '/price-sheet',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ an: Schema.String.annotate({ jsonSchemaExamples: ['{{accountName}}'] }) }),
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
      Schema.toStandardSchemaV1(Schema.Array(SavepriceRequestSchema).annotate({ description: '' })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/price-sheet/all/:page/:pageSize',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ page: Schema.String, pageSize: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ an: Schema.String.annotate({ jsonSchemaExamples: ['{{accountName}}'] }) }),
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
    '/price-sheet/context',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ an: Schema.String.annotate({ jsonSchemaExamples: ['{{accountName}}'] }) }),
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
    sValidator('json', Schema.toStandardSchemaV1(PricebycontextRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/price-sheet/:skuId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ skuId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ an: Schema.String.annotate({ jsonSchemaExamples: ['{{accountName}}'] }) }),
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
  .delete(
    '/price-sheet/:skuId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ skuId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ an: Schema.String.annotate({ jsonSchemaExamples: ['{{accountName}}'] }) }),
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
    '/price-sheet/:skuId/:tradePolicy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ skuId: Schema.String, tradePolicy: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ an: Schema.String.annotate({ jsonSchemaExamples: ['{{accountName}}'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
