import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AccountableSchema = type({
  email: type('string').describe('Email address of the person responsible for the seller.'),
  name: type('string').describe('Name of the person responsible for the seller.'),
  phone: type('string').describe('Phone number of the person responsible for the seller.'),
}).configure({ ref: 'accountable' })

export type Accountable = typeof AccountableSchema.infer

export const AddressSchema = type({
  city: type('string').describe("City name, from the seller's address."),
  complement: type('string').describe("Seller's address complement."),
  neighborhood: type('string').describe("Seller's address neighborhood."),
  number: type('string').describe("Street's number, from the seller's address."),
  postalcode: type('string').describe("Postal code from the seller's address."),
  state: type('string').describe("State, from the seller's address."),
  street: type('string').describe("Street information, from the seller's address."),
}).configure({ ref: 'address' })

export type Address = typeof AddressSchema.infer

export const AcceptSellerLeadRequestSchema = type({
  accountId: type('string').describe("Marketplace's account ID"),
  accountable: AccountableSchema,
  address: AddressSchema,
  document: type('string').describe("Company's legal document code."),
  email: type('string').describe('email of the admin responsible for the seller.'),
  hasAcceptedLegalTerms: type('boolean').describe(
    "Indicates if the seller has accepted the platform's legal terms and conditions.",
  ),
  salesChannel: type('string').describe(
    'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
  ),
  sellerAccountName: type('string').describe(
    "Name of the seller's account, part of the url of their VTEX Admin.",
  ),
  sellerEmail: type('string').describe("Seller's contact email."),
  sellerName: type('string').describe("Seller's store's name."),
  sellerType: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
  ),
}).configure({ ref: 'AcceptSellerLeadRequest' })

export type AcceptSellerLeadRequest = typeof AcceptSellerLeadRequestSchema.infer

export const AvailableSalesChannelSchema = type({
  id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Sales Channel's ID.",
  ),
  isSelected: type('boolean').describe(
    'Flag defining if the sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) is selected or not.',
  ),
  name: type('string').describe('Name of the Sales Channel.'),
}).configure({ ref: 'AvailableSalesChannel' })

export type AvailableSalesChannel = typeof AvailableSalesChannelSchema.infer

export const BulkUpsertSellerCommissionsRequestSchema = type({
  categoryFullPath: type('string | null').describe(
    "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
  ),
  categoryId: type('string').describe(
    "Marketplace's Category ID that the product belongs to, configured in the Catalog.",
  ),
  freightCommissionPercentage: type('number').describe(
    'Percentage of the comission applied to the freight in decimals.',
  ),
  productCommissionPercentage: type('number').describe(
    'Percentage of the comission applied to the product in decimals.',
  ),
}).configure({ ref: 'BulkUpsertSellerCommissionsRequest' })

export type BulkUpsertSellerCommissionsRequest =
  typeof BulkUpsertSellerCommissionsRequestSchema.infer

export const CreateSellerLeadRequestSchema = type({
  accountId: type('string').describe("Marketplace's account ID"),
  accountable: AccountableSchema,
  address: AddressSchema,
  document: type('string').describe("Company's legal document code."),
  email: 'string',
  hasAcceptedLegalTerms: type('boolean').describe(
    "Indicates if the seller has accepted the platform's legal terms and conditions.",
  ),
  salesChannel: type('string').describe(
    'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
  ),
  sellerAccountName: type('string').describe(
    "Name of the seller's account, part of the url of their VTEX Admin.",
  ),
  sellerEmail: type('string').describe("Seller's contact email;"),
  sellerName: type('string').describe("Seller's store's name."),
  sellerType: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
  ),
}).configure({ ref: 'CreateSellerLeadRequest' })

export type CreateSellerLeadRequest = typeof CreateSellerLeadRequestSchema.infer

export const GroupsSchema = type({
  'id?': type('string').describe("Group's unique identifier code."),
  'name?': type('string').describe('Name of the tag chosen to identify the group.'),
  groups: 'unknown',
})
  .describe(
    'Array of groups attached to the seller. Groups are defined by key-words that group sellers into categories defined by the marketplace when adding a new seller through the [Configure Seller Account](https://developers.vtex.com/vtex-rest-api/reference/sellers#putupsertseller) endpoint. It is possible to filter sellers by group in the Seller Management page in your VTEX Admin. Know more about groups through our [Seller Management](https://help.vtex.com/en/tutorial/gerenciamento-de-sellers-beta--6eEiOISwxuAWJ8w6MtK7iv#groups) documentation.',
  )
  .configure({ ref: 'Groups' })

