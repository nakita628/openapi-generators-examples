import { Type, type Static } from 'typebox'

export const AccountableSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description: 'Email address of the person responsible for the seller.',
        default: 'email@email.com',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Name of the person responsible for the seller.',
        default: 'Jane Smith',
      }),
    ),
    phone: Type.Optional(
      Type.String({
        description: 'Phone number of the person responsible for the seller.',
        default: '1234567890',
      }),
    ),
  },
  { ref: 'accountable' },
)

export type Accountable = Static<typeof AccountableSchema>

export const AddressSchema = Type.Object(
  {
    city: Type.Optional(
      Type.String({
        description: "City name, from the seller's address.",
        default: 'Rio de Janeiro',
      }),
    ),
    complement: Type.Optional(
      Type.String({ description: "Seller's address complement.", default: 'Appartment 1234' }),
    ),
    neighborhood: Type.Optional(
      Type.String({ description: "Seller's address neighborhood.", default: 'VTEX quarter' }),
    ),
    number: Type.Optional(
      Type.String({ description: "Street's number, from the seller's address.", default: '25' }),
    ),
    postalcode: Type.Optional(
      Type.String({ description: "Postal code from the seller's address.", default: '12345678' }),
    ),
    state: Type.Optional(
      Type.String({ description: "State, from the seller's address.", default: 'RJ' }),
    ),
    street: Type.Optional(
      Type.String({
        description: "Street information, from the seller's address.",
        default: 'VTEX street',
      }),
    ),
  },
  { ref: 'address' },
)

export type Address = Static<typeof AddressSchema>

export const AcceptSellerLeadRequestSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description: "Marketplace's account ID",
        default: '5fb38ace-d95e-45ad-970d-ee97cce9fbcd',
      }),
    ),
    accountable: AccountableSchema,
    address: AddressSchema,
    document: Type.Optional(
      Type.String({ description: "Company's legal document code.", default: '12345671000' }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'email of the admin responsible for the seller.',
        default: 'seller@email.com',
      }),
    ),
    hasAcceptedLegalTerms: Type.Optional(
      Type.Boolean({
        description:
          "Indicates if the seller has accepted the platform's legal terms and conditions.",
        default: true,
      }),
    ),
    salesChannel: Type.Optional(
      Type.String({
        description:
          'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
        default: '1',
      }),
    ),
    sellerAccountName: Type.Optional(
      Type.String({
        description: "Name of the seller's account, part of the url of their VTEX Admin.",
        default: 'seller123',
      }),
    ),
    sellerEmail: Type.Optional(
      Type.String({ description: "Seller's contact email.", default: 'selleremail@email.com' }),
    ),
    sellerName: Type.Optional(
      Type.String({ description: "Seller's store's name.", default: 'Seller Name' }),
    ),
    sellerType: Type.Optional(
      Type.Integer({
        description:
          'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
        default: 1,
      }),
    ),
  },
  {
    ref: 'AcceptSellerLeadRequest',
    examples: [
      {
        accountId: '5fb38ace-d95e-45ad-970d-ee97cce9fbcd',
        accountable: { email: 'email@email.com', name: 'Jane Smith', phone: '1234567890' },
        address: {
          city: 'Rio de Janeiro',
          complement: 'Appartment 1234',
          neighborhood: 'VTEX quarter',
          number: '25',
          postalcode: '12345678',
          state: 'RJ',
          street: 'VTEX street',
        },
        affiliateId: 'MKP',
        document: '12345671000',
        email: 'seller@email.com',
        hasAcceptedLegalTerms: true,
        salesChannel: '1',
        sellerAccountName: 'seller123',
        sellerEmail: 'selleremail@email.com',
        sellerName: 'Seller Name',
        sellerType: 1,
      },
    ],
  },
)

export type AcceptSellerLeadRequest = Static<typeof AcceptSellerLeadRequestSchema>

export const AvailableSalesChannelSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: "Sales Channel's ID.", default: 1 })),
    isSelected: Type.Optional(
      Type.Boolean({
        description:
          'Flag defining if the sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) is selected or not.',
        default: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the Sales Channel.', default: 'Main Store' }),
    ),
  },
  { ref: 'AvailableSalesChannel', examples: [{ id: 1, isSelected: true, name: 'Loja Principal' }] },
)

export type AvailableSalesChannel = Static<typeof AvailableSalesChannelSchema>

