import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        listId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/addon/pvt/review/GetProductRate/:productId',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/attachment',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', AttachmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/attachment/:attachmentid',
    sValidator('param', z.object({ attachmentid: z.string().meta({ examples: ['8'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/attachment/:attachmentid',
    sValidator(
      'param',
      z.object({ attachmentid: z.string().meta({ examples: ['vtexcommercestable'] }) }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', AttachmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/attachment/:attachmentid',
    sValidator(
      'param',
      z.object({ attachmentid: z.string().meta({ examples: ['vtexcommercestable'] }) }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/attachments',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/brand',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', BrandCreateUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/brand/:brandId',
    sValidator('param', z.object({ brandId: z.string().meta({ examples: ['123'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/brand/:brandId',
    sValidator('param', z.object({ brandId: z.string().meta({ examples: ['123'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', BrandCreateUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/brand/:brandId',
    sValidator('param', z.object({ brandId: z.string().meta({ examples: ['123'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/category',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', CreateCategoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/category/:categoryId',
    sValidator(
      'param',
      z.object({
        categoryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [9289] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/category/:categoryId',
    sValidator(
      'param',
      z.object({
        categoryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [9289] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ActiveStoreFrontLink: z
          .boolean()
          .meta({
            description: 'If true, the Category link becomes active in store.',
            examples: [true],
          }),
        AdWordsRemarketingCode: z
          .string()
          .meta({
            description: 'This is a legacy field. Do not take this information into consideration.',
            examples: ['Sale'],
            deprecated: true,
          }),
        Description: z
          .string()
          .meta({
            description: 'Text used in meta description tag for Category page.',
            examples: [
              'Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.',
            ],
          }),
        FatherCategoryId: z
          .int()
          .nullable()
          .meta({
            description: 'ID of the parent category, apply in case of category and subcategory.',
            examples: [2],
          }),
        GlobalCategoryId: z
          .int()
          .meta({ description: 'Google Global Category ID.', examples: [222] }),
        IsActive: z
          .boolean()
          .meta({
            description: 'If true, the Category page becomes available in store.',
            examples: [true],
          }),
        Keywords: z
          .string()
          .meta({
            description: 'Substitute words for the Category.',
            examples: ['Kitchen, Laundry, Appliances'],
          }),
        LomadeeCampaignCode: z
          .string()
          .meta({
            description: 'This is a legacy field. Do not take this information into consideration.',
            examples: ['Sale'],
            deprecated: true,
          }),
        Name: z.string().meta({ description: 'Category name.', examples: ['Home Appliances'] }),
        Score: z.int().meta({ description: 'Score for search sorting order.', examples: [3] }),
        ShowBrandFilter: z
          .boolean()
          .meta({
            description: 'If true, the Category page displays a Brand filter.',
            examples: [true],
          }),
        ShowInStoreFront: z
          .boolean()
          .meta({
            description: 'If true, the Category is shown in the top and side menu.',
            examples: [true],
          }),
        StockKeepingUnitSelectionMode: z
          .string()
          .meta({
            description: 'Defines how the SKU will be exhibited',
            examples: ['SPECIFICATION'],
          }),
        Title: z
          .string()
          .meta({
            description: 'Text used in title tag for Category page.',
            examples: ['Home Appliances'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/collection',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        DateFrom: z
          .string()
          .meta({
            description: 'Initial value date for the Collection.',
            examples: ['2017-09-27T10:47:00'],
          }),
        DateTo: z
          .string()
          .meta({
            description: 'Final value date for the Collection.',
            examples: ['2017-09-27T10:47:00'],
          }),
        Highlight: z
          .boolean()
          .meta({
            description: 'Defines if the Collection is highlighted or not.',
            examples: [false],
          }),
        Name: z.string().meta({ description: 'Collection Name.', examples: ['Test'] }),
        Searchable: z
          .boolean()
          .meta({
            description: 'Defines if the Collection is searchable or not.',
            examples: [true],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/collection/',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .looseObject({
          DateFrom: z
            .string()
            .meta({
              description:
                'Collection start date and time. If a future date and time are set, the collection will have a scheduled status.',
              examples: ['2020-11-26T15:23:00'],
            }),
          DateTo: z
            .string()
            .meta({
              description: 'Collection end date and time.',
              examples: ['2069-11-26T15:23:00'],
            }),
          Description: z
            .string()
            .meta({
              description:
                "Collection's description for internal use, with the collection's details. It will not be used for search engines.",
              examples: ['HomeHalloween'],
            }),
          Highlight: z
            .boolean()
            .meta({
              description:
                'Option if you want the collection to highlight specific products using a tag.',
              examples: [false],
            }),
          Name: z
            .string()
            .meta({ description: "Collection's Name.", examples: ['Halloween costumes'] }),
          Searchable: z
            .boolean()
            .meta({
              description: 'Option making the collection searchable in the store.',
              examples: [false],
            }),
        })
        .refine((val) => ['TotalProducts', 'Type'].every((key) => key in val))
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/collection/inactive',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/collection/stockkeepingunit/importfileexample',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/collection/:collectionId',
    sValidator(
      'param',
      z.object({
        collectionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [151] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/collection/:collectionId',
    sValidator(
      'param',
      z.object({
        collectionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [151] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        DateFrom: z
          .string()
          .meta({
            description: 'Initial value date for the Collection.',
            examples: ['2017-09-27T10:47:00'],
          }),
        DateTo: z
          .string()
          .meta({
            description: 'Final value date for the Collection.',
            examples: ['2017-09-27T10:47:00'],
          }),
        Highlight: z
          .boolean()
          .meta({
            description: 'Defines if the Collection is highlighted or not',
            examples: [false],
          }),
        Name: z.string().meta({ description: 'Collection Name.', examples: ['Test'] }),
        Searchable: z
          .boolean()
          .meta({
            description: 'Defines if the Collection is searchable or not.',
            examples: [true],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/collection/:collectionId',
    sValidator(
      'param',
      z.object({
        collectionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [151] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/collection/:collectionId/position',
    sValidator(
      'param',
      z.object({
        collectionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [151] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        position: z.int().meta({ description: 'SKU position.', examples: [1] }),
        skuId: z.int().meta({ description: 'SKU ID.', examples: [1] }),
        subCollectionId: z.int().meta({ description: 'Subcollection ID.', examples: [17] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/collection/:collectionId/products',
    sValidator(
      'param',
      z.object({
        collectionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [15] })
          .exactOptional(),
        Filter: z
          .string()
          .meta({ examples: ['Pre launch'] })
          .exactOptional(),
        Active: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        Visible: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        CategoryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [12] })
          .exactOptional(),
        BrandId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [3] })
          .exactOptional(),
        SupplierId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        SalesChannelId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        ReleaseFrom: z
          .string()
          .meta({ examples: ['2069-11-26T15:23:00'] })
          .exactOptional(),
        ReleaseTo: z
          .string()
          .meta({ examples: ['2069-11-26T15:23:00'] })
          .exactOptional(),
        SpecificationProduct: z
          .string()
          .meta({ examples: ['M'] })
          .exactOptional(),
        SpecificationFieldId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [40] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/collection/:collectionId/stockkeepingunit/importexclude',
    sValidator(
      'param',
      z.object({
        collectionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('multipart/form-data'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'form',
      z.object({
        file: z
          .any()
          .meta({
            description:
              'XLS file with information about products to be added to a Collection. The file must be an imported template from [Import Collection file example](https://developers.vtex.com/vtex-developer-docs/reference/get-importfileexample) endpoint.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/collection/:collectionId/stockkeepingunit/importinsert',
    sValidator(
      'param',
      z.object({
        collectionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('multipart/form-data'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'form',
      z.object({
        file: z
          .any()
          .meta({
            description:
              'XLS file with information about products to be added to a Collection. The file must be an imported template from [Import Collection file example](https://developers.vtex.com/vtex-developer-docs/reference/get-importfileexample) endpoint.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/collection/:collectionId/subcollection',
    sValidator(
      'param',
      z.object({
        collectionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [151] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/product',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        AdWordsRemarketingCode: z
          .string()
          .meta({
            description: 'This is a legacy field. Do not take this information into consideration.',
            deprecated: true,
          })
          .exactOptional(),
        BrandId: z
          .int()
          .meta({
            description:
              'ID of an existing Brand that will be associated with this product. It is mandatory to use either this field or the `BrandName` field.',
            examples: [12121219],
          })
          .exactOptional(),
        BrandName: z
          .string()
          .meta({
            description:
              'Name of the brand that will be associated with this product. It is mandatory to use either this field or the `BrandId` field. If you wish to create a new brand, that is, in case the brand does not exist yet, use this field instead of `BrandId`.',
            examples: ['Sample Brand'],
          })
          .exactOptional(),
        CategoryId: z
          .int()
          .meta({
            description:
              'ID of an existing Category that will be associated with this product. It is mandatory to use either this field or the `CategoryPath` field.',
            examples: [2000090],
          })
          .exactOptional(),
        CategoryPath: z
          .string()
          .meta({
            description:
              'Path of categories associated with this product, from the highest level of category to the lowest level, separated by `/`. It is mandatory to use either this field or the `CategoryId` field.',
            examples: ['Mens/Clothing/T-Shirts'],
          })
          .exactOptional(),
        Description: z
          .string()
          .meta({
            description: 'Product description.',
            examples: [
              "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
            ],
          })
          .exactOptional(),
        DescriptionShort: z
          .string()
          .meta({
            description:
              'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
            examples: ['The Nike Zoom Stefan Janoski is made with a premium leather.'],
          })
          .exactOptional(),
        Id: z
          .int()
          .meta({
            description:
              'Product’s unique numerical identifier. If not informed, it will be automatically generated by VTEX.',
            examples: [42],
          })
          .exactOptional(),
        IsActive: z
          .boolean()
          .meta({
            description: 'Activate (`true`) or inactivate (`false`) product.',
            examples: [true],
          })
          .exactOptional(),
        IsVisible: z
          .boolean()
          .meta({
            description:
              'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
            examples: [true],
          })
          .exactOptional(),
        KeyWords: z
          .string()
          .meta({
            description:
              'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
            examples: ['Zoom,Stefan,Janoski'],
          })
          .exactOptional(),
        LinkId: z
          .string()
          .meta({
            description:
              "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
            examples: ['stefan-janoski-canvas-varsity-red'],
          })
          .exactOptional(),
        LomadeeCampaignCode: z
          .string()
          .meta({
            description: 'This is a legacy field. Do not take this information into consideration.',
            deprecated: true,
          })
          .exactOptional(),
        MetaTagDescription: z
          .string()
          .meta({
            description:
              'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
            examples: [
              "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
            ],
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({
            description: "Product's name. Limited to 150 characters.",
            examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'],
          }),
        RefId: z
          .string()
          .meta({ description: 'Product Reference Code.', examples: ['sr_1_90'] })
          .exactOptional(),
        ReleaseDate: z
          .string()
          .meta({
            description:
              'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
            examples: ['2019-01-01T00:00:00'],
          })
          .exactOptional(),
        Score: z
          .int()
          .meta({
            description: 'Value used to set the priority on the search result page.',
            examples: [1],
          })
          .exactOptional(),
        ShowWithoutStock: z
          .boolean()
          .meta({
            description:
              'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
            examples: [true],
          })
          .exactOptional(),
        SupplierId: z.int().nullable().meta({ deprecated: true }).exactOptional(),
        TaxCode: z
          .string()
          .meta({ description: 'Product tax code, used for tax calculation.', examples: ['12345'] })
          .exactOptional(),
        Title: z
          .string()
          .meta({
            description:
              "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
            examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/product/:productId',
    sValidator('param', z.object({ productId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/product/:productId',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        AdWordsRemarketingCode: z
          .string()
          .meta({
            description: 'This is a legacy field. Do not take this information into consideration.',
            deprecated: true,
          })
          .exactOptional(),
        BrandId: z
          .int()
          .meta({ description: 'Brand ID associated with this product.', examples: [12121219] }),
        CategoryId: z
          .int()
          .meta({ description: 'Category ID associated with this product.', examples: [2000090] }),
        DepartmentId: z
          .int()
          .meta({
            description: "Department ID according to the product's category.",
            examples: [2000089],
          })
          .exactOptional(),
        Description: z
          .string()
          .meta({
            description: 'Product description.',
            examples: [
              "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
            ],
          })
          .exactOptional(),
        DescriptionShort: z
          .string()
          .meta({
            description:
              'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
            examples: ['The Nike Zoom Stefan Janoski is made with a premium leather.'],
          })
          .exactOptional(),
        IsActive: z
          .boolean()
          .meta({
            description: 'Activate (`true`) or inactivate (`false`) product.',
            examples: [true],
          })
          .exactOptional(),
        IsVisible: z
          .boolean()
          .meta({
            description:
              'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
            examples: [true],
          })
          .exactOptional(),
        KeyWords: z
          .string()
          .meta({
            description:
              'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
            examples: ['Zoom,Stefan,Janoski'],
          })
          .exactOptional(),
        LinkId: z
          .string()
          .meta({
            description:
              "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
            examples: ['stefan-janoski-canvas-varsity-red'],
          })
          .exactOptional(),
        LomadeeCampaignCode: z
          .string()
          .meta({
            description: 'This is a legacy field. Do not take this information into consideration.',
            deprecated: true,
          })
          .exactOptional(),
        MetaTagDescription: z
          .string()
          .meta({
            description:
              'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
            examples: [
              "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
            ],
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({
            description: "Product's name. Limited to 150 characters.",
            examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'],
          }),
        RefId: z
          .string()
          .meta({ description: 'Product Reference Code.', examples: ['sr_1_90'] })
          .exactOptional(),
        ReleaseDate: z
          .string()
          .meta({
            description:
              'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
            examples: ['2019-01-01T00:00:00'],
          })
          .exactOptional(),
        Score: z
          .int()
          .meta({
            description: 'Value used to set the priority on the search result page.',
            examples: [1],
          })
          .exactOptional(),
        ShowWithoutStock: z
          .boolean()
          .meta({
            description:
              'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
            examples: [true],
          })
          .exactOptional(),
        SupplierId: z.int().nullable().meta({ deprecated: true }).exactOptional(),
        TaxCode: z
          .string()
          .meta({ description: 'Product tax code, used for tax calculation.', examples: ['12345'] })
          .exactOptional(),
        Title: z
          .string()
          .meta({
            description:
              "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
            examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/product/:productId/salespolicy',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/product/:productId/salespolicy/:tradepolicyId',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        tradepolicyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/product/:productId/salespolicy/:tradepolicyId',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        tradepolicyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/product/:productId/similarcategory/',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/product/:productId/similarcategory/:categoryId',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        categoryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/product/:productId/similarcategory/:categoryId',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        categoryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/product/:productId/specification',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/product/:productId/specification',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        FieldId: z.int().meta({ description: 'Specification ID.', examples: [19] }),
        FieldValueId: z
          .int()
          .meta({
            description:
              'Specification Value ID. Mandatory for `FieldTypeId` `5`, `6` and `7`. Must not be used for any other field types',
            examples: [12],
          })
          .exactOptional(),
        Text: z
          .string()
          .meta({
            description:
              'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
            examples: ['Metal'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/product/:productId/specification',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/product/:productId/specification/:specificationId',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        specificationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [7] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/product/:productId/specificationvalue',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          FieldName: z
            .string()
            .meta({ description: 'Specification name.', examples: ['Material'] }),
          FieldValues: z
            .array(z.string().meta({ description: 'Specification value.', examples: ['Cotton'] }))
            .meta({
              description: 'Array of specification values.',
              examples: [['Cotton', 'Polyester']],
            }),
          GroupName: z.string().meta({ description: 'Group name.', examples: ['Composition'] }),
          RootLevelSpecification: z
            .boolean()
            .meta({ description: 'Root level specification.', examples: [true] }),
        })
        .meta({
          description: '',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skuattachment',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        AttachmentId: z.int().meta({ description: 'Attachment ID.', examples: [1] }),
        SkuId: z.int().meta({ description: 'Unique identifier of an SKU.', examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuattachment',
    sValidator(
      'query',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        attachmentId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuattachment/:skuAttachmentAssociationId',
    sValidator(
      'param',
      z.object({
        skuAttachmentAssociationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skucomplement',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          ComplementTypeId: z
            .int()
            .meta({
              description:
                'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
              examples: [1],
            }),
          ParentSkuId: z
            .int()
            .meta({
              description: 'ID of the Parent SKU, where the Complement is inserted.',
              examples: [1],
            }),
          SkuId: z
            .int()
            .meta({
              description:
                'ID of the SKU which will be inserted as a Complement in the Parent SKU.',
              examples: [1],
            }),
        })
        .meta({ examples: [{ ComplementTypeId: 2, ParentSkuId: 1, SkuId: 2 }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/skucomplement/:skuComplementId',
    sValidator(
      'param',
      z.object({
        skuComplementId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skucomplement/:skuComplementId',
    sValidator(
      'param',
      z.object({
        skuComplementId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skuservice',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        IsActive: z
          .boolean()
          .meta({ description: 'Defines if the SKU Service is active or not.', examples: [true] }),
        Name: z
          .string()
          .meta({
            description: 'SKU Service Name. Maximum of 50 characters.',
            examples: ['Engraving'],
          }),
        SkuId: z.int().meta({ description: 'SKU ID.', examples: [1] }),
        SkuServiceTypeId: z.int().meta({ description: 'SKU Service Type ID.', examples: [1] }),
        SkuServiceValueId: z.int().meta({ description: 'SKU Service Value ID.', examples: [1] }),
        Text: z
          .string()
          .meta({
            description: 'Internal description of the SKU Service. Maximum of 100 characters.',
            examples: ['Name engraving additional service.'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/skuservice/:skuServiceId',
    sValidator(
      'param',
      z.object({
        skuServiceId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [5] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/skuservice/:skuServiceId',
    sValidator(
      'param',
      z.object({
        skuServiceId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [5] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        IsActive: z
          .boolean()
          .meta({ description: 'Defines if the SKU Service is active or not.', examples: [true] }),
        Name: z
          .string()
          .meta({
            description: 'SKU Service Name. Maximum of 50 characters.',
            examples: ['Test name'],
          }),
        SkuId: z.int().meta({ description: 'SKU ID.', examples: [1] }),
        SkuServiceTypeId: z.int().meta({ description: 'SKU Service Type ID.', examples: [2] }),
        SkuServiceValueId: z.int().meta({ description: 'SKU Service Value ID.', examples: [1] }),
        Text: z
          .string()
          .meta({
            description: 'Internal description for the SKU Service. Maximum of 100 characters.',
            examples: ['Text'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservice/:skuServiceId',
    sValidator(
      'param',
      z.object({
        skuServiceId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skuservicetype',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', SKUServiceTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/skuservicetype/:skuServiceTypeId',
    sValidator(
      'param',
      z.object({
        skuServiceTypeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/skuservicetype/:skuServiceTypeId',
    sValidator(
      'param',
      z.object({
        skuServiceTypeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', SKUServiceTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservicetype/:skuServiceTypeId',
    sValidator(
      'param',
      z.object({
        skuServiceTypeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skuservicetypeattachment',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        AttachmentId: z.int().meta({ description: 'Attachment ID.', examples: [1] }),
        SkuServiceTypeId: z
          .int()
          .meta({
            description: 'An explanation about the purpose of this instance.',
            examples: [1],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservicetypeattachment',
    sValidator(
      'query',
      z.object({
        attachmentId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        skuServiceTypeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservicetypeattachment/:skuServiceTypeAttachmentId',
    sValidator(
      'param',
      z.object({
        skuServiceTypeAttachmentId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skuservicevalue',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', SKUServiceValueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/skuservicevalue/:skuServiceValueId',
    sValidator(
      'param',
      z.object({
        skuServiceValueId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/skuservicevalue/:skuServiceValueId',
    sValidator(
      'param',
      z.object({
        skuServiceValueId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', SKUServiceValueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservicevalue/:skuServiceValueId',
    sValidator(
      'param',
      z.object({
        skuServiceValueId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/specification',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        CategoryId: z
          .int()
          .meta({ description: 'Category ID associated with this specification.', examples: [1] })
          .exactOptional(),
        DefaultValue: z
          .string()
          .meta({ description: 'Specification default value.', examples: ['Cotton'] })
          .exactOptional(),
        Description: z
          .string()
          .nullable()
          .meta({ examples: ['Composition of the product.'], deprecated: true })
          .exactOptional(),
        FieldGroupId: z
          .int()
          .meta({
            description: 'ID of the group of specifications that contains the new specification.',
            examples: [22],
          }),
        FieldTypeId: z
          .int()
          .meta({
            description:
              'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
            examples: [1],
          }),
        IsActive: z
          .boolean()
          .meta({
            description: 'Enable (`true`) or disable (`false`) specification.',
            examples: [true],
          })
          .exactOptional(),
        IsFilter: z
          .boolean()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
            examples: [false],
          })
          .exactOptional(),
        IsOnProductDetails: z
          .boolean()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
            examples: [true],
          })
          .exactOptional(),
        IsRequired: z
          .boolean()
          .meta({
            description: 'Makes the specification mandatory (`true`) or optional (`false`).',
            examples: [false],
          })
          .exactOptional(),
        IsSideMenuLinkActive: z
          .boolean()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
            examples: [false],
          })
          .exactOptional(),
        IsStockKeepingUnit: z
          .boolean()
          .meta({
            description:
              'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
            examples: [false],
          })
          .exactOptional(),
        IsTopMenuLinkActive: z
          .boolean()
          .meta({
            description:
              "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
            examples: [false],
          })
          .exactOptional(),
        IsWizard: z.boolean().nullable().meta({ deprecated: true }).exactOptional(),
        Name: z.string().meta({ description: 'Specification name.', examples: ['Material'] }),
        Position: z
          .int()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
            examples: [1],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/specification/nonstructured',
    sValidator(
      'query',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/specification/nonstructured',
    sValidator(
      'query',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/specification/nonstructured/:Id',
    sValidator(
      'param',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1010] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/specification/nonstructured/:Id',
    sValidator(
      'param',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/specification/:specificationId',
    sValidator(
      'param',
      z.object({
        specificationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/specification/:specificationId',
    sValidator(
      'param',
      z.object({
        specificationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [88] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        CategoryId: z.int().meta({ description: 'Specification Category ID.', examples: [0] }),
        DefaultValue: z
          .string()
          .meta({ description: 'Specification Default Value.', examples: ['Leather'] }),
        Description: z
          .string()
          .meta({
            description: 'Specification Description.',
            examples: ['Composition of the product.'],
          }),
        FieldGroupId: z
          .int()
          .meta({
            description:
              'Numerical ID of the Group of Specifications that contains the new Specification.',
            examples: [0],
          }),
        FieldTypeId: z
          .int()
          .meta({
            description:
              'Field Type can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
            examples: [1],
          }),
        IsActive: z
          .boolean()
          .meta({
            description: 'Defines if the Specification is active or not.',
            examples: [false],
          }),
        IsFilter: z
          .boolean()
          .meta({
            description: 'Defines if the Specification can be used as a Filter.',
            examples: [false],
          }),
        IsOnProductDetails: z
          .boolean()
          .meta({
            description:
              'Defines if the Specification will be  shown on the Product screen in the specification area.',
            examples: [false],
          }),
        IsRequired: z
          .boolean()
          .meta({
            description: 'Defines if the Specification is required or not.',
            examples: [false],
          }),
        IsSideMenuLinkActive: z
          .boolean()
          .meta({
            description: 'Defines if the Specification is shown in the side menu.',
            examples: [false],
          }),
        IsStockKeepingUnit: z
          .boolean()
          .meta({
            description: 'Defines if the Specification is applied to a specific SKU.',
            examples: [false],
          }),
        IsTopMenuLinkActive: z
          .boolean()
          .meta({
            description: 'Defines if the Specification is shown in the main menu of the site.',
            examples: [false],
          }),
        IsWizard: z
          .boolean()
          .meta({ description: 'Deprecated', examples: [false], deprecated: true }),
        Name: z.string().meta({ description: 'Specification Name.', examples: ['Material'] }),
        Position: z
          .int()
          .meta({
            description:
              "The current Specification's position in comparison to the other Specifications.",
            examples: [1],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/specificationgroup',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', SpecificationGroupInsertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/specificationgroup/:groupId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        CategoryId: z
          .int()
          .meta({
            description: 'Category ID where the Specification Group is contained.',
            examples: [1],
          }),
        Id: z.int32().meta({ description: 'Specification Group ID.', examples: [24] }),
        Name: z.string().meta({ description: 'Specification Group Name.', examples: ['Sizes'] }),
        Position: z.int().meta({ description: 'Specification Group Position.', examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/specificationvalue',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        FieldId: z
          .int()
          .meta({
            description: 'Specification ID associated with this specification value.',
            examples: [193],
          }),
        IsActive: z
          .boolean()
          .meta({
            description: 'Enable (`true`) or disable (`false`) specification value.',
            examples: [true],
          })
          .exactOptional(),
        Name: z.string().meta({ description: 'Specification Value name.', examples: ['Metal'] }),
        Position: z
          .int()
          .meta({
            description:
              'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
            examples: [1],
          })
          .exactOptional(),
        Text: z
          .string()
          .nullable()
          .meta({ description: 'Specification Value Text.', deprecated: true })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/specificationvalue/:specificationValueId',
    sValidator(
      'param',
      z.object({
        specificationValueId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [143] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/specificationvalue/:specificationValueId',
    sValidator(
      'param',
      z.object({
        specificationValueId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        FieldId: z
          .int()
          .meta({
            description: 'Specification ID associated with this specification value.',
            examples: [193],
          }),
        IsActive: z
          .boolean()
          .meta({
            description: 'Enable (`true`) or disable (`false`) specification value.',
            examples: [true],
          })
          .exactOptional(),
        Name: z.string().meta({ description: 'Specification Value name.', examples: ['Metal'] }),
        Position: z
          .int()
          .meta({
            description:
              'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
            examples: [1],
          })
          .exactOptional(),
        Text: z
          .string()
          .nullable()
          .meta({ description: 'Specification Value Text.', deprecated: true })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit',
    sValidator('query', z.object({ refId: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/stockkeepingunit',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ActivateIfPossible: z
          .boolean()
          .meta({
            description:
              'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
            examples: [true],
          })
          .exactOptional(),
        CommercialConditionId: z
          .int()
          .meta({
            description:
              'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
            examples: [1],
          })
          .exactOptional(),
        CreationDate: z
          .string()
          .meta({
            description: "Date and time of the SKU's creation.",
            examples: ['2020-01-25T15:51:29.2614605'],
          })
          .exactOptional(),
        CubicWeight: z
          .number()
          .meta({
            description:
              '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
            examples: [0.1667],
          })
          .exactOptional(),
        Ean: z
          .string()
          .meta({
            description:
              'EAN code. Required only if `RefId` is not informed, but can be used alongside `RefId` as well.',
            examples: ['8949461894984'],
          })
          .exactOptional(),
        EstimatedDateArrival: z
          .string()
          .nullable()
          .meta({
            description:
              'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
            examples: [null],
          })
          .exactOptional(),
        Height: z
          .number()
          .meta({ description: 'SKU real height.', examples: [1] })
          .exactOptional(),
        Id: z
          .int()
          .meta({
            description:
              'SKU unique identifier. If not informed, it will be automatically generated by VTEX.',
            examples: [1],
          })
          .exactOptional(),
        IsActive: z
          .boolean()
          .meta({
            description: 'Shows if the SKU is active (`true`) or not (`false`).',
            examples: [false],
          })
          .exactOptional(),
        IsKit: z
          .boolean()
          .meta({
            description:
              'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
            examples: [false],
          })
          .exactOptional(),
        KitItensSellApart: z
          .boolean()
          .meta({ description: 'Defines if Kit components can be sold apart.', examples: [false] })
          .exactOptional(),
        Length: z
          .number()
          .meta({ description: 'SKU real length.', examples: [1] })
          .exactOptional(),
        ManufacturerCode: z
          .string()
          .meta({
            description:
              'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
            examples: ['123'],
          })
          .exactOptional(),
        MeasurementUnit: z
          .string()
          .meta({
            description:
              "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
            examples: ['un'],
          })
          .exactOptional(),
        ModalType: z
          .string()
          .nullable()
          .meta({
            description:
              'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
            examples: [null],
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({
            description:
              'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
            examples: ['Size 10'],
          }),
        PackagedHeight: z
          .number()
          .meta({ description: 'Height used for shipping calculation.', examples: [10] }),
        PackagedLength: z
          .number()
          .meta({ description: 'Length used for shipping calculation.', examples: [10] }),
        PackagedWeightKg: z
          .int()
          .meta({
            description:
              'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
            examples: [10],
          }),
        PackagedWidth: z
          .number()
          .meta({ description: 'Width used for shipping calculation.', examples: [10] }),
        ProductId: z
          .int()
          .meta({ description: 'ID of the Product associated with this SKU.', examples: [42] }),
        RefId: z
          .string()
          .meta({
            description:
              'Reference code used internally for organizational purposes. Must be unique. Required only if `Ean` is not informed, but can be used alongside `Ean` as well.',
            examples: ['B096QW8Y8Z'],
          })
          .exactOptional(),
        RewardValue: z
          .number()
          .meta({
            description:
              'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
            examples: [1],
          })
          .exactOptional(),
        UnitMultiplier: z
          .number()
          .meta({
            description:
              'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
            examples: [2],
          })
          .exactOptional(),
        Videos: z
          .array(z.string().meta({ description: 'URL', examples: ['https://www.youtube.com/'] }))
          .meta({ description: 'Videos URLs', examples: [['https://www.youtube.com/']] })
          .exactOptional(),
        WeightKg: z
          .number()
          .meta({
            description:
              'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
            examples: [1],
          })
          .exactOptional(),
        Width: z
          .number()
          .meta({ description: 'SKU real width.', examples: [1] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/copy/:skuIdfrom/:skuIdto/file/',
    sValidator(
      'param',
      z.object({
        skuIdfrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        skuIdto: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [2] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/disassociate/:skuId/file/:skuFileId',
    sValidator(
      'param',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        skuFileId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [32] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId',
    sValidator(
      'param',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/:skuId',
    sValidator(
      'param',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ActivateIfPossible: z
          .boolean()
          .meta({
            description:
              'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
            examples: [false],
          })
          .exactOptional(),
        CommercialConditionId: z
          .int()
          .meta({
            description:
              'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
            examples: [1],
          })
          .exactOptional(),
        CreationDate: z
          .string()
          .meta({
            description: "Date and time of the SKU's creation.",
            examples: ['2020-01-25T15:51:00'],
          })
          .exactOptional(),
        CubicWeight: z
          .number()
          .meta({
            description:
              '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
            examples: [0.1667],
          })
          .exactOptional(),
        EstimatedDateArrival: z
          .string()
          .nullable()
          .meta({
            description:
              'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
            examples: [null],
          })
          .exactOptional(),
        Height: z
          .number()
          .meta({ description: 'SKU real height.', examples: [1] })
          .exactOptional(),
        IsActive: z
          .boolean()
          .meta({
            description: 'Shows if the SKU is active (`true`) or not (`false`).',
            examples: [false],
          })
          .exactOptional(),
        IsKit: z
          .boolean()
          .meta({
            description:
              'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
            examples: [false],
          })
          .exactOptional(),
        KitItensSellApart: z
          .boolean()
          .meta({ description: 'Defines if Kit components can be sold apart.', examples: [false] })
          .exactOptional(),
        Length: z
          .number()
          .meta({ description: 'SKU real length.', examples: [1] })
          .exactOptional(),
        ManufacturerCode: z
          .string()
          .meta({
            description:
              'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
            examples: ['123'],
          })
          .exactOptional(),
        MeasurementUnit: z
          .string()
          .meta({
            description:
              "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
            examples: ['un'],
          })
          .exactOptional(),
        ModalType: z
          .string()
          .nullable()
          .meta({
            description:
              'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
            examples: [null],
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({
            description:
              'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
            examples: ['Size 10'],
          }),
        PackagedHeight: z
          .number()
          .meta({ description: 'Height used for shipping calculation.', examples: [10] }),
        PackagedLength: z
          .number()
          .meta({ description: 'Length used for shipping calculation.', examples: [10] }),
        PackagedWeightKg: z
          .int()
          .meta({
            description:
              'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
            examples: [10],
          }),
        PackagedWidth: z
          .number()
          .meta({ description: 'Width used for shipping calculation.', examples: [10] }),
        ProductId: z
          .int()
          .meta({ description: 'ID of the Product associated with this SKU.', examples: [42] }),
        RefId: z
          .string()
          .meta({
            description:
              'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
            examples: ['B096QW8Y8Z'],
          })
          .exactOptional(),
        RewardValue: z
          .number()
          .meta({
            description:
              'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
            examples: [1],
          })
          .exactOptional(),
        UnitMultiplier: z
          .number()
          .meta({
            description:
              'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
            examples: [2],
          })
          .exactOptional(),
        Videos: z
          .array(z.string().meta({ description: 'URL', examples: ['https://www.youtube.com/'] }))
          .meta({ description: 'Videos URLs', examples: [['https://www.youtube.com/']] })
          .exactOptional(),
        WeightKg: z
          .number()
          .meta({
            description:
              'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
            examples: [1],
          })
          .exactOptional(),
        Width: z
          .number()
          .meta({ description: 'SKU real width.', examples: [1] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/attachment',
    sValidator(
      'param',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/complement',
    sValidator(
      'param',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/complement/:complementTypeId',
    sValidator(
      'param',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        complementTypeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean',
    sValidator(
      'param',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean',
    sValidator(
      'param',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean/:ean',
    sValidator(
      'param',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        ean: z.string().meta({ examples: ['1234567'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean/:ean',
    sValidator(
      'param',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        ean: z.string().meta({ examples: ['ABC123'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file',
    sValidator(
      'param',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file',
    sValidator(
      'param',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [123456] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', SKUFileURLSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file',
    sValidator(
      'param',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file/:skuFileId',
    sValidator(
      'param',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [123456] }),
        skuFileId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [517] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', SKUFileURLSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file/:skuFileId',
    sValidator(
      'param',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        skuFileId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    sValidator(
      'param',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    sValidator(
      'param',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [21] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        FieldId: z
          .int()
          .meta({
            description: 'Specification unique identifier. This field cannot be updated.',
            examples: [32],
          }),
        FieldValueId: z
          .int()
          .meta({
            description:
              'Specification value unique identifier. This field can only be updated with other values of the same `FieldId`.',
            examples: [131],
          }),
        Id: z
          .int()
          .meta({
            description:
              'Specification and SKU association unique identifier. This field cannot be updated.',
            examples: [65],
          }),
        SkuId: z
          .int()
          .meta({
            description: 'SKU unique identifier. This field cannot be updated.',
            examples: [21],
          })
          .exactOptional(),
        Text: z
          .string()
          .meta({
            description:
              'Specification Value Name. This field is automatically updated if the `FieldValue` is updated. Otherwise, the value cannot be modified.',
            examples: ['Red'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    sValidator(
      'param',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1234568387] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        FieldId: z.int().meta({ description: 'Specification ID.', examples: [13] }),
        FieldValueId: z
          .int()
          .meta({
            description:
              'Specification Value ID. Required only for `FieldTypeId` as `5`, `6` and `7`.',
            examples: [101],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    sValidator(
      'param',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification/:specificationId',
    sValidator(
      'param',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        specificationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specificationvalue',
    sValidator(
      'param',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          FieldName: z
            .string()
            .meta({ description: 'Specification name.', examples: ['Material'] }),
          FieldValues: z
            .array(z.string().meta({ description: 'Specification value.', examples: ['M'] }))
            .meta({
              description:
                'Array of specification values. SKU Specifications must contain only one value.',
              examples: [['M']],
            }),
          GroupName: z.string().meta({ description: 'Group name.', examples: ['Composition'] }),
          RootLevelSpecification: z
            .boolean()
            .meta({ description: 'Root level specification.', examples: [true] }),
        })
        .meta({
          description: '',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunitkit',
    sValidator(
      'query',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        parentSkuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/stockkeepingunitkit',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Quantity: z.int().meta({ description: 'Component quantity.', examples: [3] }),
        StockKeepingUnitId: z
          .int()
          .meta({ description: 'Component SKU ID.', examples: [31018374] }),
        StockKeepingUnitParent: z
          .int()
          .meta({ description: 'SKU ID of the SKU Kit.', examples: [31018373] }),
        UnitPrice: z.number().meta({ description: 'Component price per unit.', examples: [15.5] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunitkit',
    sValidator(
      'query',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        parentSkuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunitkit/:kitId',
    sValidator(
      'param',
      z.object({
        kitId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunitkit/:kitId',
    sValidator(
      'param',
      z.object({
        kitId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/subcollection',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        CollectionId: z.int().meta({ description: 'SubCollection ID.', examples: [17] }),
        Name: z.string().meta({ description: 'SubCollection Name.', examples: ['group 1'] }),
        PreSale: z.boolean().meta({ description: 'Defines PreSale date.', examples: [false] }),
        Release: z.boolean().meta({ description: 'Defines Release date.', examples: [false] }),
        Type: z
          .string()
          .meta({
            description:
              'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
            examples: ['Inclusive'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/subcollection/:subCollectionId',
    sValidator(
      'param',
      z.object({
        subCollectionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [17] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/subcollection/:subCollectionId',
    sValidator(
      'param',
      z.object({
        subCollectionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [17] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        CollectionId: z.int().meta({ description: 'Collection ID.', examples: [17] }),
        Name: z.string().meta({ description: 'Subcollection Name.', examples: ['group 1'] }),
        PreSale: z.boolean().meta({ description: 'Defines PreSale date.', examples: [false] }),
        Release: z.boolean().meta({ description: 'Defines Release date.', examples: [false] }),
        Type: z
          .string()
          .meta({
            description:
              'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
            examples: ['Inclusive'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId',
    sValidator(
      'param',
      z.object({
        subCollectionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/subcollection/:subCollectionId/brand',
    sValidator(
      'param',
      z.object({
        subCollectionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        BrandId: z
          .int()
          .meta({ description: 'Unique identifier of a Brand.', examples: [2000000] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId/brand/:brandId',
    sValidator(
      'param',
      z.object({
        subCollectionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        brandId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId/brand/:categoryId',
    sValidator(
      'param',
      z.object({
        subCollectionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        categoryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/subcollection/:subCollectionId/category',
    sValidator(
      'param',
      z.object({
        subCollectionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        CategoryId: z
          .int()
          .meta({ description: 'Unique identifier of a Category.', examples: [0] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/subcollection/:subCollectionId/stockkeepingunit',
    sValidator(
      'param',
      z.object({
        subCollectionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        SkuId: z.int().meta({ description: 'Unique identifier of an SKU.', examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId/stockkeepingunit/:skuId',
    sValidator(
      'param',
      z.object({
        subCollectionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/supplier',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', SupplierRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/supplier/:supplierId',
    sValidator(
      'param',
      z.object({
        supplierId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', SupplierRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/supplier/:supplierId',
    sValidator(
      'param',
      z.object({
        supplierId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/category/tree/:categoryLevels',
    sValidator('param', z.object({ categoryLevels: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/variations/:productId',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/saleschannel/:salesChannelId',
    sValidator('param', z.object({ salesChannelId: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pub/sku/stockkeepingunitidsbyrefids',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .array(z.string().meta({ description: 'SKU Reference ID.', examples: ['799'] }))
        .meta({
          description:
            "Array with SKU reference IDs from which you need to retrieve the related SKU IDs. Don't repeat values in the array, or the API will return an error 500.",
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/specification/field/listByCategoryId/:categoryId',
    sValidator(
      'param',
      z.object({
        categoryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/specification/field/listTreeByCategoryId/:categoryId',
    sValidator(
      'param',
      z.object({
        categoryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/specification/fieldGet/:fieldId',
    sValidator(
      'param',
      z.object({
        fieldId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [88] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/specification/fieldvalue/:fieldId',
    sValidator(
      'param',
      z.object({
        fieldId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [34] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/specification/groupGet/:groupId',
    sValidator('param', z.object({ groupId: z.string().meta({ examples: ['6'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/brand/list',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/brand/pagedlist',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [5] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/brand/:brandId',
    sValidator('param', z.object({ brandId: z.string().meta({ examples: ['123'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/collection/search',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [2] }),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [15] }),
        orderByAsc: z.stringbool().meta({ examples: [true] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/collection/search/:searchTerms',
    sValidator('param', z.object({ searchTerms: z.string().meta({ examples: ['costume'] }) })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [15] })
          .exactOptional(),
        orderByAsc: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/commercialcondition/list',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/commercialcondition/:commercialConditionId',
    sValidator(
      'param',
      z.object({
        commercialConditionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/products/GetIndexedInfo/:productId',
    sValidator('param', z.object({ productId: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/products/GetProductAndSkuIds',
    sValidator(
      'query',
      z.object({
        categoryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        _from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        _to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/products/productget/:productId',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/products/productgetbyrefid/:refId',
    sValidator('param', z.object({ refId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/products/:productId/specification',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/products/:productId/specification',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', z.array(GetorUpdateProductSpecificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/saleschannel/list',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog_system/pvt/seller',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', UpdateSellerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/seller',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', CreateSellerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/seller/list',
    sValidator(
      'query',
      z.object({
        sc: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sellerType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        isBetterScope: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/seller/:sellerId',
    sValidator('param', z.object({ sellerId: z.string().meta({ examples: ['pedrostore'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sellers/:sellerId',
    sValidator('param', z.object({ sellerId: z.string().meta({ examples: ['pedrostore'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/sku/associateattachments',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        AttachmentNames: z
          .array(
            z
              .string()
              .meta({ description: 'Attachment Name.', examples: ['T-Shirt Customization'] }),
          )
          .meta({
            description:
              'Array with all the names of the attachments that you need to associate to the SKU.',
          }),
        SkuId: z.int().meta({ description: 'Unique identifier of the SKU.', examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/complements/:parentSkuId/:type',
    sValidator(
      'param',
      z.object({
        parentSkuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitByProductId/:productId',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitbyalternateId/:alternateId',
    sValidator(
      'param',
      z.object({
        alternateId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [10] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitbyean/:ean',
    sValidator('param', z.object({ ean: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitbyid/:skuId',
    sValidator(
      'param',
      z.object({
        skuId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [2001773] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        sc: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitidbyrefid/:refId',
    sValidator('param', z.object({ refId: z.string().meta({ examples: ['0001'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitids',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [25] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitidsbysaleschannel',
    sValidator(
      'query',
      z.object({
        sc: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        onlyAssigned: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/skuseller/changenotification/:sellerId/:sellerSkuId',
    sValidator(
      'param',
      z.object({
        sellerId: z.string().meta({ examples: ['101'] }),
        sellerSkuId: z.string().meta({ examples: ['1'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/skuseller/changenotification/:skuId',
    sValidator('param', z.object({ skuId: z.string().meta({ examples: ['10'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/skuseller/remove/:sellerId/:sellerSkuId',
    sValidator(
      'param',
      z.object({
        sellerId: z.string().meta({ examples: ['101'] }),
        sellerSkuId: z.string().meta({ examples: ['1'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/skuseller/:sellerId/:sellerSkuId',
    sValidator(
      'param',
      z.object({
        sellerId: z.string().meta({ examples: ['101'] }),
        sellerSkuId: z.string().meta({ examples: ['1'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog_system/pvt/specification/field',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', SpecificationsInsertFieldUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/specification/field',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', SpecificationsInsertFieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog_system/pvt/specification/fieldValue',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', SpecificationsUpdateFieldValueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/specification/fieldValue',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', SpecificationsInsertFieldValueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/specification/fieldValue/:fieldValueId',
    sValidator('param', z.object({ fieldValueId: z.string().meta({ examples: ['143'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/specification/groupbycategory/:categoryId',
    sValidator('param', z.object({ categoryId: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
