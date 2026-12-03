import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccountableSchema = v.object({
  email: v.pipe(
    v.optional(v.string(), 'email@email.com'),
    v.description('Email address of the person responsible for the seller.'),
  ),
  name: v.pipe(
    v.optional(v.string(), 'Jane Smith'),
    v.description('Name of the person responsible for the seller.'),
  ),
  phone: v.pipe(
    v.optional(v.string(), '1234567890'),
    v.description('Phone number of the person responsible for the seller.'),
  ),
})

export type Accountable = v.InferOutput<typeof AccountableSchema>

export const AddressSchema = v.object({
  city: v.pipe(
    v.optional(v.string(), 'Rio de Janeiro'),
    v.description("City name, from the seller's address."),
  ),
  complement: v.pipe(
    v.optional(v.string(), 'Appartment 1234'),
    v.description("Seller's address complement."),
  ),
  neighborhood: v.pipe(
    v.optional(v.string(), 'VTEX quarter'),
    v.description("Seller's address neighborhood."),
  ),
  number: v.pipe(
    v.optional(v.string(), '25'),
    v.description("Street's number, from the seller's address."),
  ),
  postalcode: v.pipe(
    v.optional(v.string(), '12345678'),
    v.description("Postal code from the seller's address."),
  ),
  state: v.pipe(v.optional(v.string(), 'RJ'), v.description("State, from the seller's address.")),
  street: v.pipe(
    v.optional(v.string(), 'VTEX street'),
    v.description("Street information, from the seller's address."),
  ),
})

export type Address = v.InferOutput<typeof AddressSchema>

export const AcceptSellerLeadRequestSchema = v.pipe(
  v.object({
    accountId: v.pipe(
      v.optional(v.string(), '5fb38ace-d95e-45ad-970d-ee97cce9fbcd'),
      v.description("Marketplace's account ID"),
    ),
    accountable: AccountableSchema,
    address: AddressSchema,
    document: v.pipe(
      v.optional(v.string(), '12345671000'),
      v.description("Company's legal document code."),
    ),
    email: v.pipe(
      v.optional(v.string(), 'seller@email.com'),
      v.description('email of the admin responsible for the seller.'),
    ),
    hasAcceptedLegalTerms: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        "Indicates if the seller has accepted the platform's legal terms and conditions.",
      ),
    ),
    salesChannel: v.pipe(
      v.optional(v.string(), '1'),
      v.description(
        'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
      ),
    ),
    sellerAccountName: v.pipe(
      v.optional(v.string(), 'seller123'),
      v.description("Name of the seller's account, part of the url of their VTEX Admin."),
    ),
    sellerEmail: v.pipe(
      v.optional(v.string(), 'selleremail@email.com'),
      v.description("Seller's contact email."),
    ),
    sellerName: v.pipe(
      v.optional(v.string(), 'Seller Name'),
      v.description("Seller's store's name."),
    ),
    sellerType: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        1,
      ),
      v.description(
        'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type AcceptSellerLeadRequest = v.InferOutput<typeof AcceptSellerLeadRequestSchema>

export const AvailableSalesChannelSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        1,
      ),
      v.description("Sales Channel's ID."),
    ),
    isSelected: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Flag defining if the sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) is selected or not.',
      ),
    ),
    name: v.pipe(v.optional(v.string(), 'Main Store'), v.description('Name of the Sales Channel.')),
  }),
  v.metadata({ examples: [{ id: 1, isSelected: true, name: 'Loja Principal' }] }),
)

export type AvailableSalesChannel = v.InferOutput<typeof AvailableSalesChannelSchema>

export const BulkUpsertSellerCommissionsRequestSchema = v.pipe(
  v.object({
    categoryFullPath: v.pipe(
      v.optional(v.nullable(v.string()), 'Appliances/Oven'),
      v.description(
        "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
      ),
    ),
    categoryId: v.pipe(
      v.optional(v.string(), '6'),
      v.description(
        "Marketplace's Category ID that the product belongs to, configured in the Catalog.",
      ),
    ),
    freightCommissionPercentage: v.pipe(
      v.optional(v.number(), 2.43),
      v.description('Percentage of the comission applied to the freight in decimals.'),
    ),
    productCommissionPercentage: v.pipe(
      v.optional(v.number(), 9.85),
      v.description('Percentage of the comission applied to the product in decimals.'),
    ),
  }),
  v.metadata({
    examples: [
      {
        categoryFullPath: null,
        categoryId: '6',
        freightCommissionPercentage: 2.43,
        productCommissionPercentage: 9.85,
      },
    ],
  }),
)

