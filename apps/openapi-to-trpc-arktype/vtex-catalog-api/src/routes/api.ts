import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttachmentRequestSchema,
  AttachmentResponseSchema,
  BrandCreateUpdateSchema,
  BrandGetSchema,
  CategorySchema,
  CategorySpecificationSchema,
  CreateCategoryRequestSchema,
  CreateSellerRequestSchema,
  GetCategoryTreeSchema,
  GetSKUAltIDSchema,
  GetSKUandContextSchema,
  GetSpecFieldValueSchema,
  GetorUpdateProductSpecificationSchema,
  SKUServiceSchema,
  SKUServiceTypeRequestSchema,
  SKUServiceTypeResponseSchema,
  SKUServiceValueRequestSchema,
  SKUServiceValueResponseSchema,
  SKUSpecificationResponseSchema,
  SkuComplementSchema,
  SkuKitSchema,
  SkulistbyProductIdSchema,
  SpecificationGroupInsertRequestSchema,
  SpecificationsGroupSchema,
  SpecificationsInsertFieldRequestSchema,
  SpecificationsInsertFieldUpdateRequestSchema,
  SpecificationsInsertFieldValueRequestSchema,
  SpecificationsUpdateFieldValueRequestSchema,
  SupplierRequestSchema,
  SupplierResponseSchema,
  UpdateSellerRequestSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAddonPvtGiftlistGetListId: t.procedure
    .input(type({ listId: 'number.integer' }))
    .output(
      type({
        'IsPublic?': type('boolean').describe('Defines if the gift list is public.'),
        'address?': type('string | null').describe('Address of the gift list.'),
        'dateCreated?': type('string').describe('Date when the gift list was created.'),
        'eventCity?': type('string').describe('City of the event associated with the Gift List.'),
        'eventDate?': type('string').describe('Date of the event associated with the Gift List.'),
        'eventLocation?': type('string').describe(
          'Location of the event associated with the Gift List.',
        ),
        'eventState?': type('string').describe('State of the event associated with the Gift List.'),
        'fileId?': type('number.integer | null').describe('File ID.'),
        'fileUrl?': type('string | null').describe('File URL.'),
        'giftCardId?': type('number.integer').describe('Gift Card ID.'),
        'giftCardRechargeSkuId?': type('number.integer | null').describe(
          'ID of the SKU that recharges the gift card.',
        ),
        'giftListId?': type('number.integer').describe('Gift List ID.'),
        'giftListMembers?': type(
          type({
            'clientId?': type('string | null').describe('Client ID.'),
            'giftListId?': type('number.integer').describe('Gift List ID.'),
            'giftListMemberId?': type('number.integer').describe('Gift List member ID.'),
            'isActive?': type('boolean').describe(
              'Defines if the Gift List user is active or not.',
            ),
            'isAdmin?': type('boolean').describe(
              'Defines if the Gift List member is an administrator of the Gift List or not.',
            ),
            'name?': type('string').describe('Name of the Gift List member.'),
            'surname?': type('string').describe('Surname of the Gift List member.'),
            'text1?': type('string | null').describe('Complementary text.'),
            'text2?': type('string | null').describe('Complementary text.'),
            'title?': type('string | null').describe('Title of the Gift List member.'),
            'userId?': type('string').describe('User ID.'),
          }).describe('Object with information about each gift list member.'),
        )
          .array()
          .describe('Array of members of the gift list.'),
        'giftListSkuIds?': type(type('string').describe('SKU ID.'))
          .array()
          .describe('Array with the IDs of SKUs that are part of the gift list.'),
        'giftListTypeId?': type('number.integer').describe('Gift List Type ID.'),
        'giftListTypeName?': type('string').describe('Gift List Type name.'),
        'isActive?': type('boolean').describe('Defines if the gift list is active.'),
        'isAddressOk?': type('boolean').describe('Validates the address of the gift list.'),
        'memberNames?': type('string').describe('Name of the members of the gift list.'),
        'message?': type('string').describe('Gift List message.'),
        'name?': type('string').describe('Gift List name.'),
        'profileSystemUserAddressName?': type('string').describe("Name of the user's address."),
        'profileSystemUserId?': type('string').describe('User ID on Profile System.'),
        'shipsToOwner?': type('boolean').describe(
          'Defines if items purchased from the gift list will be shipped to the owner of the gift list.',
        ),
        'telemarketingId?': type('number.integer | null').describe('Telemarketing ID.'),
        'telemarketingObservation?': type('string').describe('Telemarketing observation.'),
        'urlFolder?': type('string').describe(
          'Slug of the gift list that will be part of its URL.',
        ),
        'userId?': type('string').describe('User ID.'),
        'version?': type('number.integer').describe('Version of the gift list.'),
      }).describe('Object with information about the Gift List.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAddonPvtReviewGetProductRateProductId: t.procedure
    .input(type({ productId: 'number.integer' }))
    .output(type('number').describe('Review rate numeber.'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtAttachment: t.procedure
    .input(AttachmentRequestSchema)
    .output(AttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtAttachmentAttachmentid: t.procedure
    .input(type({ attachmentid: 'string' }))
    .output(AttachmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtAttachmentAttachmentid: t.procedure
    .input(
      type({
        attachmentid: 'string',
        Domains: type(
          type({
            'DomainValues?': type('string').describe('Allowed key values.'),
            'FieldName?': type('string').describe('Attachment key name.'),
            'MaxCaracters?': type('string').describe(
              'Maximum number of characters in the attachment key.',
            ),
          }),
        )
          .array()
          .describe('List of characteristics related to the attachment.'),
        IsActive: type('boolean').describe('Defines if the attachment is active or not.'),
        IsRequired: type('boolean').describe('Defines if the attachment is required or not.'),
        Name: type('string').describe('Attachment Name.'),
      }),
    )
    .output(AttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtAttachmentAttachmentid: t.procedure
    .input(type({ attachmentid: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtAttachments: t.procedure
    .output(
      type({
        'Data?': type(AttachmentResponseSchema)
          .array()
          .describe('Array containing attachments data.'),
        'Page?': type('number.integer').describe('Current page of results.'),
        'Size?': type('number.integer').describe('Total number of results in the current page.'),
        'TotalPage?': type('number.integer').describe('Total number of pages with results.'),
        'TotalRows?': type('number.integer').describe('Total number of rows with results.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtBrand: t.procedure
    .input(BrandCreateUpdateSchema)
    .output(BrandCreateUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtBrandBrandId: t.procedure
    .input(type({ brandId: 'string' }))
    .output(BrandCreateUpdateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtBrandBrandId: t.procedure
    .input(
      type({
        brandId: 'string',
        'Active?': type('boolean').describe(
          'Defines if the brand is active (`true`) or not (`false`).',
        ),
        'AdWordsRemarketingCode?': type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        Id: type('number.integer').describe("Brand's unique numerical identifier."),
        'Keywords?': type('string').describe(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - Alternative search terms that will lead to the specific brand. The user can find the desired brand even when misspelling it. Used especially when words are of foreign origin and have a distinct spelling that is transcribed into a generic one, or when small spelling mistakes occur.\r\n',
        ),
        'LinkId?': type('string | null').describe(
          'Brand page slug. Only lowercase letters and hyphens (`-`) are allowed.',
        ),
        'LomadeeCampaignCode?': type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        'MenuHome?': type('boolean').describe(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - Defines if the Brand appears in the Department Menu control (`<vtex.cmc:departmentNavigator/>`).\r\n',
        ),
        Name: type('string').describe('Brand name.'),
        'Score?': type('number.integer | null').describe(
          'Store Framework - Deprecated\r\nLegacy CMS Portal - Value used to set the priority on the search result page.\r\n',
        ),
        'SiteTitle?': type('string').describe('Meta Title for the Brand page.'),
        'Text?': type('string').describe(
          'Meta Description for the Brand page. A brief description of the brand, displayed by search engines. Since search engines can only display less than 150 characters, we recommend not exceeding this character limit when creating the description.',
        ),
      }),
    )
    .output(BrandCreateUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtBrandBrandId: t.procedure.input(type({ brandId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCatalogPvtCategory: t.procedure
    .input(CreateCategoryRequestSchema)
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtCategoryCategoryId: t.procedure
    .input(type({ categoryId: 'number.integer' }))
    .output(CategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtCategoryCategoryId: t.procedure
    .input(
      type({
        categoryId: 'number.integer',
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
    )
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtCollection: t.procedure
    .input(
      type({
        DateFrom: type('string').describe('Initial value date for the Collection.'),
        DateTo: type('string').describe('Final value date for the Collection.'),
        Highlight: type('boolean').describe('Defines if the Collection is highlighted or not.'),
        Name: type('string').describe('Collection Name.'),
        Searchable: type('boolean').describe('Defines if the Collection is searchable or not.'),
      }),
    )
    .output(
      type({
        'DateFrom?': type('string').describe('Initial value date for the Collection.'),
        'DateTo?': type('string').describe('Final value date for the Collection.'),
        'Description?': type('string | null').describe('Collection description.'),
        'Highlight?': type('boolean').describe('Defines if the Collection is highlighted or not.'),
        'Id?': type('number.integer').describe('Collection ID.'),
        'Name?': type('string').describe('Collection Name.'),
        'Searchable?': type('boolean').describe('Defines if the Collection is searchable or not.'),
        'TotalProducts?': type('number.integer').describe(
          'Total quantity of products in the collection.',
        ),
        'Type?': type('string').describe('Type of collection.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtCollection: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtCollectionInactive: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiCatalogPvtCollectionStockkeepingunitImportfileexample: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiCatalogPvtCollectionCollectionId: t.procedure
    .input(type({ collectionId: 'number.integer' }))
    .output(
      type({
        'DateFrom?': type('string').describe('Initial value date for the Collection.'),
        'DateTo?': type('string').describe('Final value date for the Collection.'),
        'Description?': type('string | null').describe('Collection description.'),
        'Highlight?': type('boolean').describe('Defines if the Collection is highlighted or not.'),
        'Id?': type('number.integer').describe('Collection ID.'),
        'Name?': type('string').describe('Collection Name.'),
        'Searchable?': type('boolean').describe('Defines if the Collection is searchable or not.'),
        'TotalProducts?': type('number.integer').describe(
          'Total quantity of products in the collection.',
        ),
        'Type?': type('string').describe('Type of collection.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtCollectionCollectionId: t.procedure
    .input(
      type({
        collectionId: 'number.integer',
        DateFrom: type('string').describe('Initial value date for the Collection.'),
        DateTo: type('string').describe('Final value date for the Collection.'),
        Highlight: type('boolean').describe('Defines if the Collection is highlighted or not'),
        Name: type('string').describe('Collection Name.'),
        Searchable: type('boolean').describe('Defines if the Collection is searchable or not.'),
      }),
    )
    .output(
      type({
        'DateFrom?': type('string').describe('Initial value date for the Collection.'),
        'DateTo?': type('string').describe('Final value date for the Collection.'),
        'Description?': type('string | null').describe('Collection description.'),
        'Highlight?': type('boolean').describe('Defines if the Collection is highlighted or not.'),
        'Id?': type('number.integer').describe('Collection ID.'),
        'Name?': type('string').describe('Collection Name.'),
        'Searchable?': type('boolean').describe('Defines if the Collection is searchable or not.'),
        'TotalProducts?': type('number.integer').describe(
          'Total quantity of products in the collection.',
        ),
        'Type?': type('string').describe('Type of collection.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtCollectionCollectionId: t.procedure
    .input(type({ collectionId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtCollectionCollectionIdPosition: t.procedure
    .input(
      type({
        collectionId: 'number.integer',
        position: type('number.integer').describe('SKU position.'),
        skuId: type('number.integer').describe('SKU ID.'),
        subCollectionId: type('number.integer').describe('Subcollection ID.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtCollectionCollectionIdProducts: t.procedure
    .input(
      type({
        collectionId: 'number.integer',
        'page?': 'number.integer',
        'pageSize?': 'number.integer',
        'Filter?': 'string',
        'Active?': 'boolean',
        'Visible?': 'boolean',
        'CategoryId?': 'number.integer',
        'BrandId?': 'number.integer',
        'SupplierId?': 'number.integer',
        'SalesChannelId?': 'number.integer',
        'ReleaseFrom?': 'string',
        'ReleaseTo?': 'string',
        'SpecificationProduct?': 'string',
        'SpecificationFieldId?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtCollectionCollectionIdStockkeepingunitImportexclude: t.procedure
    .input(type({ collectionId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtCollectionCollectionIdStockkeepingunitImportinsert: t.procedure
    .input(type({ collectionId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtCollectionCollectionIdSubcollection: t.procedure
    .input(type({ collectionId: 'number.integer' }))
    .output(
      type(
        type({
          'CollectionId?': type('number.integer').describe('Collection ID.'),
          'Id?': type('number.integer').describe('Subcollection ID.'),
          'Name?': type('string').describe('Subcollection Name.'),
          'PreSale?': type('boolean').describe('Defines if the collection is on PreSale.'),
          'Release?': type('boolean').describe('Defines if the collection is a new released one.'),
          'Type?': type('string').describe(
            'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
          ),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtProduct: t.procedure
    .input(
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
    )
    .output(
      type({
        'AdWordsRemarketingCode?': type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        'BrandId?': type('number.integer').describe('Brand ID associated with this product.'),
        'CategoryId?': type('number.integer').describe('Category ID associated with this product.'),
        'DepartmentId?': type('number.integer').describe(
          "Department ID according to the product's category.",
        ),
        'Description?': type('string').describe('Product description.'),
        'DescriptionShort?': type('string').describe(
          'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
        ),
        'Id?': type('number.integer').describe('Product’s unique numerical identifier.'),
        'IsActive?': type('boolean').describe('Activate (`true`) or inactivate (`false`) product.'),
        'IsVisible?': type('boolean').describe(
          'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
        ),
        'KeyWords?': type('string').describe(
          'Store Framework: Deprecated. \r\nLegacy CMS Portal:  Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
        ),
        'LinkId?': type('string').describe(
          "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
        ),
        'LomadeeCampaignCode?': type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        'MetaTagDescription?': type('string').describe(
          "Brief description of the product for SEO. It's recommended that you don't exceed 150 characters.",
        ),
        'Name?': type('string').describe("Product's name. Limited to 150 characters."),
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
        'TaxCode?': type('string').describe('Product tax  code, used for tax calculation.'),
        'Title?': type('string').describe(
          "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtProductProductId: t.procedure
    .input(type({ productId: 'string' }))
    .output(
      type({
        'AdWordsRemarketingCode?': type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        'BrandId?': type('number.integer').describe('Brand ID associated with this product.'),
        'CategoryId?': type('number.integer').describe('Category ID associated with this product.'),
        'DepartmentId?': type('number.integer').describe(
          "Department ID according to the product's category.",
        ),
        'Description?': type('string').describe('Product description.'),
        'DescriptionShort?': type('string').describe(
          'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
        ),
        'Id?': type('number.integer').describe('Product’s unique numerical identifier.'),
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
        'Name?': type('string').describe("Product's name. Limited to 150 characters."),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtProductProductId: t.procedure
    .input(
      type({
        productId: 'number.integer',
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
    )
    .output(
      type({
        'AdWordsRemarketingCode?': type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        'BrandId?': type('number.integer').describe('Brand ID associated with this product.'),
        'CategoryId?': type('number.integer').describe('Category ID associated with this product.'),
        'DepartmentId?': type('number.integer').describe(
          "Department ID according to the product's category.",
        ),
        'Description?': type('string').describe('Product description.'),
        'DescriptionShort?': type('string').describe(
          'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
        ),
        'Id?': type('number.integer').describe('Product’s unique numerical identifier.'),
        'IsActive?': type('boolean').describe('Activate (`true`) or inactivate (`false`) product.'),
        'IsVisible?': type('boolean').describe(
          'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
        ),
        'KeyWords?': type('string').describe(
          'Store Framework: Deprecated. \r\nLegacy CMS Portal:  Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
        ),
        'LinkId?': type('string').describe(
          "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
        ),
        'LomadeeCampaignCode?': type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        'MetaTagDescription?': type('string').describe(
          "Brief description of the product for SEO. It's recommended that you don't exceed 150 characters.",
        ),
        'Name?': type('string').describe("Product's name. Limited to 150 characters."),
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
        'TaxCode?': type('string').describe('Product tax  code, used for tax calculation.'),
        'Title?': type('string').describe(
          "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtProductProductIdSalespolicy: t.procedure
    .input(type({ productId: 'number.integer' }))
    .output(
      type(
        type({
          'ProductId?': type('number.integer').describe('Product’s unique numerical identifier.'),
          'StoreId?': type('number.integer').describe(
            "Trade policy's unique numerical identifier.",
          ),
        }).describe('Object containing the Product ID and the Trade Policy ID.'),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtProductProductIdSalespolicyTradepolicyId: t.procedure
    .input(type({ productId: 'number.integer', tradepolicyId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtProductProductIdSalespolicyTradepolicyId: t.procedure
    .input(type({ productId: 'number.integer', tradepolicyId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtProductProductIdSimilarcategory: t.procedure
    .input(type({ productId: 'number.integer' }))
    .output(
      type(
        type({
          'CategoryId?': type('number.integer').describe('Similar Category ID.'),
          'ProductId?': type('number.integer').describe('Product ID.'),
        }).describe('Object containing Product ID and Similar Category ID.'),
      )
        .array()
        .describe('Array of objects with similar category information.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtProductProductIdSimilarcategoryCategoryId: t.procedure
    .input(type({ productId: 'number.integer', categoryId: 'number.integer' }))
    .output(
      type({
        'ProductId?': type('number.integer').describe('Product ID.'),
        'StoreId?': type('number.integer').describe('Trade Policy ID.'),
      }).describe('Object containing information related to the similar category.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtProductProductIdSimilarcategoryCategoryId: t.procedure
    .input(type({ productId: 'number.integer', categoryId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtProductProductIdSpecification: t.procedure
    .input(type({ productId: 'number.integer' }))
    .output(
      type(
        type({
          'FieldId?': type('number.integer').describe('Specification ID.'),
          'FieldValueId?': type('number.integer').describe('Current specification value ID.'),
          'Id?': type('number.integer').describe(
            'ID of the association of the specification and the product. This ID is used to update or delete the specification.',
          ),
          'ProductId?': type('number.integer').describe('Product ID.'),
          'Text?': type('string').describe('Current specification value text.'),
        }).describe('Object with the product specification information.'),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtProductProductIdSpecification: t.procedure
    .input(
      type({
        productId: 'number.integer',
        FieldId: type('number.integer').describe('Specification ID.'),
        'FieldValueId?': type('number.integer').describe(
          'Specification Value ID. Mandatory for `FieldTypeId` `5`, `6` and `7`. Must not be used for any other field types',
        ),
        'Text?': type('string').describe(
          'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
        ),
      }),
    )
    .output(
      type({
        'FieldId?': type('number.integer').describe('Specification ID.'),
        'FieldValueId?': type('number.integer').describe(
          'Specification Value ID. Mandatory for `FieldTypeId` `5`, `6` and `7`. Must not be used for any other field types',
        ),
        'Id?': type('number.integer').describe(
          'ID of the association of the specification and the product. This ID is used to update or delete the specification.',
        ),
        'ProductId?': type('number.integer').describe('Product ID.'),
        'Text?': type('string').describe(
          'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtProductProductIdSpecification: t.procedure
    .input(type({ productId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtProductProductIdSpecificationSpecificationId: t.procedure
    .input(type({ productId: 'number.integer', specificationId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtProductProductIdSpecificationvalue: t.procedure
    .input(
      type({
        productId: 'number.integer',
        FieldName: type('string').describe('Specification name.'),
        FieldValues: type(type('string').describe('Specification value.'))
          .array()
          .describe('Array of specification values.'),
        GroupName: type('string').describe('Group name.'),
        RootLevelSpecification: type('boolean').describe('Root level specification.'),
      }),
    )
    .output(
      type(
        type({
          'FieldId?': type('number.integer').describe('Specification ID.'),
          'FieldValueId?': type('number.integer').describe('Current specification value ID.'),
          'Id?': type('number.integer').describe(
            'ID of the association of the Product and the specification.',
          ),
          'ProductId?': type('number.integer').describe('Product ID.'),
          'Text?': type('string').describe('Current specification value text.'),
        }).describe('Object with information of the specification.'),
      )
        .array()
        .describe('Array with information of all product specifications.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSkuattachment: t.procedure
    .input(
      type({
        AttachmentId: type('number.integer').describe('Attachment ID.'),
        SkuId: type('number.integer').describe('Unique identifier of an SKU.'),
      }),
    )
    .output(
      type({
        'AttachmentId?': type('number.integer').describe('Attachment ID.'),
        'Id?': type('number.integer').describe(
          "Identifier of the SKU's association to the attachment.",
        ),
        'SkuId?': type('number.integer').describe('Unique identifier of the SKU.'),
      }).describe(
        'Object containing information about the association between the SKU and the attachment.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSkuattachment: t.procedure
    .input(
      type({
        'skuId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'attachmentId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSkuattachmentSkuAttachmentAssociationId: t.procedure
    .input(type({ skuAttachmentAssociationId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSkucomplement: t.procedure
    .input(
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
    )
    .output(SkuComplementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtSkucomplementSkuComplementId: t.procedure
    .input(type({ skuComplementId: 'number.integer' }))
    .output(SkuComplementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSkucomplementSkuComplementId: t.procedure
    .input(type({ skuComplementId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSkuservice: t.procedure
    .input(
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
    )
    .output(SKUServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtSkuserviceSkuServiceId: t.procedure
    .input(type({ skuServiceId: 'number.integer' }))
    .output(SKUServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtSkuserviceSkuServiceId: t.procedure
    .input(
      type({
        skuServiceId: 'number.integer',
        IsActive: type('boolean').describe('Defines if the SKU Service is active or not.'),
        Name: type('string').describe('SKU Service Name. Maximum of 50 characters.'),
        SkuId: type('number.integer').describe('SKU ID.'),
        SkuServiceTypeId: type('number.integer').describe('SKU Service Type ID.'),
        SkuServiceValueId: type('number.integer').describe('SKU Service Value ID.'),
        Text: type('string').describe(
          'Internal description for the SKU Service. Maximum of 100 characters.',
        ),
      }),
    )
    .output(SKUServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSkuserviceSkuServiceId: t.procedure
    .input(type({ skuServiceId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSkuservicetype: t.procedure
    .input(SKUServiceTypeRequestSchema)
    .output(SKUServiceTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtSkuservicetypeSkuServiceTypeId: t.procedure
    .input(type({ skuServiceTypeId: 'number.integer' }))
    .output(SKUServiceTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtSkuservicetypeSkuServiceTypeId: t.procedure
    .input(
      type({
        skuServiceTypeId: 'number.integer',
        IsActive: type('boolean').describe('Defines if the SKU Service Type is active or not.'),
        IsGiftCard: type('boolean').describe(
          'Defines if the SKU Service Type is displayed as a Gift Card.',
        ),
        IsRequired: type('boolean').describe('Defines if the SKU Service type is mandatory.'),
        Name: type('string').describe('SKU Service Type Name. Maximum of 100 characters.'),
        ShowOnAttachmentFront: type('boolean').describe(
          'Defines if the SKU Service Type has an attachment.',
        ),
        ShowOnCartFront: type('boolean').describe(
          'Defines if the SKU Service Type is displayed on the cart screen.',
        ),
        ShowOnFileUpload: type('boolean').describe(
          'Defines if the SKU Service Type can be associated with an attachment or not.',
        ),
        ShowOnProductFront: type('boolean').describe('Deprecated'),
      }),
    )
    .output(SKUServiceTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSkuservicetypeSkuServiceTypeId: t.procedure
    .input(type({ skuServiceTypeId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSkuservicetypeattachment: t.procedure
    .input(
      type({
        AttachmentId: type('number.integer').describe('Attachment ID.'),
        SkuServiceTypeId: type('number.integer').describe(
          'An explanation about the purpose of this instance.',
        ),
      }),
    )
    .output(
      type({
        'AttachmentId?': type('number.integer').describe('Attachment ID.'),
        'Id?': type('number.integer').describe('SKU Service Type Attachment association ID.'),
        'SkuServiceTypeId?': type('number.integer').describe('SKU Service Type ID.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSkuservicetypeattachment: t.procedure
    .input(type({ 'attachmentId?': 'number.integer', 'skuServiceTypeId?': 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSkuservicetypeattachmentSkuServiceTypeAttachmentId: t.procedure
    .input(type({ skuServiceTypeAttachmentId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSkuservicevalue: t.procedure
    .input(SKUServiceValueRequestSchema)
    .output(SKUServiceValueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtSkuservicevalueSkuServiceValueId: t.procedure
    .input(type({ skuServiceValueId: 'number.integer' }))
    .output(SKUServiceValueResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtSkuservicevalueSkuServiceValueId: t.procedure
    .input(
      type({
        skuServiceValueId: 'number.integer',
        Cost: type('number').describe('SKU Service Value cost.'),
        Name: type('string').describe('SKU Service Value name. Maximum of 100 characters.'),
        SkuServiceTypeId: type('number.integer').describe('SKU Service Type ID.'),
        Value: type('number').describe('SKU Service Value value.'),
      }),
    )
    .output(SKUServiceValueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSkuservicevalueSkuServiceValueId: t.procedure
    .input(type({ skuServiceValueId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSpecification: t.procedure
    .input(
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
    )
    .output(
      type({
        'CategoryId?': type('number.integer').describe(
          'Category ID associated with this specification.',
        ),
        'DefaultValue?': type('string').describe('Specification default value.'),
        'Description?': 'string | null',
        'FieldGroupId?': type('number.integer').describe(
          'ID of the group of specifications that contains the new specification.',
        ),
        'FieldTypeId?': type('number.integer').describe(
          'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        ),
        'Id?': type('number.integer').describe('Specification ID.'),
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
        'Name?': type('string').describe('Specification name.'),
        'Position?': type('number.integer').describe(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtSpecificationNonstructured: t.procedure
    .input(type({ skuId: 'number.integer' }))
    .output(
      type(
        type({
          'Id?': type('number.integer').describe(
            'Non Structured Specification’s unique numerical identifier.',
          ),
          'SkuId?': type('number.integer').describe("SKU's unique numerical identifier."),
          'SpecificationName?': type('string').describe(
            'Name of the Non Structured Specification.',
          ),
          'SpecificationValue?': type('string').describe(
            'Value of the Non Structured Specification.',
          ),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSpecificationNonstructured: t.procedure
    .input(type({ skuId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtSpecificationNonstructuredId: t.procedure
    .input(type({ Id: 'number.integer' }))
    .output(
      type(
        type({
          'Id?': type('number.integer').describe(
            'Non Structured Specification’s unique numerical identifier.',
          ),
          'SkuId?': type('number.integer').describe("SKU's unique numerical identifier."),
          'SpecificationName?': type('string').describe(
            'Name of the Non Structured Specification.',
          ),
          'SpecificationValue?': type('string').describe(
            'Value of the Non Structured Specification.',
          ),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSpecificationNonstructuredId: t.procedure
    .input(type({ Id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtSpecificationSpecificationId: t.procedure
    .input(type({ specificationId: 'number.integer' }))
    .output(
      type({
        CategoryId: type('number.integer').describe('Specification Category ID.'),
        DefaultValue: type('string | null').describe('Specification Default Value.'),
        Description: type('string').describe('Specification Description.'),
        FieldGroupId: type('number.integer').describe(
          'Numerical ID of the Group of Specifications that contains the new Specification.',
        ),
        FieldTypeId: type('number.integer').describe(
          'Field Type can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        ),
        Id: type('number.integer').describe('Created Specification’s ID.'),
        IsActive: type('boolean').describe('Defines if the Specification is active or not.'),
        IsFilter: type('boolean').describe('Defines if the Specification can be used as a Filter.'),
        IsOnProductDetails: type('boolean').describe(
          'Defines if the Specification will be shown on the Product screen in the specification area.',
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtSpecificationSpecificationId: t.procedure
    .input(
      type({
        specificationId: 'number.integer',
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
    )
    .output(
      type({
        'CategoryId?': type('number.integer').describe(
          'Category ID associated with this specification.',
        ),
        'DefaultValue?': type('string').describe('Specification default value.'),
        'Description?': 'string | null',
        'FieldGroupId?': type('number.integer').describe(
          'ID of the group of specifications that contains the new specification.',
        ),
        'FieldTypeId?': type('number.integer').describe(
          'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        ),
        'Id?': type('number.integer').describe('Specification ID.'),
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
        'Name?': type('string').describe('Specification name.'),
        'Position?': type('number.integer').describe(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSpecificationgroup: t.procedure
    .input(SpecificationGroupInsertRequestSchema)
    .output(
      type({
        'CategoryId?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Category ID.'),
        'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Specification Group ID.',
        ),
        'Name?': type('string').describe('Specification Group Name.'),
        'Position?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - Specification Group Position.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtSpecificationgroupGroupId: t.procedure
    .input(
      type({
        groupId: 'number.integer',
        CategoryId: type('number.integer').describe(
          'Category ID where the Specification Group is contained.',
        ),
        Id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Specification Group ID.',
        ),
        Name: type('string').describe('Specification Group Name.'),
        Position: type('number.integer').describe('Specification Group Position.'),
      }),
    )
    .output(
      type({
        'CategoryId?': type('number.integer').describe(
          'Category ID where the Specification Group is contained.',
        ),
        'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Specification Group ID.',
        ),
        'Name?': type('string').describe('Specification Group Name.'),
        'Position?': type('number.integer').describe('Specification Group Position.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSpecificationvalue: t.procedure
    .input(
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
    )
    .output(
      type({
        'FieldId?': type('number.integer').describe(
          'Specification ID associated with this specification value.',
        ),
        'FieldValueId?': type('number.integer').describe('Specification value ID.'),
        'IsActive?': type('boolean').describe(
          'Enable (`true`) or disable (`false`) specification value.',
        ),
        'Name?': type('string').describe('Specification Value name.'),
        'Position?': type('number.integer').describe(
          'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
        ),
        'Text?': type('string | null').describe('Specification Value Text.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtSpecificationvalueSpecificationValueId: t.procedure
    .input(type({ specificationValueId: 'number.integer' }))
    .output(
      type({
        'FieldId?': type('number.integer').describe('Specification Field ID.'),
        'FieldValueId?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Specification Field Value ID.'),
        'IsActive?': type('boolean').describe(
          'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
        ),
        'Name?': type('string').describe('Specification Field Value Name.'),
        'Position?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Specification Field Value Position.',
        ),
        'Text?': type('string').describe('Specification Field Value Description.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtSpecificationvalueSpecificationValueId: t.procedure
    .input(
      type({
        specificationValueId: 'number.integer',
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
    )
    .output(
      type({
        'FieldId?': type('number.integer').describe(
          'Specification ID associated with this specification value.',
        ),
        'FieldValueId?': type('number.integer').describe('Specification value ID.'),
        'IsActive?': type('boolean').describe(
          'Enable (`true`) or disable (`false`) specification value.',
        ),
        'Name?': type('string').describe('Specification Value name.'),
        'Position?': type('number.integer').describe(
          'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
        ),
        'Text?': type('string | null').describe('Specification Value Text.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtStockkeepingunit: t.procedure
    .input(type({ refId: 'string' }))
    .output(
      type({
        'ActivateIfPossible?': type('boolean').describe(
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
        ),
        'CommercialConditionId?': type('number.integer').describe('Commercial Condition ID.'),
        'CreationDate?': type('string').describe('SKU Creation Date.'),
        'CubicWeight?': type('number').describe(
          '[Cubic Weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
        ),
        'EstimatedDateArrival?': type('string | null').describe(
          'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        ),
        'Height?': type('number').describe('SKU Height.'),
        'Id?': type('number.integer').describe('SKU ID.'),
        'IsActive?': type('boolean').describe(
          'Defines if the SKU is active (`true`) or not (`false`).',
        ),
        'IsKit?': type('boolean').describe('Shows if the SKU is a Kit (`true`) or not (`false`).'),
        'KitItensSellApart?': type('boolean').describe(
          'Defines if Kit components can be sold apart.',
        ),
        'Length?': type('number').describe('SKU Length.'),
        'ManufacturerCode?': type('string').describe('Manufacturer Code.'),
        'MeasurementUnit?': type('string').describe('Measurement Unit.'),
        'ModalType?': type('string | null').describe(
          'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        ),
        'Name?': type('string').describe('SKU Name.'),
        'PackagedHeight?': type('number').describe('Packaged Height.'),
        'PackagedLength?': type('number').describe('Packaged Length.'),
        'PackagedWeightKg?': type('number').describe(
          'Packaged Weight, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
        'PackagedWidth?': type('number').describe('Packaged Width.'),
        'ProductId?': type('number.integer').describe('Product ID.'),
        'RefId?': type('string').describe('SKU RefId.'),
        'RewardValue?': type('number').describe(
          'Defines the value of the reward for clients who purchase the SKU.',
        ),
        'UnitMultiplier?': type('number').describe(
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
        ),
        'Videos?': type('string | null').describe('Video URLs.'),
        'WeightKg?': type('number').describe(
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
        'Width?': type('number').describe('SKU Width.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtStockkeepingunit: t.procedure
    .input(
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
    )
    .output(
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
          'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        ),
        'Height?': type('number').describe('SKU real height.'),
        'Id?': type('number.integer').describe('SKU unique identifier.'),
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
        'Name?': type('string').describe(
          'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
        ),
        'PackagedHeight?': type('number').describe('Height used for shipping calculation.'),
        'PackagedLength?': type('number').describe('Length used for shipping calculation.'),
        'PackagedWeightKg?': type('number.integer').describe(
          'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
        'PackagedWidth?': type('number').describe('Width used for shipping calculation.'),
        'ProductId?': type('number.integer').describe(
          'ID of the Product associated with this SKU.',
        ),
        'RefId?': type('string').describe(
          'Reference code used internally for organizational purposes. Must be unique. Required only if `Ean` is not informed, but can be used alongside `Ean` as well.',
        ),
        'RewardValue?': type('number').describe(
          'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
        ),
        'UnitMultiplier?': type('number').describe(
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
        ),
        'Videos?': type(type('string').describe('Video URL.')).array().describe('Videos URLs.'),
        'WeightKg?': type('number').describe(
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
        'Width?': type('number').describe('SKU real width.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtStockkeepingunitCopySkuIdfromSkuIdtoFile: t.procedure
    .input(type({ skuIdfrom: 'number.integer', skuIdto: 'number.integer' }))
    .output(
      type(
        type({
          'ArchiveId?': type('number.integer').describe('Unique identifier of the image file.'),
          'Id?': type('number.integer').describe(
            'Unique identifier of the association of the Image to the SKU.',
          ),
          'IsMain?': type('boolean').describe('Defines if the Image is the Main Image of the SKU.'),
          'Label?': type('string | null').describe('Image label.'),
          'SkuId?': type('number.integer').describe('Unique identifier of the SKU.'),
        }).describe("Object containing each SKU File's information."),
      )
        .array()
        .describe(
          "Array with objects containing information about each of the target SKU's Files.",
        ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtStockkeepingunitDisassociateSkuIdFileSkuFileId: t.procedure
    .input(type({ skuId: 'number.integer', skuFileId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtStockkeepingunitSkuId: t.procedure
    .input(type({ skuId: 'number.integer' }))
    .output(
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
          'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        ),
        'Height?': type('number').describe('SKU real height.'),
        'Id?': type('number.integer').describe('SKU unique identifier.'),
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
        'Name?': type('string').describe(
          'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
        ),
        'PackagedHeight?': type('number').describe('Height used for shipping calculation.'),
        'PackagedLength?': type('number').describe('Length used for shipping calculation.'),
        'PackagedWeightKg?': type('number.integer').describe(
          'Weight used for shipping calculation.',
        ),
        'PackagedWidth?': type('number').describe('Width used for shipping calculation.'),
        'ProductId?': type('number.integer').describe(
          'ID of the Product associated with this SKU.',
        ),
        'RefId?': type('string').describe(
          'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
        ),
        'RewardValue?': type('number').describe(
          'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
        ),
        'UnitMultiplier?': type('number').describe(
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
        ),
        'Videos?': type(type('string').describe('Video URL.')).array().describe('Videos URLs.'),
        'WeightKg?': type('number').describe(
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
        'Width?': type('number').describe('SKU real width.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtStockkeepingunitSkuId: t.procedure
    .input(
      type({
        skuId: 'number.integer',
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
    )
    .output(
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
          'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        ),
        'Height?': type('number').describe('SKU real height.'),
        'Id?': type('number.integer').describe('SKU unique identifier.'),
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
        'Name?': type('string').describe(
          'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
        ),
        'PackagedHeight?': type('number').describe('Height used for shipping calculation.'),
        'PackagedLength?': type('number').describe('Length used for shipping calculation.'),
        'PackagedWeightKg?': type('number.integer').describe(
          'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
        'PackagedWidth?': type('number').describe('Width used for shipping calculation.'),
        'ProductId?': type('number.integer').describe(
          'ID of the Product associated with this SKU.',
        ),
        'RefId?': type('string').describe(
          'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
        ),
        'RewardValue?': type('number').describe(
          'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
        ),
        'UnitMultiplier?': type('number').describe(
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
        ),
        'Videos?': type(type('string').describe('Video URL.')).array().describe('Videos URLs.'),
        'WeightKg?': type('number').describe(
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
        'Width?': type('number').describe('SKU real width.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtStockkeepingunitSkuIdAttachment: t.procedure
    .input(type({ skuId: 'number.integer' }))
    .output(
      type(
        type({
          'AttachmentId?': type('number.integer').describe('Attachment ID.'),
          'Id?': type('number.integer').describe(
            "Identifier of the SKU's association to the attachment.",
          ),
          'SkuId?': type('number.integer').describe('Unique identifier of the SKU.'),
        }).describe(
          'Object containing information about the association between the SKU and the attachment.',
        ),
      )
        .array()
        .describe(
          'Array of objects with information about the association between the attachments and the SKU.',
        ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtStockkeepingunitSkuIdComplement: t.procedure
    .input(type({ skuId: 'number.integer' }))
    .output(SkuComplementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeId: t.procedure
    .input(type({ skuId: 'number.integer', complementTypeId: 'number.integer' }))
    .output(SkuComplementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtStockkeepingunitSkuIdEan: t.procedure
    .input(type({ skuId: 'number.integer' }))
    .output(
      type(type('string').describe('EAN.'))
        .array()
        .describe('Array with EANs associated with the SKU.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtStockkeepingunitSkuIdEan: t.procedure
    .input(type({ skuId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtStockkeepingunitSkuIdEanEan: t.procedure
    .input(type({ skuId: 'number.integer', ean: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtStockkeepingunitSkuIdEanEan: t.procedure
    .input(type({ skuId: 'number.integer', ean: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtStockkeepingunitSkuIdFile: t.procedure
    .input(type({ skuId: 'number.integer' }))
    .output(
      type(
        type({
          'ArchiveId?': type('number.integer').describe('Unique identifier of the Image.'),
          'Id?': type('number.integer').describe(
            'Unique identifier of the association of the Image to the SKU.',
          ),
          'IsMain?': type('boolean').describe('Defines if the Image is the Main Image of the SKU.'),
          'Label?': type('string | null').describe('Image label.'),
          'Name?': type('string').describe('Image name.'),
          'SkuId?': type('number.integer').describe('Unique identifier of the SKU.'),
        }).describe("Object containing each SKU File's information."),
      )
        .array()
        .describe('Array with objects containing SKU Files information.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtStockkeepingunitSkuIdFile: t.procedure
    .input(
      type({
        skuId: 'number.integer',
        'IsMain?': type('boolean').describe('Defines if the Image is the main image of the SKU.'),
        'Label?': type('string').describe('SKU image label.'),
        Name: type('string').describe('SKU image name.'),
        'Text?': type('string | null').describe('General text of the image.'),
        Url: type('string').describe(
          "External Image's URL.  The URL must start with the protocol identifier (`http://` or `https://`) and end with the file extension (`.jpg`, `.png` or `.gif`).",
        ),
      }),
    )
    .output(
      type({
        'ArchiveId?': type('number.integer').describe('Unique identifier of the image file.'),
        'Id?': type('number.integer').describe(
          'ID of the association of the SKU and the image (`SkuFileId`). This is the ID that is used to update or delete it.',
        ),
        'IsMain?': type('boolean').describe('Set the image as the main image for the product.'),
        'Label?': type('string').describe('Image label.'),
        'SkuId?': type('number.integer').describe('SKU ID.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtStockkeepingunitSkuIdFile: t.procedure
    .input(type({ skuId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtStockkeepingunitSkuIdFileSkuFileId: t.procedure
    .input(
      type({
        skuId: 'number.integer',
        skuFileId: 'number.integer',
        'IsMain?': type('boolean').describe('Defines if the Image is the main image of the SKU.'),
        'Label?': type('string').describe('SKU image label.'),
        Name: type('string').describe('SKU image name.'),
        'Text?': type('string | null').describe('General text of the image.'),
        Url: type('string').describe(
          "External Image's URL.  The URL must start with the protocol identifier (`http://` or `https://`) and end with the file extension (`.jpg`, `.png` or `.gif`).",
        ),
      }),
    )
    .output(
      type({
        'ArchiveId?': type('number.integer').describe('Unique identifier of the image file.'),
        'Id?': type('number.integer').describe(
          'ID of the association of the SKU and the image (`SkuFileId`). This is the ID that is used to update or delete it.',
        ),
        'IsMain?': type('boolean').describe('Set the image as the main image for the product.'),
        'Label?': type('string').describe('Image label.'),
        'SkuId?': type('number.integer').describe('SKU ID.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtStockkeepingunitSkuIdFileSkuFileId: t.procedure
    .input(type({ skuId: 'number.integer', skuFileId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtStockkeepingunitSkuIdSpecification: t.procedure
    .input(type({ skuId: 'number.integer' }))
    .output(type(SKUSpecificationResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtStockkeepingunitSkuIdSpecification: t.procedure
    .input(
      type({
        skuId: 'number.integer',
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
    )
    .output(type(SKUSpecificationResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtStockkeepingunitSkuIdSpecification: t.procedure
    .input(
      type({
        skuId: 'number.integer',
        FieldId: type('number.integer').describe('Specification ID.'),
        'FieldValueId?': type('number.integer').describe(
          'Specification Value ID. Required only for `FieldTypeId` as `5`, `6` and `7`.',
        ),
      }),
    )
    .output(SKUSpecificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtStockkeepingunitSkuIdSpecification: t.procedure
    .input(type({ skuId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtStockkeepingunitSkuIdSpecificationSpecificationId: t.procedure
    .input(type({ skuId: 'number.integer', specificationId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtStockkeepingunitSkuIdSpecificationvalue: t.procedure
    .input(
      type({
        skuId: 'number.integer',
        FieldName: type('string').describe('Specification name.'),
        FieldValues: type(type('string').describe('Specification value.'))
          .array()
          .describe(
            'Array of specification values. SKU Specifications must contain only one value.',
          ),
        GroupName: type('string').describe('Group name.'),
        RootLevelSpecification: type('boolean').describe('Root level specification.'),
      }),
    )
    .output(
      type(
        type({
          'FieldId?': type('number.integer').describe('Specification ID.'),
          'FieldValueId?': type('number.integer').describe('Current specification value ID.'),
          'Id?': type('number.integer').describe(
            'ID of the association of the SKU and the specification.',
          ),
          'SkuId?': type('number.integer').describe('SKU ID.'),
          'Text?': type('string').describe('Current specification value text.'),
        }).describe('Object with information of the specification.'),
      )
        .array()
        .describe('Array with information of all SKU specifications.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtStockkeepingunitkit: t.procedure
    .input(
      type({
        'skuId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'parentSkuId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(SkuKitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtStockkeepingunitkit: t.procedure
    .input(
      type({
        Quantity: type('number.integer').describe('Component quantity.'),
        StockKeepingUnitId: type('number.integer').describe('Component SKU ID.'),
        StockKeepingUnitParent: type('number.integer').describe('SKU ID of the SKU Kit.'),
        UnitPrice: type('number').describe('Component price per unit.'),
      }),
    )
    .output(SkuKitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtStockkeepingunitkit: t.procedure
    .input(
      type({
        'skuId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'parentSkuId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtStockkeepingunitkitKitId: t.procedure
    .input(type({ kitId: 'number.integer' }))
    .output(SkuKitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtStockkeepingunitkitKitId: t.procedure
    .input(type({ kitId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSubcollection: t.procedure
    .input(
      type({
        CollectionId: type('number.integer').describe('SubCollection ID.'),
        Name: type('string').describe('SubCollection Name.'),
        PreSale: type('boolean').describe('Defines PreSale date.'),
        Release: type('boolean').describe('Defines Release date.'),
        Type: type('string').describe(
          'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        ),
      }),
    )
    .output(
      type({
        'CollectionId?': type('number.integer').describe('Collection ID.'),
        'Id?': type('number.integer').describe('Subcollection ID.'),
        'Name?': type('string').describe('Subcollection Name.'),
        'PreSale?': type('boolean').describe('Defines if the collection is on PreSale.'),
        'Release?': type('boolean').describe('Defines if the collection is a new released one.'),
        'Type?': type('string').describe(
          'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtSubcollectionSubCollectionId: t.procedure
    .input(type({ subCollectionId: 'number.integer' }))
    .output(
      type({
        'CollectionId?': type('number.integer').describe('Collection ID.'),
        'Id?': type('number.integer').describe('Subcollection ID.'),
        'Name?': type('string').describe('Subcollection Name.'),
        'PreSale?': type('boolean').describe('Defines if the collection is on PreSale.'),
        'Release?': type('boolean').describe('Defines if the collection is a new released one.'),
        'Type?': type('string').describe(
          'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtSubcollectionSubCollectionId: t.procedure
    .input(
      type({
        subCollectionId: 'number.integer',
        CollectionId: type('number.integer').describe('Collection ID.'),
        Name: type('string').describe('Subcollection Name.'),
        PreSale: type('boolean').describe('Defines PreSale date.'),
        Release: type('boolean').describe('Defines Release date.'),
        Type: type('string').describe(
          'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        ),
      }),
    )
    .output(
      type({
        'CollectionId?': type('number.integer').describe('Collection ID.'),
        'Id?': type('number.integer').describe('Subcollection ID.'),
        'Name?': type('string').describe('Subcollection Name.'),
        'PreSale?': type('boolean').describe('Defines if the collection is on PreSale.'),
        'Release?': type('boolean').describe('Defines if the collection is a new released one.'),
        'Type?': type('string').describe(
          'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSubcollectionSubCollectionId: t.procedure
    .input(type({ subCollectionId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSubcollectionSubCollectionIdBrand: t.procedure
    .input(
      type({
        subCollectionId: 'number.integer',
        BrandId: type('number.integer').describe('Unique identifier of a Brand.'),
      }),
    )
    .output(
      type({
        'BrandId?': type('number.integer').describe('Unique identifier of the Brand.'),
        'SubCollectionId?': type('number.integer').describe(
          'Subcollection’s unique numerical identifier.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSubcollectionSubCollectionIdBrandBrandId: t.procedure
    .input(type({ subCollectionId: 'number.integer', brandId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSubcollectionSubCollectionIdBrandCategoryId: t.procedure
    .input(type({ subCollectionId: 'number.integer', categoryId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSubcollectionSubCollectionIdCategory: t.procedure
    .input(
      type({
        subCollectionId: 'number.integer',
        CategoryId: type('number.integer').describe('Unique identifier of a Category.'),
      }),
    )
    .output(
      type({
        'CategoryId?': type('number.integer').describe('Unique identifier of the Category.'),
        'SubCollectionId?': type('number.integer').describe(
          'Subcollection’s unique numerical identifier.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunit: t.procedure
    .input(
      type({
        subCollectionId: 'number.integer',
        SkuId: type('number.integer').describe('Unique identifier of an SKU.'),
      }),
    )
    .output(
      type({
        'SkuId?': type('number.integer').describe('Unique identifier of the SKU.'),
        'SubCollectionId?': type('number.integer').describe(
          'Subcollection’s unique numerical identifier.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitSkuId: t.procedure
    .input(type({ subCollectionId: 'number.integer', skuId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSupplier: t.procedure
    .input(SupplierRequestSchema)
    .output(SupplierResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtSupplierSupplierId: t.procedure
    .input(
      type({
        supplierId: 'number.integer',
        CellPhone: type('string').describe('Supplier Cellphone.'),
        Cnpj: type('string').describe('Corporate legal ID.'),
        CorporateName: type('string').describe('Supplier Corporate Name.'),
        CorportePhone: type('string').describe('Supplier Corporate Phone.'),
        Email: type('string').describe('Supplier email.'),
        IsActive: type('boolean').describe(
          'Defines if the Supplier is active (`true`) or not (`false`).',
        ),
        Name: type('string').describe('Supplier Name.'),
        Phone: type('string').describe('Supplier Phone.'),
        StateInscription: type('string').describe('State Inscription.'),
      }),
    )
    .output(SupplierResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSupplierSupplierId: t.procedure
    .input(type({ supplierId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubCategoryTreeCategoryLevels: t.procedure
    .input(type({ categoryLevels: 'string' }))
    .output(type(GetCategoryTreeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubProductsVariationsProductId: t.procedure
    .input(type({ productId: 'number.integer' }))
    .output(
      type({
        'available?': type('boolean').describe(
          'Defines if the product is available (`true`) or not (`false`).',
        ),
        'dimensions?': type(type('string').describe('Name of the SKU specification.'))
          .array()
          .describe('Lists SKU specifications.'),
        'dimensionsInputType?': type({ '[string]': 'string' }).describe(
          'Lists SKU specifications and their field type, in the following format: `"{specificationName}":"{fieldType}"`.',
        ),
        'dimensionsMap?': type({ '[string]': 'unknown[]' }).describe(
          'Lists SKU specifications and their possible values inside arrays.',
        ),
        'displayMode?': type('string').describe('Defines the mannner SKUs are displayed.'),
        'name?': type('string').describe('Product name.'),
        'productId?': type('number.integer').describe('Product’s unique numerical identifier.'),
        'salesChannel?': type('string').describe('Trade policy ID.'),
        'skus?': type(
          type({
            'available?': type('boolean').describe(
              'Defines if the SKU is available (`true`) or not (`false`).',
            ),
            'availablequantity?': type('number.integer').describe(
              'Available quantity of the SKU in stock.',
            ),
            'bestPrice?': type('number.integer').describe('Best price.'),
            'bestPriceFormated?': type('string').describe(
              'Best price formatted according to the valid currency.',
            ),
            'cacheVersionUsedToCallCheckout?': type('string | null').describe(
              'Cache version used to call Checkout.',
            ),
            'dimensions?': type({ '[string]': 'string' }).describe(
              'Lists SKU specifications and their respective values.',
            ),
            'image?': type('string').describe('SKU image URL.'),
            'installments?': type('number.integer').describe('Number of installments.'),
            'installmentsInsterestRate?': type('number.integer | null').describe(
              'Interest rate of installments.',
            ),
            'installmentsValue?': type('number.integer').describe('Value of installments.'),
            'listPrice?': type('number.integer').describe('List price.'),
            'listPriceFormated?': type('string').describe(
              'List price formatted according to the valid currency.',
            ),
            'measures?': type({
              'cubicweight?': type('number').describe('Cubic weight.'),
              'height?': type('number').describe('Height.'),
              'length?': type('number').describe('Length.'),
              'weight?': type('number').describe('Weight.'),
              'width?': type('number').describe('Width.'),
            }).describe('SKU measures.'),
            'rewardValue?': type('number.integer').describe(
              'SKU reward value for rewards program.',
            ),
            'sellerId?': type('string').describe('Seller ID.'),
            'sku?': type('number.integer').describe('SKU ID.'),
            'skuname?': type('string').describe('SKU Name.'),
            'spotPrice?': type('number.integer').describe('Spot price.'),
            'taxAsInt?': type('number.integer').describe('Tax value.'),
            'taxFormated?': type('string').describe(
              'Tax value formatted according to the valid currency.',
            ),
            'unitMultiplier?': type('number').describe('SKU Unit Multiplier.'),
          }).describe('Object containing information about a specific SKU.'),
        )
          .array()
          .describe("Array containing information about the product's SKUs."),
      }).describe('Response body.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubSaleschannelSalesChannelId: t.procedure
    .input(type({ salesChannelId: 'string' }))
    .output(
      type({
        'ConditionRule?': type('string | null').describe(
          'Defines what is the conditional rule to activate de Sales Channel.',
        ),
        'CountryCode?': type('string').describe('Country Code in ISO 3166-1 alfa-3 Standard.'),
        'CultureInfo?': type('string').describe('Language Country code in LCIDstring Standard.'),
        'CurrencyCode?': type('string').describe('Currency Code in ISO 4217 standard.'),
        'CurrencyDecimalDigits?': type('number.integer').describe(
          'Quantity of Currency Decimal Digits.',
        ),
        'CurrencyFormatInfo?': type({
          'CurrencyDecimalDigits?': type('number.integer').describe(
            'Quantity of Currency Decimal Digits.',
          ),
          'CurrencyDecimalSeparator?': type('string').describe(
            'Defines which Currency Decimal Separator will be applied.',
          ),
          'CurrencyGroupSeparator?': type('string').describe(
            'Defines which Currency Group Separator will be applied.',
          ),
          'CurrencyGroupSize?': type('number.integer').describe(
            'Define how many characters will be grouped.',
          ),
          'StartsWithCurrencySymbol?': type('boolean').describe(
            'Defines if all prices will be initiated with Currency Symbol (`true`) or not (`false`).',
          ),
        }).describe('Object with currency format.'),
        'CurrencyLocale?': type('number.integer').describe(
          'Currency Locale Code in LCID standard.',
        ),
        'CurrencySymbol?': type('string').describe('Currency symbol.'),
        'Id?': type('number.integer').describe('Sales Channel unique identifier.'),
        'IsActive?': type('boolean').describe(
          'Defines if the Sales Channel is active (`true`) or not (`false`).',
        ),
        'Name?': type('string').describe('Sales Channel name.'),
        'Origin?': type('string | null').describe('Origin of products in the Sales Channel.'),
        'Position?': type('number.integer | null').describe('Defines the position on index.'),
        'ProductClusterId?': type('number.integer | null').describe(
          'Product Cluster ID, if the Sales Channel has releated Product Cluster.',
        ),
        'TimeZone?': type('string').describe('Name of Time Zone.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSystemPubSkuStockkeepingunitidsbyrefids: t.procedure
    .input(
      type(type('string').describe('SKU Reference ID.'))
        .array()
        .describe(
          "Array with SKU reference IDs from which you need to retrieve the related SKU IDs. Don't repeat values in the array, or the API will return an error 500.",
        ),
    )
    .output(
      type({ '[string]': type('string').describe('Reference ID.') }).describe(
        'Object composed by a list of SKU IDs related to each Reference ID list searched. Structure: "{RefId}": "{SkuId}".',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryId: t.procedure
    .input(type({ categoryId: 'number.integer' }))
    .output(CategorySpecificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryId: t.procedure
    .input(type({ categoryId: 'number.integer' }))
    .output(CategorySpecificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubSpecificationFieldGetFieldId: t.procedure
    .input(type({ fieldId: 'number.integer' }))
    .output(
      type({
        'DefaultValue?': type('string | null').describe('Specification default value.'),
        'Description?': 'string | null',
        'FieldGroupId?': type('number.integer').describe(
          'ID of the group of specifications that contains the new specification.',
        ),
        'FieldGroupName?': type('string').describe('Specification Field Group Name.'),
        'FieldId?': type('number.integer').describe('Specification field ID.'),
        'FieldTypeId?': type('number.integer').describe(
          'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        ),
        'FieldTypeName?': type('string').describe(
          'Field Type name, which can be `Text`, `Multi-Line Text`, `Number`, `Combo`, `Radio`, `Checkbox`, `Indexed Text` or `Indexed Multi-Line Text`.',
        ),
        'FieldValueId?': type('number.integer | null').describe('Specification value ID.'),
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
        'Name?': type('string').describe('Specification field name.'),
        'Position?': type('number.integer').describe(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubSpecificationFieldvalueFieldId: t.procedure
    .input(type({ fieldId: 'number.integer' }))
    .output(type(GetSpecFieldValueSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubSpecificationGroupGetGroupId: t.procedure
    .input(type({ groupId: 'string' }))
    .output(SpecificationsGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtBrandList: t.procedure
    .output(
      type(BrandGetSchema).array().describe('An array with all brands registered in the store.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtBrandPagedlist: t.procedure
    .input(type({ pageSize: 'number.integer', page: 'number.integer' }))
    .output(
      type({
        items: type(BrandGetSchema)
          .array()
          .describe("Array of objects with information of the store's brands."),
        paging: type({
          page: type('number.integer').describe('Page number of the brand list.'),
          pages: type('number.integer').describe('Total number of pages.'),
          perPage: type('number.integer').describe('Quantity of brands per page.'),
          total: type('number.integer').describe('Total of brands in the store.'),
        }).describe('Object with pagination information.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtBrandBrandId: t.procedure
    .input(type({ brandId: 'string' }))
    .output(BrandGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtCollectionSearch: t.procedure
    .input(type({ page: 'number.integer', pageSize: 'number.integer', orderByAsc: 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtCollectionSearchSearchTerms: t.procedure
    .input(
      type({
        searchTerms: 'string',
        'page?': 'number.integer',
        'pageSize?': 'number.integer',
        'orderByAsc?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtCommercialconditionList: t.procedure
    .output(
      type(
        type({
          'Id?': type('number.integer').describe('Commercial condition ID.'),
          'IsDefault?': type('boolean').describe(
            'Defines if the commercial condition is default (`true`) or not (`false`).',
          ),
          'Name?': type('string').describe('Commercial condition name.'),
        }).describe('Object with information of the commercial condition.'),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtCommercialconditionCommercialConditionId: t.procedure
    .input(type({ commercialConditionId: 'number.integer' }))
    .output(
      type({
        'Id?': type('number.integer').describe('Commercial condition ID.'),
        'IsDefault?': type('boolean').describe(
          'If the commercial condition is default (`true`) or not (`false`).',
        ),
        'Name?': type('string').describe('Commercial condition name.'),
      }).describe('Object with information of the commercial condition.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtProductsGetIndexedInfoProductId: t.procedure
    .input(type({ productId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtProductsGetProductAndSkuIds: t.procedure
    .input(
      type({
        'categoryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        '_from?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        '_to?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'data?': type({
          'Product ID?': type({
            'SKU ID.?': type('number.integer').describe('Product SKU ID.'),
          }).describe('Array with SKU IDs of a certain product.'),
        }).describe(
          'Object composed by Product IDs and SKU IDs, where the parent ID is from Products and the SKU IDs are the Child IDs.',
        ),
        'range?': type({
          'from?': type('number.integer').describe('Initial product ID.'),
          'to?': type('number.integer').describe('Final product ID.'),
          'total?': type('number.integer').describe('Total quantity of SKUs.'),
        }).describe('Object with information about the product and SKUs list.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtProductsProductgetProductId: t.procedure
    .input(type({ productId: 'number.integer' }))
    .output(
      type({
        'AdWordsRemarketingCode?': type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        'BrandId?': type('number.integer').describe('Product brand ID.'),
        'CategoryId?': type('number.integer').describe('Product category ID.'),
        'DepartmentId?': type('number.integer').describe('Product department ID.'),
        'Description?': type('string').describe('Product description.'),
        'DescriptionShort?': type('string').describe('Product complement name.'),
        'Id?': type('number.integer').describe('Product ID.'),
        'IsActive?': type('boolean').describe(
          'If the product is active (`true`) or not (`false`) at the store.',
        ),
        'IsVisible?': type('boolean').describe('If the Product is visible on the store.'),
        'KeyWords?': type('string').describe('Substitutes words for the product.'),
        'LinkId?': type('string').describe('Product text link.'),
        'ListStoreId?': type('unknown[]').describe(
          'List with the Trade Policies IDs that the product is included.',
        ),
        'LomadeeCampaignCode?': type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        'MetaTagDescription?': type('string').describe('Product meta tag description.'),
        'Name?': type('string').describe("Product's name. Limited to 150 characters."),
        'RefId?': type('string').describe('Product referecial code.'),
        'ReleaseDate?': type('string').describe('Product release date.'),
        'ShowWithoutStock?': type('boolean').describe(
          'Defines if the Product will remain being shown in the store even if it’s out of stock.',
        ),
        'SupplierId?': type('number.integer').describe('Product supplier ID.'),
        'TaxCode?': type('string').describe('Product fiscal code.'),
        'Title?': type('string').describe(
          "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtProductsProductgetbyrefidRefId: t.procedure
    .input(type({ refId: 'string' }))
    .output(
      type({
        'AdWordsRemarketingCode?': type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        'BrandId?': type('number.integer').describe('ID of the product Brand.'),
        'CategoryId?': type('number.integer').describe('ID of product Category.'),
        'DepartmentId?': type('number.integer').describe('ID of product department.'),
        'Description?': type('string').describe('Product Description, HTML is allowed.'),
        'DescriptionShort?': type('string').describe('Product Short Description.'),
        'Id?': type('number.integer').describe('ID of the Product.'),
        'IsActive?': type('boolean').describe('If the product is Active.'),
        'IsVisible?': type('boolean').describe(
          'If the product are visible in search and list pages.',
        ),
        'KeyWords?': type('string').describe(
          'Alternatives Keywords to improve the product findability.',
        ),
        'LinkId?': type('string').describe('Category URL.'),
        'ListStoreId?': type(type('number.integer').describe('Trade policy ID.'))
          .array()
          .describe('Array with the ID of all the trade policies that are related to the product.'),
        'LomadeeCampaignCode?': type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        'MetaTagDescription?': type('string').describe('Meta Description for the Product page.'),
        'Name?': type('string').describe('Name of the Product.'),
        'RefId?': type('string').describe('Product Reference ID.'),
        'ReleaseDate?': type('string').describe(
          'Product Release Date, for list ordering and product cluster highlight.',
        ),
        'ShowWithoutStock?': type('boolean').describe(
          'If the product can be visible without stock.',
        ),
        'SupplierId?': type('number.integer').describe('Product Supplier ID.'),
        'TaxCode?': type('string').describe('SKU Tax Code.'),
        'Title?': type('string').describe(
          "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtProductsProductIdSpecification: t.procedure
    .input(type({ productId: 'number.integer' }))
    .output(type(GetorUpdateProductSpecificationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSystemPvtProductsProductIdSpecification: t.procedure
    .input(
      type({
        productId: 'number.integer',
        body: type(GetorUpdateProductSpecificationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSaleschannelList: t.procedure
    .output(
      type(
        type({
          'ConditionRule?': type('string | null').describe(
            'Defines what is the conditional rule to activate de Sales Channel.',
          ),
          'CountryCode?': type('string').describe('Country Code in ISO 3166-1 alfa-3 Standard.'),
          'CultureInfo?': type('string').describe('Language Country code in LCIDstring Standard.'),
          'CurrencyCode?': type('string').describe('Currency Code in ISO 4217 standard.'),
          'CurrencyDecimalDigits?': type('number.integer').describe(
            'Quantity of Currency Decimal Digits.',
          ),
          'CurrencyFormatInfo?': type({
            'CurrencyDecimalDigits?': type('number.integer').describe(
              'Quantity of Currency Decimal Digits.',
            ),
            'CurrencyDecimalSeparator?': type('string').describe(
              'Defines which Currency Decimal Separator will be applied.',
            ),
            'CurrencyGroupSeparator?': type('string').describe(
              'Defines which Currency Group Separator will be applied.',
            ),
            'CurrencyGroupSize?': type('number.integer').describe(
              'Define how many characters will be grouped.',
            ),
            'StartsWithCurrencySymbol?': type('boolean').describe(
              'Defines if all prices will be initiated with Currency Symbol (`true`) or not (`false`).',
            ),
          }).describe('Object with currency format.'),
          'CurrencyLocale?': type('number.integer').describe(
            'Currency Locale Code in LCID standard.',
          ),
          'CurrencySymbol?': type('string').describe('Currency symbol.'),
          'Id?': type('number.integer').describe('Sales Channel unique identifier.'),
          'IsActive?': type('boolean').describe(
            'Defines if the Sales Channel is active (`true`) or not (`false`).',
          ),
          'Name?': type('string').describe('Sales Channel name.'),
          'Origin?': type('string | null').describe('Origin of products in the Sales Channel.'),
          'Position?': type('number.integer | null').describe('Defines the position on index.'),
          'ProductClusterId?': type('number.integer | null').describe(
            'Product Cluster ID, if the Sales Channel has releated Product Cluster.',
          ),
          'TimeZone?': type('string').describe('Name of Time Zone.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogSystemPvtSeller: t.procedure
    .input(UpdateSellerRequestSchema)
    .output(
      type({
        'ArchiveId?': type('number.integer | null').describe('Seller archive ID.'),
        'CNPJ?': type('string').describe('Company registration number.'),
        'CSCIdentification?': type('string').describe('CSC identification.'),
        'CatalogSystemEndpoint?': type('string').describe(
          "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
        ),
        'CategoryCommissionPercentage?': type('string').describe(
          'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        ),
        'DeliveryPolicy?': type('string').describe(
          'Text describing the delivery policy previously agreed between the marketplace and the seller.',
        ),
        'Description?': type('string').describe(
          'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
        ),
        'Email?': type('string').describe('Email of the admin responsible for the seller.'),
        'ExchangeReturnPolicy?': type('string').describe(
          'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
        ),
        'FreightCommissionPercentage?': type('number').describe(
          'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        ),
        'FulfillmentEndpoint?': type('string | null').describe(
          "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
        ),
        'FulfillmentSellerId?': type('number.integer | null').describe(
          'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
        ),
        'IsActive?': type('boolean').describe('If the selle is active (`true`) or not (`false`).'),
        'IsBetterScope?': type('boolean').describe(
          'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
        ),
        'MerchantName?': type('string').describe(
          'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
        ),
        'Name?': type('string').describe(
          "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
        ),
        'Password?': type('string | null').describe('Seller password.'),
        'ProductCommissionPercentage?': type('number').describe(
          'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        ),
        'SecutityPrivacyPolicy?': type('string').describe(
          'Text describing the security policy previously agreed between the marketplace and the seller.',
        ),
        'SellerId?': type('string').describe(
          "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
        ),
        'SellerType?': type('number.integer').describe('Seller type.'),
        'TrustPolicy?': type('string').describe(
          "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
        ),
        'UrlLogo?': type('string | null').describe('Seller URL logo.'),
        'UseHybridPaymentOptions?': type('boolean').describe(
          'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
        ),
        'UserName?': type('string | null').describe('Seller username.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSystemPvtSeller: t.procedure
    .input(CreateSellerRequestSchema)
    .output(
      type({
        'ArchiveId?': type('number.integer | null').describe('Seller archive ID.'),
        'CNPJ?': type('string').describe('Company registration number.'),
        'CSCIdentification?': type('string').describe('CSC identification.'),
        'CatalogSystemEndpoint?': type('string').describe(
          "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
        ),
        'CategoryCommissionPercentage?': type('string').describe(
          'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        ),
        'DeliveryPolicy?': type('string').describe(
          'Text describing the delivery policy previously agreed between the marketplace and the seller.',
        ),
        'Description?': type('string').describe(
          'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
        ),
        'Email?': type('string').describe('Email of the admin responsible for the seller. '),
        'ExchangeReturnPolicy?': type('string').describe(
          'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
        ),
        'FreightCommissionPercentage?': type('number').describe(
          'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        ),
        'FulfillmentEndpoint?': type('string | null').describe(
          "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
        ),
        'FulfillmentSellerId?': type('number.integer | null').describe(
          'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
        ),
        'IsActive?': type('boolean').describe('If the selle is active (`true`) or not (`false`).'),
        'IsBetterScope?': type('boolean').describe(
          'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
        ),
        'MerchantName?': type('string').describe(
          'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
        ),
        'Name?': type('string').describe(
          "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
        ),
        'Password?': type('string | null').describe('Seller password.'),
        'ProductCommissionPercentage?': type('number').describe(
          'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        ),
        'SecutityPrivacyPolicy?': type('string').describe(
          'Text describing the security policy previously agreed between the marketplace and the seller.',
        ),
        'SellerId?': type('string').describe(
          "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
        ),
        'SellerType?': type('number.integer').describe('Seller type.'),
        'TrustPolicy?': type('string').describe(
          "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
        ),
        'UrlLogo?': type('string | null').describe('Seller URL logo.'),
        'UseHybridPaymentOptions?': type('boolean').describe(
          'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
        ),
        'UserName?': type('string | null').describe('Seller username.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSellerList: t.procedure
    .input(
      type({
        'sc?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sellerType?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'isBetterScope?': 'boolean',
      }),
    )
    .output(
      type({
        'ArchiveId?': type('number.integer | null').describe('Seller archive ID.'),
        'CNPJ?': type('string').describe('Company registration number.'),
        'CSCIdentification?': type('string').describe('CSC identification.'),
        'CatalogSystemEndpoint?': type('string').describe(
          "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
        ),
        'CategoryCommissionPercentage?': type('string').describe(
          'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        ),
        'DeliveryPolicy?': type('string').describe(
          'Text describing the delivery policy previously agreed between the marketplace and the seller.',
        ),
        'Description?': type('string').describe(
          'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
        ),
        'Email?': type('string').describe('Email of the admin responsible for the seller.'),
        'ExchangeReturnPolicy?': type('string').describe(
          'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
        ),
        'FreightCommissionPercentage?': type('number').describe(
          'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        ),
        'FulfillmentEndpoint?': type('string | null').describe(
          "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
        ),
        'FulfillmentSellerId?': type('number.integer | null').describe(
          'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
        ),
        'IsActive?': type('boolean').describe('If the selle is active (`true`) or not (`false`).'),
        'IsBetterScope?': type('boolean').describe(
          'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
        ),
        'MerchantName?': type('string').describe(
          'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
        ),
        'Name?': type('string').describe(
          "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
        ),
        'Password?': type('string | null').describe('Seller password.'),
        'ProductCommissionPercentage?': type('number').describe(
          'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        ),
        'SecutityPrivacyPolicy?': type('string').describe(
          'Text describing the security policy previously agreed between the marketplace and the seller.',
        ),
        'SellerId?': type('string').describe(
          "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
        ),
        'SellerType?': type('number.integer').describe('Seller type.'),
        'TrustPolicy?': type('string').describe(
          "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
        ),
        'UrlLogo?': type('string | null').describe('Seller URL logo.'),
        'UseHybridPaymentOptions?': type('boolean').describe(
          'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
        ),
        'UserName?': type('string | null').describe('Seller username.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSellerSellerId: t.procedure
    .input(type({ sellerId: 'string' }))
    .output(
      type({
        'ArchiveId?': type('number.integer | null').describe('Seller archive ID.'),
        'CNPJ?': type('string').describe('Company registration number.'),
        'CSCIdentification?': type('string').describe('CSC identification.'),
        'CatalogSystemEndpoint?': type('string').describe(
          "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
        ),
        'CategoryCommissionPercentage?': type('string').describe(
          'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        ),
        'DeliveryPolicy?': type('string').describe(
          'Text describing the delivery policy previously agreed between the marketplace and the seller.',
        ),
        'Description?': type('string').describe(
          'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
        ),
        'Email?': type('string').describe('Email of the admin responsible for the seller.'),
        'ExchangeReturnPolicy?': type('string').describe(
          'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
        ),
        'FreightCommissionPercentage?': type('number').describe(
          'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        ),
        'FulfillmentEndpoint?': type('string | null').describe(
          "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
        ),
        'FulfillmentSellerId?': type('number.integer | null').describe(
          'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
        ),
        'IsActive?': type('boolean').describe('If the selle is active (`true`) or not (`false`).'),
        'IsBetterScope?': type('boolean').describe(
          'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
        ),
        'MerchantName?': type('string').describe(
          'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
        ),
        'Name?': type('string').describe(
          "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
        ),
        'Password?': type('string | null').describe('Seller password.'),
        'ProductCommissionPercentage?': type('number').describe(
          'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        ),
        'SecutityPrivacyPolicy?': type('string').describe(
          'Text describing the security policy previously agreed between the marketplace and the seller.',
        ),
        'SellerId?': type('string').describe(
          "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
        ),
        'SellerType?': type('number.integer').describe('Seller type.'),
        'TrustPolicy?': type('string').describe(
          "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
        ),
        'UrlLogo?': type('string').describe('Seller URL logo.'),
        'UseHybridPaymentOptions?': type('boolean').describe(
          'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
        ),
        'UserName?': type('string | null').describe('Seller username.'),
      }).describe('Object with information of all sellers in the store.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSellersSellerId: t.procedure
    .input(type({ sellerId: 'string' }))
    .output(
      type({
        'ArchiveId?': type('number.integer | null').describe('Seller archive ID.'),
        'CNPJ?': type('string').describe('Company registration number.'),
        'CSCIdentification?': type('string').describe('CSC identification.'),
        'CatalogSystemEndpoint?': type('string').describe(
          "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
        ),
        'CategoryCommissionPercentage?': type('string').describe(
          'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        ),
        'DeliveryPolicy?': type('string').describe(
          'Text describing the delivery policy previously agreed between the marketplace and the seller.',
        ),
        'Description?': type('string').describe(
          'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
        ),
        'Email?': type('string | null').describe('Email of the admin responsible for the seller. '),
        'ExchangeReturnPolicy?': type('string').describe(
          'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
        ),
        'FreightCommissionPercentage?': type('number').describe(
          'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        ),
        'FulfillmentEndpoint?': type('string | null').describe(
          "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
        ),
        'FulfillmentSellerId?': type('number.integer | null').describe(
          'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
        ),
        'IsActive?': type('boolean').describe('If the selle is active (`true`) or not (`false`).'),
        'IsBetterScope?': type('boolean').describe(
          'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
        ),
        'MerchantName?': type('string').describe(
          'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
        ),
        'Name?': type('string | null').describe(
          "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
        ),
        'Password?': type('string | null').describe('Seller password.'),
        'ProductCommissionPercentage?': type('number').describe(
          'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        ),
        'SecutityPrivacyPolicy?': type('string').describe(
          'Text describing the security policy previously agreed between the marketplace and the seller.',
        ),
        'SellerId?': type('string').describe(
          "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
        ),
        'SellerType?': type('number.integer').describe('Seller type.'),
        'TrustPolicy?': type('string').describe(
          "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
        ),
        'UrlLogo?': type('string').describe('Seller URL logo.'),
        'UseHybridPaymentOptions?': type('boolean').describe(
          'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
        ),
        'UserName?': type('string | null').describe('Seller username.'),
      }).describe('Object with information of all sellers in the store.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSystemPvtSkuAssociateattachments: t.procedure
    .input(
      type({
        AttachmentNames: type(type('string').describe('Attachment Name.'))
          .array()
          .describe(
            'Array with all the names of the attachments that you need to associate to the SKU.',
          ),
        SkuId: type('number.integer').describe('Unique identifier of the SKU.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSkuComplementsParentSkuIdType: t.procedure
    .input(type({ parentSkuId: 'number.integer', type: 'number.integer' }))
    .output(
      type({
        ComplementSkuIds: type(type('number.integer').describe('SKU Complement ID.'))
          .array()
          .describe('Array with SKU complements IDs.'),
        ParentSkuId: type('number.integer').describe(
          'ID of the Parent SKU, where the Complement is inserted.',
        ),
        Type: type('string').describe(
          'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductId: t.procedure
    .input(type({ productId: 'number.integer' }))
    .output(type(SkulistbyProductIdSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateId: t.procedure
    .input(type({ alternateId: 'number.integer' }))
    .output(GetSKUAltIDSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSkuStockkeepingunitbyeanEan: t.procedure
    .input(type({ ean: 'string' }))
    .output(GetSKUAltIDSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSkuStockkeepingunitbyidSkuId: t.procedure
    .input(type({ skuId: 'number.integer', 'sc?': 'number.integer' }))
    .output(GetSKUandContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefId: t.procedure
    .input(type({ refId: 'string' }))
    .output(type('string').describe('SKU ID.'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSkuStockkeepingunitids: t.procedure
    .input(type({ page: 'number.integer', pagesize: 'number.integer' }))
    .output(
      type(type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('SKU ID.'))
        .array()
        .describe('Array composed by SKU IDs, in the search context.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannel: t.procedure
    .input(
      type({
        sc: 'number.integer',
        'page?': 'number.integer',
        'pageSize?': 'number.integer',
        'onlyAssigned?': 'boolean',
      }),
    )
    .output(type('number.integer[]').describe('List of SKU IDs of the Trade Policy.'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSystemPvtSkusellerChangenotificationSellerIdSellerSkuId: t.procedure
    .input(type({ sellerId: 'string', sellerSkuId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSystemPvtSkusellerChangenotificationSkuId: t.procedure
    .input(type({ skuId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSystemPvtSkusellerRemoveSellerIdSellerSkuId: t.procedure
    .input(type({ sellerId: 'string', sellerSkuId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSkusellerSellerIdSellerSkuId: t.procedure
    .input(type({ sellerId: 'string', sellerSkuId: 'string' }))
    .output(
      type({
        IsActive: type('boolean').describe('Defines if the SKU binding is active.'),
        IsPersisted: type('boolean').describe('Defines if the seller is persisted.'),
        IsRemoved: type('boolean').describe('Defines if the seller is removed.'),
        RequestedUpdateDate: type('string | null').describe(
          'Date when an SKU binding update was requested for the last time, in UTC format.',
        ),
        SellerId: type('string').describe(
          'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
        ),
        SellerStockKeepingUnitId: type('string').describe('SKU seller ID.'),
        SkuSellerId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          "SKU ID in the seller's store.",
        ),
        StockKeepingUnitId: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('SKU ID in the VTEX marketplace.'),
        UpdateDate: type('string').describe(
          'Date when the SKU binding was updated for the last time, in UTC format.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogSystemPvtSpecificationField: t.procedure
    .input(SpecificationsInsertFieldUpdateRequestSchema)
    .output(type('number.integer').describe('Specification field ID.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSystemPvtSpecificationField: t.procedure
    .input(SpecificationsInsertFieldRequestSchema)
    .output(type('number.integer').describe('Specification field ID.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogSystemPvtSpecificationFieldValue: t.procedure
    .input(SpecificationsUpdateFieldValueRequestSchema)
    .output(type('string').describe('Status of the request.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSystemPvtSpecificationFieldValue: t.procedure
    .input(SpecificationsInsertFieldValueRequestSchema)
    .output(
      type({
        'FieldId?': type('number.integer').describe('Specification Field ID.'),
        'FieldValueId?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Specification Field Value ID.'),
        'IsActive?': type('boolean').describe(
          'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
        ),
        'Name?': type('string').describe('Specification Field Value Name.'),
        'Position?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Specification Field Value Position.',
        ),
        'Text?': type('string').describe('Specification Field Value Description.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSpecificationFieldValueFieldValueId: t.procedure
    .input(type({ fieldValueId: 'string' }))
    .output(
      type({
        'FieldId?': type('number.integer').describe('Specification Field ID.'),
        'FieldValueId?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Specification Field Value ID.'),
        'IsActive?': type('boolean').describe(
          'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
        ),
        'Name?': type('string').describe('Specification Field Value Name.'),
        'Position?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Specification Field Value Position.',
        ),
        'Text?': type('string').describe('Specification Field Value Description.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSpecificationGroupbycategoryCategoryId: t.procedure
    .input(type({ categoryId: 'string' }))
    .output(type(SpecificationsGroupSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
