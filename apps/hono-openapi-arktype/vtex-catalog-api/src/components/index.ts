import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AlternateIdsSchema = type({
  'Ean?': type('string').describe('SKU EAN.'),
  'RefId?': type('string').describe('SKU Reference ID.'),
})
  .describe('Array with alternate SKU IDs, such as EAN and RefId.')
  .configure({ ref: 'AlternateIds' })

export type AlternateIds = typeof AlternateIdsSchema.infer

export const FieldSchema = type({
  DomainValues: type('string | null').describe('Allowed key values.'),
  FieldName: type('string').describe('Attachment field name.'),
  MaxCaracters: type('string').describe(
    'Maximum number of characters accepted in the attachment field.',
  ),
}).configure({ ref: 'Field' })

export type Field = typeof FieldSchema.infer

export const AttachmentSchema = type({
  Fields: type(FieldSchema).array().describe('Array containing Attachment fields.'),
  Id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Attachment ID.',
  ),
  IsActive: type('boolean').describe('Defines if the Attachment is active or not.'),
  IsRequired: type('boolean').describe('Defines if the Attachment is required or not.'),
  Keys: type('string[]').describe('Attachment Keys.'),
  Name: type('string').describe('Attachment Name.'),
})
  .describe('Object containing information about SKU attachments.')
  .configure({ ref: 'Attachment' })

export type Attachment = typeof AttachmentSchema.infer

export const AttachmentRequestSchema = type({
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
}).configure({ ref: 'AttachmentRequest' })

export type AttachmentRequest = typeof AttachmentRequestSchema.infer

export const AttachmentResponseSchema = type({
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
  Id: type('number.integer').describe('Attachment ID.'),
  IsActive: type('boolean').describe('Defines if the attachment is active or not.'),
  IsRequired: type('boolean').describe('Defines if the attachment is required or not.'),
  Name: type('string').describe('Attachment Name.'),
}).configure({ ref: 'AttachmentResponse' })

export type AttachmentResponse = typeof AttachmentResponseSchema.infer

export const BrandCreateUpdateSchema = type({
  'Active?': type('boolean').describe('Defines if the brand is active (`true`) or not (`false`).'),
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
})
  .describe('Object containing Brand information.')
  .configure({ ref: 'BrandCreateUpdate' })

export type BrandCreateUpdate = typeof BrandCreateUpdateSchema.infer

export const BrandGetSchema = type({
  id: type('number.integer').describe("Brand's unique numerical identifier."),
  imageUrl: type('string | null').describe("URL of the brand's image."),
  isActive: type('boolean').describe('Defines if the brand is active (`true`) or not (`false`).'),
  metaTagDescription: type('string').describe(
    'Meta Description for the Brand page. A brief description of the brand, displayed by search engines. Since search engines can only display less than 150 characters, we recommend not exceeding this character limit when creating the description.',
  ),
  name: type('string').describe('Brand name.'),
  title: type('string').describe('Meta Title for the Brand page.'),
})
  .describe('Object containing Brand information.')
  .configure({ ref: 'BrandGet' })

export type BrandGet = typeof BrandGetSchema.infer

export const CategorySchema = type({
  ActiveStoreFrontLink: type('boolean').describe(
    'Defines if the Category has an active link on the website (`true`) or not (`false`).',
  ),
  AdWordsRemarketingCode: type('string').describe(
    'This is a legacy field. Do not take this information into consideration.',
  ),
  Description: type('string').describe('Describes details about the category.'),
  FatherCategoryId: type('number.integer | null').describe(
    'ID of the father category, apply in case of category and subcategory.',
  ),
  GlobalCategoryId: type('number.integer').describe('Google Global Category ID.'),
  HasChildren: type('boolean').describe(
    'Defines if the category has child categories (`true`) or not (`false`).',
  ),
  Id: type('number.integer').describe('Category ID.'),
  IsActive: type('boolean').describe('Shows if the category is active (`true`) or not (`false`).'),
  Keywords: type('string').describe('Substitutes words for the category.'),
  LinkId: type('string | null').describe('Text Link.'),
  LomadeeCampaignCode: type('string').describe(
    'This is a legacy field. Do not take this information into consideration.',
  ),
  Name: type('string').describe('Category name.'),
  Score: type('number.integer | null').describe('Score for search ordination.'),
  ShowBrandFilter: type('boolean').describe(
    'Defines if the category has brand filter (`true`) or not (`false`).',
  ),
  ShowInStoreFront: type('boolean').describe(
    'Defines if the category is shown on side and upper menu (`true`) or not (`false`).',
  ),
  StockKeepingUnitSelectionMode: type('string').describe('Defines how the SKU will be exhibited.'),
  Title: type('string').describe('Category page title.'),
}).configure({ ref: 'Category' })

export type Category = typeof CategorySchema.infer

export const CategorySpecificationSchema = type(
  type({
    'CategoryId?': type('number.integer').describe('Category ID.'),
    'FieldId?': type('number.integer').describe('Specification ID.'),
    'IsActive?': type('boolean').describe('Defines if the specification is active.'),
    'IsStockKeepingUnit?': type('boolean').describe('Defines if it is an SKU specification.'),
    'Name?': type('string').describe('Specification name.'),
  }).describe('Object containing Specification information.'),
)
  .array()
  .describe('Array of objects.')
  .configure({ ref: 'CategorySpecification' })