export type BulkUpsertSellerCommissionsRequest = v.InferOutput<
  typeof BulkUpsertSellerCommissionsRequestSchema
>

export const CreateSellerLeadRequestSchema = v.object({
  accountId: v.pipe(
    v.optional(v.string(), '5fb38ace-d95e-45ad-970d-ee97cce9fbcd'),
    v.description("Marketplace's account ID"),
  ),
  accountable: AccountableSchema,
  address: AddressSchema,
  document: v.pipe(
    v.optional(v.string(), '12345671000'),
    v.description("Company's legal document code."),
  ),
  email: v.optional(v.string(), 'email@email.com'),
  hasAcceptedLegalTerms: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      "Indicates if the seller has accepted the platform's legal terms and conditions.",
    ),
  ),
  salesChannel: v.pipe(
    v.optional(v.string(), '1'),
    v.description(
      'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
    ),
  ),
  sellerAccountName: v.pipe(
    v.optional(v.string(), 'seller123'),
    v.description("Name of the seller's account, part of the url of their VTEX Admin."),
  ),
  sellerEmail: v.pipe(
    v.optional(v.string(), 'selleremail@email.com'),
    v.description("Seller's contact email;"),
  ),
  sellerName: v.pipe(
    v.optional(v.string(), 'Seller Name'),
    v.description("Seller's store's name."),
  ),
  sellerType: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)), 1),
    v.description('Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller'),
  ),
})

export type CreateSellerLeadRequest = v.InferOutput<typeof CreateSellerLeadRequestSchema>

export const GroupsSchema = v.pipe(
  v.pipe(
    v.looseObject({
      id: v.pipe(
        v.optional(v.string(), '8d845239bf1448dc8bc3ed3121837511'),
        v.description("Group's unique identifier code."),
      ),
      name: v.pipe(
        v.optional(v.string(), 'franchise Accounts'),
        v.description('Name of the tag chosen to identify the group.'),
      ),
    }),
    v.check((input) => ['groups'].every((key) => key in input)),
  ),
  v.description(
    'Array of groups attached to the seller. Groups are defined by key-words that group sellers into categories defined by the marketplace when adding a new seller through the [Configure Seller Account](https://developers.vtex.com/vtex-rest-api/reference/sellers#putupsertseller) endpoint. It is possible to filter sellers by group in the Seller Management page in your VTEX Admin. Know more about groups through our [Seller Management](https://help.vtex.com/en/tutorial/gerenciamento-de-sellers-beta--6eEiOISwxuAWJ8w6MtK7iv#groups) documentation.',
  ),
  v.metadata({
    examples: [
      {
        groups: [
          { id: '8d845239bf1448dc8bc3ed3121837511', name: 'long tail' },
          { id: 'b9bcd348ab9c4cec8285ff9485c27a72', name: 'franchise accounts' },
        ],
      },
    ],
  }),
)

export type Groups = v.InferOutput<typeof GroupsSchema>

export const MainImageSchema = v.pipe(
  v.object({
    ImageId: v.pipe(
      v.optional(v.string(), '53878805'),
      v.description("Code identifying the image's file."),
    ),
    ImageLabel: v.pipe(
      v.optional(v.nullable(v.string()), 'Image 1'),
      v.description("Image's label."),
    ),
    ImagePath: v.pipe(
      v.optional(v.string(), '~/archives/ids/155411-#width#-#height#/Webp.net-resizeimage.jpg'),
      v.description("Path for the image's file."),
    ),
    ImageTag: v.pipe(
      v.optional(
        v.string(),
        '<img src="~/archives/ids/155411-#width#-#height#/Webp.net-resizeimage.jpg" width="#width#" height="#height#" alt="Image name and description" id="" />',
      ),
      v.description('HTML tag for the selected image.'),
    ),
    ImageText: v.pipe(
      v.optional(v.string(), 'Image name and description'),
      v.description('Alt text for the image.'),
    ),
    IsMain: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether the image is the main one or not.'),
    ),
    IsZoomSize: v.pipe(
      v.optional(v.boolean(), true),
      v.description('If zoom can be applied to the image.'),
    ),
    LastModified: v.pipe(
      v.optional(v.string(), '2021-05-06T21:37:24.262529'),
      v.description('Date of the last changed made to the offer.'),
    ),
  }),
  v.metadata({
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
  }),
)

