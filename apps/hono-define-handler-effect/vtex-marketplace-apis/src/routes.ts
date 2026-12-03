import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccountableSchema = Schema.Struct({
  email: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('email@email.com'))).annotate(
    { description: 'Email address of the person responsible for the seller.' },
  ),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Jane Smith'))).annotate({
    description: 'Name of the person responsible for the seller.',
  }),
  phone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1234567890'))).annotate({
    description: 'Phone number of the person responsible for the seller.',
  }),
})

export type Accountable = Schema.Schema.Type<typeof AccountableSchema>

export const AddressSchema = Schema.Struct({
  city: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Rio de Janeiro'))).annotate({
    description: "City name, from the seller's address.",
  }),
  complement: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('Appartment 1234')),
  ).annotate({ description: "Seller's address complement." }),
  neighborhood: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('VTEX quarter')),
  ).annotate({ description: "Seller's address neighborhood." }),
  number: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('25'))).annotate({
    description: "Street's number, from the seller's address.",
  }),
  postalcode: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('12345678'))).annotate({
    description: "Postal code from the seller's address.",
  }),
  state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('RJ'))).annotate({
    description: "State, from the seller's address.",
  }),
  street: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('VTEX street'))).annotate({
    description: "Street information, from the seller's address.",
  }),
})

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AcceptSellerLeadRequestSchema = Schema.Struct({
  accountId: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('5fb38ace-d95e-45ad-970d-ee97cce9fbcd')),
  ).annotate({ description: "Marketplace's account ID" }),
  accountable: AccountableSchema,
  address: AddressSchema,
  document: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('12345671000'))).annotate({
    description: "Company's legal document code.",
  }),
  email: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('seller@email.com')),
  ).annotate({ description: 'email of the admin responsible for the seller.' }),
  hasAcceptedLegalTerms: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description: "Indicates if the seller has accepted the platform's legal terms and conditions.",
  }),
  salesChannel: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))).annotate({
    description:
      'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
  }),
  sellerAccountName: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('seller123')),
  ).annotate({ description: "Name of the seller's account, part of the url of their VTEX Admin." }),
  sellerEmail: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('selleremail@email.com')),
  ).annotate({ description: "Seller's contact email." }),
  sellerName: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('Seller Name')),
  ).annotate({ description: "Seller's store's name." }),
  sellerType: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description: 'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
    }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type AcceptSellerLeadRequest = Schema.Schema.Type<typeof AcceptSellerLeadRequestSchema>

export const AvailableSalesChannelSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: "Sales Channel's ID." }),
  isSelected: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Flag defining if the sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) is selected or not.',
  }),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Main Store'))).annotate({
    description: 'Name of the Sales Channel.',
  }),
}).annotate({ jsonSchemaExamples: [{ id: 1, isSelected: true, name: 'Loja Principal' }] })

export type AvailableSalesChannel = Schema.Schema.Type<typeof AvailableSalesChannelSchema>

export const BulkUpsertSellerCommissionsRequestSchema = Schema.Struct({
  categoryFullPath: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('Appliances/Oven')))
    .annotate({
      description:
        "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
    }),
  categoryId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('6'))).annotate({
    description:
      "Marketplace's Category ID that the product belongs to, configured in the Catalog.",
  }),
  freightCommissionPercentage: Schema.Number.pipe(
    Schema.withDecodingDefault(Effect.succeed(2.43)),
  ).annotate({ description: 'Percentage of the comission applied to the freight in decimals.' }),
  productCommissionPercentage: Schema.Number.pipe(
    Schema.withDecodingDefault(Effect.succeed(9.85)),
  ).annotate({ description: 'Percentage of the comission applied to the product in decimals.' }),
}).annotate({
  jsonSchemaExamples: [
    {
      categoryFullPath: null,
      categoryId: '6',
      freightCommissionPercentage: 2.43,
      productCommissionPercentage: 9.85,
    },
  ],
})

export type BulkUpsertSellerCommissionsRequest = Schema.Schema.Type<
  typeof BulkUpsertSellerCommissionsRequestSchema