export type CategorySpecification = typeof CategorySpecificationSchema.infer

export const CreateCategoryRequestSchema = type({
  ActiveStoreFrontLink: type('boolean').describe(
    'If true, the Category link becomes active in store.',
  ),
  AdWordsRemarketingCode: type('string | null').describe(
    'This is a legacy field. Do not take this information into consideration.',
  ),
  Description: type('string').describe('Text used in meta description tag for Category page.'),
  FatherCategoryId: type('number.integer | null').describe(
    'ID of the parent category, apply in case of category and subcategory.',
  ),
  GlobalCategoryId: type('number.integer').describe('Google Global Category ID.'),
  'Id?': type('number.integer').describe(
    'Category unique identifier. If not informed, it will be automatically generated by VTEX.',
  ),
  IsActive: type('boolean').describe('If true, the Category page becomes available in store.'),
  Keywords: type('string').describe('Substitute words for the Category.'),
  LomadeeCampaignCode: type('string | null').describe(
    'This is a legacy field. Do not take this information into consideration.',
  ),
  Name: type('string').describe('Category name.'),
  Score: type('number.integer | null').describe('Score for search sorting order.'),
  ShowBrandFilter: type('boolean').describe('If true, the Category page displays a Brand filter.'),
  ShowInStoreFront: type('boolean').describe(
    'If true, the Category is shown in the top and side menu.',
  ),
  StockKeepingUnitSelectionMode: type('string').describe('Defines how the SKU will be exhibited'),
  Title: type('string').describe('Text used in title tag for Category page.'),
}).configure({ ref: 'CreateCategoryRequest' })

export type CreateCategoryRequest = typeof CreateCategoryRequestSchema.infer

export const CreateSellerRequestSchema = type({
  ArchiveId: type('number.integer').describe('Seller archive ID.'),
  CNPJ: type('string').describe('Company registration number.'),
  CSCIdentification: type('string').describe('CSC identification.'),
  CatalogSystemEndpoint: type('string').describe(
    "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
  ),
  'CategoryCommissionPercentage?': type('string').describe(
    'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
  ),
  DeliveryPolicy: type('string').describe(
    'Text describing the delivery policy previously agreed between the marketplace and the seller.',
  ),
  Description: type('string').describe(
    'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
  ),
  Email: type('string').describe('Email of the admin responsible for the seller.'),
  ExchangeReturnPolicy: type('string').describe(
    'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
  ),
  FreightCommissionPercentage: type('number').describe(
    'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
  ),
  FulfillmentEndpoint: type('string').describe(
    "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
  ),
  FulfillmentSellerId: type('number.integer').describe(
    'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
  ),
  IsActive: type('boolean').describe('If the selle is active (`true`) or not (`false`).'),
  IsBetterScope: type('boolean').describe(
    'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
  ),
  'MerchantName?': type('string').describe(
    'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-payment--6k5JidhYRUxileNolY2VLx) article to know more.',
  ),
  Name: type('string').describe(
    "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
  ),
  Password: type('string').describe('Seller password.'),
  ProductCommissionPercentage: type('number').describe(
    'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
  ),
  SecutityPrivacyPolicy: type('string').describe(
    'Text describing the security policy previously agreed between the marketplace and the seller.',
  ),
  SellerId: type('string').describe(
    "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
  ),
  SellerType: type('number.integer').describe('Seller type.'),
  'TrustPolicy?': type('string').describe(
    "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
  ),
  UrlLogo: type('string').describe('Seller URL logo.'),
  UseHybridPaymentOptions: type('boolean').describe(
    'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
  ),
  UserName: type('string').describe('Seller username.'),
}).configure({ ref: 'CreateSellerRequest' })

export type CreateSellerRequest = typeof CreateSellerRequestSchema.infer

export const DimensionSchema = type({
  cubicweight: type('number').describe('SKU Cubic Weight.'),
  height: type('number').describe('SKU Height.'),
  length: type('number').describe('SKU Length.'),
  weight: type('number').describe('SKU Weight.'),
  width: type('number').describe('SKU Width.'),
})
  .describe('Object containing the SKU dimensions to be used on the shipping calculation.')
  .configure({ ref: 'Dimension' })

export type Dimension = typeof DimensionSchema.infer

export const GetCategoryTreeChildSchema = type({
  MetaTagDescription: type('string').describe('Category page Meta tag description.'),
  Title: type('string').describe('Category page title.'),
  children: type('unknown[]').describe("Array with information about the category's children."),
  hasChildren: type('boolean').describe(
    'If the category has a category child (`true`) or not (`false`).',
  ),
  id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Category ID.'),
  name: type('string').describe('Category name.'),
  url: type('string').describe('Category URL.'),
}).configure({ ref: 'GetCategoryTreeChild' })

export type GetCategoryTreeChild = typeof GetCategoryTreeChildSchema.infer

