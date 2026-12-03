import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        listId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/addon/pvt/review/GetProductRate/:productId',
    sValidator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/attachment',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', AttachmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/attachment/:attachmentid',
    sValidator('param', type({ attachmentid: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/attachment/:attachmentid',
    sValidator('param', type({ attachmentid: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', AttachmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/attachment/:attachmentid',
    sValidator('param', type({ attachmentid: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/attachments',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/brand',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', BrandCreateUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/brand/:brandId',
    sValidator('param', type({ brandId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/brand/:brandId',
    sValidator('param', type({ brandId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', BrandCreateUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/brand/:brandId',
    sValidator('param', type({ brandId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/category',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', CreateCategoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/category/:categoryId',
    sValidator(
      'param',
      type({
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/category/:categoryId',
    sValidator(
      'param',
      type({
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        ActiveStoreFrontLink: type('boolean').describe(
          'If true, the Category link becomes active in store.',
        ),
        AdWordsRemarketingCode: type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        Description: type('string').describe(
          'Text used in meta description tag for Category page.',
        ),
        FatherCategoryId: type('number.integer | null').describe(
          'ID of the parent category, apply in case of category and subcategory.',
        ),
        GlobalCategoryId: type('number.integer').describe('Google Global Category ID.'),
        IsActive: type('boolean').describe(
          'If true, the Category page becomes available in store.',
        ),
        Keywords: type('string').describe('Substitute words for the Category.'),
        LomadeeCampaignCode: type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        Name: type('string').describe('Category name.'),
        Score: type('number.integer').describe('Score for search sorting order.'),
        ShowBrandFilter: type('boolean').describe(
          'If true, the Category page displays a Brand filter.',
        ),
        ShowInStoreFront: type('boolean').describe(
          'If true, the Category is shown in the top and side menu.',
        ),
        StockKeepingUnitSelectionMode: type('string').describe(
          'Defines how the SKU will be exhibited',
        ),
        Title: type('string').describe('Text used in title tag for Category page.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/collection',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        DateFrom: type('string').describe('Initial value date for the Collection.'),
        DateTo: type('string').describe('Final value date for the Collection.'),
        Highlight: type('boolean').describe('Defines if the Collection is highlighted or not.'),
        Name: type('string').describe('Collection Name.'),
        Searchable: type('boolean').describe('Defines if the Collection is searchable or not.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/collection/',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        DateFrom: type('string').describe(
          'Collection start date and time. If a future date and time are set, the collection will have a scheduled status.',
        ),
        DateTo: type('string').describe('Collection end date and time.'),
        Description: type('string').describe(
          "Collection's description for internal use, with the collection's details. It will not be used for search engines.",
        ),
        Highlight: type('boolean').describe(
          'Option if you want the collection to highlight specific products using a tag.',
        ),
        Name: type('string').describe("Collection's Name."),
        Searchable: type('boolean').describe(
          'Option making the collection searchable in the store.',
        ),
        TotalProducts: 'unknown',
        Type: 'unknown',
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/collection/inactive',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/collection/stockkeepingunit/importfileexample',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/collection/:collectionId',
    sValidator(
      'param',
      type({
        collectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/collection/:collectionId',
    sValidator(
      'param',
      type({
        collectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        DateFrom: type('string').describe('Initial value date for the Collection.'),
        DateTo: type('string').describe('Final value date for the Collection.'),
        Highlight: type('boolean').describe('Defines if the Collection is highlighted or not'),
        Name: type('string').describe('Collection Name.'),
        Searchable: type('boolean').describe('Defines if the Collection is searchable or not.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/collection/:collectionId',
    sValidator(
      'param',
      type({
        collectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/collection/:collectionId/position',
    sValidator(
      'param',
      type({
        collectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        position: type('number.integer').describe('SKU position.'),
        skuId: type('number.integer').describe('SKU ID.'),
        subCollectionId: type('number.integer').describe('Subcollection ID.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/collection/:collectionId/products',
    sValidator(
      'param',
      type({
        collectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Filter?': 'string',
        'Active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'Visible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'CategoryId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'BrandId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'SupplierId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'SalesChannelId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ReleaseFrom?': 'string',
        'ReleaseTo?': 'string',
        'SpecificationProduct?': 'string',
        'SpecificationFieldId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/collection/:collectionId/stockkeepingunit/importexclude',
    sValidator(
      'param',
      type({
        collectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'form',
      type({
        'file?': type('unknown').describe(
          'XLS file with information about products to be added to a Collection. The file must be an imported template from [Import Collection file example](https://developers.vtex.com/vtex-developer-docs/reference/get-importfileexample) endpoint.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/collection/:collectionId/stockkeepingunit/importinsert',
    sValidator(
      'param',
      type({
        collectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'form',
      type({
        'file?': type('unknown').describe(
          'XLS file with information about products to be added to a Collection. The file must be an imported template from [Import Collection file example](https://developers.vtex.com/vtex-developer-docs/reference/get-importfileexample) endpoint.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/collection/:collectionId/subcollection',
    sValidator(
      'param',
      type({
        collectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/product',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        'AdWordsRemarketingCode?': type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        'BrandId?': type('number.integer').describe(
          'ID of an existing Brand that will be associated with this product. It is mandatory to use either this field or the `BrandName` field.',
        ),
        'BrandName?': type('string').describe(
          'Name of the brand that will be associated with this product. It is mandatory to use either this field or the `BrandId` field. If you wish to create a new brand, that is, in case the brand does not exist yet, use this field instead of `BrandId`.',
        ),
        'CategoryId?': type('number.integer').describe(
          'ID of an existing Category that will be associated with this product. It is mandatory to use either this field or the `CategoryPath` field.',
        ),
        'CategoryPath?': type('string').describe(
          'Path of categories associated with this product, from the highest level of category to the lowest level, separated by `/`. It is mandatory to use either this field or the `CategoryId` field.',
        ),
        'Description?': type('string').describe('Product description.'),
        'DescriptionShort?': type('string').describe(
          'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
        ),
        'Id?': type('number.integer').describe(
          'Product’s unique numerical identifier. If not informed, it will be automatically generated by VTEX.',
        ),
        'IsActive?': type('boolean').describe('Activate (`true`) or inactivate (`false`) product.'),
        'IsVisible?': type('boolean').describe(
          'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
        ),
        'KeyWords?': type('string').describe(
          'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
        ),
        'LinkId?': type('string').describe(
          "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
        ),
        'LomadeeCampaignCode?': type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        'MetaTagDescription?': type('string').describe(
          'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
        ),
        Name: type('string').describe("Product's name. Limited to 150 characters."),
        'RefId?': type('string').describe('Product Reference Code.'),
        'ReleaseDate?': type('string').describe(
          'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
        ),
        'Score?': type('number.integer').describe(
          'Value used to set the priority on the search result page.',
        ),
        'ShowWithoutStock?': type('boolean').describe(
          'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
        ),
        'SupplierId?': 'number.integer | null',
        'TaxCode?': type('string').describe('Product tax code, used for tax calculation.'),
        'Title?': type('string').describe(
          "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/product/:productId',
    sValidator('param', type({ productId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/product/:productId',
    sValidator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        'AdWordsRemarketingCode?': type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        BrandId: type('number.integer').describe('Brand ID associated with this product.'),
        CategoryId: type('number.integer').describe('Category ID associated with this product.'),
        'DepartmentId?': type('number.integer').describe(
          "Department ID according to the product's category.",
        ),
        'Description?': type('string').describe('Product description.'),
        'DescriptionShort?': type('string').describe(
          'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
        ),
        'IsActive?': type('boolean').describe('Activate (`true`) or inactivate (`false`) product.'),
        'IsVisible?': type('boolean').describe(
          'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
        ),
        'KeyWords?': type('string').describe(
          'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
        ),
        'LinkId?': type('string').describe(
          "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
        ),
        'LomadeeCampaignCode?': type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        'MetaTagDescription?': type('string').describe(
          'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
        ),
        Name: type('string').describe("Product's name. Limited to 150 characters."),
        'RefId?': type('string').describe('Product Reference Code.'),
        'ReleaseDate?': type('string').describe(
          'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
        ),
        'Score?': type('number.integer').describe(
          'Value used to set the priority on the search result page.',
        ),
        'ShowWithoutStock?': type('boolean').describe(
          'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
        ),
        'SupplierId?': 'number.integer | null',
        'TaxCode?': type('string').describe('Product tax code, used for tax calculation.'),
        'Title?': type('string').describe(
          "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/product/:productId/salespolicy',
    sValidator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/product/:productId/salespolicy/:tradepolicyId',
    sValidator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        tradepolicyId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/product/:productId/salespolicy/:tradepolicyId',
    sValidator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        tradepolicyId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/product/:productId/similarcategory/',
    sValidator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/product/:productId/similarcategory/:categoryId',
    sValidator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/product/:productId/similarcategory/:categoryId',
    sValidator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/product/:productId/specification',
    sValidator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/product/:productId/specification',
    sValidator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        FieldId: type('number.integer').describe('Specification ID.'),
        'FieldValueId?': type('number.integer').describe(
          'Specification Value ID. Mandatory for `FieldTypeId` `5`, `6` and `7`. Must not be used for any other field types',
        ),
        'Text?': type('string').describe(
          'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/product/:productId/specification',
    sValidator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/product/:productId/specification/:specificationId',
    sValidator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        specificationId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/product/:productId/specificationvalue',
    sValidator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        FieldName: type('string').describe('Specification name.'),
        FieldValues: type(type('string').describe('Specification value.'))
          .array()
          .describe('Array of specification values.'),
        GroupName: type('string').describe('Group name.'),
        RootLevelSpecification: type('boolean').describe('Root level specification.'),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skuattachment',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        AttachmentId: type('number.integer').describe('Attachment ID.'),
        SkuId: type('number.integer').describe('Unique identifier of an SKU.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuattachment',
    sValidator(
      'query',
      type({
        'skuId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'attachmentId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuattachment/:skuAttachmentAssociationId',
    sValidator(
      'param',
      type({
        skuAttachmentAssociationId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skucomplement',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        ComplementTypeId: type('number.integer').describe(
          'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
        ),
        ParentSkuId: type('number.integer').describe(
          'ID of the Parent SKU, where the Complement is inserted.',
        ),
        SkuId: type('number.integer').describe(
          'ID of the SKU which will be inserted as a Complement in the Parent SKU.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/skucomplement/:skuComplementId',
    sValidator(
      'param',
      type({
        skuComplementId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skucomplement/:skuComplementId',
    sValidator(
      'param',
      type({
        skuComplementId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skuservice',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        IsActive: type('boolean').describe('Defines if the SKU Service is active or not.'),
        Name: type('string').describe('SKU Service Name. Maximum of 50 characters.'),
        SkuId: type('number.integer').describe('SKU ID.'),
        SkuServiceTypeId: type('number.integer').describe('SKU Service Type ID.'),
        SkuServiceValueId: type('number.integer').describe('SKU Service Value ID.'),
        Text: type('string').describe(
          'Internal description of the SKU Service. Maximum of 100 characters.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/skuservice/:skuServiceId',
    sValidator(
      'param',
      type({
        skuServiceId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/skuservice/:skuServiceId',
    sValidator(
      'param',
      type({
        skuServiceId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        IsActive: type('boolean').describe('Defines if the SKU Service is active or not.'),
        Name: type('string').describe('SKU Service Name. Maximum of 50 characters.'),
        SkuId: type('number.integer').describe('SKU ID.'),
        SkuServiceTypeId: type('number.integer').describe('SKU Service Type ID.'),
        SkuServiceValueId: type('number.integer').describe('SKU Service Value ID.'),
        Text: type('string').describe(
          'Internal description for the SKU Service. Maximum of 100 characters.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservice/:skuServiceId',
    sValidator(
      'param',
      type({
        skuServiceId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skuservicetype',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', SKUServiceTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/skuservicetype/:skuServiceTypeId',
    sValidator(
      'param',
      type({
        skuServiceTypeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/skuservicetype/:skuServiceTypeId',
    sValidator(
      'param',
      type({
        skuServiceTypeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', SKUServiceTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservicetype/:skuServiceTypeId',
    sValidator(
      'param',
      type({
        skuServiceTypeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skuservicetypeattachment',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        AttachmentId: type('number.integer').describe('Attachment ID.'),
        SkuServiceTypeId: type('number.integer').describe(
          'An explanation about the purpose of this instance.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservicetypeattachment',
    sValidator(
      'query',
      type({
        'attachmentId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'skuServiceTypeId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservicetypeattachment/:skuServiceTypeAttachmentId',
    sValidator(
      'param',
      type({
        skuServiceTypeAttachmentId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skuservicevalue',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', SKUServiceValueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/skuservicevalue/:skuServiceValueId',
    sValidator(
      'param',
      type({
        skuServiceValueId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/skuservicevalue/:skuServiceValueId',
    sValidator(
      'param',
      type({
        skuServiceValueId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', SKUServiceValueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservicevalue/:skuServiceValueId',
    sValidator(
      'param',
      type({
        skuServiceValueId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/specification',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        'CategoryId?': type('number.integer').describe(
          'Category ID associated with this specification.',
        ),
        'DefaultValue?': type('string').describe('Specification default value.'),
        'Description?': 'string | null',
        FieldGroupId: type('number.integer').describe(
          'ID of the group of specifications that contains the new specification.',
        ),
        FieldTypeId: type('number.integer').describe(
          'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        ),
        'IsActive?': type('boolean').describe(
          'Enable (`true`) or disable (`false`) specification.',
        ),
        'IsFilter?': type('boolean').describe(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
        ),
        'IsOnProductDetails?': type('boolean').describe(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
        ),
        'IsRequired?': type('boolean').describe(
          'Makes the specification mandatory (`true`) or optional (`false`).',
        ),
        'IsSideMenuLinkActive?': type('boolean').describe(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
        ),
        'IsStockKeepingUnit?': type('boolean').describe(
          'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
        ),
        'IsTopMenuLinkActive?': type('boolean').describe(
          "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
        ),
        'IsWizard?': 'boolean | null',
        Name: type('string').describe('Specification name.'),
        'Position?': type('number.integer').describe(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/specification/nonstructured',
    sValidator(
      'query',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/specification/nonstructured',
    sValidator(
      'query',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/specification/nonstructured/:Id',
    sValidator(
      'param',
      type({
        Id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/specification/nonstructured/:Id',
    sValidator(
      'param',
      type({
        Id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/specification/:specificationId',
    sValidator(
      'param',
      type({
        specificationId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/specification/:specificationId',
    sValidator(
      'param',
      type({
        specificationId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        CategoryId: type('number.integer').describe('Specification Category ID.'),
        DefaultValue: type('string').describe('Specification Default Value.'),
        Description: type('string').describe('Specification Description.'),
        FieldGroupId: type('number.integer').describe(
          'Numerical ID of the Group of Specifications that contains the new Specification.',
        ),
        FieldTypeId: type('number.integer').describe(
          'Field Type can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        ),
        IsActive: type('boolean').describe('Defines if the Specification is active or not.'),
        IsFilter: type('boolean').describe('Defines if the Specification can be used as a Filter.'),
        IsOnProductDetails: type('boolean').describe(
          'Defines if the Specification will be  shown on the Product screen in the specification area.',
        ),
        IsRequired: type('boolean').describe('Defines if the Specification is required or not.'),
        IsSideMenuLinkActive: type('boolean').describe(
          'Defines if the Specification is shown in the side menu.',
        ),
        IsStockKeepingUnit: type('boolean').describe(
          'Defines if the Specification is applied to a specific SKU.',
        ),
        IsTopMenuLinkActive: type('boolean').describe(
          'Defines if the Specification is shown in the main menu of the site.',
        ),
        IsWizard: type('boolean').describe('Deprecated'),
        Name: type('string').describe('Specification Name.'),
        Position: type('number.integer').describe(
          "The current Specification's position in comparison to the other Specifications.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/specificationgroup',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', SpecificationGroupInsertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/specificationgroup/:groupId',
    sValidator(
      'param',
      type({
        groupId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        CategoryId: type('number.integer').describe(
          'Category ID where the Specification Group is contained.',
        ),
        Id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Specification Group ID.',
        ),
        Name: type('string').describe('Specification Group Name.'),
        Position: type('number.integer').describe('Specification Group Position.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/specificationvalue',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        FieldId: type('number.integer').describe(
          'Specification ID associated with this specification value.',
        ),
        'IsActive?': type('boolean').describe(
          'Enable (`true`) or disable (`false`) specification value.',
        ),
        Name: type('string').describe('Specification Value name.'),
        'Position?': type('number.integer').describe(
          'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
        ),
        'Text?': type('string | null').describe('Specification Value Text.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/specificationvalue/:specificationValueId',
    sValidator(
      'param',
      type({
        specificationValueId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/specificationvalue/:specificationValueId',
    sValidator(
      'param',
      type({
        specificationValueId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        FieldId: type('number.integer').describe(
          'Specification ID associated with this specification value.',
        ),
        'IsActive?': type('boolean').describe(
          'Enable (`true`) or disable (`false`) specification value.',
        ),
        Name: type('string').describe('Specification Value name.'),
        'Position?': type('number.integer').describe(
          'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
        ),
        'Text?': type('string | null').describe('Specification Value Text.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit',
    sValidator('query', type({ refId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/stockkeepingunit',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        'ActivateIfPossible?': type('boolean').describe(
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
        ),
        'CommercialConditionId?': type('number.integer').describe(
          'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
        ),
        'CreationDate?': type('string').describe("Date and time of the SKU's creation."),
        'CubicWeight?': type('number').describe(
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
        ),
        'Ean?': type('string').describe(
          'EAN code. Required only if `RefId` is not informed, but can be used alongside `RefId` as well.',
        ),
        'EstimatedDateArrival?': type('string | null').describe(
          'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        ),
        'Height?': type('number').describe('SKU real height.'),
        'Id?': type('number.integer').describe(
          'SKU unique identifier. If not informed, it will be automatically generated by VTEX.',
        ),
        'IsActive?': type('boolean').describe(
          'Shows if the SKU is active (`true`) or not (`false`).',
        ),
        'IsKit?': type('boolean').describe(
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
        ),
        'KitItensSellApart?': type('boolean').describe(
          'Defines if Kit components can be sold apart.',
        ),
        'Length?': type('number').describe('SKU real length.'),
        'ManufacturerCode?': type('string').describe(
          'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
        ),
        'MeasurementUnit?': type('string').describe(
          "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
        ),
        'ModalType?': type('string | null').describe(
          'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        ),
        Name: type('string').describe(
          'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
        ),
        PackagedHeight: type('number').describe('Height used for shipping calculation.'),
        PackagedLength: type('number').describe('Length used for shipping calculation.'),
        PackagedWeightKg: type('number.integer').describe(
          'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
        PackagedWidth: type('number').describe('Width used for shipping calculation.'),
        ProductId: type('number.integer').describe('ID of the Product associated with this SKU.'),
        'RefId?': type('string').describe(
          'Reference code used internally for organizational purposes. Must be unique. Required only if `Ean` is not informed, but can be used alongside `Ean` as well.',
        ),
        'RewardValue?': type('number').describe(
          'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
        ),
        'UnitMultiplier?': type('number').describe(
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
        ),
        'Videos?': type(type('string').describe('URL')).array().describe('Videos URLs'),
        'WeightKg?': type('number').describe(
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
        'Width?': type('number').describe('SKU real width.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/copy/:skuIdfrom/:skuIdto/file/',
    sValidator(
      'param',
      type({
        skuIdfrom: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        skuIdto: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/disassociate/:skuId/file/:skuFileId',
    sValidator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        skuFileId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId',
    sValidator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/:skuId',
    sValidator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        'ActivateIfPossible?': type('boolean').describe(
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
        ),
        'CommercialConditionId?': type('number.integer').describe(
          'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
        ),
        'CreationDate?': type('string').describe("Date and time of the SKU's creation."),
        'CubicWeight?': type('number').describe(
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
        ),
        'EstimatedDateArrival?': type('string | null').describe(
          'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        ),
        'Height?': type('number').describe('SKU real height.'),
        'IsActive?': type('boolean').describe(
          'Shows if the SKU is active (`true`) or not (`false`).',
        ),
        'IsKit?': type('boolean').describe(
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
        ),
        'KitItensSellApart?': type('boolean').describe(
          'Defines if Kit components can be sold apart.',
        ),
        'Length?': type('number').describe('SKU real length.'),
        'ManufacturerCode?': type('string').describe(
          'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
        ),
        'MeasurementUnit?': type('string').describe(
          "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
        ),
        'ModalType?': type('string | null').describe(
          'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        ),
        Name: type('string').describe(
          'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
        ),
        PackagedHeight: type('number').describe('Height used for shipping calculation.'),
        PackagedLength: type('number').describe('Length used for shipping calculation.'),
        PackagedWeightKg: type('number.integer').describe(
          'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
        PackagedWidth: type('number').describe('Width used for shipping calculation.'),
        ProductId: type('number.integer').describe('ID of the Product associated with this SKU.'),
        'RefId?': type('string').describe(
          'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
        ),
        'RewardValue?': type('number').describe(
          'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
        ),
        'UnitMultiplier?': type('number').describe(
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
        ),
        'Videos?': type(type('string').describe('URL')).array().describe('Videos URLs'),
        'WeightKg?': type('number').describe(
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
        'Width?': type('number').describe('SKU real width.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/attachment',
    sValidator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/complement',
    sValidator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/complement/:complementTypeId',
    sValidator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        complementTypeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean',
    sValidator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean',
    sValidator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean/:ean',
    sValidator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        ean: 'string',
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean/:ean',
    sValidator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        ean: 'string',
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file',
    sValidator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file',
    sValidator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', SKUFileURLSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file',
    sValidator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file/:skuFileId',
    sValidator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        skuFileId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', SKUFileURLSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file/:skuFileId',
    sValidator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        skuFileId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    sValidator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    sValidator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        FieldId: type('number.integer').describe(
          'Specification unique identifier. This field cannot be updated.',
        ),
        FieldValueId: type('number.integer').describe(
          'Specification value unique identifier. This field can only be updated with other values of the same `FieldId`.',
        ),
        Id: type('number.integer').describe(
          'Specification and SKU association unique identifier. This field cannot be updated.',
        ),
        'SkuId?': type('number.integer').describe(
          'SKU unique identifier. This field cannot be updated.',
        ),
        'Text?': type('string').describe(
          'Specification Value Name. This field is automatically updated if the `FieldValue` is updated. Otherwise, the value cannot be modified.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    sValidator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        FieldId: type('number.integer').describe('Specification ID.'),
        'FieldValueId?': type('number.integer').describe(
          'Specification Value ID. Required only for `FieldTypeId` as `5`, `6` and `7`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    sValidator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification/:specificationId',
    sValidator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        specificationId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specificationvalue',
    sValidator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        FieldName: type('string').describe('Specification name.'),
        FieldValues: type(type('string').describe('Specification value.'))
          .array()
          .describe(
            'Array of specification values. SKU Specifications must contain only one value.',
          ),
        GroupName: type('string').describe('Group name.'),
        RootLevelSpecification: type('boolean').describe('Root level specification.'),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunitkit',
    sValidator(
      'query',
      type({
        'skuId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'parentSkuId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/stockkeepingunitkit',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        Quantity: type('number.integer').describe('Component quantity.'),
        StockKeepingUnitId: type('number.integer').describe('Component SKU ID.'),
        StockKeepingUnitParent: type('number.integer').describe('SKU ID of the SKU Kit.'),
        UnitPrice: type('number').describe('Component price per unit.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunitkit',
    sValidator(
      'query',
      type({
        'skuId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'parentSkuId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunitkit/:kitId',
    sValidator(
      'param',
      type({
        kitId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunitkit/:kitId',
    sValidator(
      'param',
      type({
        kitId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/subcollection',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        CollectionId: type('number.integer').describe('SubCollection ID.'),
        Name: type('string').describe('SubCollection Name.'),
        PreSale: type('boolean').describe('Defines PreSale date.'),
        Release: type('boolean').describe('Defines Release date.'),
        Type: type('string').describe(
          'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/subcollection/:subCollectionId',
    sValidator(
      'param',
      type({
        subCollectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/subcollection/:subCollectionId',
    sValidator(
      'param',
      type({
        subCollectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        CollectionId: type('number.integer').describe('Collection ID.'),
        Name: type('string').describe('Subcollection Name.'),
        PreSale: type('boolean').describe('Defines PreSale date.'),
        Release: type('boolean').describe('Defines Release date.'),
        Type: type('string').describe(
          'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId',
    sValidator(
      'param',
      type({
        subCollectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/subcollection/:subCollectionId/brand',
    sValidator(
      'param',
      type({
        subCollectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({ BrandId: type('number.integer').describe('Unique identifier of a Brand.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId/brand/:brandId',
    sValidator(
      'param',
      type({
        subCollectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        brandId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId/brand/:categoryId',
    sValidator(
      'param',
      type({
        subCollectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/subcollection/:subCollectionId/category',
    sValidator(
      'param',
      type({
        subCollectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({ CategoryId: type('number.integer').describe('Unique identifier of a Category.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/subcollection/:subCollectionId/stockkeepingunit',
    sValidator(
      'param',
      type({
        subCollectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({ SkuId: type('number.integer').describe('Unique identifier of an SKU.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId/stockkeepingunit/:skuId',
    sValidator(
      'param',
      type({
        subCollectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/supplier',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', SupplierRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/supplier/:supplierId',
    sValidator(
      'param',
      type({
        supplierId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', SupplierRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/supplier/:supplierId',
    sValidator(
      'param',
      type({
        supplierId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/category/tree/:categoryLevels',
    sValidator('param', type({ categoryLevels: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/variations/:productId',
    sValidator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/saleschannel/:salesChannelId',
    sValidator('param', type({ salesChannelId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pub/sku/stockkeepingunitidsbyrefids',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type(type('string').describe('SKU Reference ID.'))
        .array()
        .describe(
          "Array with SKU reference IDs from which you need to retrieve the related SKU IDs. Don't repeat values in the array, or the API will return an error 500.",
        ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/specification/field/listByCategoryId/:categoryId',
    sValidator(
      'param',
      type({
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/specification/field/listTreeByCategoryId/:categoryId',
    sValidator(
      'param',
      type({
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/specification/fieldGet/:fieldId',
    sValidator(
      'param',
      type({
        fieldId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/specification/fieldvalue/:fieldId',
    sValidator(
      'param',
      type({
        fieldId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/specification/groupGet/:groupId',
    sValidator('param', type({ groupId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/brand/list',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/brand/pagedlist',
    sValidator(
      'query',
      type({
        pageSize: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        page: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/brand/:brandId',
    sValidator('param', type({ brandId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/collection/search',
    sValidator(
      'query',
      type({
        page: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        pageSize: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        orderByAsc: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/collection/search/:searchTerms',
    sValidator('param', type({ searchTerms: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'orderByAsc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/commercialcondition/list',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/commercialcondition/:commercialConditionId',
    sValidator(
      'param',
      type({
        commercialConditionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/products/GetIndexedInfo/:productId',
    sValidator('param', type({ productId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/products/GetProductAndSkuIds',
    sValidator(
      'query',
      type({
        'categoryId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        '_from?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        '_to?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/products/productget/:productId',
    sValidator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/products/productgetbyrefid/:refId',
    sValidator('param', type({ refId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/products/:productId/specification',
    sValidator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/products/:productId/specification',
    sValidator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', type(GetorUpdateProductSpecificationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/saleschannel/list',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog_system/pvt/seller',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', UpdateSellerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/seller',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', CreateSellerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/seller/list',
    sValidator(
      'query',
      type({
        'sc?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sellerType?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'isBetterScope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/seller/:sellerId',
    sValidator('param', type({ sellerId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sellers/:sellerId',
    sValidator('param', type({ sellerId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/sku/associateattachments',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        AttachmentNames: type(type('string').describe('Attachment Name.'))
          .array()
          .describe(
            'Array with all the names of the attachments that you need to associate to the SKU.',
          ),
        SkuId: type('number.integer').describe('Unique identifier of the SKU.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/complements/:parentSkuId/:type',
    sValidator(
      'param',
      type({
        parentSkuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        type: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitByProductId/:productId',
    sValidator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitbyalternateId/:alternateId',
    sValidator(
      'param',
      type({
        alternateId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitbyean/:ean',
    sValidator('param', type({ ean: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitbyid/:skuId',
    sValidator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'sc?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitidbyrefid/:refId',
    sValidator('param', type({ refId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitids',
    sValidator(
      'query',
      type({
        page: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        pagesize: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitidsbysaleschannel',
    sValidator(
      'query',
      type({
        sc: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'onlyAssigned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/skuseller/changenotification/:sellerId/:sellerSkuId',
    sValidator('param', type({ sellerId: 'string', sellerSkuId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/skuseller/changenotification/:skuId',
    sValidator('param', type({ skuId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/skuseller/remove/:sellerId/:sellerSkuId',
    sValidator('param', type({ sellerId: 'string', sellerSkuId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/skuseller/:sellerId/:sellerSkuId',
    sValidator('param', type({ sellerId: 'string', sellerSkuId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog_system/pvt/specification/field',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', SpecificationsInsertFieldUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/specification/field',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', SpecificationsInsertFieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog_system/pvt/specification/fieldValue',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', SpecificationsUpdateFieldValueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/specification/fieldValue',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', SpecificationsInsertFieldValueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/specification/fieldValue/:fieldValueId',
    sValidator('param', type({ fieldValueId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/specification/groupbycategory/:categoryId',
    sValidator('param', type({ categoryId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