export const BulkUpsertSellerCommissionsRequestSchema = Type.Object(
  {
    categoryFullPath: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
          default: 'Appliances/Oven',
        }),
        Type.Null(),
      ]),
    ),
    categoryId: Type.Optional(
      Type.String({
        description:
          "Marketplace's Category ID that the product belongs to, configured in the Catalog.",
        default: '6',
      }),
    ),
    freightCommissionPercentage: Type.Optional(
      Type.Number({
        description: 'Percentage of the comission applied to the freight in decimals.',
        default: 2.43,
      }),
    ),
    productCommissionPercentage: Type.Optional(
      Type.Number({
        description: 'Percentage of the comission applied to the product in decimals.',
        default: 9.85,
      }),
    ),
  },
  {
    ref: 'BulkUpsertSellerCommissionsRequest',
    examples: [
      {
        categoryFullPath: null,
        categoryId: '6',
        freightCommissionPercentage: 2.43,
        productCommissionPercentage: 9.85,
      },
    ],
  },
)

export type BulkUpsertSellerCommissionsRequest = Static<
  typeof BulkUpsertSellerCommissionsRequestSchema
>

export const CreateSellerLeadRequestSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description: "Marketplace's account ID",
        default: '5fb38ace-d95e-45ad-970d-ee97cce9fbcd',
      }),
    ),
    accountable: AccountableSchema,
    address: AddressSchema,
    document: Type.Optional(
      Type.String({ description: "Company's legal document code.", default: '12345671000' }),
    ),
    email: Type.Optional(Type.String({ default: 'email@email.com' })),
    hasAcceptedLegalTerms: Type.Optional(
      Type.Boolean({
        description:
          "Indicates if the seller has accepted the platform's legal terms and conditions.",
        default: true,
      }),
    ),
    salesChannel: Type.Optional(
      Type.String({
        description:
          'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
        default: '1',
      }),
    ),
    sellerAccountName: Type.Optional(
      Type.String({
        description: "Name of the seller's account, part of the url of their VTEX Admin.",
        default: 'seller123',
      }),
    ),
    sellerEmail: Type.Optional(
      Type.String({ description: "Seller's contact email;", default: 'selleremail@email.com' }),
    ),
    sellerName: Type.Optional(
      Type.String({ description: "Seller's store's name.", default: 'Seller Name' }),
    ),
    sellerType: Type.Optional(
      Type.Integer({
        description:
          'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
        default: 1,
      }),
    ),
  },
  { ref: 'CreateSellerLeadRequest' },
)

export type CreateSellerLeadRequest = Static<typeof CreateSellerLeadRequestSchema>

export const GroupsSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: "Group's unique identifier code.",
        default: '8d845239bf1448dc8bc3ed3121837511',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Name of the tag chosen to identify the group.',
        default: 'franchise Accounts',
      }),
    ),
    groups: Type.Unknown(),
  },
  {
    ref: 'Groups',
    description:
      'Array of groups attached to the seller. Groups are defined by key-words that group sellers into categories defined by the marketplace when adding a new seller through the [Configure Seller Account](https://developers.vtex.com/vtex-rest-api/reference/sellers#putupsertseller) endpoint. It is possible to filter sellers by group in the Seller Management page in your VTEX Admin. Know more about groups through our [Seller Management](https://help.vtex.com/en/tutorial/gerenciamento-de-sellers-beta--6eEiOISwxuAWJ8w6MtK7iv#groups) documentation.',
    examples: [
      {
        groups: [
          { id: '8d845239bf1448dc8bc3ed3121837511', name: 'long tail' },
          { id: 'b9bcd348ab9c4cec8285ff9485c27a72', name: 'franchise accounts' },
        ],
      },
    ],
  },
)

export type Groups = Static<typeof GroupsSchema>

