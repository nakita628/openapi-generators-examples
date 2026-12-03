import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AlternateIdsSchema = type({
  'Ean?': type('string').describe('SKU EAN.'),
  'RefId?': type('string').describe('SKU Reference ID.'),
}).describe('Array with alternate SKU IDs, such as EAN and RefId.')

export type AlternateIds = typeof AlternateIdsSchema.infer

export const FieldSchema = type({
  DomainValues: type('string | null').describe('Allowed key values.'),
  FieldName: type('string').describe('Attachment field name.'),
  MaxCaracters: type('string').describe(
    'Maximum number of characters accepted in the attachment field.',
  ),
})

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
}).describe('Object containing information about SKU attachments.')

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
})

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
})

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
}).describe('Object containing Brand information.')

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
}).describe('Object containing Brand information.')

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
})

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
})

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
})

export type CreateSellerRequest = typeof CreateSellerRequestSchema.infer

export const DimensionSchema = type({
  cubicweight: type('number').describe('SKU Cubic Weight.'),
  height: type('number').describe('SKU Height.'),
  length: type('number').describe('SKU Length.'),
  weight: type('number').describe('SKU Weight.'),
  width: type('number').describe('SKU Width.'),
}).describe('Object containing the SKU dimensions to be used on the shipping calculation.')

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
})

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
})

export type GetCategoryTree = typeof GetCategoryTreeSchema.infer

export const ImageSchema = type({
  FileId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'SKU image ID.',
  ),
  ImageName: type('string | null').describe('Image label.'),
  ImageUrl: type('string').describe('Image URL.'),
}).describe('Object containing SKU images details.')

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
})

export type ProductSpecification = typeof ProductSpecificationSchema.infer

export const RealDimensionSchema = type({
  realCubicWeight: type('number').describe('Real SKU Cubic Weight.'),
  realHeight: type('number').describe('Real SKU Height.'),
  realLength: type('number').describe('Real SKU Length.'),
  realWeight: type('number').describe('Real SKU Weight.'),
  realWidth: type('number').describe('Real SKU Width.'),
}).describe('Object containing the real SKU dimensions, which appear in the product page.')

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
}).describe('Object containing related SKU Sellers data.')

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
}).describe('Object containing related SKU Specifications.')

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
})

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
})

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
})

export type GetSpecFieldValue = typeof GetSpecFieldValueSchema.infer

export const GetorUpdateProductSpecificationSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the Specification.',
  ),
  'Name?': type('string').describe('Name of the Specification.'),
  Value: type(type('string').describe('Specification value.'))
    .array()
    .describe('Array with Specification values.'),
})

export type GetorUpdateProductSpecification = typeof GetorUpdateProductSpecificationSchema.infer

export const SKUFileSchema = type('File').describe(
  'The image file has a size limit of 3200 x 3200 pixels.',
)

export type SKUFile = typeof SKUFileSchema.infer

export const SKUFileURLSchema = type({
  'IsMain?': type('boolean').describe('Defines if the Image is the main image of the SKU.'),
  'Label?': type('string').describe('SKU image label.'),
  Name: type('string').describe('SKU image name.'),
  'Text?': type('string | null').describe('General text of the image.'),
  Url: type('string').describe(
    "External Image's URL.  The URL must start with the protocol identifier (`http://` or `https://`) and end with the file extension (`.jpg`, `.png` or `.gif`).",
  ),
})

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
})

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
})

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
})

export type SKUServiceTypeResponse = typeof SKUServiceTypeResponseSchema.infer

export const SKUServiceValueRequestSchema = type({
  Cost: type('number').describe('SKU Service Value cost.'),
  Name: type('string').describe('SKU Service Value name. Maximum of 100 characters.'),
  SkuServiceTypeId: type('number.integer').describe('SKU Service Type ID.'),
  Value: type('number').describe('SKU Service Value value.'),
})

export type SKUServiceValueRequest = typeof SKUServiceValueRequestSchema.infer

export const SKUServiceValueResponseSchema = type({
  Cost: type('number').describe('SKU Service Value cost.'),
  'Id?': type('number.integer').describe('SKU Service Value ID.'),
  Name: type('string').describe('SKU Service Value name. Maximum of 100 characters.'),
  SkuServiceTypeId: type('number.integer').describe('SKU Service Type ID.'),
  Value: type('number').describe('SKU Service Value value.'),
})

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
})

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
).array()

export type SkuComplement = typeof SkuComplementSchema.infer

export const SkuKitSchema = type({
  'Id?': type('number.integer').describe('SKU Kit ID, same as `StockKeepingUnitParent`.'),
  'Quantity?': type('number.integer').describe('Component quantity.'),
  'StockKeepingUnitId?': type('number.integer').describe('SKU ID of the kit component.'),
  'StockKeepingUnitParent?': type('number.integer').describe('Parent SKU ID.'),
  'UnitPrice?': type('number.integer').describe('Component price per unit.'),
})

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
})

export type SkulistbyProductId = typeof SkulistbyProductIdSchema.infer