export type MainImage = v.InferOutput<typeof MainImageSchema>

export const OffersPerSalesChannelSchema = v.pipe(
  v.object({
    AvailableQuantity: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        30,
      ),
      v.description('Available SKU stock quantity'),
    ),
    ListPrice: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        1200,
      ),
      v.description("SKU's suggested selling price"),
    ),
    Price: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        1300,
      ),
      v.description("SKU's price."),
    ),
    PriceWithoutDiscount: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        1400,
      ),
      v.description("SKU's price without discount applied."),
    ),
    SaleChannel: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        1,
      ),
      v.description(
        'The sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) of the SKU.',
      ),
    ),
  }),
  v.metadata({
    examples: [
      { AvailableQuantity: 0, ListPrice: 0, Price: 0, PriceWithoutDiscount: 0, SaleChannel: 1 },
    ],
  }),
)

export type OffersPerSalesChannel = v.InferOutput<typeof OffersPerSalesChannelSchema>

export const OfferSchema = v.pipe(
  v.object({
    AvailableSalesChannels: v.pipe(
      v.optional(v.nullable(v.string()), '1'),
      v.description(
        'The sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) ID in which the SKU is available.',
      ),
    ),
    OffersPerSalesChannel: v.pipe(v.array(OffersPerSalesChannelSchema), v.description('')),
    SellerId: v.pipe(
      v.optional(v.string(), '1'),
      v.description(
        'ID of the seller in the marketplace. This ID must be created by the marketplace.',
      ),
    ),
    SellerSkuId: v.pipe(
      v.optional(v.string(), '1070268'),
      v.description(
        'A string that identifies the SKU in the seller. This is the ID that the marketplace will use for future references to this SKU, such as price and inventory notifications.',
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type Offer = v.InferOutput<typeof OfferSchema>

export const ResendSellerLeadRequestRequestSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.optional(v.string(), 'accepted'),
      v.description("Seller Lead's status. Includes `accepted`, `connected` or `invited`."),
    ),
  }),
  v.metadata({ examples: [{ status: 'accepted' }] }),
)

export type ResendSellerLeadRequestRequest = v.InferOutput<
  typeof ResendSellerLeadRequestRequestSchema
>

export const SellerCommissionConfigurationSchema = v.pipe(
  v.object({
    categoriesCommissionConfiguration: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description('Array with percentage of the comission applied to categories in decimals.'),
    ),
    freightCommissionPercentage: v.pipe(
      v.optional(v.number(), 2.43),
      v.description('Percentage of the comission applied to the freight in decimals.'),
    ),
    productCommissionPercentage: v.pipe(
      v.optional(v.number(), 9.85),
      v.description('Percentage of the comission applied to the product in decimals.'),
    ),
  }),
  v.metadata({
    examples: [
      {
        categoriesCommissionConfiguration: [],
        freightCommissionPercentage: 4,
        productCommissionPercentage: 3,
      },
    ],
  }),
)

export type SellerCommissionConfiguration = v.InferOutput<
  typeof SellerCommissionConfigurationSchema
>

export const Sku2Schema = v.pipe(
  v.object({
    EanId: v.pipe(
      v.optional(v.nullable(v.string()), '768655'),
      v.description("EAN's unique identifier number"),
    ),
    IsActive: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether the SKU is active in the sales channel (true), or not (false).'),
    ),
    MainImage: v.pipe(v.object({}), v.description("Main image's information.")),
    Name: v.pipe(
      v.optional(v.string(), 'Color: Black'),
      v.description('Summarized name of the SKU'),
    ),
    NameComplete: v.pipe(
      v.optional(v.string(), 'Name of the Product - 123 Color: Black'),
      v.description('Complete name of the SKU'),
    ),
    Offers: v.pipe(v.array(OfferSchema), v.description('Array with offers')),
    RefId: v.pipe(v.optional(v.nullable(v.string()), '1234'), v.description("SKU's Reference ID")),
    SkuId: v.pipe(
      v.optional(v.string(), '1070268'),
      v.description("SKU's unique identifier number"),
    ),
  }),
  v.metadata({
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
  }),
)

