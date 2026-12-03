import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AttachmentRequestSchema,
  BrandCreateUpdateSchema,
  CreateCategoryRequestSchema,
  CreateSellerRequestSchema,
  GetorUpdateProductSpecificationSchema,
  SKUFileURLSchema,
  SKUServiceTypeRequestSchema,
  SKUServiceValueRequestSchema,
  SpecificationGroupInsertRequestSchema,
  SpecificationsInsertFieldRequestSchema,
  SpecificationsInsertFieldUpdateRequestSchema,
  SpecificationsInsertFieldValueRequestSchema,
  SpecificationsUpdateFieldValueRequestSchema,
  SupplierRequestSchema,
  UpdateSellerRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/addon/pvt/giftlist/get/:listId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/addon/pvt/review/GetProductRate/:productId',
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
    '/api/catalog/pvt/attachment',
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
    sValidator('json', Schema.toStandardSchemaV1(AttachmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/attachment/:attachmentid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ attachmentid: Schema.String.annotate({ jsonSchemaExamples: ['8'] }) }),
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
    '/api/catalog/pvt/attachment/:attachmentid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachmentid: Schema.String.annotate({ jsonSchemaExamples: ['vtexcommercestable'] }),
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
    sValidator('json', Schema.toStandardSchemaV1(AttachmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/attachment/:attachmentid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachmentid: Schema.String.annotate({ jsonSchemaExamples: ['vtexcommercestable'] }),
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
    '/api/catalog/pvt/attachments',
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
    '/api/catalog/pvt/brand',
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
    sValidator('json', Schema.toStandardSchemaV1(BrandCreateUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/brand/:brandId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ brandId: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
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
    '/api/catalog/pvt/brand/:brandId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ brandId: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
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
    sValidator('json', Schema.toStandardSchemaV1(BrandCreateUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/brand/:brandId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ brandId: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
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
    '/api/catalog/pvt/category',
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
    sValidator('json', Schema.toStandardSchemaV1(CreateCategoryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/category/:categoryId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [9289] }),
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
    '/api/catalog/pvt/category/:categoryId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [9289] }),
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
          ActiveStoreFrontLink: Schema.Boolean.annotate({
            description: 'If true, the Category link becomes active in store.',
            jsonSchemaExamples: [true],
          }),
          AdWordsRemarketingCode: Schema.String.annotate({
            description: 'This is a legacy field. Do not take this information into consideration.',
            jsonSchemaExamples: ['Sale'],
            jsonSchemaDeprecated: true,
          }),
          Description: Schema.String.annotate({
            description: 'Text used in meta description tag for Category page.',
            jsonSchemaExamples: [
              'Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.',
            ],
          }),
          FatherCategoryId: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'ID of the parent category, apply in case of category and subcategory.',
            jsonSchemaExamples: [2],
          }),
          GlobalCategoryId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Google Global Category ID.',
            jsonSchemaExamples: [222],
          }),
          IsActive: Schema.Boolean.annotate({
            description: 'If true, the Category page becomes available in store.',
            jsonSchemaExamples: [true],
          }),
          Keywords: Schema.String.annotate({
            description: 'Substitute words for the Category.',
            jsonSchemaExamples: ['Kitchen, Laundry, Appliances'],
          }),
          LomadeeCampaignCode: Schema.String.annotate({
            description: 'This is a legacy field. Do not take this information into consideration.',
            jsonSchemaExamples: ['Sale'],
            jsonSchemaDeprecated: true,
          }),
          Name: Schema.String.annotate({
            description: 'Category name.',
            jsonSchemaExamples: ['Home Appliances'],
          }),
          Score: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Score for search sorting order.',
            jsonSchemaExamples: [3],
          }),
          ShowBrandFilter: Schema.Boolean.annotate({
            description: 'If true, the Category page displays a Brand filter.',
            jsonSchemaExamples: [true],
          }),
          ShowInStoreFront: Schema.Boolean.annotate({
            description: 'If true, the Category is shown in the top and side menu.',
            jsonSchemaExamples: [true],
          }),
          StockKeepingUnitSelectionMode: Schema.String.annotate({
            description: 'Defines how the SKU will be exhibited',
            jsonSchemaExamples: ['SPECIFICATION'],
          }),
          Title: Schema.String.annotate({
            description: 'Text used in title tag for Category page.',
            jsonSchemaExamples: ['Home Appliances'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/collection',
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
          DateFrom: Schema.String.annotate({
            description: 'Initial value date for the Collection.',
            jsonSchemaExamples: ['2017-09-27T10:47:00'],
          }),
          DateTo: Schema.String.annotate({
            description: 'Final value date for the Collection.',
            jsonSchemaExamples: ['2017-09-27T10:47:00'],
          }),
          Highlight: Schema.Boolean.annotate({
            description: 'Defines if the Collection is highlighted or not.',
            jsonSchemaExamples: [false],
          }),
          Name: Schema.String.annotate({
            description: 'Collection Name.',
            jsonSchemaExamples: ['Test'],
          }),
          Searchable: Schema.Boolean.annotate({
            description: 'Defines if the Collection is searchable or not.',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/collection/',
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
        Schema.StructWithRest(
          Schema.Struct({
            DateFrom: Schema.String.annotate({
              description:
                'Collection start date and time. If a future date and time are set, the collection will have a scheduled status.',
              jsonSchemaExamples: ['2020-11-26T15:23:00'],
            }),
            DateTo: Schema.String.annotate({
              description: 'Collection end date and time.',
              jsonSchemaExamples: ['2069-11-26T15:23:00'],
            }),
            Description: Schema.String.annotate({
              description:
                "Collection's description for internal use, with the collection's details. It will not be used for search engines.",
              jsonSchemaExamples: ['HomeHalloween'],
            }),
            Highlight: Schema.Boolean.annotate({
              description:
                'Option if you want the collection to highlight specific products using a tag.',
              jsonSchemaExamples: [false],
            }),
            Name: Schema.String.annotate({
              description: "Collection's Name.",
              jsonSchemaExamples: ['Halloween costumes'],
            }),
            Searchable: Schema.Boolean.annotate({
              description: 'Option making the collection searchable in the store.',
              jsonSchemaExamples: [false],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) => ['TotalProducts', 'Type'].every((key) => key in input)),
          )
          .annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/collection/inactive',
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
    '/api/catalog/pvt/collection/stockkeepingunit/importfileexample',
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
    '/api/catalog/pvt/collection/:collectionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [151] }),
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
    '/api/catalog/pvt/collection/:collectionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [151] }),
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
          DateFrom: Schema.String.annotate({
            description: 'Initial value date for the Collection.',
            jsonSchemaExamples: ['2017-09-27T10:47:00'],
          }),
          DateTo: Schema.String.annotate({
            description: 'Final value date for the Collection.',
            jsonSchemaExamples: ['2017-09-27T10:47:00'],
          }),
          Highlight: Schema.Boolean.annotate({
            description: 'Defines if the Collection is highlighted or not',
            jsonSchemaExamples: [false],
          }),
          Name: Schema.String.annotate({
            description: 'Collection Name.',
            jsonSchemaExamples: ['Test'],
          }),
          Searchable: Schema.Boolean.annotate({
            description: 'Defines if the Collection is searchable or not.',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/collection/:collectionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [151] }),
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
    '/api/catalog/pvt/collection/:collectionId/position',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [151] }),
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
          position: Schema.Number.check(Schema.isInt()).annotate({
            description: 'SKU position.',
            jsonSchemaExamples: [1],
          }),
          skuId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'SKU ID.',
            jsonSchemaExamples: [1],
          }),
          subCollectionId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Subcollection ID.',
            jsonSchemaExamples: [17],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/collection/:collectionId/products',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              .annotate({ jsonSchemaExamples: [2] }),
          ),
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              .annotate({ jsonSchemaExamples: [15] }),
          ),
          Filter: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Pre launch'] }),
          ),
          Active: Schema.optionalKey(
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
          Visible: Schema.optionalKey(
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
          CategoryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              .annotate({ jsonSchemaExamples: [12] }),
          ),
          BrandId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              .annotate({ jsonSchemaExamples: [3] }),
          ),
          SupplierId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
          SalesChannelId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
          ReleaseFrom: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2069-11-26T15:23:00'] }),
          ),
          ReleaseTo: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2069-11-26T15:23:00'] }),
          ),
          SpecificationProduct: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['M'] }),
          ),
          SpecificationFieldId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              .annotate({ jsonSchemaExamples: [40] }),
          ),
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
    '/api/catalog/pvt/collection/:collectionId/stockkeepingunit/importexclude',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('multipart/form-data')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'XLS file with information about products to be added to a Collection. The file must be an imported template from [Import Collection file example](https://developers.vtex.com/vtex-developer-docs/reference/get-importfileexample) endpoint.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/collection/:collectionId/stockkeepingunit/importinsert',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('multipart/form-data')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'XLS file with information about products to be added to a Collection. The file must be an imported template from [Import Collection file example](https://developers.vtex.com/vtex-developer-docs/reference/get-importfileexample) endpoint.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/collection/:collectionId/subcollection',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [151] }),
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
    '/api/catalog/pvt/product',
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
          AdWordsRemarketingCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This is a legacy field. Do not take this information into consideration.',
              jsonSchemaDeprecated: true,
            }),
          ),
          BrandId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'ID of an existing Brand that will be associated with this product. It is mandatory to use either this field or the `BrandName` field.',
              jsonSchemaExamples: [12121219],
            }),
          ),
          BrandName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the brand that will be associated with this product. It is mandatory to use either this field or the `BrandId` field. If you wish to create a new brand, that is, in case the brand does not exist yet, use this field instead of `BrandId`.',
              jsonSchemaExamples: ['Sample Brand'],
            }),
          ),
          CategoryId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'ID of an existing Category that will be associated with this product. It is mandatory to use either this field or the `CategoryPath` field.',
              jsonSchemaExamples: [2000090],
            }),
          ),
          CategoryPath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Path of categories associated with this product, from the highest level of category to the lowest level, separated by `/`. It is mandatory to use either this field or the `CategoryId` field.',
              jsonSchemaExamples: ['Mens/Clothing/T-Shirts'],
            }),
          ),
          Description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Product description.',
              jsonSchemaExamples: [
                "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
              ],
            }),
          ),
          DescriptionShort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
              jsonSchemaExamples: ['The Nike Zoom Stefan Janoski is made with a premium leather.'],
            }),
          ),
          Id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Product’s unique numerical identifier. If not informed, it will be automatically generated by VTEX.',
              jsonSchemaExamples: [42],
            }),
          ),
          IsActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Activate (`true`) or inactivate (`false`) product.',
              jsonSchemaExamples: [true],
            }),
          ),
          IsVisible: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
              jsonSchemaExamples: [true],
            }),
          ),
          KeyWords: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
              jsonSchemaExamples: ['Zoom,Stefan,Janoski'],
            }),
          ),
          LinkId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
              jsonSchemaExamples: ['stefan-janoski-canvas-varsity-red'],
            }),
          ),
          LomadeeCampaignCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This is a legacy field. Do not take this information into consideration.',
              jsonSchemaDeprecated: true,
            }),
          ),
          MetaTagDescription: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
              jsonSchemaExamples: [
                "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
              ],
            }),
          ),
          Name: Schema.String.annotate({
            description: "Product's name. Limited to 150 characters.",
            jsonSchemaExamples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'],
          }),
          RefId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Product Reference Code.',
              jsonSchemaExamples: ['sr_1_90'],
            }),
          ),
          ReleaseDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
              jsonSchemaExamples: ['2019-01-01T00:00:00'],
            }),
          ),
          Score: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Value used to set the priority on the search result page.',
              jsonSchemaExamples: [1],
            }),
          ),
          ShowWithoutStock: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
              jsonSchemaExamples: [true],
            }),
          ),
          SupplierId: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaDeprecated: true,
            }),
          ),
          TaxCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Product tax code, used for tax calculation.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
              jsonSchemaExamples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/product/:productId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String }))),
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
    '/api/catalog/pvt/product/:productId',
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
          AdWordsRemarketingCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This is a legacy field. Do not take this information into consideration.',
              jsonSchemaDeprecated: true,
            }),
          ),
          BrandId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Brand ID associated with this product.',
            jsonSchemaExamples: [12121219],
          }),
          CategoryId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Category ID associated with this product.',
            jsonSchemaExamples: [2000090],
          }),
          DepartmentId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: "Department ID according to the product's category.",
              jsonSchemaExamples: [2000089],
            }),
          ),
          Description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Product description.',
              jsonSchemaExamples: [
                "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
              ],
            }),
          ),
          DescriptionShort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
              jsonSchemaExamples: ['The Nike Zoom Stefan Janoski is made with a premium leather.'],
            }),
          ),
          IsActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Activate (`true`) or inactivate (`false`) product.',
              jsonSchemaExamples: [true],
            }),
          ),
          IsVisible: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
              jsonSchemaExamples: [true],
            }),
          ),
          KeyWords: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
              jsonSchemaExamples: ['Zoom,Stefan,Janoski'],
            }),
          ),
          LinkId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
              jsonSchemaExamples: ['stefan-janoski-canvas-varsity-red'],
            }),
          ),
          LomadeeCampaignCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This is a legacy field. Do not take this information into consideration.',
              jsonSchemaDeprecated: true,
            }),
          ),
          MetaTagDescription: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
              jsonSchemaExamples: [
                "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
              ],
            }),
          ),
          Name: Schema.String.annotate({
            description: "Product's name. Limited to 150 characters.",
            jsonSchemaExamples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'],
          }),
          RefId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Product Reference Code.',
              jsonSchemaExamples: ['sr_1_90'],
            }),
          ),
          ReleaseDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
              jsonSchemaExamples: ['2019-01-01T00:00:00'],
            }),
          ),
          Score: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Value used to set the priority on the search result page.',
              jsonSchemaExamples: [1],
            }),
          ),
          ShowWithoutStock: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
              jsonSchemaExamples: [true],
            }),
          ),
          SupplierId: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaDeprecated: true,
            }),
          ),
          TaxCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Product tax code, used for tax calculation.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
              jsonSchemaExamples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/product/:productId/salespolicy',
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
    '/api/catalog/pvt/product/:productId/salespolicy/:tradepolicyId',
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
          tradepolicyId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/product/:productId/salespolicy/:tradepolicyId',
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
          tradepolicyId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/product/:productId/similarcategory/',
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
    '/api/catalog/pvt/product/:productId/similarcategory/:categoryId',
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
          categoryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/product/:productId/similarcategory/:categoryId',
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
          categoryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/product/:productId/specification',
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
    '/api/catalog/pvt/product/:productId/specification',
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
          FieldId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Specification ID.',
            jsonSchemaExamples: [19],
          }),
          FieldValueId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Specification Value ID. Mandatory for `FieldTypeId` `5`, `6` and `7`. Must not be used for any other field types',
              jsonSchemaExamples: [12],
            }),
          ),
          Text: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
              jsonSchemaExamples: ['Metal'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/product/:productId/specification',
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
    '/api/catalog/pvt/product/:productId/specification/:specificationId',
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
          specificationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [7] }),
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
    '/api/catalog/pvt/product/:productId/specificationvalue',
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
          FieldName: Schema.String.annotate({
            description: 'Specification name.',
            jsonSchemaExamples: ['Material'],
          }),
          FieldValues: Schema.Array(
            Schema.String.annotate({
              description: 'Specification value.',
              jsonSchemaExamples: ['Cotton'],
            }),
          ).annotate({
            description: 'Array of specification values.',
            jsonSchemaExamples: [['Cotton', 'Polyester']],
          }),
          GroupName: Schema.String.annotate({
            description: 'Group name.',
            jsonSchemaExamples: ['Composition'],
          }),
          RootLevelSpecification: Schema.Boolean.annotate({
            description: 'Root level specification.',
            jsonSchemaExamples: [true],
          }),
        }).annotate({
          description: '',
          jsonSchemaExamples: [
            {
              FieldName: 'Material',
              FieldValues: ['Cotton', 'Polyester'],
              GroupName: 'Composition',
              RootLevelSpecification: true,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skuattachment',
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
          AttachmentId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Attachment ID.',
            jsonSchemaExamples: [1],
          }),
          SkuId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Unique identifier of an SKU.',
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuattachment',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          attachmentId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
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
  .delete(
    '/api/catalog/pvt/skuattachment/:skuAttachmentAssociationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuAttachmentAssociationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/skucomplement',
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
          ComplementTypeId: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
            jsonSchemaExamples: [1],
          }),
          ParentSkuId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the Parent SKU, where the Complement is inserted.',
            jsonSchemaExamples: [1],
          }),
          SkuId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the SKU which will be inserted as a Complement in the Parent SKU.',
            jsonSchemaExamples: [1],
          }),
        }).annotate({ jsonSchemaExamples: [{ ComplementTypeId: 2, ParentSkuId: 1, SkuId: 2 }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/skucomplement/:skuComplementId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuComplementId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/skucomplement/:skuComplementId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuComplementId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/skuservice',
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
            description: 'Defines if the SKU Service is active or not.',
            jsonSchemaExamples: [true],
          }),
          Name: Schema.String.annotate({
            description: 'SKU Service Name. Maximum of 50 characters.',
            jsonSchemaExamples: ['Engraving'],
          }),
          SkuId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'SKU ID.',
            jsonSchemaExamples: [1],
          }),
          SkuServiceTypeId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'SKU Service Type ID.',
            jsonSchemaExamples: [1],
          }),
          SkuServiceValueId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'SKU Service Value ID.',
            jsonSchemaExamples: [1],
          }),
          Text: Schema.String.annotate({
            description: 'Internal description of the SKU Service. Maximum of 100 characters.',
            jsonSchemaExamples: ['Name engraving additional service.'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/skuservice/:skuServiceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuServiceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [5] }),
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
    '/api/catalog/pvt/skuservice/:skuServiceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuServiceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [5] }),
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
          IsActive: Schema.Boolean.annotate({
            description: 'Defines if the SKU Service is active or not.',
            jsonSchemaExamples: [true],
          }),
          Name: Schema.String.annotate({
            description: 'SKU Service Name. Maximum of 50 characters.',
            jsonSchemaExamples: ['Test name'],
          }),
          SkuId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'SKU ID.',
            jsonSchemaExamples: [1],
          }),
          SkuServiceTypeId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'SKU Service Type ID.',
            jsonSchemaExamples: [2],
          }),
          SkuServiceValueId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'SKU Service Value ID.',
            jsonSchemaExamples: [1],
          }),
          Text: Schema.String.annotate({
            description: 'Internal description for the SKU Service. Maximum of 100 characters.',
            jsonSchemaExamples: ['Text'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservice/:skuServiceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuServiceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/skuservicetype',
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
    sValidator('json', Schema.toStandardSchemaV1(SKUServiceTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/skuservicetype/:skuServiceTypeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuServiceTypeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/skuservicetype/:skuServiceTypeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuServiceTypeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SKUServiceTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservicetype/:skuServiceTypeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuServiceTypeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/skuservicetypeattachment',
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
          AttachmentId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Attachment ID.',
            jsonSchemaExamples: [1],
          }),
          SkuServiceTypeId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'An explanation about the purpose of this instance.',
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservicetypeattachment',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachmentId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
          skuServiceTypeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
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
  .delete(
    '/api/catalog/pvt/skuservicetypeattachment/:skuServiceTypeAttachmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuServiceTypeAttachmentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/skuservicevalue',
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
    sValidator('json', Schema.toStandardSchemaV1(SKUServiceValueRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/skuservicevalue/:skuServiceValueId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuServiceValueId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/skuservicevalue/:skuServiceValueId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuServiceValueId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SKUServiceValueRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservicevalue/:skuServiceValueId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuServiceValueId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/specification',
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
          CategoryId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Category ID associated with this specification.',
              jsonSchemaExamples: [1],
            }),
          ),
          DefaultValue: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Specification default value.',
              jsonSchemaExamples: ['Cotton'],
            }),
          ),
          Description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Composition of the product.'],
              jsonSchemaDeprecated: true,
            }),
          ),
          FieldGroupId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the group of specifications that contains the new specification.',
            jsonSchemaExamples: [22],
          }),
          FieldTypeId: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
            jsonSchemaExamples: [1],
          }),
          IsActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable (`true`) or disable (`false`) specification.',
              jsonSchemaExamples: [true],
            }),
          ),
          IsFilter: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
              jsonSchemaExamples: [false],
            }),
          ),
          IsOnProductDetails: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
              jsonSchemaExamples: [true],
            }),
          ),
          IsRequired: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Makes the specification mandatory (`true`) or optional (`false`).',
              jsonSchemaExamples: [false],
            }),
          ),
          IsSideMenuLinkActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
              jsonSchemaExamples: [false],
            }),
          ),
          IsStockKeepingUnit: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
              jsonSchemaExamples: [false],
            }),
          ),
          IsTopMenuLinkActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
              jsonSchemaExamples: [false],
            }),
          ),
          IsWizard: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaDeprecated: true }),
          ),
          Name: Schema.String.annotate({
            description: 'Specification name.',
            jsonSchemaExamples: ['Material'],
          }),
          Position: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
              jsonSchemaExamples: [1],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/specification/nonstructured',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/specification/nonstructured',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/specification/nonstructured/:Id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [1010] }),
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
  .delete(
    '/api/catalog/pvt/specification/nonstructured/:Id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/specification/:specificationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          specificationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/specification/:specificationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          specificationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [88] }),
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
          CategoryId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Specification Category ID.',
            jsonSchemaExamples: [0],
          }),
          DefaultValue: Schema.String.annotate({
            description: 'Specification Default Value.',
            jsonSchemaExamples: ['Leather'],
          }),
          Description: Schema.String.annotate({
            description: 'Specification Description.',
            jsonSchemaExamples: ['Composition of the product.'],
          }),
          FieldGroupId: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Numerical ID of the Group of Specifications that contains the new Specification.',
            jsonSchemaExamples: [0],
          }),
          FieldTypeId: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Field Type can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
            jsonSchemaExamples: [1],
          }),
          IsActive: Schema.Boolean.annotate({
            description: 'Defines if the Specification is active or not.',
            jsonSchemaExamples: [false],
          }),
          IsFilter: Schema.Boolean.annotate({
            description: 'Defines if the Specification can be used as a Filter.',
            jsonSchemaExamples: [false],
          }),
          IsOnProductDetails: Schema.Boolean.annotate({
            description:
              'Defines if the Specification will be  shown on the Product screen in the specification area.',
            jsonSchemaExamples: [false],
          }),
          IsRequired: Schema.Boolean.annotate({
            description: 'Defines if the Specification is required or not.',
            jsonSchemaExamples: [false],
          }),
          IsSideMenuLinkActive: Schema.Boolean.annotate({
            description: 'Defines if the Specification is shown in the side menu.',
            jsonSchemaExamples: [false],
          }),
          IsStockKeepingUnit: Schema.Boolean.annotate({
            description: 'Defines if the Specification is applied to a specific SKU.',
            jsonSchemaExamples: [false],
          }),
          IsTopMenuLinkActive: Schema.Boolean.annotate({
            description: 'Defines if the Specification is shown in the main menu of the site.',
            jsonSchemaExamples: [false],
          }),
          IsWizard: Schema.Boolean.annotate({
            description: 'Deprecated',
            jsonSchemaExamples: [false],
            jsonSchemaDeprecated: true,
          }),
          Name: Schema.String.annotate({
            description: 'Specification Name.',
            jsonSchemaExamples: ['Material'],
          }),
          Position: Schema.Number.check(Schema.isInt()).annotate({
            description:
              "The current Specification's position in comparison to the other Specifications.",
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/specificationgroup',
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
    sValidator('json', Schema.toStandardSchemaV1(SpecificationGroupInsertRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/specificationgroup/:groupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          CategoryId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Category ID where the Specification Group is contained.',
            jsonSchemaExamples: [1],
          }),
          Id: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Specification Group ID.',
            jsonSchemaExamples: [24],
          }),
          Name: Schema.String.annotate({
            description: 'Specification Group Name.',
            jsonSchemaExamples: ['Sizes'],
          }),
          Position: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Specification Group Position.',
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/specificationvalue',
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
          FieldId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Specification ID associated with this specification value.',
            jsonSchemaExamples: [193],
          }),
          IsActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable (`true`) or disable (`false`) specification value.',
              jsonSchemaExamples: [true],
            }),
          ),
          Name: Schema.String.annotate({
            description: 'Specification Value name.',
            jsonSchemaExamples: ['Metal'],
          }),
          Position: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
              jsonSchemaExamples: [1],
            }),
          ),
          Text: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Specification Value Text.',
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/specificationvalue/:specificationValueId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          specificationValueId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [143] }),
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
    '/api/catalog/pvt/specificationvalue/:specificationValueId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          specificationValueId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          FieldId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Specification ID associated with this specification value.',
            jsonSchemaExamples: [193],
          }),
          IsActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable (`true`) or disable (`false`) specification value.',
              jsonSchemaExamples: [true],
            }),
          ),
          Name: Schema.String.annotate({
            description: 'Specification Value name.',
            jsonSchemaExamples: ['Metal'],
          }),
          Position: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
              jsonSchemaExamples: [1],
            }),
          ),
          Text: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Specification Value Text.',
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ refId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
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
    '/api/catalog/pvt/stockkeepingunit',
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
          ActivateIfPossible: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
              jsonSchemaExamples: [true],
            }),
          ),
          CommercialConditionId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
              jsonSchemaExamples: [1],
            }),
          ),
          CreationDate: Schema.optionalKey(
            Schema.String.annotate({
              description: "Date and time of the SKU's creation.",
              jsonSchemaExamples: ['2020-01-25T15:51:29.2614605'],
            }),
          ),
          CubicWeight: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
              jsonSchemaExamples: [0.1667],
            }),
          ),
          Ean: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'EAN code. Required only if `RefId` is not informed, but can be used alongside `RefId` as well.',
              jsonSchemaExamples: ['8949461894984'],
            }),
          ),
          EstimatedDateArrival: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
              jsonSchemaExamples: [null],
            }),
          ),
          Height: Schema.optionalKey(
            Schema.Number.annotate({ description: 'SKU real height.', jsonSchemaExamples: [1] }),
          ),
          Id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'SKU unique identifier. If not informed, it will be automatically generated by VTEX.',
              jsonSchemaExamples: [1],
            }),
          ),
          IsActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Shows if the SKU is active (`true`) or not (`false`).',
              jsonSchemaExamples: [false],
            }),
          ),
          IsKit: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
              jsonSchemaExamples: [false],
            }),
          ),
          KitItensSellApart: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Defines if Kit components can be sold apart.',
              jsonSchemaExamples: [false],
            }),
          ),
          Length: Schema.optionalKey(
            Schema.Number.annotate({ description: 'SKU real length.', jsonSchemaExamples: [1] }),
          ),
          ManufacturerCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          MeasurementUnit: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
              jsonSchemaExamples: ['un'],
            }),
          ),
          ModalType: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
              jsonSchemaExamples: [null],
            }),
          ),
          Name: Schema.String.annotate({
            description:
              'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
            jsonSchemaExamples: ['Size 10'],
          }),
          PackagedHeight: Schema.Number.annotate({
            description: 'Height used for shipping calculation.',
            jsonSchemaExamples: [10],
          }),
          PackagedLength: Schema.Number.annotate({
            description: 'Length used for shipping calculation.',
            jsonSchemaExamples: [10],
          }),
          PackagedWeightKg: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
            jsonSchemaExamples: [10],
          }),
          PackagedWidth: Schema.Number.annotate({
            description: 'Width used for shipping calculation.',
            jsonSchemaExamples: [10],
          }),
          ProductId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the Product associated with this SKU.',
            jsonSchemaExamples: [42],
          }),
          RefId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Reference code used internally for organizational purposes. Must be unique. Required only if `Ean` is not informed, but can be used alongside `Ean` as well.',
              jsonSchemaExamples: ['B096QW8Y8Z'],
            }),
          ),
          RewardValue: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
              jsonSchemaExamples: [1],
            }),
          ),
          UnitMultiplier: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
              jsonSchemaExamples: [2],
            }),
          ),
          Videos: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'URL',
                jsonSchemaExamples: ['https://www.youtube.com/'],
              }),
            ).annotate({
              description: 'Videos URLs',
              jsonSchemaExamples: [['https://www.youtube.com/']],
            }),
          ),
          WeightKg: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
              jsonSchemaExamples: [1],
            }),
          ),
          Width: Schema.optionalKey(
            Schema.Number.annotate({ description: 'SKU real width.', jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/copy/:skuIdfrom/:skuIdto/file/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuIdfrom: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          skuIdto: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [2] }),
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
  .delete(
    '/api/catalog/pvt/stockkeepingunit/disassociate/:skuId/file/:skuFileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          skuFileId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [32] }),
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
    '/api/catalog/pvt/stockkeepingunit/:skuId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/stockkeepingunit/:skuId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ActivateIfPossible: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
              jsonSchemaExamples: [false],
            }),
          ),
          CommercialConditionId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
              jsonSchemaExamples: [1],
            }),
          ),
          CreationDate: Schema.optionalKey(
            Schema.String.annotate({
              description: "Date and time of the SKU's creation.",
              jsonSchemaExamples: ['2020-01-25T15:51:00'],
            }),
          ),
          CubicWeight: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
              jsonSchemaExamples: [0.1667],
            }),
          ),
          EstimatedDateArrival: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
              jsonSchemaExamples: [null],
            }),
          ),
          Height: Schema.optionalKey(
            Schema.Number.annotate({ description: 'SKU real height.', jsonSchemaExamples: [1] }),
          ),
          IsActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Shows if the SKU is active (`true`) or not (`false`).',
              jsonSchemaExamples: [false],
            }),
          ),
          IsKit: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
              jsonSchemaExamples: [false],
            }),
          ),
          KitItensSellApart: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Defines if Kit components can be sold apart.',
              jsonSchemaExamples: [false],
            }),
          ),
          Length: Schema.optionalKey(
            Schema.Number.annotate({ description: 'SKU real length.', jsonSchemaExamples: [1] }),
          ),
          ManufacturerCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          MeasurementUnit: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
              jsonSchemaExamples: ['un'],
            }),
          ),
          ModalType: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
              jsonSchemaExamples: [null],
            }),
          ),
          Name: Schema.String.annotate({
            description:
              'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
            jsonSchemaExamples: ['Size 10'],
          }),
          PackagedHeight: Schema.Number.annotate({
            description: 'Height used for shipping calculation.',
            jsonSchemaExamples: [10],
          }),
          PackagedLength: Schema.Number.annotate({
            description: 'Length used for shipping calculation.',
            jsonSchemaExamples: [10],
          }),
          PackagedWeightKg: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
            jsonSchemaExamples: [10],
          }),
          PackagedWidth: Schema.Number.annotate({
            description: 'Width used for shipping calculation.',
            jsonSchemaExamples: [10],
          }),
          ProductId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the Product associated with this SKU.',
            jsonSchemaExamples: [42],
          }),
          RefId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
              jsonSchemaExamples: ['B096QW8Y8Z'],
            }),
          ),
          RewardValue: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
              jsonSchemaExamples: [1],
            }),
          ),
          UnitMultiplier: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
              jsonSchemaExamples: [2],
            }),
          ),
          Videos: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'URL',
                jsonSchemaExamples: ['https://www.youtube.com/'],
              }),
            ).annotate({
              description: 'Videos URLs',
              jsonSchemaExamples: [['https://www.youtube.com/']],
            }),
          ),
          WeightKg: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
              jsonSchemaExamples: [1],
            }),
          ),
          Width: Schema.optionalKey(
            Schema.Number.annotate({ description: 'SKU real width.', jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/stockkeepingunit/:skuId/complement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/stockkeepingunit/:skuId/complement/:complementTypeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          complementTypeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean/:ean',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ean: Schema.String.annotate({ jsonSchemaExamples: ['1234567'] }),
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
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean/:ean',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ean: Schema.String.annotate({ jsonSchemaExamples: ['ABC123'] }),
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
    '/api/catalog/pvt/stockkeepingunit/:skuId/file',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/stockkeepingunit/:skuId/file',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [123456] }),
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
    sValidator('json', Schema.toStandardSchemaV1(SKUFileURLSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/stockkeepingunit/:skuId/file/:skuFileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [123456] }),
          skuFileId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [517] }),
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
    sValidator('json', Schema.toStandardSchemaV1(SKUFileURLSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file/:skuFileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          skuFileId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [21] }),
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
          FieldId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Specification unique identifier. This field cannot be updated.',
            jsonSchemaExamples: [32],
          }),
          FieldValueId: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Specification value unique identifier. This field can only be updated with other values of the same `FieldId`.',
            jsonSchemaExamples: [131],
          }),
          Id: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Specification and SKU association unique identifier. This field cannot be updated.',
            jsonSchemaExamples: [65],
          }),
          SkuId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'SKU unique identifier. This field cannot be updated.',
              jsonSchemaExamples: [21],
            }),
          ),
          Text: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specification Value Name. This field is automatically updated if the `FieldValue` is updated. Otherwise, the value cannot be modified.',
              jsonSchemaExamples: ['Red'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [1234568387] }),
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
          FieldId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Specification ID.',
            jsonSchemaExamples: [13],
          }),
          FieldValueId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Specification Value ID. Required only for `FieldTypeId` as `5`, `6` and `7`.',
              jsonSchemaExamples: [101],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification/:specificationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          specificationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/stockkeepingunit/:skuId/specificationvalue',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          FieldName: Schema.String.annotate({
            description: 'Specification name.',
            jsonSchemaExamples: ['Material'],
          }),
          FieldValues: Schema.Array(
            Schema.String.annotate({
              description: 'Specification value.',
              jsonSchemaExamples: ['M'],
            }),
          ).annotate({
            description:
              'Array of specification values. SKU Specifications must contain only one value.',
            jsonSchemaExamples: [['M']],
          }),
          GroupName: Schema.String.annotate({
            description: 'Group name.',
            jsonSchemaExamples: ['Composition'],
          }),
          RootLevelSpecification: Schema.Boolean.annotate({
            description: 'Root level specification.',
            jsonSchemaExamples: [true],
          }),
        }).annotate({
          description: '',
          jsonSchemaExamples: [
            {
              FieldName: 'Size',
              FieldValues: ['M'],
              GroupName: 'Sizes',
              RootLevelSpecification: true,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunitkit',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          parentSkuId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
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
    '/api/catalog/pvt/stockkeepingunitkit',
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
          Quantity: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Component quantity.',
            jsonSchemaExamples: [3],
          }),
          StockKeepingUnitId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Component SKU ID.',
            jsonSchemaExamples: [31018374],
          }),
          StockKeepingUnitParent: Schema.Number.check(Schema.isInt()).annotate({
            description: 'SKU ID of the SKU Kit.',
            jsonSchemaExamples: [31018373],
          }),
          UnitPrice: Schema.Number.annotate({
            description: 'Component price per unit.',
            jsonSchemaExamples: [15.5],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunitkit',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          parentSkuId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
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
    '/api/catalog/pvt/stockkeepingunitkit/:kitId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kitId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/stockkeepingunitkit/:kitId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kitId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/subcollection',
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
          CollectionId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'SubCollection ID.',
            jsonSchemaExamples: [17],
          }),
          Name: Schema.String.annotate({
            description: 'SubCollection Name.',
            jsonSchemaExamples: ['group 1'],
          }),
          PreSale: Schema.Boolean.annotate({
            description: 'Defines PreSale date.',
            jsonSchemaExamples: [false],
          }),
          Release: Schema.Boolean.annotate({
            description: 'Defines Release date.',
            jsonSchemaExamples: [false],
          }),
          Type: Schema.String.annotate({
            description:
              'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
            jsonSchemaExamples: ['Inclusive'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/subcollection/:subCollectionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subCollectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [17] }),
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
    '/api/catalog/pvt/subcollection/:subCollectionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subCollectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [17] }),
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
          CollectionId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Collection ID.',
            jsonSchemaExamples: [17],
          }),
          Name: Schema.String.annotate({
            description: 'Subcollection Name.',
            jsonSchemaExamples: ['group 1'],
          }),
          PreSale: Schema.Boolean.annotate({
            description: 'Defines PreSale date.',
            jsonSchemaExamples: [false],
          }),
          Release: Schema.Boolean.annotate({
            description: 'Defines Release date.',
            jsonSchemaExamples: [false],
          }),
          Type: Schema.String.annotate({
            description:
              'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
            jsonSchemaExamples: ['Inclusive'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subCollectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/subcollection/:subCollectionId/brand',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subCollectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          BrandId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Unique identifier of a Brand.',
            jsonSchemaExamples: [2000000],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId/brand/:brandId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subCollectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          brandId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/subcollection/:subCollectionId/brand/:categoryId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subCollectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          categoryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/subcollection/:subCollectionId/category',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subCollectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          CategoryId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Unique identifier of a Category.',
            jsonSchemaExamples: [0],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/subcollection/:subCollectionId/stockkeepingunit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subCollectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          SkuId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Unique identifier of an SKU.',
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId/stockkeepingunit/:skuId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subCollectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog/pvt/supplier',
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
    sValidator('json', Schema.toStandardSchemaV1(SupplierRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/supplier/:supplierId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          supplierId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SupplierRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/supplier/:supplierId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          supplierId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog_system/pub/category/tree/:categoryLevels',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ categoryLevels: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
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
    '/api/catalog_system/pub/products/variations/:productId',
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
    '/api/catalog_system/pub/saleschannel/:salesChannelId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ salesChannelId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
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
    '/api/catalog_system/pub/sku/stockkeepingunitidsbyrefids',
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
        Schema.Array(
          Schema.String.annotate({ description: 'SKU Reference ID.', jsonSchemaExamples: ['799'] }),
        ).annotate({
          description:
            "Array with SKU reference IDs from which you need to retrieve the related SKU IDs. Don't repeat values in the array, or the API will return an error 500.",
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/specification/field/listByCategoryId/:categoryId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog_system/pub/specification/field/listTreeByCategoryId/:categoryId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog_system/pub/specification/fieldGet/:fieldId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [88] }),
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
    '/api/catalog_system/pub/specification/fieldvalue/:fieldId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [34] }),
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
    '/api/catalog_system/pub/specification/groupGet/:groupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['6'] }) }),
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
    '/api/catalog_system/pvt/brand/list',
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
    '/api/catalog_system/pvt/brand/pagedlist',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [5] }),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog_system/pvt/brand/:brandId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ brandId: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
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
    '/api/catalog_system/pvt/collection/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [2] }),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [15] }),
          orderByAsc: Schema.String.check(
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
    '/api/catalog_system/pvt/collection/search/:searchTerms',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ searchTerms: Schema.String.annotate({ jsonSchemaExamples: ['costume'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              .annotate({ jsonSchemaExamples: [2] }),
          ),
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              .annotate({ jsonSchemaExamples: [15] }),
          ),
          orderByAsc: Schema.optionalKey(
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
    '/api/catalog_system/pvt/commercialcondition/list',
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
    '/api/catalog_system/pvt/commercialcondition/:commercialConditionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commercialConditionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog_system/pvt/products/GetIndexedInfo/:productId',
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
    '/api/catalog_system/pvt/products/GetProductAndSkuIds',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          _from: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          _to: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [10] }),
          ),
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
    '/api/catalog_system/pvt/products/productget/:productId',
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
    '/api/catalog_system/pvt/products/productgetbyrefid/:refId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ refId: Schema.String }))),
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
    '/api/catalog_system/pvt/products/:productId/specification',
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
    '/api/catalog_system/pvt/products/:productId/specification',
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
      Schema.toStandardSchemaV1(Schema.Array(GetorUpdateProductSpecificationSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/saleschannel/list',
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
    '/api/catalog_system/pvt/seller',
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
    sValidator('json', Schema.toStandardSchemaV1(UpdateSellerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/seller',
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
    sValidator('json', Schema.toStandardSchemaV1(CreateSellerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/seller/list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sc: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sellerType: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          isBetterScope: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [false] }),
          ),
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
    '/api/catalog_system/pvt/seller/:sellerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sellerId: Schema.String.annotate({ jsonSchemaExamples: ['pedrostore'] }) }),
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
    '/api/catalog_system/pvt/sellers/:sellerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sellerId: Schema.String.annotate({ jsonSchemaExamples: ['pedrostore'] }) }),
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
    '/api/catalog_system/pvt/sku/associateattachments',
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
          AttachmentNames: Schema.Array(
            Schema.String.annotate({
              description: 'Attachment Name.',
              jsonSchemaExamples: ['T-Shirt Customization'],
            }),
          ).annotate({
            description:
              'Array with all the names of the attachments that you need to associate to the SKU.',
          }),
          SkuId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Unique identifier of the SKU.',
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/complements/:parentSkuId/:type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parentSkuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/catalog_system/pvt/sku/stockkeepingunitByProductId/:productId',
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
    '/api/catalog_system/pvt/sku/stockkeepingunitbyalternateId/:alternateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternateId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [10] }),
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
    '/api/catalog_system/pvt/sku/stockkeepingunitbyean/:ean',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ean: Schema.String }))),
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
    '/api/catalog_system/pvt/sku/stockkeepingunitbyid/:skuId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [2001773] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sc: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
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
    '/api/catalog_system/pvt/sku/stockkeepingunitidbyrefid/:refId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ refId: Schema.String.annotate({ jsonSchemaExamples: ['0001'] }) }),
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
    '/api/catalog_system/pvt/sku/stockkeepingunitids',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          pagesize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [25] }),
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
    '/api/catalog_system/pvt/sku/stockkeepingunitidsbysaleschannel',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sc: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
          onlyAssigned: Schema.optionalKey(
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
    '/api/catalog_system/pvt/skuseller/changenotification/:sellerId/:sellerSkuId',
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
    '/api/catalog_system/pvt/skuseller/changenotification/:skuId',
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
    '/api/catalog_system/pvt/skuseller/remove/:sellerId/:sellerSkuId',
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
  .get(
    '/api/catalog_system/pvt/skuseller/:sellerId/:sellerSkuId',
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
    '/api/catalog_system/pvt/specification/field',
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
    sValidator('json', Schema.toStandardSchemaV1(SpecificationsInsertFieldUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/specification/field',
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
    sValidator('json', Schema.toStandardSchemaV1(SpecificationsInsertFieldRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog_system/pvt/specification/fieldValue',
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
    sValidator('json', Schema.toStandardSchemaV1(SpecificationsUpdateFieldValueRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/specification/fieldValue',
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
    sValidator('json', Schema.toStandardSchemaV1(SpecificationsInsertFieldValueRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/specification/fieldValue/:fieldValueId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ fieldValueId: Schema.String.annotate({ jsonSchemaExamples: ['143'] }) }),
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
    '/api/catalog_system/pvt/specification/groupbycategory/:categoryId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ categoryId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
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