export type Groups = typeof GroupsSchema.infer

export const MainImageSchema = type({
  ImageId: type('string').describe("Code identifying the image's file."),
  ImageLabel: type('string | null').describe("Image's label."),
  ImagePath: type('string').describe("Path for the image's file."),
  ImageTag: type('string').describe('HTML tag for the selected image.'),
  ImageText: type('string').describe('Alt text for the image.'),
  IsMain: type('boolean').describe('Whether the image is the main one or not.'),
  IsZoomSize: type('boolean').describe('If zoom can be applied to the image.'),
  LastModified: type('string').describe('Date of the last changed made to the offer.'),
}).configure({ ref: 'MainImage' })

export type MainImage = typeof MainImageSchema.infer

export const OffersPerSalesChannelSchema = type({
  AvailableQuantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Available SKU stock quantity',
  ),
  ListPrice: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "SKU's suggested selling price",
  ),
  Price: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "SKU's price.",
  ),
  PriceWithoutDiscount: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe("SKU's price without discount applied."),
  SaleChannel: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) of the SKU.',
  ),
}).configure({ ref: 'OffersPerSalesChannel' })

export type OffersPerSalesChannel = typeof OffersPerSalesChannelSchema.infer

export const OfferSchema = type({
  AvailableSalesChannels: type('string | null').describe(
    'The sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) ID in which the SKU is available.',
  ),
  OffersPerSalesChannel: type(OffersPerSalesChannelSchema).array().describe(''),
  SellerId: type('string').describe(
    'ID of the seller in the marketplace. This ID must be created by the marketplace.',
  ),
  SellerSkuId: type('string').describe(
    'A string that identifies the SKU in the seller. This is the ID that the marketplace will use for future references to this SKU, such as price and inventory notifications.',
  ),
}).configure({ ref: 'Offer' })

export type Offer = typeof OfferSchema.infer

export const ResendSellerLeadRequestRequestSchema = type({
  status: type('string').describe(
    "Seller Lead's status. Includes `accepted`, `connected` or `invited`.",
  ),
}).configure({ ref: 'ResendSellerLeadRequestRequest' })

export type ResendSellerLeadRequestRequest = typeof ResendSellerLeadRequestRequestSchema.infer

export const SellerCommissionConfigurationSchema = type({
  categoriesCommissionConfiguration: type('string[]').describe(
    'Array with percentage of the comission applied to categories in decimals.',
  ),
  freightCommissionPercentage: type('number').describe(
    'Percentage of the comission applied to the freight in decimals.',
  ),
  productCommissionPercentage: type('number').describe(
    'Percentage of the comission applied to the product in decimals.',
  ),
}).configure({ ref: 'SellerCommissionConfiguration' })

export type SellerCommissionConfiguration = typeof SellerCommissionConfigurationSchema.infer

export const Sku2Schema = type({
  EanId: type('string | null').describe("EAN's unique identifier number"),
  IsActive: type('boolean').describe(
    'Whether the SKU is active in the sales channel (true), or not (false).',
  ),
  MainImage: type({}).describe("Main image's information."),
  Name: type('string').describe('Summarized name of the SKU'),
  NameComplete: type('string').describe('Complete name of the SKU'),
  Offers: type(OfferSchema).array().describe('Array with offers'),
  RefId: type('string | null').describe("SKU's Reference ID"),
  SkuId: type('string').describe("SKU's unique identifier number"),
}).configure({ ref: 'Sku2' })

export type Sku2 = typeof Sku2Schema.infer

export const UpsertMappingRequestSchema = type({
  marketplaceSalesChannel: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
  ),
  sellerChannel: type('string').describe(
    "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
  ),
}).configure({ ref: 'UpsertMappingRequest' })

export type UpsertMappingRequest = typeof UpsertMappingRequestSchema.infer

export const UpsertSellerCommissionsRequestSchema = type({
  categoryFullPath: type('string | null').describe(
    "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
  ),
  categoryId: type('string').describe(
    "Marketplace's Category ID that the product belongs to, configured in the Catalog.",
  ),
  freightCommissionPercentage: type('number').describe(
    'Percentage of the comission applied to the freight in decimals.',
  ),
  productCommissionPercentage: type('number').describe(
    'Percentage of the comission applied to the product in decimals.',
  ),
}).configure({ ref: 'UpsertSellerCommissionsRequest' })

export type UpsertSellerCommissionsRequest = typeof UpsertSellerCommissionsRequestSchema.infer