export const MainImageSchema = Type.Object(
  {
    ImageId: Type.Optional(
      Type.String({ description: "Code identifying the image's file.", default: '53878805' }),
    ),
    ImageLabel: Type.Optional(
      Type.Union([Type.String({ description: "Image's label.", default: 'Image 1' }), Type.Null()]),
    ),
    ImagePath: Type.Optional(
      Type.String({
        description: "Path for the image's file.",
        default: '~/archives/ids/155411-#width#-#height#/Webp.net-resizeimage.jpg',
      }),
    ),
    ImageTag: Type.Optional(
      Type.String({
        description: 'HTML tag for the selected image.',
        default:
          '<img src="~/archives/ids/155411-#width#-#height#/Webp.net-resizeimage.jpg" width="#width#" height="#height#" alt="Image name and description" id="" />',
      }),
    ),
    ImageText: Type.Optional(
      Type.String({
        description: 'Alt text for the image.',
        default: 'Image name and description',
      }),
    ),
    IsMain: Type.Optional(
      Type.Boolean({ description: 'Whether the image is the main one or not.', default: true }),
    ),
    IsZoomSize: Type.Optional(
      Type.Boolean({ description: 'If zoom can be applied to the image.', default: true }),
    ),
    LastModified: Type.Optional(
      Type.String({
        description: 'Date of the last changed made to the offer.',
        default: '2021-05-06T21:37:24.262529',
      }),
    ),
  },
  {
    ref: 'MainImage',
    examples: [
      {
        ImageId: '53878805',
        ImageLabel: null,
        ImagePath:
          '~/arquivos/ids/53878805-#width#-#height#/image-8b4364782e664d76a6ebc8702008e478.jpg',
        ImageTag:
          '<img src="~/arquivos/ids/53878805-#width#-#height#/image-8b4364782e664d76a6ebc8702008e478.jpg" width="#width#" height="#height#" alt="image-8b4364782e664d76a6ebc8702008e478" id="" />',
        ImageText: 'image-8b4364782e664d76a6ebc8702008e478',
        IsMain: true,
        IsZoomSize: true,
        LastModified: '2021-04-06T03:01:30.747',
      },
    ],
  },
)

export type MainImage = Static<typeof MainImageSchema>

export const OffersPerSalesChannelSchema = Type.Object(
  {
    AvailableQuantity: Type.Optional(
      Type.Integer({ description: 'Available SKU stock quantity', default: 30 }),
    ),
    ListPrice: Type.Optional(
      Type.Integer({ description: "SKU's suggested selling price", default: 1200 }),
    ),
    Price: Type.Optional(Type.Integer({ description: "SKU's price.", default: 1300 })),
    PriceWithoutDiscount: Type.Optional(
      Type.Integer({ description: "SKU's price without discount applied.", default: 1400 }),
    ),
    SaleChannel: Type.Optional(
      Type.Integer({
        description:
          'The sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) of the SKU.',
        default: 1,
      }),
    ),
  },
  {
    ref: 'OffersPerSalesChannel',
    examples: [
      { AvailableQuantity: 0, ListPrice: 0, Price: 0, PriceWithoutDiscount: 0, SaleChannel: 1 },
    ],
  },
)

export type OffersPerSalesChannel = Static<typeof OffersPerSalesChannelSchema>

export const OfferSchema = Type.Object(
  {
    AvailableSalesChannels: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) ID in which the SKU is available.',
          default: '1',
        }),
        Type.Null(),
      ]),
    ),
    OffersPerSalesChannel: Type.Array(OffersPerSalesChannelSchema, { description: '' }),
    SellerId: Type.Optional(
      Type.String({
        description:
          'ID of the seller in the marketplace. This ID must be created by the marketplace.',
        default: '1',
      }),
    ),
    SellerSkuId: Type.Optional(
      Type.String({
        description:
          'A string that identifies the SKU in the seller. This is the ID that the marketplace will use for future references to this SKU, such as price and inventory notifications.',
        default: '1070268',
      }),
    ),
  },
  {
    ref: 'Offer',
    examples: [
      {
        AvailableSalesChannels: null,
        OffersPerSalesChannel: [
          { AvailableQuantity: 0, ListPrice: 0, Price: 0, PriceWithoutDiscount: 0, SaleChannel: 1 },
        ],
        SellerId: '1',
        SellerSkuId: '1070268',
      },
    ],
  },
)

export type Offer = Static<typeof OfferSchema>

export const ResendSellerLeadRequestRequestSchema = Type.Object(
  {
    status: Type.Optional(
      Type.String({
        description: "Seller Lead's status. Includes `accepted`, `connected` or `invited`.",
        default: 'accepted',
      }),
    ),
  },
  { ref: 'ResendSellerLeadRequestRequest', examples: [{ status: 'accepted' }] },
)

export type ResendSellerLeadRequestRequest = Static<typeof ResendSellerLeadRequestRequestSchema>