export const SpecificationGroupInsertRequestSchema = type({
  CategoryId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Category ID.',
  ),
  Name: type('string').describe('Specification Group Name.'),
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type UpdateSellerRequest = typeof UpdateSellerRequestSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiAddonPvtGiftlistGetListIdHandler = defineHandler({
  param: {
    '~standard': type({
      listId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
          'isActive?': type('boolean').describe('Defines if the Gift List user is active or not.'),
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
      'urlFolder?': type('string').describe('Slug of the gift list that will be part of its URL.'),
      'userId?': type('string').describe('User ID.'),
      'version?': type('number.integer').describe('Version of the gift list.'),
    }).describe('Object with information about the Gift List.')['~standard'],
  },
})

export const getApiAddonPvtReviewGetProductRateProductIdHandler = defineHandler({
  param: {
    '~standard': type({
      productId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type('number').describe('Review rate numeber.')['~standard'] },
})

export const postApiCatalogPvtAttachmentHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': AttachmentRequestSchema['~standard'] },
  response: { '~standard': AttachmentResponseSchema['~standard'] },
})

export const getApiCatalogPvtAttachmentAttachmentidHandler = defineHandler({
  param: { '~standard': type({ attachmentid: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': AttachmentResponseSchema['~standard'] },
})

export const putApiCatalogPvtAttachmentAttachmentidHandler = defineHandler({
  param: { '~standard': type({ attachmentid: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': AttachmentRequestSchema['~standard'] },
  response: { '~standard': AttachmentResponseSchema['~standard'] },
})

export const deleteApiCatalogPvtAttachmentAttachmentidHandler = defineHandler({
  param: { '~standard': type({ attachmentid: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiCatalogPvtAttachmentsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'Data?': type(AttachmentResponseSchema)
        .array()
        .describe('Array containing attachments data.'),
      'Page?': type('number.integer').describe('Current page of results.'),
      'Size?': type('number.integer').describe('Total number of results in the current page.'),
      'TotalPage?': type('number.integer').describe('Total number of pages with results.'),
      'TotalRows?': type('number.integer').describe('Total number of rows with results.'),
    })['~standard'],
  },
})

export const postApiCatalogPvtBrandHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': BrandCreateUpdateSchema['~standard'] },
  response: { '~standard': BrandCreateUpdateSchema['~standard'] },
})

export const getApiCatalogPvtBrandBrandIdHandler = defineHandler({
  param: { '~standard': type({ brandId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': BrandCreateUpdateSchema['~standard'] },
})

export const putApiCatalogPvtBrandBrandIdHandler = defineHandler({
  param: { '~standard': type({ brandId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': BrandCreateUpdateSchema['~standard'] },
  response: { '~standard': BrandCreateUpdateSchema['~standard'] },
})

export const deleteApiCatalogPvtBrandBrandIdHandler = defineHandler({
  param: { '~standard': type({ brandId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiCatalogPvtCategoryHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': CreateCategoryRequestSchema['~standard'] },
  response: { '~standard': CategorySchema['~standard'] },
})

export const getApiCatalogPvtCategoryCategoryIdHandler = defineHandler({
  param: {
    '~standard': type({
      categoryId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': CategorySchema['~standard'] },
})

export const putApiCatalogPvtCategoryCategoryIdHandler = defineHandler({
  param: {
    '~standard': type({
      categoryId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      ActiveStoreFrontLink: type('boolean').describe(
        'If true, the Category link becomes active in store.',
      ),
      AdWordsRemarketingCode: type('string').describe(
        'This is a legacy field. Do not take this information into consideration.',
      ),
      Description: type('string').describe('Text used in meta description tag for Category page.'),
      FatherCategoryId: type('number.integer | null').describe(
        'ID of the parent category, apply in case of category and subcategory.',
      ),
      GlobalCategoryId: type('number.integer').describe('Google Global Category ID.'),
      IsActive: type('boolean').describe('If true, the Category page becomes available in store.'),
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
    })['~standard'],
  },
  response: { '~standard': CategorySchema['~standard'] },
})

export const postApiCatalogPvtCollectionHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      DateFrom: type('string').describe('Initial value date for the Collection.'),
      DateTo: type('string').describe('Final value date for the Collection.'),
      Highlight: type('boolean').describe('Defines if the Collection is highlighted or not.'),
      Name: type('string').describe('Collection Name.'),
      Searchable: type('boolean').describe('Defines if the Collection is searchable or not.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postApiCatalogPvtCollectionIndexHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
      Searchable: type('boolean').describe('Option making the collection searchable in the store.'),
      TotalProducts: 'unknown',
      Type: 'unknown',
    }).describe('')['~standard'],
  },
})

export const getApiCatalogPvtCollectionInactiveHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiCatalogPvtCollectionStockkeepingunitImportfileexampleHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiCatalogPvtCollectionCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      collectionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const putApiCatalogPvtCollectionCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      collectionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      DateFrom: type('string').describe('Initial value date for the Collection.'),
      DateTo: type('string').describe('Final value date for the Collection.'),
      Highlight: type('boolean').describe('Defines if the Collection is highlighted or not'),
      Name: type('string').describe('Collection Name.'),
      Searchable: type('boolean').describe('Defines if the Collection is searchable or not.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const deleteApiCatalogPvtCollectionCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      collectionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiCatalogPvtCollectionCollectionIdPositionHandler = defineHandler({
  param: {
    '~standard': type({
      collectionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      position: type('number.integer').describe('SKU position.'),
      skuId: type('number.integer').describe('SKU ID.'),
      subCollectionId: type('number.integer').describe('Subcollection ID.'),
    })['~standard'],
  },
})

export const getApiCatalogPvtCollectionCollectionIdProductsHandler = defineHandler({
  param: {
    '~standard': type({
      collectionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiCatalogPvtCollectionCollectionIdStockkeepingunitImportexcludeHandler =
  defineHandler({
    param: {
      '~standard': type({
        collectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    form: {
      '~standard': type({
        'file?': type('unknown').describe(
          'XLS file with information about products to be added to a Collection. The file must be an imported template from [Import Collection file example](https://developers.vtex.com/vtex-developer-docs/reference/get-importfileexample) endpoint.',
        ),
      })['~standard'],
    },
  })

export const postApiCatalogPvtCollectionCollectionIdStockkeepingunitImportinsertHandler =
  defineHandler({
    param: {
      '~standard': type({
        collectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    form: {
      '~standard': type({
        'file?': type('unknown').describe(
          'XLS file with information about products to be added to a Collection. The file must be an imported template from [Import Collection file example](https://developers.vtex.com/vtex-developer-docs/reference/get-importfileexample) endpoint.',
        ),
      })['~standard'],
    },
  })

export const getApiCatalogPvtCollectionCollectionIdSubcollectionHandler = defineHandler({
  param: {
    '~standard': type({
      collectionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(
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
    ).array()['~standard'],
  },
})

export const postApiCatalogPvtProductHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getApiCatalogPvtProductProductIdHandler = defineHandler({
  param: { '~standard': type({ productId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const putApiCatalogPvtProductProductIdHandler = defineHandler({
  param: {
    '~standard': type({
      productId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getApiCatalogPvtProductProductIdSalespolicyHandler = defineHandler({
  param: {
    '~standard': type({
      productId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'ProductId?': type('number.integer').describe('Product’s unique numerical identifier.'),
        'StoreId?': type('number.integer').describe("Trade policy's unique numerical identifier."),
      }).describe('Object containing the Product ID and the Trade Policy ID.'),
    ).array()['~standard'],
  },
})

export const postApiCatalogPvtProductProductIdSalespolicyTradepolicyIdHandler = defineHandler({
  param: {
    '~standard': type({
      productId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      tradepolicyId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const deleteApiCatalogPvtProductProductIdSalespolicyTradepolicyIdHandler = defineHandler({
  param: {
    '~standard': type({
      productId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      tradepolicyId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiCatalogPvtProductProductIdSimilarcategoryIndexHandler = defineHandler({
  param: {
    '~standard': type({
      productId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'CategoryId?': type('number.integer').describe('Similar Category ID.'),
        'ProductId?': type('number.integer').describe('Product ID.'),
      }).describe('Object containing Product ID and Similar Category ID.'),
    )
      .array()
      .describe('Array of objects with similar category information.')['~standard'],
  },
})

export const postApiCatalogPvtProductProductIdSimilarcategoryCategoryIdHandler = defineHandler({
  param: {
    '~standard': type({
      productId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      categoryId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'ProductId?': type('number.integer').describe('Product ID.'),
      'StoreId?': type('number.integer').describe('Trade Policy ID.'),
    }).describe('Object containing information related to the similar category.')['~standard'],
  },
})

export const deleteApiCatalogPvtProductProductIdSimilarcategoryCategoryIdHandler = defineHandler({
  param: {
    '~standard': type({
      productId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      categoryId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiCatalogPvtProductProductIdSpecificationHandler = defineHandler({
  param: {
    '~standard': type({
      productId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'FieldId?': type('number.integer').describe('Specification ID.'),
        'FieldValueId?': type('number.integer').describe('Current specification value ID.'),
        'Id?': type('number.integer').describe(
          'ID of the association of the specification and the product. This ID is used to update or delete the specification.',
        ),
        'ProductId?': type('number.integer').describe('Product ID.'),
        'Text?': type('string').describe('Current specification value text.'),
      }).describe('Object with the product specification information.'),
    ).array()['~standard'],
  },
})

export const postApiCatalogPvtProductProductIdSpecificationHandler = defineHandler({
  param: {
    '~standard': type({
      productId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      FieldId: type('number.integer').describe('Specification ID.'),
      'FieldValueId?': type('number.integer').describe(
        'Specification Value ID. Mandatory for `FieldTypeId` `5`, `6` and `7`. Must not be used for any other field types',
      ),
      'Text?': type('string').describe(
        'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const deleteApiCatalogPvtProductProductIdSpecificationHandler = defineHandler({
  param: {
    '~standard': type({
      productId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const deleteApiCatalogPvtProductProductIdSpecificationSpecificationIdHandler = defineHandler(
  {
    param: {
      '~standard': type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        specificationId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  },
)

export const putApiCatalogPvtProductProductIdSpecificationvalueHandler = defineHandler({
  param: {
    '~standard': type({
      productId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      FieldName: type('string').describe('Specification name.'),
      FieldValues: type(type('string').describe('Specification value.'))
        .array()
        .describe('Array of specification values.'),
      GroupName: type('string').describe('Group name.'),
      RootLevelSpecification: type('boolean').describe('Root level specification.'),
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type(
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
      .describe('Array with information of all product specifications.')['~standard'],
  },
})

export const postApiCatalogPvtSkuattachmentHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      AttachmentId: type('number.integer').describe('Attachment ID.'),
      SkuId: type('number.integer').describe('Unique identifier of an SKU.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'AttachmentId?': type('number.integer').describe('Attachment ID.'),
      'Id?': type('number.integer').describe(
        "Identifier of the SKU's association to the attachment.",
      ),
      'SkuId?': type('number.integer').describe('Unique identifier of the SKU.'),
    }).describe(
      'Object containing information about the association between the SKU and the attachment.',
    )['~standard'],
  },
})

export const deleteApiCatalogPvtSkuattachmentHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const deleteApiCatalogPvtSkuattachmentSkuAttachmentAssociationIdHandler = defineHandler({
  param: {
    '~standard': type({
      skuAttachmentAssociationId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiCatalogPvtSkucomplementHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      ComplementTypeId: type('number.integer').describe(
        'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
      ),
      ParentSkuId: type('number.integer').describe(
        'ID of the Parent SKU, where the Complement is inserted.',
      ),
      SkuId: type('number.integer').describe(
        'ID of the SKU which will be inserted as a Complement in the Parent SKU.',
      ),
    })['~standard'],
  },
  response: { '~standard': SkuComplementSchema['~standard'] },
})

export const getApiCatalogPvtSkucomplementSkuComplementIdHandler = defineHandler({
  param: {
    '~standard': type({
      skuComplementId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': SkuComplementSchema['~standard'] },
})

export const deleteApiCatalogPvtSkucomplementSkuComplementIdHandler = defineHandler({
  param: {
    '~standard': type({
      skuComplementId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiCatalogPvtSkuserviceHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      IsActive: type('boolean').describe('Defines if the SKU Service is active or not.'),
      Name: type('string').describe('SKU Service Name. Maximum of 50 characters.'),
      SkuId: type('number.integer').describe('SKU ID.'),
      SkuServiceTypeId: type('number.integer').describe('SKU Service Type ID.'),
      SkuServiceValueId: type('number.integer').describe('SKU Service Value ID.'),
      Text: type('string').describe(
        'Internal description of the SKU Service. Maximum of 100 characters.',
      ),
    })['~standard'],
  },
  response: { '~standard': SKUServiceSchema['~standard'] },
})

export const getApiCatalogPvtSkuserviceSkuServiceIdHandler = defineHandler({
  param: {
    '~standard': type({
      skuServiceId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': SKUServiceSchema['~standard'] },
})

export const putApiCatalogPvtSkuserviceSkuServiceIdHandler = defineHandler({
  param: {
    '~standard': type({
      skuServiceId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      IsActive: type('boolean').describe('Defines if the SKU Service is active or not.'),
      Name: type('string').describe('SKU Service Name. Maximum of 50 characters.'),
      SkuId: type('number.integer').describe('SKU ID.'),
      SkuServiceTypeId: type('number.integer').describe('SKU Service Type ID.'),
      SkuServiceValueId: type('number.integer').describe('SKU Service Value ID.'),
      Text: type('string').describe(
        'Internal description for the SKU Service. Maximum of 100 characters.',
      ),
    })['~standard'],
  },
  response: { '~standard': SKUServiceSchema['~standard'] },
})

export const deleteApiCatalogPvtSkuserviceSkuServiceIdHandler = defineHandler({
  param: {
    '~standard': type({
      skuServiceId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiCatalogPvtSkuservicetypeHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': SKUServiceTypeRequestSchema['~standard'] },
  response: { '~standard': SKUServiceTypeResponseSchema['~standard'] },
})

export const getApiCatalogPvtSkuservicetypeSkuServiceTypeIdHandler = defineHandler({
  param: {
    '~standard': type({
      skuServiceTypeId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': SKUServiceTypeResponseSchema['~standard'] },
})

export const putApiCatalogPvtSkuservicetypeSkuServiceTypeIdHandler = defineHandler({
  param: {
    '~standard': type({
      skuServiceTypeId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': SKUServiceTypeRequestSchema['~standard'] },
  response: { '~standard': SKUServiceTypeResponseSchema['~standard'] },
})

export const deleteApiCatalogPvtSkuservicetypeSkuServiceTypeIdHandler = defineHandler({
  param: {
    '~standard': type({
      skuServiceTypeId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiCatalogPvtSkuservicetypeattachmentHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      AttachmentId: type('number.integer').describe('Attachment ID.'),
      SkuServiceTypeId: type('number.integer').describe(
        'An explanation about the purpose of this instance.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'AttachmentId?': type('number.integer').describe('Attachment ID.'),
      'Id?': type('number.integer').describe('SKU Service Type Attachment association ID.'),
      'SkuServiceTypeId?': type('number.integer').describe('SKU Service Type ID.'),
    })['~standard'],
  },
})

export const deleteApiCatalogPvtSkuservicetypeattachmentHandler = defineHandler({
  query: {
    '~standard': type({
      'attachmentId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'skuServiceTypeId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const deleteApiCatalogPvtSkuservicetypeattachmentSkuServiceTypeAttachmentIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        skuServiceTypeAttachmentId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  })

export const postApiCatalogPvtSkuservicevalueHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': SKUServiceValueRequestSchema['~standard'] },
  response: { '~standard': SKUServiceValueResponseSchema['~standard'] },
})

export const getApiCatalogPvtSkuservicevalueSkuServiceValueIdHandler = defineHandler({
  param: {
    '~standard': type({
      skuServiceValueId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': SKUServiceValueResponseSchema['~standard'] },
})

export const putApiCatalogPvtSkuservicevalueSkuServiceValueIdHandler = defineHandler({
  param: {
    '~standard': type({
      skuServiceValueId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': SKUServiceValueRequestSchema['~standard'] },
  response: { '~standard': SKUServiceValueResponseSchema['~standard'] },
})

export const deleteApiCatalogPvtSkuservicevalueSkuServiceValueIdHandler = defineHandler({
  param: {
    '~standard': type({
      skuServiceValueId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiCatalogPvtSpecificationHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
      'IsActive?': type('boolean').describe('Enable (`true`) or disable (`false`) specification.'),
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
      'IsActive?': type('boolean').describe('Enable (`true`) or disable (`false`) specification.'),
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
    })['~standard'],
  },
})

export const getApiCatalogPvtSpecificationNonstructuredHandler = defineHandler({
  query: {
    '~standard': type({
      skuId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'Id?': type('number.integer').describe(
          'Non Structured Specification’s unique numerical identifier.',
        ),
        'SkuId?': type('number.integer').describe("SKU's unique numerical identifier."),
        'SpecificationName?': type('string').describe('Name of the Non Structured Specification.'),
        'SpecificationValue?': type('string').describe(
          'Value of the Non Structured Specification.',
        ),
      }),
    ).array()['~standard'],
  },
})

export const deleteApiCatalogPvtSpecificationNonstructuredHandler = defineHandler({
  query: {
    '~standard': type({
      skuId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiCatalogPvtSpecificationNonstructuredIdHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'Id?': type('number.integer').describe(
          'Non Structured Specification’s unique numerical identifier.',
        ),
        'SkuId?': type('number.integer').describe("SKU's unique numerical identifier."),
        'SpecificationName?': type('string').describe('Name of the Non Structured Specification.'),
        'SpecificationValue?': type('string').describe(
          'Value of the Non Structured Specification.',
        ),
      }),
    ).array()['~standard'],
  },
})

export const deleteApiCatalogPvtSpecificationNonstructuredIdHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiCatalogPvtSpecificationSpecificationIdHandler = defineHandler({
  param: {
    '~standard': type({
      specificationId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const putApiCatalogPvtSpecificationSpecificationIdHandler = defineHandler({
  param: {
    '~standard': type({
      specificationId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
      'IsActive?': type('boolean').describe('Enable (`true`) or disable (`false`) specification.'),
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
    })['~standard'],
  },
})

export const postApiCatalogPvtSpecificationgroupHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': SpecificationGroupInsertRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'CategoryId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Category ID.',
      ),
      'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Specification Group ID.',
      ),
      'Name?': type('string').describe('Specification Group Name.'),
      'Position?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Store Framework - Deprecated.\r\nLegacy CMS Portal - Specification Group Position.',
      ),
    })['~standard'],
  },
})

export const putApiCatalogPvtSpecificationgroupGroupIdHandler = defineHandler({
  param: {
    '~standard': type({
      groupId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      CategoryId: type('number.integer').describe(
        'Category ID where the Specification Group is contained.',
      ),
      Id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Specification Group ID.',
      ),
      Name: type('string').describe('Specification Group Name.'),
      Position: type('number.integer').describe('Specification Group Position.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'CategoryId?': type('number.integer').describe(
        'Category ID where the Specification Group is contained.',
      ),
      'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Specification Group ID.',
      ),
      'Name?': type('string').describe('Specification Group Name.'),
      'Position?': type('number.integer').describe('Specification Group Position.'),
    })['~standard'],
  },
})

export const postApiCatalogPvtSpecificationvalueHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getApiCatalogPvtSpecificationvalueSpecificationValueIdHandler = defineHandler({
  param: {
    '~standard': type({
      specificationValueId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const putApiCatalogPvtSpecificationvalueSpecificationValueIdHandler = defineHandler({
  param: {
    '~standard': type({
      specificationValueId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getApiCatalogPvtStockkeepingunitHandler = defineHandler({
  query: { '~standard': type({ refId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postApiCatalogPvtStockkeepingunitHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
      'ProductId?': type('number.integer').describe('ID of the Product associated with this SKU.'),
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
    })['~standard'],
  },
})

export const putApiCatalogPvtStockkeepingunitCopySkuIdfromSkuIdtoFileIndexHandler = defineHandler({
  param: {
    '~standard': type({
      skuIdfrom: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      skuIdto: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(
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
      .describe("Array with objects containing information about each of the target SKU's Files.")[
      '~standard'
    ],
  },
})

export const deleteApiCatalogPvtStockkeepingunitDisassociateSkuIdFileSkuFileIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        skuFileId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  })

export const getApiCatalogPvtStockkeepingunitSkuIdHandler = defineHandler({
  param: {
    '~standard': type({
      skuId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
      'PackagedWeightKg?': type('number.integer').describe('Weight used for shipping calculation.'),
      'PackagedWidth?': type('number').describe('Width used for shipping calculation.'),
      'ProductId?': type('number.integer').describe('ID of the Product associated with this SKU.'),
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
    })['~standard'],
  },
})

export const putApiCatalogPvtStockkeepingunitSkuIdHandler = defineHandler({
  param: {
    '~standard': type({
      skuId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
      'ProductId?': type('number.integer').describe('ID of the Product associated with this SKU.'),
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
    })['~standard'],
  },
})

export const getApiCatalogPvtStockkeepingunitSkuIdAttachmentHandler = defineHandler({
  param: {
    '~standard': type({
      skuId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(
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
      )['~standard'],
  },
})

export const getApiCatalogPvtStockkeepingunitSkuIdComplementHandler = defineHandler({
  param: {
    '~standard': type({
      skuId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': SkuComplementSchema['~standard'] },
})

export const getApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeIdHandler = defineHandler(
  {
    param: {
      '~standard': type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        complementTypeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    response: { '~standard': SkuComplementSchema['~standard'] },
  },
)

export const getApiCatalogPvtStockkeepingunitSkuIdEanHandler = defineHandler({
  param: {
    '~standard': type({
      skuId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(type('string').describe('EAN.'))
      .array()
      .describe('Array with EANs associated with the SKU.')['~standard'],
  },
})

export const deleteApiCatalogPvtStockkeepingunitSkuIdEanHandler = defineHandler({
  param: {
    '~standard': type({
      skuId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiCatalogPvtStockkeepingunitSkuIdEanEanHandler = defineHandler({
  param: {
    '~standard': type({
      skuId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      ean: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const deleteApiCatalogPvtStockkeepingunitSkuIdEanEanHandler = defineHandler({
  param: {
    '~standard': type({
      skuId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      ean: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiCatalogPvtStockkeepingunitSkuIdFileHandler = defineHandler({
  param: {
    '~standard': type({
      skuId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(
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
      .describe('Array with objects containing SKU Files information.')['~standard'],
  },
})

export const postApiCatalogPvtStockkeepingunitSkuIdFileHandler = defineHandler({
  param: {
    '~standard': type({
      skuId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': SKUFileURLSchema['~standard'] },
  response: {
    '~standard': type({
      'ArchiveId?': type('number.integer').describe('Unique identifier of the image file.'),
      'Id?': type('number.integer').describe(
        'ID of the association of the SKU and the image (`SkuFileId`). This is the ID that is used to update or delete it.',
      ),
      'IsMain?': type('boolean').describe('Set the image as the main image for the product.'),
      'Label?': type('string').describe('Image label.'),
      'SkuId?': type('number.integer').describe('SKU ID.'),
    })['~standard'],
  },
})

export const deleteApiCatalogPvtStockkeepingunitSkuIdFileHandler = defineHandler({
  param: {
    '~standard': type({
      skuId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const putApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdHandler = defineHandler({
  param: {
    '~standard': type({
      skuId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      skuFileId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': SKUFileURLSchema['~standard'] },
  response: {
    '~standard': type({
      'ArchiveId?': type('number.integer').describe('Unique identifier of the image file.'),
      'Id?': type('number.integer').describe(
        'ID of the association of the SKU and the image (`SkuFileId`). This is the ID that is used to update or delete it.',
      ),
      'IsMain?': type('boolean').describe('Set the image as the main image for the product.'),
      'Label?': type('string').describe('Image label.'),
      'SkuId?': type('number.integer').describe('SKU ID.'),
    })['~standard'],
  },
})

export const deleteApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdHandler = defineHandler({
  param: {
    '~standard': type({
      skuId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      skuFileId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler = defineHandler({
  param: {
    '~standard': type({
      skuId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type(SKUSpecificationResponseSchema).array()['~standard'] },
})

export const putApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler = defineHandler({
  param: {
    '~standard': type({
      skuId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type(SKUSpecificationResponseSchema).array()['~standard'] },
})

export const postApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler = defineHandler({
  param: {
    '~standard': type({
      skuId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      FieldId: type('number.integer').describe('Specification ID.'),
      'FieldValueId?': type('number.integer').describe(
        'Specification Value ID. Required only for `FieldTypeId` as `5`, `6` and `7`.',
      ),
    })['~standard'],
  },
  response: { '~standard': SKUSpecificationResponseSchema['~standard'] },
})

export const deleteApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler = defineHandler({
  param: {
    '~standard': type({
      skuId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const deleteApiCatalogPvtStockkeepingunitSkuIdSpecificationSpecificationIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        specificationId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  })

export const putApiCatalogPvtStockkeepingunitSkuIdSpecificationvalueHandler = defineHandler({
  param: {
    '~standard': type({
      skuId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      FieldName: type('string').describe('Specification name.'),
      FieldValues: type(type('string').describe('Specification value.'))
        .array()
        .describe('Array of specification values. SKU Specifications must contain only one value.'),
      GroupName: type('string').describe('Group name.'),
      RootLevelSpecification: type('boolean').describe('Root level specification.'),
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type(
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
      .describe('Array with information of all SKU specifications.')['~standard'],
  },
})

export const getApiCatalogPvtStockkeepingunitkitHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': SkuKitSchema['~standard'] },
})

export const postApiCatalogPvtStockkeepingunitkitHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      Quantity: type('number.integer').describe('Component quantity.'),
      StockKeepingUnitId: type('number.integer').describe('Component SKU ID.'),
      StockKeepingUnitParent: type('number.integer').describe('SKU ID of the SKU Kit.'),
      UnitPrice: type('number').describe('Component price per unit.'),
    })['~standard'],
  },
  response: { '~standard': SkuKitSchema['~standard'] },
})

export const deleteApiCatalogPvtStockkeepingunitkitHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiCatalogPvtStockkeepingunitkitKitIdHandler = defineHandler({
  param: {
    '~standard': type({
      kitId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': SkuKitSchema['~standard'] },
})

export const deleteApiCatalogPvtStockkeepingunitkitKitIdHandler = defineHandler({
  param: {
    '~standard': type({
      kitId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiCatalogPvtSubcollectionHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      CollectionId: type('number.integer').describe('SubCollection ID.'),
      Name: type('string').describe('SubCollection Name.'),
      PreSale: type('boolean').describe('Defines PreSale date.'),
      Release: type('boolean').describe('Defines Release date.'),
      Type: type('string').describe(
        'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'CollectionId?': type('number.integer').describe('Collection ID.'),
      'Id?': type('number.integer').describe('Subcollection ID.'),
      'Name?': type('string').describe('Subcollection Name.'),
      'PreSale?': type('boolean').describe('Defines if the collection is on PreSale.'),
      'Release?': type('boolean').describe('Defines if the collection is a new released one.'),
      'Type?': type('string').describe(
        'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
      ),
    })['~standard'],
  },
})

export const getApiCatalogPvtSubcollectionSubCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      subCollectionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'CollectionId?': type('number.integer').describe('Collection ID.'),
      'Id?': type('number.integer').describe('Subcollection ID.'),
      'Name?': type('string').describe('Subcollection Name.'),
      'PreSale?': type('boolean').describe('Defines if the collection is on PreSale.'),
      'Release?': type('boolean').describe('Defines if the collection is a new released one.'),
      'Type?': type('string').describe(
        'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
      ),
    })['~standard'],
  },
})

export const putApiCatalogPvtSubcollectionSubCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      subCollectionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      CollectionId: type('number.integer').describe('Collection ID.'),
      Name: type('string').describe('Subcollection Name.'),
      PreSale: type('boolean').describe('Defines PreSale date.'),
      Release: type('boolean').describe('Defines Release date.'),
      Type: type('string').describe(
        'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'CollectionId?': type('number.integer').describe('Collection ID.'),
      'Id?': type('number.integer').describe('Subcollection ID.'),
      'Name?': type('string').describe('Subcollection Name.'),
      'PreSale?': type('boolean').describe('Defines if the collection is on PreSale.'),
      'Release?': type('boolean').describe('Defines if the collection is a new released one.'),
      'Type?': type('string').describe(
        'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
      ),
    })['~standard'],
  },
})

export const deleteApiCatalogPvtSubcollectionSubCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      subCollectionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiCatalogPvtSubcollectionSubCollectionIdBrandHandler = defineHandler({
  param: {
    '~standard': type({
      subCollectionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      BrandId: type('number.integer').describe('Unique identifier of a Brand.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'BrandId?': type('number.integer').describe('Unique identifier of the Brand.'),
      'SubCollectionId?': type('number.integer').describe(
        'Subcollection’s unique numerical identifier.',
      ),
    })['~standard'],
  },
})

export const deleteApiCatalogPvtSubcollectionSubCollectionIdBrandBrandIdHandler = defineHandler({
  param: {
    '~standard': type({
      subCollectionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      brandId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const deleteApiCatalogPvtSubcollectionSubCollectionIdBrandCategoryIdHandler = defineHandler({
  param: {
    '~standard': type({
      subCollectionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      categoryId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiCatalogPvtSubcollectionSubCollectionIdCategoryHandler = defineHandler({
  param: {
    '~standard': type({
      subCollectionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      CategoryId: type('number.integer').describe('Unique identifier of a Category.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'CategoryId?': type('number.integer').describe('Unique identifier of the Category.'),
      'SubCollectionId?': type('number.integer').describe(
        'Subcollection’s unique numerical identifier.',
      ),
    })['~standard'],
  },
})

export const postApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitHandler = defineHandler({
  param: {
    '~standard': type({
      subCollectionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({ SkuId: type('number.integer').describe('Unique identifier of an SKU.') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'SkuId?': type('number.integer').describe('Unique identifier of the SKU.'),
      'SubCollectionId?': type('number.integer').describe(
        'Subcollection’s unique numerical identifier.',
      ),
    })['~standard'],
  },
})

export const deleteApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitSkuIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        subCollectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  })

export const postApiCatalogPvtSupplierHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': SupplierRequestSchema['~standard'] },
  response: { '~standard': SupplierResponseSchema['~standard'] },
})

export const putApiCatalogPvtSupplierSupplierIdHandler = defineHandler({
  param: {
    '~standard': type({
      supplierId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': SupplierRequestSchema['~standard'] },
  response: { '~standard': SupplierResponseSchema['~standard'] },
})

export const deleteApiCatalogPvtSupplierSupplierIdHandler = defineHandler({
  param: {
    '~standard': type({
      supplierId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiCatalogSystemPubCategoryTreeCategoryLevelsHandler = defineHandler({
  param: { '~standard': type({ categoryLevels: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type(GetCategoryTreeSchema).array()['~standard'] },
})

export const getApiCatalogSystemPubProductsVariationsProductIdHandler = defineHandler({
  param: {
    '~standard': type({
      productId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
          'rewardValue?': type('number.integer').describe('SKU reward value for rewards program.'),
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
    }).describe('Response body.')['~standard'],
  },
})

export const getApiCatalogSystemPubSaleschannelSalesChannelIdHandler = defineHandler({
  param: { '~standard': type({ salesChannelId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
      'CurrencyLocale?': type('number.integer').describe('Currency Locale Code in LCID standard.'),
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
    })['~standard'],
  },
})

export const postApiCatalogSystemPubSkuStockkeepingunitidsbyrefidsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type(type('string').describe('SKU Reference ID.'))
      .array()
      .describe(
        "Array with SKU reference IDs from which you need to retrieve the related SKU IDs. Don't repeat values in the array, or the API will return an error 500.",
      )['~standard'],
  },
  response: {
    '~standard': type({ '[string]': type('string').describe('Reference ID.') }).describe(
      'Object composed by a list of SKU IDs related to each Reference ID list searched. Structure: "{RefId}": "{SkuId}".',
    )['~standard'],
  },
})

export const getApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    response: { '~standard': CategorySpecificationSchema['~standard'] },
  })

export const getApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    response: { '~standard': CategorySpecificationSchema['~standard'] },
  })

export const getApiCatalogSystemPubSpecificationFieldGetFieldIdHandler = defineHandler({
  param: {
    '~standard': type({
      fieldId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
      'IsActive?': type('boolean').describe('Enable (`true`) or disable (`false`) specification.'),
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
    })['~standard'],
  },
})

export const getApiCatalogSystemPubSpecificationFieldvalueFieldIdHandler = defineHandler({
  param: {
    '~standard': type({
      fieldId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type(GetSpecFieldValueSchema).array()['~standard'] },
})

export const getApiCatalogSystemPubSpecificationGroupGetGroupIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': SpecificationsGroupSchema['~standard'] },
})

export const getApiCatalogSystemPvtBrandListHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(BrandGetSchema)
      .array()
      .describe('An array with all brands registered in the store.')['~standard'],
  },
})

export const getApiCatalogSystemPvtBrandPagedlistHandler = defineHandler({
  query: {
    '~standard': type({
      pageSize: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      page: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      items: type(BrandGetSchema)
        .array()
        .describe("Array of objects with information of the store's brands."),
      paging: type({
        page: type('number.integer').describe('Page number of the brand list.'),
        pages: type('number.integer').describe('Total number of pages.'),
        perPage: type('number.integer').describe('Quantity of brands per page.'),
        total: type('number.integer').describe('Total of brands in the store.'),
      }).describe('Object with pagination information.'),
    })['~standard'],
  },
})

export const getApiCatalogSystemPvtBrandBrandIdHandler = defineHandler({
  param: { '~standard': type({ brandId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': BrandGetSchema['~standard'] },
})

export const getApiCatalogSystemPvtCollectionSearchHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiCatalogSystemPvtCollectionSearchSearchTermsHandler = defineHandler({
  param: { '~standard': type({ searchTerms: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orderByAsc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiCatalogSystemPvtCommercialconditionListHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'Id?': type('number.integer').describe('Commercial condition ID.'),
        'IsDefault?': type('boolean').describe(
          'Defines if the commercial condition is default (`true`) or not (`false`).',
        ),
        'Name?': type('string').describe('Commercial condition name.'),
      }).describe('Object with information of the commercial condition.'),
    ).array()['~standard'],
  },
})

export const getApiCatalogSystemPvtCommercialconditionCommercialConditionIdHandler = defineHandler({
  param: {
    '~standard': type({
      commercialConditionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'Id?': type('number.integer').describe('Commercial condition ID.'),
      'IsDefault?': type('boolean').describe(
        'If the commercial condition is default (`true`) or not (`false`).',
      ),
      'Name?': type('string').describe('Commercial condition name.'),
    }).describe('Object with information of the commercial condition.')['~standard'],
  },
})

export const getApiCatalogSystemPvtProductsGetIndexedInfoProductIdHandler = defineHandler({
  param: { '~standard': type({ productId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiCatalogSystemPvtProductsGetProductAndSkuIdsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getApiCatalogSystemPvtProductsProductgetProductIdHandler = defineHandler({
  param: {
    '~standard': type({
      productId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getApiCatalogSystemPvtProductsProductgetbyrefidRefIdHandler = defineHandler({
  param: { '~standard': type({ refId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
      'ShowWithoutStock?': type('boolean').describe('If the product can be visible without stock.'),
      'SupplierId?': type('number.integer').describe('Product Supplier ID.'),
      'TaxCode?': type('string').describe('SKU Tax Code.'),
      'Title?': type('string').describe(
        "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
      ),
    })['~standard'],
  },
})

export const getApiCatalogSystemPvtProductsProductIdSpecificationHandler = defineHandler({
  param: {
    '~standard': type({
      productId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type(GetorUpdateProductSpecificationSchema).array()['~standard'] },
})

export const postApiCatalogSystemPvtProductsProductIdSpecificationHandler = defineHandler({
  param: {
    '~standard': type({
      productId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': type(GetorUpdateProductSpecificationSchema).array()['~standard'] },
})

export const getApiCatalogSystemPvtSaleschannelListHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(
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
    ).array()['~standard'],
  },
})

export const putApiCatalogSystemPvtSellerHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': UpdateSellerRequestSchema['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postApiCatalogSystemPvtSellerHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': CreateSellerRequestSchema['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getApiCatalogSystemPvtSellerListHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getApiCatalogSystemPvtSellerSellerIdHandler = defineHandler({
  param: { '~standard': type({ sellerId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    }).describe('Object with information of all sellers in the store.')['~standard'],
  },
})

export const getApiCatalogSystemPvtSellersSellerIdHandler = defineHandler({
  param: { '~standard': type({ sellerId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    }).describe('Object with information of all sellers in the store.')['~standard'],
  },
})

export const postApiCatalogSystemPvtSkuAssociateattachmentsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      AttachmentNames: type(type('string').describe('Attachment Name.'))
        .array()
        .describe(
          'Array with all the names of the attachments that you need to associate to the SKU.',
        ),
      SkuId: type('number.integer').describe('Unique identifier of the SKU.'),
    })['~standard'],
  },
})

export const getApiCatalogSystemPvtSkuComplementsParentSkuIdTypeHandler = defineHandler({
  param: {
    '~standard': type({
      parentSkuId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      type: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      ComplementSkuIds: type(type('number.integer').describe('SKU Complement ID.'))
        .array()
        .describe('Array with SKU complements IDs.'),
      ParentSkuId: type('number.integer').describe(
        'ID of the Parent SKU, where the Complement is inserted.',
      ),
      Type: type('string').describe(
        'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
      ),
    })['~standard'],
  },
})

export const getApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductIdHandler = defineHandler({
  param: {
    '~standard': type({
      productId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type(SkulistbyProductIdSchema).array()['~standard'] },
})

export const getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        alternateId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    response: { '~standard': GetSKUAltIDSchema['~standard'] },
  })

export const getApiCatalogSystemPvtSkuStockkeepingunitbyeanEanHandler = defineHandler({
  param: { '~standard': type({ ean: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': GetSKUAltIDSchema['~standard'] },
})

export const getApiCatalogSystemPvtSkuStockkeepingunitbyidSkuIdHandler = defineHandler({
  param: {
    '~standard': type({
      skuId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'sc?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': GetSKUandContextSchema['~standard'] },
})

export const getApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefIdHandler = defineHandler({
  param: { '~standard': type({ refId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type('string').describe('SKU ID.')['~standard'] },
})

export const getApiCatalogSystemPvtSkuStockkeepingunitidsHandler = defineHandler({
  query: {
    '~standard': type({
      page: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      pagesize: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('SKU ID.'),
    )
      .array()
      .describe('Array composed by SKU IDs, in the search context.')['~standard'],
  },
})

export const getApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannelHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type('number.integer[]').describe('List of SKU IDs of the Trade Policy.')[
      '~standard'
    ],
  },
})

export const postApiCatalogSystemPvtSkusellerChangenotificationSellerIdSellerSkuIdHandler =
  defineHandler({
    param: { '~standard': type({ sellerId: 'string', sellerSkuId: 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  })

export const postApiCatalogSystemPvtSkusellerChangenotificationSkuIdHandler = defineHandler({
  param: { '~standard': type({ skuId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiCatalogSystemPvtSkusellerRemoveSellerIdSellerSkuIdHandler = defineHandler({
  param: { '~standard': type({ sellerId: 'string', sellerSkuId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiCatalogSystemPvtSkusellerSellerIdSellerSkuIdHandler = defineHandler({
  param: { '~standard': type({ sellerId: 'string', sellerSkuId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const putApiCatalogSystemPvtSpecificationFieldHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': SpecificationsInsertFieldUpdateRequestSchema['~standard'] },
  response: {
    '~standard': type('number.integer').describe('Specification field ID.')['~standard'],
  },
})

export const postApiCatalogSystemPvtSpecificationFieldHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': SpecificationsInsertFieldRequestSchema['~standard'] },
  response: {
    '~standard': type('number.integer').describe('Specification field ID.')['~standard'],
  },
})

export const putApiCatalogSystemPvtSpecificationFieldValueHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': SpecificationsUpdateFieldValueRequestSchema['~standard'] },
  response: { '~standard': type('string').describe('Status of the request.')['~standard'] },
})

export const postApiCatalogSystemPvtSpecificationFieldValueHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': SpecificationsInsertFieldValueRequestSchema['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getApiCatalogSystemPvtSpecificationFieldValueFieldValueIdHandler = defineHandler({
  param: { '~standard': type({ fieldValueId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getApiCatalogSystemPvtSpecificationGroupbycategoryCategoryIdHandler = defineHandler({
  param: { '~standard': type({ categoryId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type(SpecificationsGroupSchema).array()['~standard'] },
})