>

export const CreateSellerLeadRequestSchema = Schema.Struct({
  accountId: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('5fb38ace-d95e-45ad-970d-ee97cce9fbcd')),
  ).annotate({ description: "Marketplace's account ID" }),
  accountable: AccountableSchema,
  address: AddressSchema,
  document: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('12345671000'))).annotate({
    description: "Company's legal document code.",
  }),
  email: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('email@email.com'))),
  hasAcceptedLegalTerms: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description: "Indicates if the seller has accepted the platform's legal terms and conditions.",
  }),
  salesChannel: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))).annotate({
    description:
      'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
  }),
  sellerAccountName: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('seller123')),
  ).annotate({ description: "Name of the seller's account, part of the url of their VTEX Admin." }),
  sellerEmail: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('selleremail@email.com')),
  ).annotate({ description: "Seller's contact email;" }),
  sellerName: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('Seller Name')),
  ).annotate({ description: "Seller's store's name." }),
  sellerType: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description: 'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
    }),
})

export type CreateSellerLeadRequest = Schema.Schema.Type<typeof CreateSellerLeadRequestSchema>

export const GroupsSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('8d845239bf1448dc8bc3ed3121837511')),
    ).annotate({ description: "Group's unique identifier code." }),
    name: Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('franchise Accounts')),
    ).annotate({ description: 'Name of the tag chosen to identify the group.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['groups'].every((key) => key in input)))
  .annotate({
    description:
      'Array of groups attached to the seller. Groups are defined by key-words that group sellers into categories defined by the marketplace when adding a new seller through the [Configure Seller Account](https://developers.vtex.com/vtex-rest-api/reference/sellers#putupsertseller) endpoint. It is possible to filter sellers by group in the Seller Management page in your VTEX Admin. Know more about groups through our [Seller Management](https://help.vtex.com/en/tutorial/gerenciamento-de-sellers-beta--6eEiOISwxuAWJ8w6MtK7iv#groups) documentation.',
    jsonSchemaExamples: [
      {
        groups: [
          { id: '8d845239bf1448dc8bc3ed3121837511', name: 'long tail' },
          { id: 'b9bcd348ab9c4cec8285ff9485c27a72', name: 'franchise accounts' },
        ],
      },
    ],
  })

export type Groups = Schema.Schema.Type<typeof GroupsSchema>

export const MainImageSchema = Schema.Struct({
  ImageId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('53878805'))).annotate({
    description: "Code identifying the image's file.",
  }),
  ImageLabel: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('Image 1')))
    .annotate({ description: "Image's label." }),
  ImagePath: Schema.String.pipe(
    Schema.withDecodingDefault(
      Effect.succeed('~/archives/ids/155411-#width#-#height#/Webp.net-resizeimage.jpg'),
    ),
  ).annotate({ description: "Path for the image's file." }),
  ImageTag: Schema.String.pipe(
    Schema.withDecodingDefault(
      Effect.succeed(
        '<img src="~/archives/ids/155411-#width#-#height#/Webp.net-resizeimage.jpg" width="#width#" height="#height#" alt="Image name and description" id="" />',
      ),
    ),
  ).annotate({ description: 'HTML tag for the selected image.' }),
  ImageText: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('Image name and description')),
  ).annotate({ description: 'Alt text for the image.' }),
  IsMain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Whether the image is the main one or not.',
  }),
  IsZoomSize: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'If zoom can be applied to the image.',
  }),
  LastModified: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('2021-05-06T21:37:24.262529')),
  ).annotate({ description: 'Date of the last changed made to the offer.' }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type MainImage = Schema.Schema.Type<typeof MainImageSchema>

export const OffersPerSalesChannelSchema = Schema.Struct({
  AvailableQuantity: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
    .annotate({ description: 'Available SKU stock quantity' }),
  ListPrice: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1200)))
    .annotate({ description: "SKU's suggested selling price" }),
  Price: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1300)))
    .annotate({ description: "SKU's price." }),
  PriceWithoutDiscount: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1400)))
    .annotate({ description: "SKU's price without discount applied." }),
  SaleChannel: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'The sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) of the SKU.',
    }),
}).annotate({
  jsonSchemaExamples: [
    { AvailableQuantity: 0, ListPrice: 0, Price: 0, PriceWithoutDiscount: 0, SaleChannel: 1 },
  ],
})