export const SellerCommissionConfigurationSchema = Type.Object(
  {
    categoriesCommissionConfiguration: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Array with percentage of the comission applied to categories in decimals.',
        default: [],
      }),
    ),
    freightCommissionPercentage: Type.Optional(
      Type.Number({
        description: 'Percentage of the comission applied to the freight in decimals.',
        default: 2.43,
      }),
    ),
    productCommissionPercentage: Type.Optional(
      Type.Number({
        description: 'Percentage of the comission applied to the product in decimals.',
        default: 9.85,
      }),
    ),
  },
  {
    ref: 'SellerCommissionConfiguration',
    examples: [
      {
        categoriesCommissionConfiguration: [],
        freightCommissionPercentage: 4,
        productCommissionPercentage: 3,
      },
    ],
  },
)

export type SellerCommissionConfiguration = Static<typeof SellerCommissionConfigurationSchema>

export const Sku2Schema = Type.Object(
  {
    EanId: Type.Optional(
      Type.Union([
        Type.String({ description: "EAN's unique identifier number", default: '768655' }),
        Type.Null(),
      ]),
    ),
    IsActive: Type.Optional(
      Type.Boolean({
        description: 'Whether the SKU is active in the sales channel (true), or not (false).',
        default: true,
      }),
    ),
    MainImage: Type.Object({}, { description: "Main image's information." }),
    Name: Type.Optional(
      Type.String({ description: 'Summarized name of the SKU', default: 'Color: Black' }),
    ),
    NameComplete: Type.Optional(
      Type.String({
        description: 'Complete name of the SKU',
        default: 'Name of the Product - 123 Color: Black',
      }),
    ),
    Offers: Type.Array(OfferSchema, { description: 'Array with offers' }),
    RefId: Type.Optional(
      Type.Union([
        Type.String({ description: "SKU's Reference ID", default: '1234' }),
        Type.Null(),
      ]),
    ),
    SkuId: Type.Optional(
      Type.String({ description: "SKU's unique identifier number", default: '1070268' }),
    ),
  },
  {
    ref: 'Sku2',
    examples: [
      {
        EanId: null,
        IsActive: true,
        MainImage: {
          ImageId: '53878805',
          ImageLabel: null,
          ImagePath:
            '~/arquivos/ids/53878805-#width#-#height#/image-8b4364782e664d76a6ebc8702008e478.jpg',
          ImageTag:
            '<img src="~/arquivos/ids/53878805-#width#-#height#/image-8b4364782e664d76a6ebc8702008e478.jpg" width="#width#" height="#height#" alt="image-8b4364782e664d76a6ebc8702008e478" id="" />',
          ImageText: 'image-8b4364782e664d76a6ebc8702008e478',
          IsMain: true,
          IsZoomSize: true,
          LastModified: '2021-04-06T03:01:30.747',
        },
        Name: 'Cor:Preto',
        NameComplete: 'Produto Teste 04 - Preto - 40 Cor:Preto',
        Offers: [
          {
            AvailableSalesChannels: null,
            OffersPerSalesChannel: [
              {
                AvailableQuantity: 0,
                ListPrice: 0,
                Price: 0,
                PriceWithoutDiscount: 0,
                SaleChannel: 1,
              },
            ],
            SellerId: '1',
            SellerSkuId: '1070268',
          },
          {
            AvailableSalesChannels: null,
            OffersPerSalesChannel: [
              {
                AvailableQuantity: 10000000,
                ListPrice: 1200,
                Price: 1200,
                PriceWithoutDiscount: 1200,
                SaleChannel: 0,
              },
            ],
            SellerId: 'madesacms',
            SellerSkuId: '3298',
          },
        ],
        RefId: null,
        SkuId: '1070268',
      },
    ],
  },
)

export type Sku2 = Static<typeof Sku2Schema>

export const UpsertMappingRequestSchema = Type.Object(
  {
    marketplaceSalesChannel: Type.Optional(
      Type.Integer({
        description:
          "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
        default: 1,
      }),
    ),
    sellerChannel: Type.Optional(
      Type.String({
        description:
          "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
        default: 'GCB',
      }),
    ),
  },
  { ref: 'UpsertMappingRequest', examples: [{ marketplaceSalesChannel: 1, sellerChannel: 'GCB' }] },
)

export type UpsertMappingRequest = Static<typeof UpsertMappingRequestSchema>