export type Sku2 = v.InferOutput<typeof Sku2Schema>

export const UpsertMappingRequestSchema = v.pipe(
  v.object({
    marketplaceSalesChannel: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        1,
      ),
      v.description(
        "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
      ),
    ),
    sellerChannel: v.pipe(
      v.optional(v.string(), 'GCB'),
      v.description(
        "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
      ),
    ),
  }),
  v.metadata({ examples: [{ marketplaceSalesChannel: 1, sellerChannel: 'GCB' }] }),
)

export type UpsertMappingRequest = v.InferOutput<typeof UpsertMappingRequestSchema>

export const UpsertSellerCommissionsRequestSchema = v.pipe(
  v.object({
    categoryFullPath: v.pipe(
      v.optional(v.nullable(v.string()), 'Appliances/Oven'),
      v.description(
        "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
      ),
    ),
    categoryId: v.pipe(
      v.optional(v.string(), '6'),
      v.description(
        "Marketplace's Category ID that the product belongs to, configured in the Catalog.",
      ),
    ),
    freightCommissionPercentage: v.pipe(
      v.optional(v.number(), 2.43),
      v.description('Percentage of the comission applied to the freight in decimals.'),
    ),
    productCommissionPercentage: v.pipe(
      v.optional(v.number(), 9.85),
      v.description('Percentage of the comission applied to the product in decimals.'),
    ),
  }),
  v.metadata({
    examples: [
      {
        categoryFullPath: null,
        categoryId: '6',
        freightCommissionPercentage: 2.43,
        productCommissionPercentage: 9.85,
      },
    ],
  }),
)

export type UpsertSellerCommissionsRequest = v.InferOutput<
  typeof UpsertSellerCommissionsRequestSchema
>