export const GetCategoryTreeSchema = type({
  MetaTagDescription: type('string').describe('Category page Meta tag description.'),
  Title: type('string').describe('Category page title.'),
  children: type(GetCategoryTreeChildSchema)
    .array()
    .describe("Array with information about the category's children."),
  hasChildren: type('boolean').describe(
    'If the category has a category child (`true`) or not (`false`).',
  ),
  id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Category ID.'),
  name: type('string').describe('Category name.'),
  url: type('string').describe('Category URL.'),
}).configure({ ref: 'GetCategoryTree' })

export type GetCategoryTree = typeof GetCategoryTreeSchema.infer

export const ImageSchema = type({
  FileId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'SKU image ID.',
  ),
  ImageName: type('string | null').describe('Image label.'),
  ImageUrl: type('string').describe('Image URL.'),
})
  .describe('Object containing SKU images details.')
  .configure({ ref: 'Image' })

export type Image = typeof ImageSchema.infer

export const ProductSpecificationSchema = type({
  FieldId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specification ID.',
  ),
  FieldName: type('string').describe('Specification Name.'),
  FieldValueIds: type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Specification Value ID.',
    ),
  )
    .array()
    .describe('Array with related Specification Values IDs.'),
  FieldValues: type('string[]').describe('Array with related Specification Values.'),
}).configure({ ref: 'ProductSpecification' })

export type ProductSpecification = typeof ProductSpecificationSchema.infer

export const RealDimensionSchema = type({
  realCubicWeight: type('number').describe('Real SKU Cubic Weight.'),
  realHeight: type('number').describe('Real SKU Height.'),
  realLength: type('number').describe('Real SKU Length.'),
  realWeight: type('number').describe('Real SKU Weight.'),
  realWidth: type('number').describe('Real SKU Width.'),
})
  .describe('Object containing the real SKU dimensions, which appear in the product page.')
  .configure({ ref: 'RealDimension' })

export type RealDimension = typeof RealDimensionSchema.infer

export const SkuSellerSchema = type({
  FreightCommissionPercentage: type('number').describe(
    'Registered value for Seller Freight Commission.',
  ),
  IsActive: type('boolean').describe('Defines if the SKU is active.'),
  ProductCommissionPercentage: type('number').describe(
    'Registered value for Seller Product Commission.',
  ),
  SellerId: type('string').describe(
    'SKU Seller ID. This is the ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
  ),
  SellerStockKeepingUnitId: type('string').describe('SKU ID for the SKU Seller.'),
  StockKeepingUnitId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'SKU ID.',
  ),
})
  .describe('Object containing related SKU Sellers data.')
  .configure({ ref: 'SkuSeller' })

export type SkuSeller = typeof SkuSellerSchema.infer

export const SkuSpecificationSchema = type({
  FieldId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specification ID.',
  ),
  FieldName: type('string').describe('Specification Name.'),
  FieldValueIds: type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Specification Value ID.',
    ),
  )
    .array()
    .describe('Array with related Specification Values IDs.'),
  FieldValues: type('string[]').describe('Array with related Specification Values.'),
})
  .describe('Object containing related SKU Specifications.')
  .configure({ ref: 'SkuSpecification' })

export type SkuSpecification = typeof SkuSpecificationSchema.infer