export type OffersPerSalesChannel = Schema.Schema.Type<typeof OffersPerSalesChannelSchema>

export const OfferSchema = Schema.Struct({
  AvailableSalesChannels: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
    .annotate({
      description:
        'The sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) ID in which the SKU is available.',
    }),
  OffersPerSalesChannel: Schema.Array(OffersPerSalesChannelSchema).annotate({ description: '' }),
  SellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))).annotate({
    description: 'ID of the seller in the marketplace. This ID must be created by the marketplace.',
  }),
  SellerSkuId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1070268'))).annotate({
    description:
      'A string that identifies the SKU in the seller. This is the ID that the marketplace will use for future references to this SKU, such as price and inventory notifications.',
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      AvailableSalesChannels: null,
      OffersPerSalesChannel: [
        { AvailableQuantity: 0, ListPrice: 0, Price: 0, PriceWithoutDiscount: 0, SaleChannel: 1 },
      ],
      SellerId: '1',
      SellerSkuId: '1070268',
    },
  ],
})

export type Offer = Schema.Schema.Type<typeof OfferSchema>

export const ResendSellerLeadRequestRequestSchema = Schema.Struct({
  status: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('accepted'))).annotate({
    description: "Seller Lead's status. Includes `accepted`, `connected` or `invited`.",
  }),
}).annotate({ jsonSchemaExamples: [{ status: 'accepted' }] })

export type ResendSellerLeadRequestRequest = Schema.Schema.Type<
  typeof ResendSellerLeadRequestRequestSchema
>

export const SellerCommissionConfigurationSchema = Schema.Struct({
  categoriesCommissionConfiguration: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description: 'Array with percentage of the comission applied to categories in decimals.',
    }),
  freightCommissionPercentage: Schema.Number.pipe(
    Schema.withDecodingDefault(Effect.succeed(2.43)),
  ).annotate({ description: 'Percentage of the comission applied to the freight in decimals.' }),
  productCommissionPercentage: Schema.Number.pipe(
    Schema.withDecodingDefault(Effect.succeed(9.85)),
  ).annotate({ description: 'Percentage of the comission applied to the product in decimals.' }),
}).annotate({
  jsonSchemaExamples: [
    {
      categoriesCommissionConfiguration: [],
      freightCommissionPercentage: 4,
      productCommissionPercentage: 3,
    },
  ],
})

export type SellerCommissionConfiguration = Schema.Schema.Type<
  typeof SellerCommissionConfigurationSchema
>

export const Sku2Schema = Schema.Struct({
  EanId: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('768655')))
    .annotate({ description: "EAN's unique identifier number" }),
  IsActive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Whether the SKU is active in the sales channel (true), or not (false).',
  }),
  MainImage: Schema.Struct({}).annotate({ description: "Main image's information." }),
  Name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Color: Black'))).annotate({
    description: 'Summarized name of the SKU',
  }),
  NameComplete: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('Name of the Product - 123 Color: Black')),
  ).annotate({ description: 'Complete name of the SKU' }),
  Offers: Schema.Array(OfferSchema).annotate({ description: 'Array with offers' }),
  RefId: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('1234')))
    .annotate({ description: "SKU's Reference ID" }),
  SkuId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1070268'))).annotate({
    description: "SKU's unique identifier number",
  }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type Sku2 = Schema.Schema.Type<typeof Sku2Schema>

export const UpsertMappingRequestSchema = Schema.Struct({
  marketplaceSalesChannel: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
    }),
  sellerChannel: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('GCB'))).annotate({
    description:
      "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
  }),
}).annotate({ jsonSchemaExamples: [{ marketplaceSalesChannel: 1, sellerChannel: 'GCB' }] })