export const UpsertSellerRequestSchema = v.pipe(
  v.object({
    CSCIdentification: v.pipe(
      v.optional(v.string(), 'cscidentification 123'),
      v.description('SKU Seller Identification'),
    ),
    account: v.pipe(v.optional(v.string(), 'partner01'), v.description("Seller's account name")),
    allowHybridPayments: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Flag that allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
      ),
    ),
    availableSalesChannels: v.pipe(
      v.optional(v.array(AvailableSalesChannelSchema), []),
      v.description(
        'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) available.',
      ),
    ),
    catalogSystemEndpoint: v.pipe(
      v.optional(v.string(), 'https://pedrostore.vtexcommercestable.com.br/api/catalog_system/'),
      v.description(
        "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `https://{sellerName}.vtexcommercestable.com.br/api/catalog_system/.`",
      ),
    ),
    channel: v.pipe(v.optional(v.string(), 'channel name'), v.description("Channel's name.")),
    deliveryPolicy: v.pipe(
      v.optional(v.string(), 'Describe delivery policy'),
      v.description(
        'Text describing the delivery policy previously agreed between the marketplace and the seller.',
      ),
    ),
    description: v.pipe(
      v.optional(v.string(), 'Seller A, from the B industry.'),
      v.description('String describing the seller'),
    ),
    email: v.pipe(
      v.optional(v.string(), 'seller@email.com'),
      v.description('email of the admin responsible for the seller.'),
    ),
    exchangeReturnPolicy: v.pipe(
      v.optional(v.string(), 'Describe exchange and returns policy'),
      v.description(
        'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
      ),
    ),
    fulfillmentEndpoint: v.pipe(
      v.optional(
        v.string(),
        'http://{SellerName}.vtexcommercestable.com.br/api/fulfillment?&sc={TradePolicyID}',
      ),
      v.description(
        "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. \n\nFor **external sellers**, please include the URL of the seller's endpoint. External sellers have different endpoint standards. The seller must inform this endpoint to the marketplace so that the marketplace can complete the configuration process. \n\nFor **VTEX Stores**, the field format will be as follows: `https://{SellerName}.vtexcommercestable.com.br/api/fulfillment?&sc={TradePolicyID}`. \n\nThe value `SellerName` corresponds to the store name if the seller is a VTEX store. \n\nThe value `TradePolicyID` corresponds to the [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV#master-data) created by the seller in their own VTEX environment. The seller must inform this ID to the marketplace so that the marketplace can complete the configuration process. \n\nThe value `AffiliateID` corresponds to the 3-digit affiliate identification code created by the seller. The seller must inform this ID to the marketplace so that the marketplace can complete the configuration process. \n\nTo configure the [Multilevel Omnichannel Inventory](https://developers.vtex.com/vtex-rest-api/docs/multilevel-omnichannel-inventory) feature, fill in this field with the checkout endpoint following this example: `https://{{sellerAccount}}.vtexcommercestable.com.br/api/checkout?affiliateid={{affiliateId}}&sc={{salesChannel`",
      ),
    ),
    fulfillmentSellerId: v.pipe(
      v.optional(v.string(), 'seller1'),
      v.description(
        ' Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be nulled.',
      ),
    ),
    groups: v.optional(
      v.pipe(
        v.array(GroupsSchema),
        v.description(
          'Array of groups attached to the seller. Groups are defined by key-words that group sellers into categories defined by the marketplace when adding a new seller through the [Configure Seller Account](https://developers.vtex.com/vtex-rest-api/reference/sellers#putupsertseller) endpoint. It is possible to filter sellers by group in the Seller Management page in your VTEX Admin. Know more about groups through our [Seller Management](https://help.vtex.com/en/tutorial/gerenciamento-de-sellers-beta--6eEiOISwxuAWJ8w6MtK7iv#groups) documentation.',
        ),
      ),
    ),
    id: v.pipe(
      v.optional(v.string(), 'seller123'),
      v.description(
        "Seller ID assigned by the marketplace. We recommend filling it in with the seller's account name.",
      ),
    ),
    isActive: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether the seller is active on the marketplace or not.'),
    ),
    isBetterScope: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Flag used by the VTEX Checkout to simmulate shopping carts, products and shipping only in sellers with the boolean set as `true`, avoiding performance issues.',
      ),
    ),
    isVtex: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Flag determining whether the seller configured is a VTEX store or not.'),
    ),
    name: v.pipe(
      v.optional(v.string(), 'Seller Name'),
      v.description("Name of the seller's store, configured in the seller's environment."),
    ),
    password: v.pipe(
      v.optional(v.nullable(v.string()), 'integrationHubPassword'),
      v.description('User password, if you are using a hub to integrate with the external seller.'),
    ),
    salesChannel: v.pipe(
      v.optional(v.string(), '1'),
      v.description(
        "Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) associated to the seller account created. If no value is specified, the system will automatically use the sales channel configured in the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) ID.",
      ),
    ),
    score: v.pipe(v.optional(v.number(), 0), v.description('Score attributed to this seller.')),
    securityPrivacyPolicy: v.pipe(
      v.optional(v.nullable(v.string()), 'Describe privacy and security policy'),
      v.description(
        ' Text describing the security policy previously agreed between the marketplace and the seller.',
      ),
    ),
    sellerCommissionConfiguration: v.object({}),
    sellerType: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        1,
      ),
      v.description(
        'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
      ),
    ),
    taxCode: v.pipe(
      v.optional(v.string(), '34444'),
      v.description(
        'This code is the Identity Number for the legal entity and is linked to information in its base country.',
      ),
    ),
    trustPolicy: v.pipe(
      v.optional(v.string(), 'AllowEmailSharing'),
      v.description(
        " the marketplace must first allow VTEX to share clients’ email addresses with the seller. To do so, it is necessary to set 'AllowEmailSharing' as the value for the TrustPolicy field",
      ),
    ),
    user: v.pipe(
      v.optional(v.nullable(v.string()), 'integrationHubUserName'),
      v.description('Username, if you are using a hub to integrate with the external seller.'),
    ),
  }),
  v.metadata({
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
  }),
)