export const UpsertSellerRequestSchema = type({
  CSCIdentification: type('string').describe('SKU Seller Identification'),
  account: type('string').describe("Seller's account name"),
  allowHybridPayments: type('boolean').describe(
    'Flag that allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
  ),
  availableSalesChannels: type(AvailableSalesChannelSchema)
    .array()
    .describe(
      'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) available.',
    ),
  catalogSystemEndpoint: type('string').describe(
    "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `https://{sellerName}.vtexcommercestable.com.br/api/catalog_system/.`",
  ),
  channel: type('string').describe("Channel's name."),
  deliveryPolicy: type('string').describe(
    'Text describing the delivery policy previously agreed between the marketplace and the seller.',
  ),
  description: type('string').describe('String describing the seller'),
  email: type('string').describe('email of the admin responsible for the seller.'),
  exchangeReturnPolicy: type('string').describe(
    'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
  ),
  fulfillmentEndpoint: type('string').describe(
    "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. \n\nFor **external sellers**, please include the URL of the seller's endpoint. External sellers have different endpoint standards. The seller must inform this endpoint to the marketplace so that the marketplace can complete the configuration process. \n\nFor **VTEX Stores**, the field format will be as follows: `https://{SellerName}.vtexcommercestable.com.br/api/fulfillment?&sc={TradePolicyID}`. \n\nThe value `SellerName` corresponds to the store name if the seller is a VTEX store. \n\nThe value `TradePolicyID` corresponds to the [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV#master-data) created by the seller in their own VTEX environment. The seller must inform this ID to the marketplace so that the marketplace can complete the configuration process. \n\nThe value `AffiliateID` corresponds to the 3-digit affiliate identification code created by the seller. The seller must inform this ID to the marketplace so that the marketplace can complete the configuration process. \n\nTo configure the [Multilevel Omnichannel Inventory](https://developers.vtex.com/vtex-rest-api/docs/multilevel-omnichannel-inventory) feature, fill in this field with the checkout endpoint following this example: `https://{{sellerAccount}}.vtexcommercestable.com.br/api/checkout?affiliateid={{affiliateId}}&sc={{salesChannel`",
  ),
  fulfillmentSellerId: type('string').describe(
    ' Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be nulled.',
  ),
  'groups?': type(GroupsSchema)
    .array()
    .describe(
      'Array of groups attached to the seller. Groups are defined by key-words that group sellers into categories defined by the marketplace when adding a new seller through the [Configure Seller Account](https://developers.vtex.com/vtex-rest-api/reference/sellers#putupsertseller) endpoint. It is possible to filter sellers by group in the Seller Management page in your VTEX Admin. Know more about groups through our [Seller Management](https://help.vtex.com/en/tutorial/gerenciamento-de-sellers-beta--6eEiOISwxuAWJ8w6MtK7iv#groups) documentation.',
    ),
  id: type('string').describe(
    "Seller ID assigned by the marketplace. We recommend filling it in with the seller's account name.",
  ),
  isActive: type('boolean').describe('Whether the seller is active on the marketplace or not.'),
  isBetterScope: type('boolean').describe(
    'Flag used by the VTEX Checkout to simmulate shopping carts, products and shipping only in sellers with the boolean set as `true`, avoiding performance issues.',
  ),
  isVtex: type('boolean').describe(
    'Flag determining whether the seller configured is a VTEX store or not.',
  ),
  name: type('string').describe(
    "Name of the seller's store, configured in the seller's environment.",
  ),
  password: type('string | null').describe(
    'User password, if you are using a hub to integrate with the external seller.',
  ),
  salesChannel: type('string').describe(
    "Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) associated to the seller account created. If no value is specified, the system will automatically use the sales channel configured in the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) ID.",
  ),
  score: type('number').describe('Score attributed to this seller.'),
  securityPrivacyPolicy: type('string | null').describe(
    ' Text describing the security policy previously agreed between the marketplace and the seller.',
  ),
  sellerCommissionConfiguration: type({}),
  sellerType: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
  ),
  taxCode: type('string').describe(
    'This code is the Identity Number for the legal entity and is linked to information in its base country.',
  ),
  trustPolicy: type('string').describe(
    " the marketplace must first allow VTEX to share clients’ email addresses with the seller. To do so, it is necessary to set 'AllowEmailSharing' as the value for the TrustPolicy field",
  ),
  user: type('string | null').describe(
    'Username, if you are using a hub to integrate with the external seller.',
  ),
}).configure({ ref: 'UpsertSellerRequest' })

export type UpsertSellerRequest = typeof UpsertSellerRequestSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