export const GetSKUAltIDSchema = type({
  AlternateIdValues: type(type('string').describe('Alternative SKU ID.'))
    .array()
    .describe('Array with values of alternative SKU IDs.'),
  AlternateIds: AlternateIdsSchema,
  Attachments: type(AttachmentSchema)
    .array()
    .describe('Array with Attachments ID that are related to the SKU.'),
  BrandId: type('string').describe('Brand ID.'),
  BrandName: type('string').describe('Brand Name.'),
  CSCIdentification: type('string | null').describe('SKU Seller Identification.'),
  Categories: type(type('string').describe('Category ID.'))
    .array()
    .describe('Categories of the related product.'),
  'CategoriesFullPath?': type(
    type('string').describe('Path composed by Category IDs separated by `/`.'),
  )
    .array()
    .describe('Path of Categories of the related product.'),
  Collections: type(type('string').describe('Collection ID.'))
    .array()
    .describe('Array with Collections IDs that are related to the Product.'),
  CommercialConditionId: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('SKU Commercial Condition ID.'),
  'ComplementName?': type('string').describe('Product Complement Name.'),
  DetailUrl: type('string').describe('Product slug.'),
  Dimension: DimensionSchema,
  EstimatedDateArrival: type('string | null').describe(
    'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
  ),
  Id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('SKU ID.'),
  ImageUrl: type('string').describe('SKU image URL.'),
  Images: type(ImageSchema).array().describe('Array of objects with SKU image details.'),
  InformationSource: type('string | null').describe('Information Source.'),
  IsActive: type('boolean').describe('Defines if the SKU is active or not.'),
  'IsDirectCategoryActive?': type('boolean').describe(
    'Indicates if the direct Product Category is active or not.',
  ),
  IsGiftCardRecharge: type('boolean').describe(
    'Defines if the purchase of the SKU will generate reward value for the customer.',
  ),
  IsInventoried: 'boolean',
  IsKit: type('boolean').describe('Defines if the SKU is part of a bundle.'),
  'IsProductActive?': type('boolean').describe('Defines if the product is active or not.'),
  IsTransported: 'boolean',
  'KeyWords?': type('string | null').describe('Keywords related to the product.'),
  KitItems: type(type('string').describe('SKU ID of each bundle component.'))
    .array()
    .describe('Array with SKU IDs of bundle components.'),
  ManufacturerCode: type('string').describe('Product Supplier ID.'),
  MeasurementUnit: type('string').describe('Measurement unit.'),
  ModalType: type('string | null').describe(
    'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
  ),
  NameComplete: type('string').describe('Product Name and SKU Name combined.'),
  'PositionsInClusters?': type({
    '[string]': type('number.integer').describe('Product Cluster ID.'),
  }).describe(
    'Product Clusters position in each Cluster. Structure: "{Product Cluster ID}": {Position}.\n\n`{Product Cluster ID}` is a string, while `{Position}` is an integer.',
  ),
  ProductCategories: type({ '[string]': type('string').describe('Category ID.') }).describe(
    'Object containing product categories. Structure: "{CategoryID}": "{CategoryName}". Both the key and the value are strings.',
  ),
  ProductCategoryIds: type('string').describe(
    'Category path composed by category IDs separated by `/`.',
  ),
  'ProductClusterHighlights?': type({
    '[string]': type('string').describe('Product Cluster ID.'),
  }).describe(
    'Product Clusters Highlights. Structure: "{Product Cluster ID}": "{Product Cluster Name}". Both the key and the value are strings.',
  ),
  'ProductClusterNames?': type({
    '[string]': type('string').describe('Product Cluster ID.'),
  }).describe(
    'Product Clusters Names. Structure: "{Product Cluster ID}": "{Product Cluster Name}". Both the key and the value are strings.',
  ),
  ProductClustersIds: type('string').describe('Product Cluster IDs separated by comma (`,`).'),
  ProductDescription: type('string').describe('Product Description. HTML is allowed.'),
  'ProductFinalScore?': type('number.integer').describe('Product Final Score.'),
  ProductGlobalCategoryId: type('number.integer | null').describe('Product Global Category ID.'),
  ProductId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Product ID.',
  ),
  'ProductIsVisible?': type('boolean').describe('Defines if the product is visible or not.'),
  ProductName: type('string').describe('Product Name.'),
  'ProductRefId?': type('string').describe('Product Reference ID.'),
  ProductSpecifications: type(ProductSpecificationSchema)
    .array()
    .describe('Array with related Product Specifications.'),
  RealDimension: RealDimensionSchema,
  'ReleaseDate?': type('string | null').describe('Release date of the product.'),
  RewardValue: type('number').describe('Reward value related to the SKU.'),
  SalesChannels: type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Trade policy ID.',
    ),
  )
    .array()
    .describe('Array of trade policy IDs.'),
  Services: type(type('string').describe('Service IDs of each service related to the SKU.'))
    .array()
    .describe('Array with Service IDs that are related to the SKU.'),
  'ShowIfNotAvailable?': type('boolean').describe(
    'Defines if the product will be shown if it is not available.',
  ),
  SkuName: type('string').describe('SKU Name.'),
  SkuSellers: type(SkuSellerSchema).array().describe('Array with related Sellers data.'),
  SkuSpecifications: type(SkuSpecificationSchema)
    .array()
    .describe('Array with related SKU Specifications.'),
  'TaxCode?': type('string').describe('SKU Tax Code.'),
  UnitMultiplier: type('number').describe(
    'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
  ),
}).configure({ ref: 'GetSKUAltID' })

export type GetSKUAltID = typeof GetSKUAltIDSchema.infer