export const UpsertSellerCommissionsRequestSchema = Type.Object(
  {
    categoryFullPath: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
          default: 'Appliances/Oven',
        }),
        Type.Null(),
      ]),
    ),
    categoryId: Type.Optional(
      Type.String({
        description:
          "Marketplace's Category ID that the product belongs to, configured in the Catalog.",
        default: '6',
      }),
    ),
    freightCommissionPercentage: Type.Optional(
      Type.Number({
        description: 'Percentage of the comission applied to the freight in decimals.',
        default: 2.43,
      }),
    ),
    productCommissionPercentage: Type.Optional(
      Type.Number({
        description: 'Percentage of the comission applied to the product in decimals.',
        default: 9.85,
      }),
    ),
  },
  {
    ref: 'UpsertSellerCommissionsRequest',
    examples: [
      {
        categoryFullPath: null,
        categoryId: '6',
        freightCommissionPercentage: 2.43,
        productCommissionPercentage: 9.85,
      },
    ],
  },
)

export type UpsertSellerCommissionsRequest = Static<typeof UpsertSellerCommissionsRequestSchema>

export const UpsertSellerRequestSchema = Type.Object(
  {
    CSCIdentification: Type.Optional(
      Type.String({ description: 'SKU Seller Identification', default: 'cscidentification 123' }),
    ),
    account: Type.Optional(
      Type.String({ description: "Seller's account name", default: 'partner01' }),
    ),
    allowHybridPayments: Type.Optional(
      Type.Boolean({
        description:
          'Flag that allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
        default: false,
      }),
    ),
    availableSalesChannels: Type.Optional(
      Type.Array(AvailableSalesChannelSchema, {
        description:
          'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) available.',
        default: [],
      }),
    ),
    catalogSystemEndpoint: Type.Optional(
      Type.String({
        description:
          "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `https://{sellerName}.vtexcommercestable.com.br/api/catalog_system/.`",
        default: 'https://pedrostore.vtexcommercestable.com.br/api/catalog_system/',
      }),
    ),
    channel: Type.Optional(
      Type.String({ description: "Channel's name.", default: 'channel name' }),
    ),
    deliveryPolicy: Type.Optional(
      Type.String({
        description:
          'Text describing the delivery policy previously agreed between the marketplace and the seller.',
        default: 'Describe delivery policy',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'String describing the seller',
        default: 'Seller A, from the B industry.',
      }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'email of the admin responsible for the seller.',
        default: 'seller@email.com',
      }),
    ),
    exchangeReturnPolicy: Type.Optional(
      Type.String({
        description:
          'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
        default: 'Describe exchange and returns policy',
      }),
    ),
    fulfillmentEndpoint: Type.Optional(
      Type.String({
        description:
          "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. \n\nFor **external sellers**, please include the URL of the seller's endpoint. External sellers have different endpoint standards. The seller must inform this endpoint to the marketplace so that the marketplace can complete the configuration process. \n\nFor **VTEX Stores**, the field format will be as follows: `https://{SellerName}.vtexcommercestable.com.br/api/fulfillment?&sc={TradePolicyID}`. \n\nThe value `SellerName` corresponds to the store name if the seller is a VTEX store. \n\nThe value `TradePolicyID` corresponds to the [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV#master-data) created by the seller in their own VTEX environment. The seller must inform this ID to the marketplace so that the marketplace can complete the configuration process. \n\nThe value `AffiliateID` corresponds to the 3-digit affiliate identification code created by the seller. The seller must inform this ID to the marketplace so that the marketplace can complete the configuration process. \n\nTo configure the [Multilevel Omnichannel Inventory](https://developers.vtex.com/vtex-rest-api/docs/multilevel-omnichannel-inventory) feature, fill in this field with the checkout endpoint following this example: `https://{{sellerAccount}}.vtexcommercestable.com.br/api/checkout?affiliateid={{affiliateId}}&sc={{salesChannel`",
        default:
          'http://{SellerName}.vtexcommercestable.com.br/api/fulfillment?&sc={TradePolicyID}',
      }),
    ),
    fulfillmentSellerId: Type.Optional(
      Type.String({
        description:
          ' Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be nulled.',
        default: 'seller1',
      }),
    ),
    groups: Type.Optional(
      Type.Array(GroupsSchema, {
        description:
          'Array of groups attached to the seller. Groups are defined by key-words that group sellers into categories defined by the marketplace when adding a new seller through the [Configure Seller Account](https://developers.vtex.com/vtex-rest-api/reference/sellers#putupsertseller) endpoint. It is possible to filter sellers by group in the Seller Management page in your VTEX Admin. Know more about groups through our [Seller Management](https://help.vtex.com/en/tutorial/gerenciamento-de-sellers-beta--6eEiOISwxuAWJ8w6MtK7iv#groups) documentation.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          "Seller ID assigned by the marketplace. We recommend filling it in with the seller's account name.",
        default: 'seller123',
      }),
    ),
    isActive: Type.Optional(
      Type.Boolean({
        description: 'Whether the seller is active on the marketplace or not.',
        default: true,
      }),
    ),
    isBetterScope: Type.Optional(
      Type.Boolean({
        description:
          'Flag used by the VTEX Checkout to simmulate shopping carts, products and shipping only in sellers with the boolean set as `true`, avoiding performance issues.',
        default: true,
      }),
    ),
    isVtex: Type.Optional(
      Type.Boolean({
        description: 'Flag determining whether the seller configured is a VTEX store or not.',
        default: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: "Name of the seller's store, configured in the seller's environment.",
        default: 'Seller Name',
      }),
    ),
    password: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'User password, if you are using a hub to integrate with the external seller.',
          default: 'integrationHubPassword',
        }),
        Type.Null(),
      ]),
    ),
    salesChannel: Type.Optional(
      Type.String({
        description:
          "Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) associated to the seller account created. If no value is specified, the system will automatically use the sales channel configured in the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) ID.",
        default: '1',
      }),
    ),
    score: Type.Optional(
      Type.Number({ description: 'Score attributed to this seller.', default: 0 }),
    ),
    securityPrivacyPolicy: Type.Optional(
      Type.Union([
        Type.String({
          description:
            ' Text describing the security policy previously agreed between the marketplace and the seller.',
          default: 'Describe privacy and security policy',
        }),
        Type.Null(),
      ]),
    ),
    sellerCommissionConfiguration: Type.Object({}),
    sellerType: Type.Optional(
      Type.Integer({
        description:
          'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
        default: 1,
      }),
    ),
    taxCode: Type.Optional(
      Type.String({
        description:
          'This code is the Identity Number for the legal entity and is linked to information in its base country.',
        default: '34444',
      }),
    ),
    trustPolicy: Type.Optional(
      Type.String({
        description:
          " the marketplace must first allow VTEX to share clients’ email addresses with the seller. To do so, it is necessary to set 'AllowEmailSharing' as the value for the TrustPolicy field",
        default: 'AllowEmailSharing',
      }),
    ),
    user: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Username, if you are using a hub to integrate with the external seller.',
          default: 'integrationHubUserName',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'UpsertSellerRequest',
    examples: [
      {
        CSCIdentification: '',
        account: 'parceiro01',
        allowHybridPayments: false,
        availableSalesChannels: [
          { id: 1, isSelected: true, name: 'Loja Principal' },
          { id: 2, isSelected: true, name: 'Terceira' },
          { id: 3, isSelected: true, name: 'Marketplaces' },
        ],
        catalogSystemEndpoint: 'https://pedrostore.vtexcommercestable.com.br/api/catalog_system/',
        channel: '',
        deliveryPolicy: '',
        description: '',
        email: 'vtexqa1@vtex.com.br',
        exchangeReturnPolicy: '',
        fulfillmentEndpoint: 'http://fulfillment.vtexcommerce.com.br/api/fulfillment?an=parceiro01',
        fulfillmentSellerId: '',
        groups: [
          {
            groups: [
              { id: '8d845239bf1448dc8bc3ed3121837511', name: 'long tail' },
              { id: 'b9bcd348ab9c4cec8285ff9485c27a72', name: 'franchise accounts' },
            ],
          },
        ],
        id: 'testeMARCUS123',
        isActive: true,
        isBetterScope: false,
        isVtex: true,
        name: 'qamarketplace',
        password: 'integrationHubPassword',
        salesChannel: '',
        score: 0,
        securityPrivacyPolicy: null,
        sellerCommissionConfiguration: {
          categoriesCommissionConfiguration: [],
          freightCommissionPercentage: 4,
          productCommissionPercentage: 3,
        },
        sellerType: 1,
        taxCode: '34444',
        trustPolicy: 'AllowEmailSharing',
        user: 'integrationHubUserName',
      },
    ],
  },
)

export type UpsertSellerRequest = Static<typeof UpsertSellerRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
