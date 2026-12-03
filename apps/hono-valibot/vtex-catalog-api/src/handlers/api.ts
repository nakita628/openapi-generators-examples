import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        listId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/addon/pvt/review/GetProductRate/:productId',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/attachment',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', AttachmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/attachment/:attachmentid',
    sValidator(
      'param',
      v.object({ attachmentid: v.pipe(v.string(), v.metadata({ examples: ['8'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/attachment/:attachmentid',
    sValidator(
      'param',
      v.object({
        attachmentid: v.pipe(v.string(), v.metadata({ examples: ['vtexcommercestable'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', AttachmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/attachment/:attachmentid',
    sValidator(
      'param',
      v.object({
        attachmentid: v.pipe(v.string(), v.metadata({ examples: ['vtexcommercestable'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/attachments',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/brand',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', BrandCreateUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/brand/:brandId',
    sValidator(
      'param',
      v.object({ brandId: v.pipe(v.string(), v.metadata({ examples: ['123'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/brand/:brandId',
    sValidator(
      'param',
      v.object({ brandId: v.pipe(v.string(), v.metadata({ examples: ['123'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', BrandCreateUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/brand/:brandId',
    sValidator(
      'param',
      v.object({ brandId: v.pipe(v.string(), v.metadata({ examples: ['123'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/category',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', CreateCategoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/category/:categoryId',
    sValidator(
      'param',
      v.object({
        categoryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [9289] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/category/:categoryId',
    sValidator(
      'param',
      v.object({
        categoryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [9289] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        ActiveStoreFrontLink: v.pipe(
          v.boolean(),
          v.description('If true, the Category link becomes active in store.'),
          v.metadata({ examples: [true] }),
        ),
        AdWordsRemarketingCode: v.pipe(
          v.string(),
          v.description('This is a legacy field. Do not take this information into consideration.'),
          v.metadata({ examples: ['Sale'], deprecated: true }),
        ),
        Description: v.pipe(
          v.string(),
          v.description('Text used in meta description tag for Category page.'),
          v.metadata({
            examples: [
              'Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.',
            ],
          }),
        ),
        FatherCategoryId: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('ID of the parent category, apply in case of category and subcategory.'),
          v.metadata({ examples: [2] }),
        ),
        GlobalCategoryId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Google Global Category ID.'),
          v.metadata({ examples: [222] }),
        ),
        IsActive: v.pipe(
          v.boolean(),
          v.description('If true, the Category page becomes available in store.'),
          v.metadata({ examples: [true] }),
        ),
        Keywords: v.pipe(
          v.string(),
          v.description('Substitute words for the Category.'),
          v.metadata({ examples: ['Kitchen, Laundry, Appliances'] }),
        ),
        LomadeeCampaignCode: v.pipe(
          v.string(),
          v.description('This is a legacy field. Do not take this information into consideration.'),
          v.metadata({ examples: ['Sale'], deprecated: true }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('Category name.'),
          v.metadata({ examples: ['Home Appliances'] }),
        ),
        Score: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Score for search sorting order.'),
          v.metadata({ examples: [3] }),
        ),
        ShowBrandFilter: v.pipe(
          v.boolean(),
          v.description('If true, the Category page displays a Brand filter.'),
          v.metadata({ examples: [true] }),
        ),
        ShowInStoreFront: v.pipe(
          v.boolean(),
          v.description('If true, the Category is shown in the top and side menu.'),
          v.metadata({ examples: [true] }),
        ),
        StockKeepingUnitSelectionMode: v.pipe(
          v.string(),
          v.description('Defines how the SKU will be exhibited'),
          v.metadata({ examples: ['SPECIFICATION'] }),
        ),
        Title: v.pipe(
          v.string(),
          v.description('Text used in title tag for Category page.'),
          v.metadata({ examples: ['Home Appliances'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/collection',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        DateFrom: v.pipe(
          v.string(),
          v.description('Initial value date for the Collection.'),
          v.metadata({ examples: ['2017-09-27T10:47:00'] }),
        ),
        DateTo: v.pipe(
          v.string(),
          v.description('Final value date for the Collection.'),
          v.metadata({ examples: ['2017-09-27T10:47:00'] }),
        ),
        Highlight: v.pipe(
          v.boolean(),
          v.description('Defines if the Collection is highlighted or not.'),
          v.metadata({ examples: [false] }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('Collection Name.'),
          v.metadata({ examples: ['Test'] }),
        ),
        Searchable: v.pipe(
          v.boolean(),
          v.description('Defines if the Collection is searchable or not.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/collection/',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.pipe(
          v.looseObject({
            DateFrom: v.pipe(
              v.string(),
              v.description(
                'Collection start date and time. If a future date and time are set, the collection will have a scheduled status.',
              ),
              v.metadata({ examples: ['2020-11-26T15:23:00'] }),
            ),
            DateTo: v.pipe(
              v.string(),
              v.description('Collection end date and time.'),
              v.metadata({ examples: ['2069-11-26T15:23:00'] }),
            ),
            Description: v.pipe(
              v.string(),
              v.description(
                "Collection's description for internal use, with the collection's details. It will not be used for search engines.",
              ),
              v.metadata({ examples: ['HomeHalloween'] }),
            ),
            Highlight: v.pipe(
              v.boolean(),
              v.description(
                'Option if you want the collection to highlight specific products using a tag.',
              ),
              v.metadata({ examples: [false] }),
            ),
            Name: v.pipe(
              v.string(),
              v.description("Collection's Name."),
              v.metadata({ examples: ['Halloween costumes'] }),
            ),
            Searchable: v.pipe(
              v.boolean(),
              v.description('Option making the collection searchable in the store.'),
              v.metadata({ examples: [false] }),
            ),
          }),
          v.check((input) => ['TotalProducts', 'Type'].every((key) => key in input)),
        ),
        v.description(''),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/collection/inactive',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/collection/stockkeepingunit/importfileexample',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/collection/:collectionId',
    sValidator(
      'param',
      v.object({
        collectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [151] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/collection/:collectionId',
    sValidator(
      'param',
      v.object({
        collectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [151] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        DateFrom: v.pipe(
          v.string(),
          v.description('Initial value date for the Collection.'),
          v.metadata({ examples: ['2017-09-27T10:47:00'] }),
        ),
        DateTo: v.pipe(
          v.string(),
          v.description('Final value date for the Collection.'),
          v.metadata({ examples: ['2017-09-27T10:47:00'] }),
        ),
        Highlight: v.pipe(
          v.boolean(),
          v.description('Defines if the Collection is highlighted or not'),
          v.metadata({ examples: [false] }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('Collection Name.'),
          v.metadata({ examples: ['Test'] }),
        ),
        Searchable: v.pipe(
          v.boolean(),
          v.description('Defines if the Collection is searchable or not.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/collection/:collectionId',
    sValidator(
      'param',
      v.object({
        collectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [151] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/collection/:collectionId/position',
    sValidator(
      'param',
      v.object({
        collectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [151] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        position: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('SKU position.'),
          v.metadata({ examples: [1] }),
        ),
        skuId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('SKU ID.'),
          v.metadata({ examples: [1] }),
        ),
        subCollectionId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Subcollection ID.'),
          v.metadata({ examples: [17] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/collection/:collectionId/products',
    sValidator(
      'param',
      v.object({
        collectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [2] }),
          ),
          pageSize: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [15] }),
          ),
          Filter: v.pipe(v.string(), v.metadata({ examples: ['Pre launch'] })),
          Active: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
          Visible: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
          CategoryId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [12] }),
          ),
          BrandId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [3] }),
          ),
          SupplierId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          SalesChannelId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          ReleaseFrom: v.pipe(v.string(), v.metadata({ examples: ['2069-11-26T15:23:00'] })),
          ReleaseTo: v.pipe(v.string(), v.metadata({ examples: ['2069-11-26T15:23:00'] })),
          SpecificationProduct: v.pipe(v.string(), v.metadata({ examples: ['M'] })),
          SpecificationFieldId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [40] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/collection/:collectionId/stockkeepingunit/importexclude',
    sValidator(
      'param',
      v.object({
        collectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'multipart/form-data'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          file: v.pipe(
            v.any(),
            v.description(
              'XLS file with information about products to be added to a Collection. The file must be an imported template from [Import Collection file example](https://developers.vtex.com/vtex-developer-docs/reference/get-importfileexample) endpoint.',
            ),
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
      v.object({
        collectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'multipart/form-data'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          file: v.pipe(
            v.any(),
            v.description(
              'XLS file with information about products to be added to a Collection. The file must be an imported template from [Import Collection file example](https://developers.vtex.com/vtex-developer-docs/reference/get-importfileexample) endpoint.',
            ),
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
      v.object({
        collectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [151] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/product',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        AdWordsRemarketingCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is a legacy field. Do not take this information into consideration.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        BrandId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'ID of an existing Brand that will be associated with this product. It is mandatory to use either this field or the `BrandName` field.',
            ),
            v.metadata({ examples: [12121219] }),
          ),
        ),
        BrandName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the brand that will be associated with this product. It is mandatory to use either this field or the `BrandId` field. If you wish to create a new brand, that is, in case the brand does not exist yet, use this field instead of `BrandId`.',
            ),
            v.metadata({ examples: ['Sample Brand'] }),
          ),
        ),
        CategoryId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'ID of an existing Category that will be associated with this product. It is mandatory to use either this field or the `CategoryPath` field.',
            ),
            v.metadata({ examples: [2000090] }),
          ),
        ),
        CategoryPath: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Path of categories associated with this product, from the highest level of category to the lowest level, separated by `/`. It is mandatory to use either this field or the `CategoryId` field.',
            ),
            v.metadata({ examples: ['Mens/Clothing/T-Shirts'] }),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.string(),
            v.description('Product description.'),
            v.metadata({
              examples: [
                "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
              ],
            }),
          ),
        ),
        DescriptionShort: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
            ),
            v.metadata({
              examples: ['The Nike Zoom Stefan Janoski is made with a premium leather.'],
            }),
          ),
        ),
        Id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Product’s unique numerical identifier. If not informed, it will be automatically generated by VTEX.',
            ),
            v.metadata({ examples: [42] }),
          ),
        ),
        IsActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Activate (`true`) or inactivate (`false`) product.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        IsVisible: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        KeyWords: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
            ),
            v.metadata({ examples: ['Zoom,Stefan,Janoski'] }),
          ),
        ),
        LinkId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
            ),
            v.metadata({ examples: ['stefan-janoski-canvas-varsity-red'] }),
          ),
        ),
        LomadeeCampaignCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is a legacy field. Do not take this information into consideration.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        MetaTagDescription: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
            ),
            v.metadata({
              examples: [
                "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
              ],
            }),
          ),
        ),
        Name: v.pipe(
          v.string(),
          v.description("Product's name. Limited to 150 characters."),
          v.metadata({ examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'] }),
        ),
        RefId: v.optional(
          v.pipe(
            v.string(),
            v.description('Product Reference Code.'),
            v.metadata({ examples: ['sr_1_90'] }),
          ),
        ),
        ReleaseDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
            ),
            v.metadata({ examples: ['2019-01-01T00:00:00'] }),
          ),
        ),
        Score: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Value used to set the priority on the search result page.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        ShowWithoutStock: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        SupplierId: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ deprecated: true })),
        ),
        TaxCode: v.optional(
          v.pipe(
            v.string(),
            v.description('Product tax code, used for tax calculation.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        Title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
            ),
            v.metadata({ examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/product/:productId',
    sValidator('param', v.object({ productId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/product/:productId',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        AdWordsRemarketingCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is a legacy field. Do not take this information into consideration.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        BrandId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Brand ID associated with this product.'),
          v.metadata({ examples: [12121219] }),
        ),
        CategoryId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Category ID associated with this product.'),
          v.metadata({ examples: [2000090] }),
        ),
        DepartmentId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description("Department ID according to the product's category."),
            v.metadata({ examples: [2000089] }),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.string(),
            v.description('Product description.'),
            v.metadata({
              examples: [
                "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
              ],
            }),
          ),
        ),
        DescriptionShort: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
            ),
            v.metadata({
              examples: ['The Nike Zoom Stefan Janoski is made with a premium leather.'],
            }),
          ),
        ),
        IsActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Activate (`true`) or inactivate (`false`) product.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        IsVisible: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        KeyWords: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
            ),
            v.metadata({ examples: ['Zoom,Stefan,Janoski'] }),
          ),
        ),
        LinkId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
            ),
            v.metadata({ examples: ['stefan-janoski-canvas-varsity-red'] }),
          ),
        ),
        LomadeeCampaignCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is a legacy field. Do not take this information into consideration.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        MetaTagDescription: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
            ),
            v.metadata({
              examples: [
                "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
              ],
            }),
          ),
        ),
        Name: v.pipe(
          v.string(),
          v.description("Product's name. Limited to 150 characters."),
          v.metadata({ examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'] }),
        ),
        RefId: v.optional(
          v.pipe(
            v.string(),
            v.description('Product Reference Code.'),
            v.metadata({ examples: ['sr_1_90'] }),
          ),
        ),
        ReleaseDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
            ),
            v.metadata({ examples: ['2019-01-01T00:00:00'] }),
          ),
        ),
        Score: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Value used to set the priority on the search result page.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        ShowWithoutStock: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        SupplierId: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ deprecated: true })),
        ),
        TaxCode: v.optional(
          v.pipe(
            v.string(),
            v.description('Product tax code, used for tax calculation.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        Title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
            ),
            v.metadata({ examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/product/:productId/salespolicy',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/product/:productId/salespolicy/:tradepolicyId',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        tradepolicyId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/product/:productId/salespolicy/:tradepolicyId',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        tradepolicyId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/product/:productId/similarcategory/',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/product/:productId/similarcategory/:categoryId',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        categoryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/product/:productId/similarcategory/:categoryId',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        categoryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/product/:productId/specification',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/product/:productId/specification',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        FieldId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Specification ID.'),
          v.metadata({ examples: [19] }),
        ),
        FieldValueId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Specification Value ID. Mandatory for `FieldTypeId` `5`, `6` and `7`. Must not be used for any other field types',
            ),
            v.metadata({ examples: [12] }),
          ),
        ),
        Text: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
            ),
            v.metadata({ examples: ['Metal'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/product/:productId/specification',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/product/:productId/specification/:specificationId',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        specificationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [7] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/product/:productId/specificationvalue',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          FieldName: v.pipe(
            v.string(),
            v.description('Specification name.'),
            v.metadata({ examples: ['Material'] }),
          ),
          FieldValues: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Specification value.'),
                v.metadata({ examples: ['Cotton'] }),
              ),
            ),
            v.description('Array of specification values.'),
            v.metadata({ examples: [['Cotton', 'Polyester']] }),
          ),
          GroupName: v.pipe(
            v.string(),
            v.description('Group name.'),
            v.metadata({ examples: ['Composition'] }),
          ),
          RootLevelSpecification: v.pipe(
            v.boolean(),
            v.description('Root level specification.'),
            v.metadata({ examples: [true] }),
          ),
        }),
        v.description(''),
        v.metadata({
          examples: [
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
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        AttachmentId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Attachment ID.'),
          v.metadata({ examples: [1] }),
        ),
        SkuId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of an SKU.'),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuattachment',
    sValidator(
      'query',
      v.partial(
        v.object({
          skuId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
          attachmentId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuattachment/:skuAttachmentAssociationId',
    sValidator(
      'param',
      v.object({
        skuAttachmentAssociationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skucomplement',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          ComplementTypeId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
            ),
            v.metadata({ examples: [1] }),
          ),
          ParentSkuId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('ID of the Parent SKU, where the Complement is inserted.'),
            v.metadata({ examples: [1] }),
          ),
          SkuId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'ID of the SKU which will be inserted as a Complement in the Parent SKU.',
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
        v.metadata({ examples: [{ ComplementTypeId: 2, ParentSkuId: 1, SkuId: 2 }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/skucomplement/:skuComplementId',
    sValidator(
      'param',
      v.object({
        skuComplementId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skucomplement/:skuComplementId',
    sValidator(
      'param',
      v.object({
        skuComplementId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skuservice',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        IsActive: v.pipe(
          v.boolean(),
          v.description('Defines if the SKU Service is active or not.'),
          v.metadata({ examples: [true] }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('SKU Service Name. Maximum of 50 characters.'),
          v.metadata({ examples: ['Engraving'] }),
        ),
        SkuId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('SKU ID.'),
          v.metadata({ examples: [1] }),
        ),
        SkuServiceTypeId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('SKU Service Type ID.'),
          v.metadata({ examples: [1] }),
        ),
        SkuServiceValueId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('SKU Service Value ID.'),
          v.metadata({ examples: [1] }),
        ),
        Text: v.pipe(
          v.string(),
          v.description('Internal description of the SKU Service. Maximum of 100 characters.'),
          v.metadata({ examples: ['Name engraving additional service.'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/skuservice/:skuServiceId',
    sValidator(
      'param',
      v.object({
        skuServiceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [5] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/skuservice/:skuServiceId',
    sValidator(
      'param',
      v.object({
        skuServiceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [5] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        IsActive: v.pipe(
          v.boolean(),
          v.description('Defines if the SKU Service is active or not.'),
          v.metadata({ examples: [true] }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('SKU Service Name. Maximum of 50 characters.'),
          v.metadata({ examples: ['Test name'] }),
        ),
        SkuId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('SKU ID.'),
          v.metadata({ examples: [1] }),
        ),
        SkuServiceTypeId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('SKU Service Type ID.'),
          v.metadata({ examples: [2] }),
        ),
        SkuServiceValueId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('SKU Service Value ID.'),
          v.metadata({ examples: [1] }),
        ),
        Text: v.pipe(
          v.string(),
          v.description('Internal description for the SKU Service. Maximum of 100 characters.'),
          v.metadata({ examples: ['Text'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservice/:skuServiceId',
    sValidator(
      'param',
      v.object({
        skuServiceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skuservicetype',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', SKUServiceTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/skuservicetype/:skuServiceTypeId',
    sValidator(
      'param',
      v.object({
        skuServiceTypeId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/skuservicetype/:skuServiceTypeId',
    sValidator(
      'param',
      v.object({
        skuServiceTypeId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', SKUServiceTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservicetype/:skuServiceTypeId',
    sValidator(
      'param',
      v.object({
        skuServiceTypeId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skuservicetypeattachment',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        AttachmentId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Attachment ID.'),
          v.metadata({ examples: [1] }),
        ),
        SkuServiceTypeId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('An explanation about the purpose of this instance.'),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservicetypeattachment',
    sValidator(
      'query',
      v.partial(
        v.object({
          attachmentId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          skuServiceTypeId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservicetypeattachment/:skuServiceTypeAttachmentId',
    sValidator(
      'param',
      v.object({
        skuServiceTypeAttachmentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skuservicevalue',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', SKUServiceValueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/skuservicevalue/:skuServiceValueId',
    sValidator(
      'param',
      v.object({
        skuServiceValueId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/skuservicevalue/:skuServiceValueId',
    sValidator(
      'param',
      v.object({
        skuServiceValueId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', SKUServiceValueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservicevalue/:skuServiceValueId',
    sValidator(
      'param',
      v.object({
        skuServiceValueId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/specification',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        CategoryId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Category ID associated with this specification.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        DefaultValue: v.optional(
          v.pipe(
            v.string(),
            v.description('Specification default value.'),
            v.metadata({ examples: ['Cotton'] }),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['Composition of the product.'], deprecated: true }),
          ),
        ),
        FieldGroupId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the group of specifications that contains the new specification.'),
          v.metadata({ examples: [22] }),
        ),
        FieldTypeId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
          ),
          v.metadata({ examples: [1] }),
        ),
        IsActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable (`true`) or disable (`false`) specification.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        IsFilter: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        IsOnProductDetails: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        IsRequired: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Makes the specification mandatory (`true`) or optional (`false`).'),
            v.metadata({ examples: [false] }),
          ),
        ),
        IsSideMenuLinkActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        IsStockKeepingUnit: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        IsTopMenuLinkActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        IsWizard: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ deprecated: true }))),
        Name: v.pipe(
          v.string(),
          v.description('Specification name.'),
          v.metadata({ examples: ['Material'] }),
        ),
        Position: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/specification/nonstructured',
    sValidator(
      'query',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/specification/nonstructured',
    sValidator(
      'query',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/specification/nonstructured/:Id',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1010] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/specification/nonstructured/:Id',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/specification/:specificationId',
    sValidator(
      'param',
      v.object({
        specificationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/specification/:specificationId',
    sValidator(
      'param',
      v.object({
        specificationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [88] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        CategoryId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Specification Category ID.'),
          v.metadata({ examples: [0] }),
        ),
        DefaultValue: v.pipe(
          v.string(),
          v.description('Specification Default Value.'),
          v.metadata({ examples: ['Leather'] }),
        ),
        Description: v.pipe(
          v.string(),
          v.description('Specification Description.'),
          v.metadata({ examples: ['Composition of the product.'] }),
        ),
        FieldGroupId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Numerical ID of the Group of Specifications that contains the new Specification.',
          ),
          v.metadata({ examples: [0] }),
        ),
        FieldTypeId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Field Type can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
          ),
          v.metadata({ examples: [1] }),
        ),
        IsActive: v.pipe(
          v.boolean(),
          v.description('Defines if the Specification is active or not.'),
          v.metadata({ examples: [false] }),
        ),
        IsFilter: v.pipe(
          v.boolean(),
          v.description('Defines if the Specification can be used as a Filter.'),
          v.metadata({ examples: [false] }),
        ),
        IsOnProductDetails: v.pipe(
          v.boolean(),
          v.description(
            'Defines if the Specification will be  shown on the Product screen in the specification area.',
          ),
          v.metadata({ examples: [false] }),
        ),
        IsRequired: v.pipe(
          v.boolean(),
          v.description('Defines if the Specification is required or not.'),
          v.metadata({ examples: [false] }),
        ),
        IsSideMenuLinkActive: v.pipe(
          v.boolean(),
          v.description('Defines if the Specification is shown in the side menu.'),
          v.metadata({ examples: [false] }),
        ),
        IsStockKeepingUnit: v.pipe(
          v.boolean(),
          v.description('Defines if the Specification is applied to a specific SKU.'),
          v.metadata({ examples: [false] }),
        ),
        IsTopMenuLinkActive: v.pipe(
          v.boolean(),
          v.description('Defines if the Specification is shown in the main menu of the site.'),
          v.metadata({ examples: [false] }),
        ),
        IsWizard: v.pipe(
          v.boolean(),
          v.description('Deprecated'),
          v.metadata({ examples: [false], deprecated: true }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('Specification Name.'),
          v.metadata({ examples: ['Material'] }),
        ),
        Position: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The current Specification's position in comparison to the other Specifications.",
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/specificationgroup',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', SpecificationGroupInsertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/specificationgroup/:groupId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        CategoryId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Category ID where the Specification Group is contained.'),
          v.metadata({ examples: [1] }),
        ),
        Id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Specification Group ID.'),
          v.metadata({ examples: [24] }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('Specification Group Name.'),
          v.metadata({ examples: ['Sizes'] }),
        ),
        Position: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Specification Group Position.'),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/specificationvalue',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        FieldId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Specification ID associated with this specification value.'),
          v.metadata({ examples: [193] }),
        ),
        IsActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable (`true`) or disable (`false`) specification value.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        Name: v.pipe(
          v.string(),
          v.description('Specification Value name.'),
          v.metadata({ examples: ['Metal'] }),
        ),
        Position: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        Text: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Specification Value Text.'),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/specificationvalue/:specificationValueId',
    sValidator(
      'param',
      v.object({
        specificationValueId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [143] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/specificationvalue/:specificationValueId',
    sValidator(
      'param',
      v.object({
        specificationValueId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        FieldId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Specification ID associated with this specification value.'),
          v.metadata({ examples: [193] }),
        ),
        IsActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable (`true`) or disable (`false`) specification value.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        Name: v.pipe(
          v.string(),
          v.description('Specification Value name.'),
          v.metadata({ examples: ['Metal'] }),
        ),
        Position: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        Text: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Specification Value Text.'),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit',
    sValidator('query', v.object({ refId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/stockkeepingunit',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        ActivateIfPossible: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        CommercialConditionId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        CreationDate: v.optional(
          v.pipe(
            v.string(),
            v.description("Date and time of the SKU's creation."),
            v.metadata({ examples: ['2020-01-25T15:51:29.2614605'] }),
          ),
        ),
        CubicWeight: v.optional(
          v.pipe(
            v.number(),
            v.description(
              '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
            ),
            v.metadata({ examples: [0.1667] }),
          ),
        ),
        Ean: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'EAN code. Required only if `RefId` is not informed, but can be used alongside `RefId` as well.',
            ),
            v.metadata({ examples: ['8949461894984'] }),
          ),
        ),
        EstimatedDateArrival: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        Height: v.optional(
          v.pipe(v.number(), v.description('SKU real height.'), v.metadata({ examples: [1] })),
        ),
        Id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'SKU unique identifier. If not informed, it will be automatically generated by VTEX.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        IsActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Shows if the SKU is active (`true`) or not (`false`).'),
            v.metadata({ examples: [false] }),
          ),
        ),
        IsKit: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        KitItensSellApart: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Defines if Kit components can be sold apart.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        Length: v.optional(
          v.pipe(v.number(), v.description('SKU real length.'), v.metadata({ examples: [1] })),
        ),
        ManufacturerCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
            ),
            v.metadata({ examples: ['123'] }),
          ),
        ),
        MeasurementUnit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
            ),
            v.metadata({ examples: ['un'] }),
          ),
        ),
        ModalType: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        Name: v.pipe(
          v.string(),
          v.description(
            'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
          ),
          v.metadata({ examples: ['Size 10'] }),
        ),
        PackagedHeight: v.pipe(
          v.number(),
          v.description('Height used for shipping calculation.'),
          v.metadata({ examples: [10] }),
        ),
        PackagedLength: v.pipe(
          v.number(),
          v.description('Length used for shipping calculation.'),
          v.metadata({ examples: [10] }),
        ),
        PackagedWeightKg: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
          ),
          v.metadata({ examples: [10] }),
        ),
        PackagedWidth: v.pipe(
          v.number(),
          v.description('Width used for shipping calculation.'),
          v.metadata({ examples: [10] }),
        ),
        ProductId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the Product associated with this SKU.'),
          v.metadata({ examples: [42] }),
        ),
        RefId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Reference code used internally for organizational purposes. Must be unique. Required only if `Ean` is not informed, but can be used alongside `Ean` as well.',
            ),
            v.metadata({ examples: ['B096QW8Y8Z'] }),
          ),
        ),
        RewardValue: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        UnitMultiplier: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        Videos: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('URL'),
                v.metadata({ examples: ['https://www.youtube.com/'] }),
              ),
            ),
            v.description('Videos URLs'),
            v.metadata({ examples: [['https://www.youtube.com/']] }),
          ),
        ),
        WeightKg: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        Width: v.optional(
          v.pipe(v.number(), v.description('SKU real width.'), v.metadata({ examples: [1] })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/copy/:skuIdfrom/:skuIdto/file/',
    sValidator(
      'param',
      v.object({
        skuIdfrom: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        skuIdto: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [2] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/disassociate/:skuId/file/:skuFileId',
    sValidator(
      'param',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        skuFileId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [32] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId',
    sValidator(
      'param',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/:skuId',
    sValidator(
      'param',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        ActivateIfPossible: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        CommercialConditionId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        CreationDate: v.optional(
          v.pipe(
            v.string(),
            v.description("Date and time of the SKU's creation."),
            v.metadata({ examples: ['2020-01-25T15:51:00'] }),
          ),
        ),
        CubicWeight: v.optional(
          v.pipe(
            v.number(),
            v.description(
              '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
            ),
            v.metadata({ examples: [0.1667] }),
          ),
        ),
        EstimatedDateArrival: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        Height: v.optional(
          v.pipe(v.number(), v.description('SKU real height.'), v.metadata({ examples: [1] })),
        ),
        IsActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Shows if the SKU is active (`true`) or not (`false`).'),
            v.metadata({ examples: [false] }),
          ),
        ),
        IsKit: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        KitItensSellApart: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Defines if Kit components can be sold apart.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        Length: v.optional(
          v.pipe(v.number(), v.description('SKU real length.'), v.metadata({ examples: [1] })),
        ),
        ManufacturerCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
            ),
            v.metadata({ examples: ['123'] }),
          ),
        ),
        MeasurementUnit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
            ),
            v.metadata({ examples: ['un'] }),
          ),
        ),
        ModalType: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        Name: v.pipe(
          v.string(),
          v.description(
            'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
          ),
          v.metadata({ examples: ['Size 10'] }),
        ),
        PackagedHeight: v.pipe(
          v.number(),
          v.description('Height used for shipping calculation.'),
          v.metadata({ examples: [10] }),
        ),
        PackagedLength: v.pipe(
          v.number(),
          v.description('Length used for shipping calculation.'),
          v.metadata({ examples: [10] }),
        ),
        PackagedWeightKg: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
          ),
          v.metadata({ examples: [10] }),
        ),
        PackagedWidth: v.pipe(
          v.number(),
          v.description('Width used for shipping calculation.'),
          v.metadata({ examples: [10] }),
        ),
        ProductId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the Product associated with this SKU.'),
          v.metadata({ examples: [42] }),
        ),
        RefId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
            ),
            v.metadata({ examples: ['B096QW8Y8Z'] }),
          ),
        ),
        RewardValue: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        UnitMultiplier: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        Videos: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('URL'),
                v.metadata({ examples: ['https://www.youtube.com/'] }),
              ),
            ),
            v.description('Videos URLs'),
            v.metadata({ examples: [['https://www.youtube.com/']] }),
          ),
        ),
        WeightKg: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        Width: v.optional(
          v.pipe(v.number(), v.description('SKU real width.'), v.metadata({ examples: [1] })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/attachment',
    sValidator(
      'param',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/complement',
    sValidator(
      'param',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/complement/:complementTypeId',
    sValidator(
      'param',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        complementTypeId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean',
    sValidator(
      'param',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean',
    sValidator(
      'param',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean/:ean',
    sValidator(
      'param',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        ean: v.pipe(v.string(), v.metadata({ examples: ['1234567'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean/:ean',
    sValidator(
      'param',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        ean: v.pipe(v.string(), v.metadata({ examples: ['ABC123'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file',
    sValidator(
      'param',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file',
    sValidator(
      'param',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [123456] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', SKUFileURLSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file',
    sValidator(
      'param',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file/:skuFileId',
    sValidator(
      'param',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [123456] }),
        ),
        skuFileId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [517] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', SKUFileURLSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file/:skuFileId',
    sValidator(
      'param',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        skuFileId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    sValidator(
      'param',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    sValidator(
      'param',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [21] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        FieldId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Specification unique identifier. This field cannot be updated.'),
          v.metadata({ examples: [32] }),
        ),
        FieldValueId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Specification value unique identifier. This field can only be updated with other values of the same `FieldId`.',
          ),
          v.metadata({ examples: [131] }),
        ),
        Id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Specification and SKU association unique identifier. This field cannot be updated.',
          ),
          v.metadata({ examples: [65] }),
        ),
        SkuId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('SKU unique identifier. This field cannot be updated.'),
            v.metadata({ examples: [21] }),
          ),
        ),
        Text: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specification Value Name. This field is automatically updated if the `FieldValue` is updated. Otherwise, the value cannot be modified.',
            ),
            v.metadata({ examples: ['Red'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    sValidator(
      'param',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1234568387] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        FieldId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Specification ID.'),
          v.metadata({ examples: [13] }),
        ),
        FieldValueId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Specification Value ID. Required only for `FieldTypeId` as `5`, `6` and `7`.',
            ),
            v.metadata({ examples: [101] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    sValidator(
      'param',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification/:specificationId',
    sValidator(
      'param',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        specificationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specificationvalue',
    sValidator(
      'param',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          FieldName: v.pipe(
            v.string(),
            v.description('Specification name.'),
            v.metadata({ examples: ['Material'] }),
          ),
          FieldValues: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Specification value.'),
                v.metadata({ examples: ['M'] }),
              ),
            ),
            v.description(
              'Array of specification values. SKU Specifications must contain only one value.',
            ),
            v.metadata({ examples: [['M']] }),
          ),
          GroupName: v.pipe(
            v.string(),
            v.description('Group name.'),
            v.metadata({ examples: ['Composition'] }),
          ),
          RootLevelSpecification: v.pipe(
            v.boolean(),
            v.description('Root level specification.'),
            v.metadata({ examples: [true] }),
          ),
        }),
        v.description(''),
        v.metadata({
          examples: [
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
      v.partial(
        v.object({
          skuId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
          parentSkuId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/stockkeepingunitkit',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        Quantity: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Component quantity.'),
          v.metadata({ examples: [3] }),
        ),
        StockKeepingUnitId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Component SKU ID.'),
          v.metadata({ examples: [31018374] }),
        ),
        StockKeepingUnitParent: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('SKU ID of the SKU Kit.'),
          v.metadata({ examples: [31018373] }),
        ),
        UnitPrice: v.pipe(
          v.number(),
          v.description('Component price per unit.'),
          v.metadata({ examples: [15.5] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunitkit',
    sValidator(
      'query',
      v.partial(
        v.object({
          skuId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
          parentSkuId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunitkit/:kitId',
    sValidator(
      'param',
      v.object({
        kitId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunitkit/:kitId',
    sValidator(
      'param',
      v.object({
        kitId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/subcollection',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        CollectionId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('SubCollection ID.'),
          v.metadata({ examples: [17] }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('SubCollection Name.'),
          v.metadata({ examples: ['group 1'] }),
        ),
        PreSale: v.pipe(
          v.boolean(),
          v.description('Defines PreSale date.'),
          v.metadata({ examples: [false] }),
        ),
        Release: v.pipe(
          v.boolean(),
          v.description('Defines Release date.'),
          v.metadata({ examples: [false] }),
        ),
        Type: v.pipe(
          v.string(),
          v.description(
            'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
          ),
          v.metadata({ examples: ['Inclusive'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/subcollection/:subCollectionId',
    sValidator(
      'param',
      v.object({
        subCollectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [17] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/subcollection/:subCollectionId',
    sValidator(
      'param',
      v.object({
        subCollectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [17] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        CollectionId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Collection ID.'),
          v.metadata({ examples: [17] }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('Subcollection Name.'),
          v.metadata({ examples: ['group 1'] }),
        ),
        PreSale: v.pipe(
          v.boolean(),
          v.description('Defines PreSale date.'),
          v.metadata({ examples: [false] }),
        ),
        Release: v.pipe(
          v.boolean(),
          v.description('Defines Release date.'),
          v.metadata({ examples: [false] }),
        ),
        Type: v.pipe(
          v.string(),
          v.description(
            'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
          ),
          v.metadata({ examples: ['Inclusive'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId',
    sValidator(
      'param',
      v.object({
        subCollectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/subcollection/:subCollectionId/brand',
    sValidator(
      'param',
      v.object({
        subCollectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        BrandId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of a Brand.'),
          v.metadata({ examples: [2000000] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId/brand/:brandId',
    sValidator(
      'param',
      v.object({
        subCollectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        brandId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId/brand/:categoryId',
    sValidator(
      'param',
      v.object({
        subCollectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        categoryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/subcollection/:subCollectionId/category',
    sValidator(
      'param',
      v.object({
        subCollectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        CategoryId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of a Category.'),
          v.metadata({ examples: [0] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/subcollection/:subCollectionId/stockkeepingunit',
    sValidator(
      'param',
      v.object({
        subCollectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        SkuId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of an SKU.'),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId/stockkeepingunit/:skuId',
    sValidator(
      'param',
      v.object({
        subCollectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/supplier',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', SupplierRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/supplier/:supplierId',
    sValidator(
      'param',
      v.object({
        supplierId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', SupplierRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/supplier/:supplierId',
    sValidator(
      'param',
      v.object({
        supplierId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/category/tree/:categoryLevels',
    sValidator(
      'param',
      v.object({ categoryLevels: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/variations/:productId',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/saleschannel/:salesChannelId',
    sValidator(
      'param',
      v.object({ salesChannelId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pub/sku/stockkeepingunitidsbyrefids',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.array(
          v.pipe(v.string(), v.description('SKU Reference ID.'), v.metadata({ examples: ['799'] })),
        ),
        v.description(
          "Array with SKU reference IDs from which you need to retrieve the related SKU IDs. Don't repeat values in the array, or the API will return an error 500.",
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/specification/field/listByCategoryId/:categoryId',
    sValidator(
      'param',
      v.object({
        categoryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/specification/field/listTreeByCategoryId/:categoryId',
    sValidator(
      'param',
      v.object({
        categoryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/specification/fieldGet/:fieldId',
    sValidator(
      'param',
      v.object({
        fieldId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [88] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/specification/fieldvalue/:fieldId',
    sValidator(
      'param',
      v.object({
        fieldId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [34] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/specification/groupGet/:groupId',
    sValidator('param', v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['6'] })) })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/brand/list',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/brand/pagedlist',
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [5] }),
        ),
        page: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/brand/:brandId',
    sValidator(
      'param',
      v.object({ brandId: v.pipe(v.string(), v.metadata({ examples: ['123'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/collection/search',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [2] }),
        ),
        pageSize: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [15] }),
        ),
        orderByAsc: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/collection/search/:searchTerms',
    sValidator(
      'param',
      v.object({ searchTerms: v.pipe(v.string(), v.metadata({ examples: ['costume'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [2] }),
          ),
          pageSize: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [15] }),
          ),
          orderByAsc: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/commercialcondition/list',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/commercialcondition/:commercialConditionId',
    sValidator(
      'param',
      v.object({
        commercialConditionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/products/GetIndexedInfo/:productId',
    sValidator(
      'param',
      v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/products/GetProductAndSkuIds',
    sValidator(
      'query',
      v.partial(
        v.object({
          categoryId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
          _from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
          _to: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [10] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/products/productget/:productId',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/products/productgetbyrefid/:refId',
    sValidator('param', v.object({ refId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/products/:productId/specification',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/products/:productId/specification',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', v.array(GetorUpdateProductSpecificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/saleschannel/list',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog_system/pvt/seller',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', UpdateSellerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/seller',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', CreateSellerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/seller/list',
    sValidator(
      'query',
      v.partial(
        v.object({
          sc: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
          sellerType: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
          isBetterScope: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/seller/:sellerId',
    sValidator(
      'param',
      v.object({ sellerId: v.pipe(v.string(), v.metadata({ examples: ['pedrostore'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sellers/:sellerId',
    sValidator(
      'param',
      v.object({ sellerId: v.pipe(v.string(), v.metadata({ examples: ['pedrostore'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/sku/associateattachments',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        AttachmentNames: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description('Attachment Name.'),
              v.metadata({ examples: ['T-Shirt Customization'] }),
            ),
          ),
          v.description(
            'Array with all the names of the attachments that you need to associate to the SKU.',
          ),
        ),
        SkuId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of the SKU.'),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/complements/:parentSkuId/:type',
    sValidator(
      'param',
      v.object({
        parentSkuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        type: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitByProductId/:productId',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitbyalternateId/:alternateId',
    sValidator(
      'param',
      v.object({
        alternateId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [10] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitbyean/:ean',
    sValidator('param', v.object({ ean: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitbyid/:skuId',
    sValidator(
      'param',
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [2001773] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          sc: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitidbyrefid/:refId',
    sValidator(
      'param',
      v.object({ refId: v.pipe(v.string(), v.metadata({ examples: ['0001'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitids',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        pagesize: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [25] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitidsbysaleschannel',
    sValidator(
      'query',
      v.object({
        sc: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        onlyAssigned: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/skuseller/changenotification/:sellerId/:sellerSkuId',
    sValidator(
      'param',
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
        sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/skuseller/changenotification/:skuId',
    sValidator('param', v.object({ skuId: v.pipe(v.string(), v.metadata({ examples: ['10'] })) })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/skuseller/remove/:sellerId/:sellerSkuId',
    sValidator(
      'param',
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
        sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/skuseller/:sellerId/:sellerSkuId',
    sValidator(
      'param',
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
        sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog_system/pvt/specification/field',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', SpecificationsInsertFieldUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/specification/field',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', SpecificationsInsertFieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog_system/pvt/specification/fieldValue',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', SpecificationsUpdateFieldValueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/specification/fieldValue',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', SpecificationsInsertFieldValueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/specification/fieldValue/:fieldValueId',
    sValidator(
      'param',
      v.object({ fieldValueId: v.pipe(v.string(), v.metadata({ examples: ['143'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/specification/groupbycategory/:categoryId',
    sValidator(
      'param',
      v.object({ categoryId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