export const GetSKUandContextSchema = type({
  AlternateIdValues: type('string[]').describe('Array with values of alternative SKU IDs.'),
  AlternateIds: AlternateIdsSchema,
  Attachments: type(AttachmentSchema)
    .array()
    .describe('Array with Attachments ID that are related to the SKU.'),
  BrandId: type('string').describe('Product Brand ID.'),
  BrandName: type('string').describe('Product Brand Name.'),
  CSCIdentification: type('string | null').describe('SKU Seller identification.'),
  Categories: type(type('string').describe('Category ID.'))
    .array()
    .describe('Array with Categories from the related Product.'),
  Collections: type(type('string').describe('Collection ID.'))
    .array()
    .describe('Array with Collections ID that are related to the Product.'),
  CommercialConditionId: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('SKU Commercial Condition ID.'),
  'ComplementName?': type('string').describe('Product Complement Name.'),
  DetailUrl: type('string').describe('Product URL.'),
  Dimension: DimensionSchema,
  EstimatedDateArrival: type('string | null').describe(
    'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
  ),
  Id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('SKU ID.'),
  ImageUrl: type('string').describe('SKU image URL.'),
  Images: type(ImageSchema).array().describe('Array with SKU images.'),
  InformationSource: type('string | null').describe('Information Source.'),
  IsActive: type('boolean').describe('Defines if the SKU is active or not.'),
  IsGiftCardRecharge: type('boolean').describe('Defines if the purchase will generate a reward.'),
  IsInventoried: 'boolean | null',
  IsKit: type('boolean').describe('Defines if the SKU is part of a bundle.'),
  'IsProductActive?': type('boolean').describe('Defines if the product is active or not.'),
  IsTransported: 'boolean | null',
  'KeyWords?': type('string | null').describe('Keywords related to the product.'),
  KitItems: type(type('string').describe('SKU ID.'))
    .array()
    .describe('Array with SKU IDs of bundle components.'),
  ManufacturerCode: type('string').describe('Product Supplier ID.'),
  MeasurementUnit: type('string').describe('SKU Measurement Unit.'),
  ModalType: type('string | null').describe('Modal Type.'),
  NameComplete: type('string').describe('Product Name and SKU Name concatenated.'),
  ProductCategories: type({ '[string]': type('string').describe('Category ID.') }).describe(
    'Object containing product categories. Structure: "{CategoryID}": "{CategoryName}".',
  ),
  ProductCategoryIds: type('string').describe('Category Hierarchy with Category IDs.'),
  ProductClustersIds: type('string').describe('Product Clusters IDs.'),
  ProductDescription: type('string').describe('Product Description. HTML is allowed.'),
  'ProductFinalScore?': type('number.integer').describe('Product Final Score.'),
  ProductGlobalCategoryId: type('number.integer | null').describe('Global Category ID.'),
  ProductId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the related Product.',
  ),
  'ProductIsVisible?': type('boolean').describe('Defines if the product is visible or not.'),
  ProductName: type('string').describe('Product Name.'),
  'ProductRefId?': type('string').describe('Reference ID of the related Product.'),
  ProductSpecifications: type(ProductSpecificationSchema)
    .array()
    .describe('Array with related Product Specifications.'),
  RealDimension: RealDimensionSchema,
  'ReleaseDate?': type('string | null').describe('Release date of the product.'),
  RewardValue: type('number').describe('Reward value related to the SKU.'),
  SalesChannels: type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('Array with the ID of all the Sales Channels that are related to the product.'),
  Services: type(type('string').describe('Service ID.'))
    .array()
    .describe('Array with Service IDs that are related to the SKU.'),
  'ShowIfNotAvailable?': type('boolean').describe(
    'Defines if the product will be shown if it is not available.',
  ),
  SkuName: type('string').describe('SKU Name.'),
  SkuSellers: type(SkuSellerSchema).array().describe('Array with SKU Sellers data.'),
  SkuSpecifications: type(SkuSpecificationSchema)
    .array()
    .describe('Array with related SKU Specifications.'),
  'TaxCode?': type('string').describe('SKU Tax Code.'),
  UnitMultiplier: type('number').describe(
    'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
  ),
}).configure({ ref: 'GetSKUandContext' })

export type GetSKUandContext = typeof GetSKUandContextSchema.infer

export const GetSpecFieldValueSchema = type({
  FieldValueId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specification Field Value ID.',
  ),
  IsActive: type('boolean').describe(
    'Defines if the Specification Field is active (`true`) or inactive (`false`).',
  ),
  Position: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specification Field Value Position.',
  ),
  Value: type('string').describe('Specification Field Value.'),
}).configure({ ref: 'GetSpecFieldValue' })

export type GetSpecFieldValue = typeof GetSpecFieldValueSchema.infer

export const GetorUpdateProductSpecificationSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the Specification.',
  ),
  'Name?': type('string').describe('Name of the Specification.'),
  Value: type(type('string').describe('Specification value.'))
    .array()
    .describe('Array with Specification values.'),
}).configure({ ref: 'GetorUpdateProductSpecification' })

export type GetorUpdateProductSpecification = typeof GetorUpdateProductSpecificationSchema.infer

export const SKUFileSchema = type('File')
  .describe('The image file has a size limit of 3200 x 3200 pixels.')
  .configure({ ref: 'SKUFile' })

export type SKUFile = typeof SKUFileSchema.infer

export const SKUFileURLSchema = type({
  'IsMain?': type('boolean').describe('Defines if the Image is the main image of the SKU.'),
  'Label?': type('string').describe('SKU image label.'),
  Name: type('string').describe('SKU image name.'),
  'Text?': type('string | null').describe('General text of the image.'),
  Url: type('string').describe(
    "External Image's URL.  The URL must start with the protocol identifier (`http://` or `https://`) and end with the file extension (`.jpg`, `.png` or `.gif`).",
  ),
}).configure({ ref: 'SKUFileURL' })

export type SKUFileURL = typeof SKUFileURLSchema.infer

export const SKUServiceSchema = type({
  'Id?': type('number.integer').describe('SKU Service ID.'),
  'IsActive?': type('boolean').describe('Defines if the SKU Service is active or not.'),
  'Name?': type('string').describe('SKU Service Name. Maximum of 50 characters.'),
  'SkuId?': type('number.integer').describe('SKU ID.'),
  'SkuServiceTypeId?': type('number.integer').describe('SKU Service Type ID.'),
  'SkuServiceValueId?': type('number.integer').describe('SKU Service Value ID.'),
  'Text?': type('string').describe(
    'Internal description of the SKU Service. Maximum of 100 characters.',
  ),
}).configure({ ref: 'SKUService' })