export type UpsertSellerRequest = v.InferOutput<typeof UpsertSellerRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postNotificatorSellerIdChangenotificationSkuIdInventoryHandler = defineHandler({
  param: v.object({
    sellerId: v.optional(v.string(), 'seller123'),
    skuId: v.optional(v.string(), '1234'),
  }),
  query: v.object({
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
})

export const postNotificatorSellerIdChangenotificationSkuIdPriceHandler = defineHandler({
  param: v.object({
    sellerId: v.optional(v.string(), 'seller123'),
    skuId: v.optional(v.string(), '1234'),
  }),
  query: v.object({
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getOfferManagerPvtOffersHandler = defineHandler({
  query: v.object({
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['availability,desc'] }))),
    rows: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '21',
      ),
      v.metadata({ default: 21 }),
    ),
    fq: v.optional(v.pipe(v.string(), v.metadata({ examples: ['skuId:172'] }))),
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.array(
    v.object({
      BrandId: v.pipe(
        v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          2004291,
        ),
        v.description(
          "Offer's brand ID that the product belongs to, configured in the Catalog. It should be the marketplace's brand chosen for the offer to be matched with.",
        ),
      ),
      CategoryId: v.pipe(
        v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1563,
        ),
        v.description(
          "Offer's Category ID that the product belongs to, configured in the Catalog. It should be the marketplace's category chosen for the offer to be matched with.",
        ),
      ),
      LastModified: v.pipe(
        v.optional(v.string(), '2021-05-06T21:37:24.262529'),
        v.description('Last date the offer was modified.'),
      ),
      ProductId: v.pipe(
        v.optional(v.string(), '941947'),
        v.description(
          "A string that identifies the seller's product. This is the ID that the marketplace will use for all references to this product.",
        ),
      ),
      ProductName: v.pipe(
        v.optional(v.string(), 'Name of the Product - 123'),
        v.description("Name of the offer's product."),
      ),
      Skus: v.pipe(v.array(Sku2Schema), v.description('Array of SKUs in the offer.')),
    }),
  ),
})