export type UpsertMappingRequest = Schema.Schema.Type<typeof UpsertMappingRequestSchema>

export const UpsertSellerCommissionsRequestSchema = Schema.Struct({
  categoryFullPath: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('Appliances/Oven')))
    .annotate({
      description:
        "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
    }),
  categoryId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('6'))).annotate({
    description:
      "Marketplace's Category ID that the product belongs to, configured in the Catalog.",
  }),
  freightCommissionPercentage: Schema.Number.pipe(
    Schema.withDecodingDefault(Effect.succeed(2.43)),
  ).annotate({ description: 'Percentage of the comission applied to the freight in decimals.' }),
  productCommissionPercentage: Schema.Number.pipe(
    Schema.withDecodingDefault(Effect.succeed(9.85)),
  ).annotate({ description: 'Percentage of the comission applied to the product in decimals.' }),
}).annotate({
  jsonSchemaExamples: [
    {
      categoryFullPath: null,
      categoryId: '6',
      freightCommissionPercentage: 2.43,
      productCommissionPercentage: 9.85,
    },
  ],
})

export type UpsertSellerCommissionsRequest = Schema.Schema.Type<
  typeof UpsertSellerCommissionsRequestSchema
>

export const UpsertSellerRequestSchema = Schema.Struct({
  CSCIdentification: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('cscidentification 123')),
  ).annotate({ description: 'SKU Seller Identification' }),
  account: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('partner01'))).annotate({
    description: "Seller's account name",
  }),
  allowHybridPayments: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Flag that allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
  }),
  availableSalesChannels: Schema.Array(AvailableSalesChannelSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) available.',
    }),
  catalogSystemEndpoint: Schema.String.pipe(
    Schema.withDecodingDefault(
      Effect.succeed('https://pedrostore.vtexcommercestable.com.br/api/catalog_system/'),
    ),
  ).annotate({
    description:
      "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `https://{sellerName}.vtexcommercestable.com.br/api/catalog_system/.`",
  }),
  channel: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('channel name'))).annotate({
    description: "Channel's name.",
  }),
  deliveryPolicy: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('Describe delivery policy')),
  ).annotate({
    description:
      'Text describing the delivery policy previously agreed between the marketplace and the seller.',
  }),
  description: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('Seller A, from the B industry.')),
  ).annotate({ description: 'String describing the seller' }),
  email: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('seller@email.com')),
  ).annotate({ description: 'email of the admin responsible for the seller.' }),
  exchangeReturnPolicy: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('Describe exchange and returns policy')),
  ).annotate({
    description:
      'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
  }),
  fulfillmentEndpoint: Schema.String.pipe(
    Schema.withDecodingDefault(
      Effect.succeed(
        'http://{SellerName}.vtexcommercestable.com.br/api/fulfillment?&sc={TradePolicyID}',
      ),
    ),
  ).annotate({
    description:
      "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. \n\nFor **external sellers**, please include the URL of the seller's endpoint. External sellers have different endpoint standards. The seller must inform this endpoint to the marketplace so that the marketplace can complete the configuration process. \n\nFor **VTEX Stores**, the field format will be as follows: `https://{SellerName}.vtexcommercestable.com.br/api/fulfillment?&sc={TradePolicyID}`. \n\nThe value `SellerName` corresponds to the store name if the seller is a VTEX store. \n\nThe value `TradePolicyID` corresponds to the [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV#master-data) created by the seller in their own VTEX environment. The seller must inform this ID to the marketplace so that the marketplace can complete the configuration process. \n\nThe value `AffiliateID` corresponds to the 3-digit affiliate identification code created by the seller. The seller must inform this ID to the marketplace so that the marketplace can complete the configuration process. \n\nTo configure the [Multilevel Omnichannel Inventory](https://developers.vtex.com/vtex-rest-api/docs/multilevel-omnichannel-inventory) feature, fill in this field with the checkout endpoint following this example: `https://{{sellerAccount}}.vtexcommercestable.com.br/api/checkout?affiliateid={{affiliateId}}&sc={{salesChannel`",
  }),
  fulfillmentSellerId: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('seller1')),
  ).annotate({
    description:
      ' Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be nulled.',
  }),
  groups: Schema.optionalKey(
    Schema.Array(GroupsSchema).annotate({
      description:
        'Array of groups attached to the seller. Groups are defined by key-words that group sellers into categories defined by the marketplace when adding a new seller through the [Configure Seller Account](https://developers.vtex.com/vtex-rest-api/reference/sellers#putupsertseller) endpoint. It is possible to filter sellers by group in the Seller Management page in your VTEX Admin. Know more about groups through our [Seller Management](https://help.vtex.com/en/tutorial/gerenciamento-de-sellers-beta--6eEiOISwxuAWJ8w6MtK7iv#groups) documentation.',
    }),
  ),
  id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))).annotate({
    description:
      "Seller ID assigned by the marketplace. We recommend filling it in with the seller's account name.",
  }),
  isActive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Whether the seller is active on the marketplace or not.',
  }),
  isBetterScope: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Flag used by the VTEX Checkout to simmulate shopping carts, products and shipping only in sellers with the boolean set as `true`, avoiding performance issues.',
  }),
  isVtex: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Flag determining whether the seller configured is a VTEX store or not.',
  }),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Seller Name'))).annotate({
    description: "Name of the seller's store, configured in the seller's environment.",
  }),
  password: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('integrationHubPassword')))
    .annotate({
      description: 'User password, if you are using a hub to integrate with the external seller.',
    }),
  salesChannel: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))).annotate({
    description:
      "Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) associated to the seller account created. If no value is specified, the system will automatically use the sales channel configured in the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) ID.",
  }),
  score: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description: 'Score attributed to this seller.',
  }),
  securityPrivacyPolicy: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('Describe privacy and security policy')))
    .annotate({
      description:
        ' Text describing the security policy previously agreed between the marketplace and the seller.',
    }),
  sellerCommissionConfiguration: Schema.Struct({}),
  sellerType: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description: 'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
    }),
  taxCode: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('34444'))).annotate({
    description:
      'This code is the Identity Number for the legal entity and is linked to information in its base country.',
  }),
  trustPolicy: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('AllowEmailSharing')),
  ).annotate({
    description:
      " the marketplace must first allow VTEX to share clients’ email addresses with the seller. To do so, it is necessary to set 'AllowEmailSharing' as the value for the TrustPolicy field",
  }),
  user: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('integrationHubUserName')))
    .annotate({
      description: 'Username, if you are using a hub to integrate with the external seller.',
    }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type UpsertSellerRequest = Schema.Schema.Type<typeof UpsertSellerRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postNotificatorSellerIdChangenotificationSkuIdInventoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
      skuId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postNotificatorSellerIdChangenotificationSkuIdPriceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
      skuId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getOfferManagerPvtOffersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['availability,desc'] }),
      ),
      rows: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(21))),
      fq: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['skuId:172'] })),
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        BrandId: Schema.Number.check(Schema.isInt32())
          .pipe(Schema.withDecodingDefault(Effect.succeed(2004291)))
          .annotate({
            description:
              "Offer's brand ID that the product belongs to, configured in the Catalog. It should be the marketplace's brand chosen for the offer to be matched with.",
          }),
        CategoryId: Schema.Number.check(Schema.isInt32())
          .pipe(Schema.withDecodingDefault(Effect.succeed(1563)))
          .annotate({
            description:
              "Offer's Category ID that the product belongs to, configured in the Catalog. It should be the marketplace's category chosen for the offer to be matched with.",
          }),
        LastModified: Schema.String.pipe(
          Schema.withDecodingDefault(Effect.succeed('2021-05-06T21:37:24.262529')),
        ).annotate({ description: 'Last date the offer was modified.' }),
        ProductId: Schema.String.pipe(
          Schema.withDecodingDefault(Effect.succeed('941947')),
        ).annotate({
          description:
            "A string that identifies the seller's product. This is the ID that the marketplace will use for all references to this product.",
        }),
        ProductName: Schema.String.pipe(
          Schema.withDecodingDefault(Effect.succeed('Name of the Product - 123')),
        ).annotate({ description: "Name of the offer's product." }),
        Skus: Schema.Array(Sku2Schema).annotate({ description: 'Array of SKUs in the offer.' }),
      }),
    ),
  ),
})

export const getOfferManagerPvtProductProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('123456'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getOfferManagerPvtProductProductIdSkuSkuIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('123456'))),
      skuId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getSellerRegisterPvtSellerLeadsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      isConnected: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('user email'))),
      status: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('invited'))),
      orderBy: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postSellerRegisterPvtSellerLeadsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('apiexample'))),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateSellerLeadRequestSchema),
})

export const getSellerRegisterPvtSellerLeadsSellerLeadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sellerLeadId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const putSellerRegisterPvtSellerLeadsSellerLeadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sellerLeadId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AcceptSellerLeadRequestSchema),
})

export const deleteSellerRegisterPvtSellerLeadsSellerLeadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sellerLeadId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const putSellerRegisterPvtSellerLeadsSellerLeadIdSellerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sellerLeadId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
      isActive: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const putSellerRegisterPvtSellerLeadsSellerLeadIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sellerLeadId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ResendSellerLeadRequestRequestSchema),
})

export const getSellerRegisterPvtSellersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
      from: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      to: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      keyword: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('keyword'))),
      integration: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtex-seller')),
      ),
      'group ': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Group'))),
      isActive: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      isBetterScope: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      isVtex: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sc: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1'))),
      sellerType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id:asc'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postSellerRegisterPvtSellersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpsertSellerRequestSchema),
})

export const getSellerRegisterPvtSellersSellerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
      sc: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const patchSellerRegisterPvtSellersSellerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        operation: Schema.String.pipe(
          Schema.withDecodingDefault(Effect.succeed('replace')),
        ).annotate({
          description: 'The action being performed, which is always going to be `replace`.',
        }),
        path: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('/field'))).annotate({
          description:
            "The path in which the value is being updated. It follows the standardized format `/{field}`, where `{field}` is the path's name.",
        }),
        value: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
          description:
            'The value that is being updated. Notice that the type will depend on the path that is being updated.',
        }),
      }),
    ).annotate({ description: 'array of objects' }),
  ),
})

export const getSellerRegisterPvtSellersSellerIdCommissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const putSellerRegisterPvtSellersSellerIdCommissionsCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(BulkUpsertSellerCommissionsRequestSchema).annotate({
      description: '',
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
      categoryId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const putSellerRegisterPvtSellersSellerIdCommissionsCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
      categoryId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpsertSellerCommissionsRequestSchema),
})

export const deleteSellerRegisterPvtSellersSellerIdCommissionsCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
      categoryId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getSellerRegisterPvtSellersSellerIdSalesChannelMappingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
      an: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('apiexamples'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      marketplaceSalesChannel: Schema.Number.check(Schema.isInt())
        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
        .annotate({
          description:
            "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
        }),
      sellerChannel: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('GCB'))).annotate(
        {
          description:
            "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
        },
      ),
    }).annotate({ jsonSchemaExamples: [[{ marketplaceSalesChannel: '1', sellerChannel: 'GCC' }]] }),
  ),
})

export const putSellerRegisterPvtSellersSellerIdSalesChannelMappingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
      ),
      an: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('apiexamples'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(UpsertMappingRequestSchema).annotate({
      jsonSchemaExamples: [
        [
          { marketplaceSalesChannel: 1, sellerChannel: 'GCB' },
          { marketplaceSalesChannel: 2, sellerChannel: 'GCB' },
        ],
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      marketplaceSalesChannel: Schema.Number.check(Schema.isInt())
        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
        .annotate({
          description:
            "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
        }),
      sellerChannel: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('GCB'))).annotate(
        {
          description:
            "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
        },
      ),
    }).annotate({ jsonSchemaExamples: [[{ marketplaceSalesChannel: '1', sellerChannel: 'GCC' }]] }),
  ),
})