export type SKUService = typeof SKUServiceSchema.infer

export const SKUServiceTypeRequestSchema = type({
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
}).configure({ ref: 'SKUServiceTypeRequest' })

export type SKUServiceTypeRequest = typeof SKUServiceTypeRequestSchema.infer

export const SKUServiceTypeResponseSchema = type({
  'Id?': type('number.integer').describe('SKU Service Type ID.'),
  'IsActive?': type('boolean').describe('Defines if the SKU Service Type is active or not.'),
  'IsGiftCard?': type('boolean').describe(
    'Defines if the SKU Service Type is displayed as a Gift Card.',
  ),
  'IsRequired?': type('boolean').describe('Defines if the SKU Service type is mandatory.'),
  'Name?': type('string').describe('SKU Service Type Name. Maximum of 100 characters.'),
  'ShowOnAttachmentFront?': type('boolean').describe(
    'Defines if the SKU Service Type has an attachment.',
  ),
  'ShowOnCartFront?': type('boolean').describe(
    'Defines if the SKU Service Type is displayed on the cart screen.',
  ),
  'ShowOnFileUpload?': type('boolean').describe(
    'Defines if the SKU Service Type can be associated with an attachment or not.',
  ),
  'ShowOnProductFront?': type('boolean').describe('Deprecated.'),
}).configure({ ref: 'SKUServiceTypeResponse' })

export type SKUServiceTypeResponse = typeof SKUServiceTypeResponseSchema.infer

export const SKUServiceValueRequestSchema = type({
  Cost: type('number').describe('SKU Service Value cost.'),
  Name: type('string').describe('SKU Service Value name. Maximum of 100 characters.'),
  SkuServiceTypeId: type('number.integer').describe('SKU Service Type ID.'),
  Value: type('number').describe('SKU Service Value value.'),
}).configure({ ref: 'SKUServiceValueRequest' })

export type SKUServiceValueRequest = typeof SKUServiceValueRequestSchema.infer

export const SKUServiceValueResponseSchema = type({
  Cost: type('number').describe('SKU Service Value cost.'),
  'Id?': type('number.integer').describe('SKU Service Value ID.'),
  Name: type('string').describe('SKU Service Value name. Maximum of 100 characters.'),
  SkuServiceTypeId: type('number.integer').describe('SKU Service Type ID.'),
  Value: type('number').describe('SKU Service Value value.'),
}).configure({ ref: 'SKUServiceValueResponse' })

export type SKUServiceValueResponse = typeof SKUServiceValueResponseSchema.infer

export const SKUSpecificationResponseSchema = type({
  'FieldId?': type('number.integer').describe('Specification ID.'),
  'FieldValueId?': type('number.integer').describe(
    'Specification Value ID. Required only for `FieldTypeId` as `5`, `6` and `7`.',
  ),
  'Id?': type('number.integer').describe(
    'ID of the association of the specification and the SKU. This ID is used to update or delete the specification.',
  ),
  'SkuId?': type('number.integer').describe('SKU ID.'),
  'Text?': type('string').describe(
    'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
  ),
}).configure({ ref: 'SKUSpecificationResponse' })

export type SKUSpecificationResponse = typeof SKUSpecificationResponseSchema.infer

export const SkuComplementSchema = type(
  type({
    'ComplementTypeId?': type('number.integer').describe(
      'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
    ),
    'Id?': type('number.integer').describe('SKU Complement’s unique numerical identifier.'),
    'ParentSkuId?': type('number.integer').describe(
      'ID of the Parent SKU, where the Complement will be inserted.',
    ),
    'SkuId?': type('number.integer').describe(
      'ID of the SKU which will be inserted as a Complement in the Parent SKU.',
    ),
  }),
)
  .array()
  .configure({ ref: 'SkuComplement' })

export type SkuComplement = typeof SkuComplementSchema.infer

export const SkuKitSchema = type({
  'Id?': type('number.integer').describe('SKU Kit ID, same as `StockKeepingUnitParent`.'),
  'Quantity?': type('number.integer').describe('Component quantity.'),
  'StockKeepingUnitId?': type('number.integer').describe('SKU ID of the kit component.'),
  'StockKeepingUnitParent?': type('number.integer').describe('Parent SKU ID.'),
  'UnitPrice?': type('number.integer').describe('Component price per unit.'),
}).configure({ ref: 'SkuKit' })

export type SkuKit = typeof SkuKitSchema.infer