export const getOfferManagerPvtProductProductIdHandler = defineHandler({
  param: v.object({ productId: v.optional(v.string(), '123456') }),
  query: v.object({
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getOfferManagerPvtProductProductIdSkuSkuIdHandler = defineHandler({
  param: v.object({
    productId: v.optional(v.string(), '123456'),
    skuId: v.optional(v.string(), '1234'),
  }),
  query: v.object({
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getSellerRegisterPvtSellerLeadsHandler = defineHandler({
  query: v.object({
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
    offset: v.pipe(
      v.optional(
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
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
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
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    isConnected: v.optional(v.string(), ''),
    search: v.optional(v.string(), 'user email'),
    status: v.optional(v.string(), 'invited'),
    orderBy: v.string(),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
})

export const postSellerRegisterPvtSellerLeadsHandler = defineHandler({
  query: v.object({
    accountName: v.optional(v.string(), 'apiexample'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  json: CreateSellerLeadRequestSchema,
})

export const getSellerRegisterPvtSellerLeadsSellerLeadIdHandler = defineHandler({
  param: v.object({ sellerLeadId: v.string() }),
  query: v.object({
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
})

export const putSellerRegisterPvtSellerLeadsSellerLeadIdHandler = defineHandler({
  param: v.object({ sellerLeadId: v.string() }),
  query: v.object({
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  json: AcceptSellerLeadRequestSchema,
})

export const deleteSellerRegisterPvtSellerLeadsSellerLeadIdHandler = defineHandler({
  param: v.object({ sellerLeadId: v.string() }),
  query: v.object({
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
})

export const putSellerRegisterPvtSellerLeadsSellerLeadIdSellerHandler = defineHandler({
  param: v.object({ sellerLeadId: v.string() }),
  query: v.object({
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
    isActive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
})

export const putSellerRegisterPvtSellerLeadsSellerLeadIdStatusHandler = defineHandler({
  param: v.object({ sellerLeadId: v.string() }),
  query: v.object({
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  json: ResendSellerLeadRequestRequestSchema,
})

export const getSellerRegisterPvtSellersHandler = defineHandler({
  query: v.object({
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
    from: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    to: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    keyword: v.optional(v.string(), 'keyword'),
    integration: v.optional(v.string(), 'vtex-seller'),
    'group ': v.optional(v.string(), 'Group'),
    isActive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    isBetterScope: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    isVtex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sc: v.optional(v.string(), '1'),
    sellerType: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort: v.optional(v.string(), 'id:asc'),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
})

export const postSellerRegisterPvtSellersHandler = defineHandler({
  query: v.object({
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  json: UpsertSellerRequestSchema,
})

export const getSellerRegisterPvtSellersSellerIdHandler = defineHandler({
  param: v.object({ sellerId: v.optional(v.string(), 'seller123') }),
  query: v.object({
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
    sc: v.optional(v.string(), '1'),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
})

export const patchSellerRegisterPvtSellersSellerIdHandler = defineHandler({
  param: v.object({ sellerId: v.optional(v.string(), 'seller123') }),
  query: v.object({
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  json: v.pipe(
    v.array(
      v.object({
        operation: v.pipe(
          v.optional(v.string(), 'replace'),
          v.description('The action being performed, which is always going to be `replace`.'),
        ),
        path: v.pipe(
          v.optional(v.string(), '/field'),
          v.description(
            "The path in which the value is being updated. It follows the standardized format `/{field}`, where `{field}` is the path's name.",
          ),
        ),
        value: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'The value that is being updated. Notice that the type will depend on the path that is being updated.',
          ),
        ),
      }),
    ),
    v.description('array of objects'),
  ),
})

export const getSellerRegisterPvtSellersSellerIdCommissionsHandler = defineHandler({
  param: v.object({ sellerId: v.optional(v.string(), 'seller123') }),
  query: v.object({
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
})

export const putSellerRegisterPvtSellersSellerIdCommissionsCategoriesHandler = defineHandler({
  param: v.object({ sellerId: v.optional(v.string(), 'seller123') }),
  query: v.object({
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  json: v.pipe(
    v.array(BulkUpsertSellerCommissionsRequestSchema),
    v.description(''),
    v.metadata({
      examples: [
        [
          {
            categoryFullPath: null,
            categoryId: '6',
            freightCommissionPercentage: 2.43,
            productCommissionPercentage: 9.85,
          },
        ],
      ],
    }),
  ),
})

export const getSellerRegisterPvtSellersSellerIdCommissionsCategoryIdHandler = defineHandler({
  param: v.object({
    sellerId: v.optional(v.string(), 'seller123'),
    categoryId: v.optional(v.string(), '6'),
  }),
  query: v.object({
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
})

export const putSellerRegisterPvtSellersSellerIdCommissionsCategoryIdHandler = defineHandler({
  param: v.object({
    sellerId: v.optional(v.string(), 'seller123'),
    categoryId: v.optional(v.string(), '6'),
  }),
  query: v.object({
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  json: UpsertSellerCommissionsRequestSchema,
})

export const deleteSellerRegisterPvtSellersSellerIdCommissionsCategoryIdHandler = defineHandler({
  param: v.object({
    sellerId: v.optional(v.string(), 'seller123'),
    categoryId: v.optional(v.string(), '6'),
  }),
  query: v.object({
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
})

export const getSellerRegisterPvtSellersSellerIdSalesChannelMappingHandler = defineHandler({
  param: v.object({ sellerId: v.optional(v.string(), 'seller123') }),
  query: v.object({
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
    an: v.optional(v.string(), 'apiexamples'),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.object({
      marketplaceSalesChannel: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 1),
        v.description(
          "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
        ),
      ),
      sellerChannel: v.pipe(
        v.optional(v.string(), 'GCB'),
        v.description(
          "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
        ),
      ),
    }),
    v.metadata({ examples: [[{ marketplaceSalesChannel: '1', sellerChannel: 'GCC' }]] }),
  ),
})

export const putSellerRegisterPvtSellersSellerIdSalesChannelMappingHandler = defineHandler({
  param: v.object({ sellerId: v.optional(v.string(), 'seller123') }),
  query: v.object({
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
    an: v.optional(v.string(), 'apiexamples'),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.pipe(
    v.array(UpsertMappingRequestSchema),
    v.metadata({
      examples: [
        [
          { marketplaceSalesChannel: 1, sellerChannel: 'GCB' },
          { marketplaceSalesChannel: 2, sellerChannel: 'GCB' },
        ],
      ],
    }),
  ),
  response: v.pipe(
    v.object({
      marketplaceSalesChannel: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 1),
        v.description(
          "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
        ),
      ),
      sellerChannel: v.pipe(
        v.optional(v.string(), 'GCB'),
        v.description(
          "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
        ),
      ),
    }),
    v.metadata({ examples: [[{ marketplaceSalesChannel: '1', sellerChannel: 'GCC' }]] }),
  ),
})