export const SkulistbyProductIdSchema = type({
  'ActivateIfPossible?': type('boolean').describe(
    'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
  ),
  'CommercialConditionId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('SKU Commercial Condition ID.'),
  'CubicWeight?': type('number').describe(
    '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
  ),
  'DateUpdated?': type('string').describe(
    'Date when the product was updated for the most recent time.',
  ),
  'EstimatedDateArrival?': type('string | null').describe(
    'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
  ),
  'FlagKitItensSellApart?': type('boolean').describe(
    'Defines if the SKU bundle items can be sold separately.',
  ),
  'Height?': type('number').describe('SKU Height.'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('SKU ID.'),
  'InternalNote?': type('string | null').describe('Internal note.'),
  'IsActive?': type('boolean').describe('Defines if the SKU is active or not.'),
  'IsDynamicKit?': 'string | null',
  'IsGiftCardRecharge?': type('boolean | null').describe(
    'Defines if the purchase of the SKU will generate reward value for the customer.',
  ),
  'IsInventoried?': 'boolean | null',
  'IsKit?': type('boolean').describe(
    'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
  ),
  'IsPersisted?': type('boolean').describe('Defines if the SKU is persisted.'),
  'IsRemoved?': type('boolean').describe('Defines if the SKU is removed.'),
  'IsTransported?': 'boolean | null',
  'Length?': type('number').describe('SKU Length.'),
  'ManufacturerCode?': type('string').describe('Product Supplier ID.'),
  'MeasurementUnit?': type('string').describe('Measurement unit.'),
  'ModalId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Delivery Method (Modal Type) ID.',
  ),
  'ModalType?': type('string | null').describe(
    'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
  ),
  'Name?': type('string').describe('SKU Name.'),
  'Position?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'SKU Position.',
  ),
  'ProductId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Product ID.',
  ),
  'RealHeight?': type('number | null').describe('Real SKU Height.'),
  'RealLength?': type('number | null').describe('Real SKU Length.'),
  'RealWeightKg?': type('number | null').describe(
    'Real Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
  ),
  'RealWidth?': type('number | null').describe('Real SKU Width.'),
  'RefId?': type('string').describe('Product Reference ID.'),
  'ReferenceStockKeepingUnitId?': type('string | null').describe('SKU Reference ID.'),
  'RewardValue?': type('number | null').describe('Reward value related to the SKU.'),
  'UnitMultiplier?': type('number').describe(
    'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
  ),
  'WeightKg?': type('number | null').describe(
    'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
  ),
  'Width?': type('number').describe('SKU Width.'),
  'isKitOptimized?': type('boolean').describe('Defines if the SKU is a Optimized bundle.'),
}).configure({ ref: 'SkulistbyProductId' })

export type SkulistbyProductId = typeof SkulistbyProductIdSchema.infer

export const SpecificationGroupInsertRequestSchema = type({
  CategoryId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Category ID.',
  ),
  Name: type('string').describe('Specification Group Name.'),
}).configure({ ref: 'SpecificationGroupInsertRequest' })

export type SpecificationGroupInsertRequest = typeof SpecificationGroupInsertRequestSchema.infer

export const SpecificationsGroupSchema = type({
  CategoryId: type('number.integer | null').describe('Category ID.'),
  Id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specification Group ID.',
  ),
  Name: type('string').describe('Specification Group Name.'),
  Position: type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Specification Group Position.',
  ),
}).configure({ ref: 'SpecificationsGroup' })

export type SpecificationsGroup = typeof SpecificationsGroupSchema.infer

export const SpecificationsInsertFieldRequestSchema = type({
  CategoryId: type('number.integer | null').describe('Category ID.'),
  DefaultValue: type('string | null').describe('Specification Field default Value.'),
  Description: type('string | null').describe('Specification Field Description.'),
  FieldGroupId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specification Field Group ID.',
  ),
  FieldGroupName: type('string').describe('Specification Field Group Name.'),
  FieldId: type('number.integer | null').describe('Specification Field ID.'),
  FieldTypeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specification Field Type ID.',
  ),
  FieldValueId: type('number.integer | null').describe('Specification Field Value ID.'),
  IsActive: type('boolean').describe(
    'Defines if the Specification Field is active. The default value is `true`.',
  ),
  IsFilter: type('boolean').describe(
    'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
  ),
  IsOnProductDetails: type('boolean').describe(
    'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
  ),
  IsRequired: type('boolean').describe(
    'Makes the Specification Field mandatory (`true`) or optional (`false`).',
  ),
  IsSideMenuLinkActive: type('boolean').describe(
    'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
  ),
  IsStockKeepingUnit: type('boolean').describe(
    'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
  ),
  IsTopMenuLinkActive: type('boolean').describe(
    "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
  ),
  IsWizard: type('boolean').describe('Deprecated field.'),
  Name: type('string').describe('Specification Field ID.'),
  Position: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specification Field Position.',
  ),
}).configure({ ref: 'SpecificationsInsertFieldRequest' })

export type SpecificationsInsertFieldRequest = typeof SpecificationsInsertFieldRequestSchema.infer

export const SpecificationsInsertFieldUpdateRequestSchema = type({
  CategoryId: type('number.integer | null').describe('Category ID.'),
  DefaultValue: type('string | null').describe('Specification Field default Value.'),
  Description: type('string | null').describe('Specification Field Description.'),
  FieldGroupId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specification Field Group ID.',
  ),
  FieldGroupName: type('string').describe('Specification Field Group Name.'),
  FieldId: type('number.integer | null').describe('Specification Field ID.'),
  FieldTypeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specification Field Type ID.',
  ),
  'FieldValueId?': type('number.integer | null').describe('Specification Field Value ID.'),
  IsActive: type('boolean').describe(
    'Enables(`true`) or disables (`false`) the Specification Field.',
  ),
  IsFilter: type('boolean').describe(
    'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
  ),
  IsOnProductDetails: type('boolean').describe(
    'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
  ),
  IsRequired: type('boolean').describe(
    'Makes the Specification Field mandatory (`true`) or optional (`false`).',
  ),
  IsSideMenuLinkActive: type('boolean').describe(
    'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
  ),
  IsStockKeepingUnit: type('boolean').describe(
    'If `true`, it will be added as a SKU specification field. If `false`, it will be added as a product specification field.',
  ),
  IsTopMenuLinkActive: type('boolean').describe(
    "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
  ),
  IsWizard: type('boolean').describe('Deprecated field.'),
  Name: type('string').describe('Specification Field ID.'),
  Position: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specification Field Position.',
  ),
}).configure({ ref: 'SpecificationsInsertFieldUpdateRequest' })

export type SpecificationsInsertFieldUpdateRequest =
  typeof SpecificationsInsertFieldUpdateRequestSchema.infer

export const SpecificationsInsertFieldValueRequestSchema = type({
  FieldId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specification Field ID.',
  ),
  IsActive: type('boolean').describe(
    'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
  ),
  Name: type('string').describe('Specification Field Value Name.'),
  Position: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specification Field Value Position.',
  ),
  Text: type('string').describe('Specification Field Value Description.'),
}).configure({ ref: 'SpecificationsInsertFieldValueRequest' })

export type SpecificationsInsertFieldValueRequest =
  typeof SpecificationsInsertFieldValueRequestSchema.infer

export const SpecificationsUpdateFieldValueRequestSchema = type({
  FieldId: type('number.integer | null').describe('Specification Field ID.'),
  IsActive: type('boolean').describe(
    'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
  ),
  Name: type('string').describe('Specification Field Value Name.'),
  Position: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specification Field Position.',
  ),
  Text: type('string | null').describe('Specification Field Value Description.'),
}).configure({ ref: 'SpecificationsUpdateFieldValueRequest' })

export type SpecificationsUpdateFieldValueRequest =
  typeof SpecificationsUpdateFieldValueRequestSchema.infer

export const SupplierRequestSchema = type({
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
}).configure({ ref: 'SupplierRequest' })

export type SupplierRequest = typeof SupplierRequestSchema.infer

export const SupplierResponseSchema = type({
  'CellPhone?': type('string').describe('Supplier Cellphone.'),
  'Cnpj?': type('string').describe('Corporate legal ID.'),
  'CorporateName?': type('string').describe('Supplier Corporate Name.'),
  'CorportePhone?': type('string').describe('Supplier Corporate Phone.'),
  'Email?': type('string').describe('Supplier email.'),
  'Id?': type('number.integer').describe('Supplier unique identifier code.'),
  'IsActive?': type('boolean').describe(
    'Defines if the Supplier is active (`true`) or not (`false`).',
  ),
  'Name?': type('string').describe('Supplier Name.'),
  'Phone?': type('string').describe('Supplier Phone.'),
  'StateInscription?': type('string').describe('State Inscription.'),
}).configure({ ref: 'SupplierResponse' })

export type SupplierResponse = typeof SupplierResponseSchema.infer

export const UpdateSellerRequestSchema = type({
  ArchiveId: type('number.integer').describe('Seller archive ID.'),
  CNPJ: type('string').describe('Company registration number.'),
  CSCIdentification: type('string').describe('CSC identification.'),
  CatalogSystemEndpoint: type('string').describe(
    "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
  ),
  'CategoryCommissionPercentage?': type('string').describe(
    'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
  ),
  DeliveryPolicy: type('string').describe(
    'Text describing the delivery policy previously agreed between the marketplace and the seller.',
  ),
  Description: type('string').describe(
    'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
  ),
  Email: type('string').describe('Email of the admin responsible for the seller.'),
  ExchangeReturnPolicy: type('string').describe(
    'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
  ),
  FreightCommissionPercentage: type('number').describe(
    'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
  ),
  FulfillmentEndpoint: type('string').describe(
    "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
  ),
  FulfillmentSellerId: type('number.integer').describe(
    'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
  ),
  IsActive: type('boolean').describe('If the selle is active (`true`) or not (`false`).'),
  IsBetterScope: type('boolean').describe(
    'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
  ),
  'MerchantName?': type('string').describe(
    'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-payment--6k5JidhYRUxileNolY2VLx) article to know more.',
  ),
  Name: type('string').describe(
    "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
  ),
  Password: type('string').describe('Seller password.'),
  ProductCommissionPercentage: type('number').describe(
    'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
  ),
  SecutityPrivacyPolicy: type('string').describe(
    'Text describing the security policy previously agreed between the marketplace and the seller.',
  ),
  SellerId: type('string').describe(
    'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
  ),
  SellerType: type('number.integer').describe('Seller type.'),
  'TrustPolicy?': type('string').describe(
    "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
  ),
  UrlLogo: type('string').describe('Seller URL logo.'),
  UseHybridPaymentOptions: type('boolean').describe(
    'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
  ),
  UserName: type('string').describe('Seller username.'),
}).configure({ ref: 'UpdateSellerRequest' })

export type UpdateSellerRequest = typeof UpdateSellerRequestSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
