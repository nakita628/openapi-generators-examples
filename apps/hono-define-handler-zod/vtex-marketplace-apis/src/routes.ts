import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountableSchema = z.object({
  email: z
    .string()
    .default('email@email.com')
    .meta({ description: 'Email address of the person responsible for the seller.' }),
  name: z
    .string()
    .default('Jane Smith')
    .meta({ description: 'Name of the person responsible for the seller.' }),
  phone: z
    .string()
    .default('1234567890')
    .meta({ description: 'Phone number of the person responsible for the seller.' }),
})

export type Accountable = z.infer<typeof AccountableSchema>

export const AddressSchema = z.object({
  city: z
    .string()
    .default('Rio de Janeiro')
    .meta({ description: "City name, from the seller's address." }),
  complement: z
    .string()
    .default('Appartment 1234')
    .meta({ description: "Seller's address complement." }),
  neighborhood: z
    .string()
    .default('VTEX quarter')
    .meta({ description: "Seller's address neighborhood." }),
  number: z
    .string()
    .default('25')
    .meta({ description: "Street's number, from the seller's address." }),
  postalcode: z
    .string()
    .default('12345678')
    .meta({ description: "Postal code from the seller's address." }),
  state: z.string().default('RJ').meta({ description: "State, from the seller's address." }),
  street: z
    .string()
    .default('VTEX street')
    .meta({ description: "Street information, from the seller's address." }),
})

export type Address = z.infer<typeof AddressSchema>

export const AcceptSellerLeadRequestSchema = z
  .object({
    accountId: z
      .string()
      .default('5fb38ace-d95e-45ad-970d-ee97cce9fbcd')
      .meta({ description: "Marketplace's account ID" }),
    accountable: AccountableSchema,
    address: AddressSchema,
    document: z
      .string()
      .default('12345671000')
      .meta({ description: "Company's legal document code." }),
    email: z
      .string()
      .default('seller@email.com')
      .meta({ description: 'email of the admin responsible for the seller.' }),
    hasAcceptedLegalTerms: z
      .boolean()
      .default(true)
      .meta({
        description:
          "Indicates if the seller has accepted the platform's legal terms and conditions.",
      }),
    salesChannel: z
      .string()
      .default('1')
      .meta({
        description:
          'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
      }),
    sellerAccountName: z
      .string()
      .default('seller123')
      .meta({ description: "Name of the seller's account, part of the url of their VTEX Admin." }),
    sellerEmail: z
      .string()
      .default('selleremail@email.com')
      .meta({ description: "Seller's contact email." }),
    sellerName: z.string().default('Seller Name').meta({ description: "Seller's store's name." }),
    sellerType: z
      .int32()
      .default(1)
      .meta({
        description:
          'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
      }),
  })
  .meta({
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
  })

export type AcceptSellerLeadRequest = z.infer<typeof AcceptSellerLeadRequestSchema>

export const AvailableSalesChannelSchema = z
  .object({
    id: z.int32().default(1).meta({ description: "Sales Channel's ID." }),
    isSelected: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Flag defining if the sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) is selected or not.',
      }),
    name: z.string().default('Main Store').meta({ description: 'Name of the Sales Channel.' }),
  })
  .meta({ examples: [{ id: 1, isSelected: true, name: 'Loja Principal' }] })

export type AvailableSalesChannel = z.infer<typeof AvailableSalesChannelSchema>

export const BulkUpsertSellerCommissionsRequestSchema = z
  .object({
    categoryFullPath: z
      .string()
      .nullable()
      .default('Appliances/Oven')
      .meta({
        description:
          "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
      }),
    categoryId: z
      .string()
      .default('6')
      .meta({
        description:
          "Marketplace's Category ID that the product belongs to, configured in the Catalog.",
      }),
    freightCommissionPercentage: z
      .number()
      .default(2.43)
      .meta({ description: 'Percentage of the comission applied to the freight in decimals.' }),
    productCommissionPercentage: z
      .number()
      .default(9.85)
      .meta({ description: 'Percentage of the comission applied to the product in decimals.' }),
  })
  .meta({
    examples: [
      {
        categoryFullPath: null,
        categoryId: '6',
        freightCommissionPercentage: 2.43,
        productCommissionPercentage: 9.85,
      },
    ],
  })

export type BulkUpsertSellerCommissionsRequest = z.infer<
  typeof BulkUpsertSellerCommissionsRequestSchema
>

export const CreateSellerLeadRequestSchema = z.object({
  accountId: z
    .string()
    .default('5fb38ace-d95e-45ad-970d-ee97cce9fbcd')
    .meta({ description: "Marketplace's account ID" }),
  accountable: AccountableSchema,
  address: AddressSchema,
  document: z
    .string()
    .default('12345671000')
    .meta({ description: "Company's legal document code." }),
  email: z.string().default('email@email.com'),
  hasAcceptedLegalTerms: z
    .boolean()
    .default(true)
    .meta({
      description:
        "Indicates if the seller has accepted the platform's legal terms and conditions.",
    }),
  salesChannel: z
    .string()
    .default('1')
    .meta({
      description:
        'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
    }),
  sellerAccountName: z
    .string()
    .default('seller123')
    .meta({ description: "Name of the seller's account, part of the url of their VTEX Admin." }),
  sellerEmail: z
    .string()
    .default('selleremail@email.com')
    .meta({ description: "Seller's contact email;" }),
  sellerName: z.string().default('Seller Name').meta({ description: "Seller's store's name." }),
  sellerType: z
    .int32()
    .default(1)
    .meta({
      description: 'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
    }),
})

export type CreateSellerLeadRequest = z.infer<typeof CreateSellerLeadRequestSchema>

export const GroupsSchema = z
  .looseObject({
    id: z
      .string()
      .default('8d845239bf1448dc8bc3ed3121837511')
      .meta({ description: "Group's unique identifier code." })
      .exactOptional(),
    name: z
      .string()
      .default('franchise Accounts')
      .meta({ description: 'Name of the tag chosen to identify the group.' })
      .exactOptional(),
  })
  .refine((val) => ['groups'].every((key) => key in val))
  .meta({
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
  })

export type Groups = z.infer<typeof GroupsSchema>

export const MainImageSchema = z
  .object({
    ImageId: z
      .string()
      .default('53878805')
      .meta({ description: "Code identifying the image's file." }),
    ImageLabel: z.string().nullable().default('Image 1').meta({ description: "Image's label." }),
    ImagePath: z
      .string()
      .default('~/archives/ids/155411-#width#-#height#/Webp.net-resizeimage.jpg')
      .meta({ description: "Path for the image's file." }),
    ImageTag: z
      .string()
      .default(
        '<img src="~/archives/ids/155411-#width#-#height#/Webp.net-resizeimage.jpg" width="#width#" height="#height#" alt="Image name and description" id="" />',
      )
      .meta({ description: 'HTML tag for the selected image.' }),
    ImageText: z
      .string()
      .default('Image name and description')
      .meta({ description: 'Alt text for the image.' }),
    IsMain: z
      .boolean()
      .default(true)
      .meta({ description: 'Whether the image is the main one or not.' }),
    IsZoomSize: z
      .boolean()
      .default(true)
      .meta({ description: 'If zoom can be applied to the image.' }),
    LastModified: z
      .string()
      .default('2021-05-06T21:37:24.262529')
      .meta({ description: 'Date of the last changed made to the offer.' }),
  })
  .meta({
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
  })

export type MainImage = z.infer<typeof MainImageSchema>

export const OffersPerSalesChannelSchema = z
  .object({
    AvailableQuantity: z.int32().default(30).meta({ description: 'Available SKU stock quantity' }),
    ListPrice: z.int32().default(1200).meta({ description: "SKU's suggested selling price" }),
    Price: z.int32().default(1300).meta({ description: "SKU's price." }),
    PriceWithoutDiscount: z
      .int32()
      .default(1400)
      .meta({ description: "SKU's price without discount applied." }),
    SaleChannel: z
      .int32()
      .default(1)
      .meta({
        description:
          'The sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) of the SKU.',
      }),
  })
  .meta({
    examples: [
      { AvailableQuantity: 0, ListPrice: 0, Price: 0, PriceWithoutDiscount: 0, SaleChannel: 1 },
    ],
  })

export type OffersPerSalesChannel = z.infer<typeof OffersPerSalesChannelSchema>

export const OfferSchema = z
  .object({
    AvailableSalesChannels: z
      .string()
      .nullable()
      .default('1')
      .meta({
        description:
          'The sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) ID in which the SKU is available.',
      }),
    OffersPerSalesChannel: z.array(OffersPerSalesChannelSchema).meta({ description: '' }),
    SellerId: z
      .string()
      .default('1')
      .meta({
        description:
          'ID of the seller in the marketplace. This ID must be created by the marketplace.',
      }),
    SellerSkuId: z
      .string()
      .default('1070268')
      .meta({
        description:
          'A string that identifies the SKU in the seller. This is the ID that the marketplace will use for future references to this SKU, such as price and inventory notifications.',
      }),
  })
  .meta({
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
  })

export type Offer = z.infer<typeof OfferSchema>

export const ResendSellerLeadRequestRequestSchema = z
  .object({
    status: z
      .string()
      .default('accepted')
      .meta({
        description: "Seller Lead's status. Includes `accepted`, `connected` or `invited`.",
      }),
  })
  .meta({ examples: [{ status: 'accepted' }] })

export type ResendSellerLeadRequestRequest = z.infer<typeof ResendSellerLeadRequestRequestSchema>

export const SellerCommissionConfigurationSchema = z
  .object({
    categoriesCommissionConfiguration: z
      .array(z.string())
      .default([])
      .meta({
        description: 'Array with percentage of the comission applied to categories in decimals.',
      }),
    freightCommissionPercentage: z
      .number()
      .default(2.43)
      .meta({ description: 'Percentage of the comission applied to the freight in decimals.' }),
    productCommissionPercentage: z
      .number()
      .default(9.85)
      .meta({ description: 'Percentage of the comission applied to the product in decimals.' }),
  })
  .meta({
    examples: [
      {
        categoriesCommissionConfiguration: [],
        freightCommissionPercentage: 4,
        productCommissionPercentage: 3,
      },
    ],
  })

export type SellerCommissionConfiguration = z.infer<typeof SellerCommissionConfigurationSchema>

export const Sku2Schema = z
  .object({
    EanId: z
      .string()
      .nullable()
      .default('768655')
      .meta({ description: "EAN's unique identifier number" }),
    IsActive: z
      .boolean()
      .default(true)
      .meta({
        description: 'Whether the SKU is active in the sales channel (true), or not (false).',
      }),
    MainImage: z.object({}).meta({ description: "Main image's information." }),
    Name: z.string().default('Color: Black').meta({ description: 'Summarized name of the SKU' }),
    NameComplete: z
      .string()
      .default('Name of the Product - 123 Color: Black')
      .meta({ description: 'Complete name of the SKU' }),
    Offers: z.array(OfferSchema).meta({ description: 'Array with offers' }),
    RefId: z.string().nullable().default('1234').meta({ description: "SKU's Reference ID" }),
    SkuId: z.string().default('1070268').meta({ description: "SKU's unique identifier number" }),
  })
  .meta({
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
  })

export type Sku2 = z.infer<typeof Sku2Schema>

export const UpsertMappingRequestSchema = z
  .object({
    marketplaceSalesChannel: z
      .int32()
      .default(1)
      .meta({
        description:
          "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
      }),
    sellerChannel: z
      .string()
      .default('GCB')
      .meta({
        description:
          "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
      }),
  })
  .meta({ examples: [{ marketplaceSalesChannel: 1, sellerChannel: 'GCB' }] })

export type UpsertMappingRequest = z.infer<typeof UpsertMappingRequestSchema>

export const UpsertSellerCommissionsRequestSchema = z
  .object({
    categoryFullPath: z
      .string()
      .nullable()
      .default('Appliances/Oven')
      .meta({
        description:
          "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
      }),
    categoryId: z
      .string()
      .default('6')
      .meta({
        description:
          "Marketplace's Category ID that the product belongs to, configured in the Catalog.",
      }),
    freightCommissionPercentage: z
      .number()
      .default(2.43)
      .meta({ description: 'Percentage of the comission applied to the freight in decimals.' }),
    productCommissionPercentage: z
      .number()
      .default(9.85)
      .meta({ description: 'Percentage of the comission applied to the product in decimals.' }),
  })
  .meta({
    examples: [
      {
        categoryFullPath: null,
        categoryId: '6',
        freightCommissionPercentage: 2.43,
        productCommissionPercentage: 9.85,
      },
    ],
  })

export type UpsertSellerCommissionsRequest = z.infer<typeof UpsertSellerCommissionsRequestSchema>

export const UpsertSellerRequestSchema = z
  .object({
    CSCIdentification: z
      .string()
      .default('cscidentification 123')
      .meta({ description: 'SKU Seller Identification' }),
    account: z.string().default('partner01').meta({ description: "Seller's account name" }),
    allowHybridPayments: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Flag that allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
      }),
    availableSalesChannels: z
      .array(AvailableSalesChannelSchema)
      .default([])
      .meta({
        description:
          'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) available.',
      }),
    catalogSystemEndpoint: z
      .string()
      .default('https://pedrostore.vtexcommercestable.com.br/api/catalog_system/')
      .meta({
        description:
          "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `https://{sellerName}.vtexcommercestable.com.br/api/catalog_system/.`",
      }),
    channel: z.string().default('channel name').meta({ description: "Channel's name." }),
    deliveryPolicy: z
      .string()
      .default('Describe delivery policy')
      .meta({
        description:
          'Text describing the delivery policy previously agreed between the marketplace and the seller.',
      }),
    description: z
      .string()
      .default('Seller A, from the B industry.')
      .meta({ description: 'String describing the seller' }),
    email: z
      .string()
      .default('seller@email.com')
      .meta({ description: 'email of the admin responsible for the seller.' }),
    exchangeReturnPolicy: z
      .string()
      .default('Describe exchange and returns policy')
      .meta({
        description:
          'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
      }),
    fulfillmentEndpoint: z
      .string()
      .default('http://{SellerName}.vtexcommercestable.com.br/api/fulfillment?&sc={TradePolicyID}')
      .meta({
        description:
          "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. \n\nFor **external sellers**, please include the URL of the seller's endpoint. External sellers have different endpoint standards. The seller must inform this endpoint to the marketplace so that the marketplace can complete the configuration process. \n\nFor **VTEX Stores**, the field format will be as follows: `https://{SellerName}.vtexcommercestable.com.br/api/fulfillment?&sc={TradePolicyID}`. \n\nThe value `SellerName` corresponds to the store name if the seller is a VTEX store. \n\nThe value `TradePolicyID` corresponds to the [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV#master-data) created by the seller in their own VTEX environment. The seller must inform this ID to the marketplace so that the marketplace can complete the configuration process. \n\nThe value `AffiliateID` corresponds to the 3-digit affiliate identification code created by the seller. The seller must inform this ID to the marketplace so that the marketplace can complete the configuration process. \n\nTo configure the [Multilevel Omnichannel Inventory](https://developers.vtex.com/vtex-rest-api/docs/multilevel-omnichannel-inventory) feature, fill in this field with the checkout endpoint following this example: `https://{{sellerAccount}}.vtexcommercestable.com.br/api/checkout?affiliateid={{affiliateId}}&sc={{salesChannel`",
      }),
    fulfillmentSellerId: z
      .string()
      .default('seller1')
      .meta({
        description:
          ' Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be nulled.',
      }),
    groups: z
      .array(GroupsSchema)
      .meta({
        description:
          'Array of groups attached to the seller. Groups are defined by key-words that group sellers into categories defined by the marketplace when adding a new seller through the [Configure Seller Account](https://developers.vtex.com/vtex-rest-api/reference/sellers#putupsertseller) endpoint. It is possible to filter sellers by group in the Seller Management page in your VTEX Admin. Know more about groups through our [Seller Management](https://help.vtex.com/en/tutorial/gerenciamento-de-sellers-beta--6eEiOISwxuAWJ8w6MtK7iv#groups) documentation.',
      })
      .exactOptional(),
    id: z
      .string()
      .default('seller123')
      .meta({
        description:
          "Seller ID assigned by the marketplace. We recommend filling it in with the seller's account name.",
      }),
    isActive: z
      .boolean()
      .default(true)
      .meta({ description: 'Whether the seller is active on the marketplace or not.' }),
    isBetterScope: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Flag used by the VTEX Checkout to simmulate shopping carts, products and shipping only in sellers with the boolean set as `true`, avoiding performance issues.',
      }),
    isVtex: z
      .boolean()
      .default(true)
      .meta({
        description: 'Flag determining whether the seller configured is a VTEX store or not.',
      }),
    name: z
      .string()
      .default('Seller Name')
      .meta({ description: "Name of the seller's store, configured in the seller's environment." }),
    password: z
      .string()
      .nullable()
      .default('integrationHubPassword')
      .meta({
        description: 'User password, if you are using a hub to integrate with the external seller.',
      }),
    salesChannel: z
      .string()
      .default('1')
      .meta({
        description:
          "Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) associated to the seller account created. If no value is specified, the system will automatically use the sales channel configured in the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) ID.",
      }),
    score: z.number().default(0).meta({ description: 'Score attributed to this seller.' }),
    securityPrivacyPolicy: z
      .string()
      .nullable()
      .default('Describe privacy and security policy')
      .meta({
        description:
          ' Text describing the security policy previously agreed between the marketplace and the seller.',
      }),
    sellerCommissionConfiguration: z.object({}),
    sellerType: z
      .int32()
      .default(1)
      .meta({
        description:
          'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
      }),
    taxCode: z
      .string()
      .default('34444')
      .meta({
        description:
          'This code is the Identity Number for the legal entity and is linked to information in its base country.',
      }),
    trustPolicy: z
      .string()
      .default('AllowEmailSharing')
      .meta({
        description:
          " the marketplace must first allow VTEX to share clients’ email addresses with the seller. To do so, it is necessary to set 'AllowEmailSharing' as the value for the TrustPolicy field",
      }),
    user: z
      .string()
      .nullable()
      .default('integrationHubUserName')
      .meta({
        description: 'Username, if you are using a hub to integrate with the external seller.',
      }),
  })
  .meta({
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
  })

export type UpsertSellerRequest = z.infer<typeof UpsertSellerRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postNotificatorSellerIdChangenotificationSkuIdInventoryHandler = defineHandler({
  param: z.object({ sellerId: z.string().default('seller123'), skuId: z.string().default('1234') }),
  query: z.object({
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
})

export const postNotificatorSellerIdChangenotificationSkuIdPriceHandler = defineHandler({
  param: z.object({ sellerId: z.string().default('seller123'), skuId: z.string().default('1234') }),
  query: z.object({
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getOfferManagerPvtOffersHandler = defineHandler({
  query: z.object({
    sort: z
      .string()
      .meta({ examples: ['availability,desc'] })
      .exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(21)
      .exactOptional(),
    fq: z
      .string()
      .meta({ examples: ['skuId:172'] })
      .exactOptional(),
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.array(
    z.object({
      BrandId: z
        .int32()
        .default(2004291)
        .meta({
          description:
            "Offer's brand ID that the product belongs to, configured in the Catalog. It should be the marketplace's brand chosen for the offer to be matched with.",
        }),
      CategoryId: z
        .int32()
        .default(1563)
        .meta({
          description:
            "Offer's Category ID that the product belongs to, configured in the Catalog. It should be the marketplace's category chosen for the offer to be matched with.",
        }),
      LastModified: z
        .string()
        .default('2021-05-06T21:37:24.262529')
        .meta({ description: 'Last date the offer was modified.' }),
      ProductId: z
        .string()
        .default('941947')
        .meta({
          description:
            "A string that identifies the seller's product. This is the ID that the marketplace will use for all references to this product.",
        }),
      ProductName: z
        .string()
        .default('Name of the Product - 123')
        .meta({ description: "Name of the offer's product." }),
      Skus: z.array(Sku2Schema).meta({ description: 'Array of SKUs in the offer.' }),
    }),
  ),
})

export const getOfferManagerPvtProductProductIdHandler = defineHandler({
  param: z.object({ productId: z.string().default('123456') }),
  query: z.object({
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getOfferManagerPvtProductProductIdSkuSkuIdHandler = defineHandler({
  param: z.object({ productId: z.string().default('123456'), skuId: z.string().default('1234') }),
  query: z.object({
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getSellerRegisterPvtSellerLeadsHandler = defineHandler({
  query: z.object({
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(15),
    isConnected: z.string().default(''),
    search: z.string().default('user email'),
    status: z.string().default('invited'),
    orderBy: z.string(),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
})

export const postSellerRegisterPvtSellerLeadsHandler = defineHandler({
  query: z.object({
    accountName: z.string().default('apiexample'),
    environment: z.string().default('vtexcommercestable'),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  json: CreateSellerLeadRequestSchema,
})

export const getSellerRegisterPvtSellerLeadsSellerLeadIdHandler = defineHandler({
  param: z.object({ sellerLeadId: z.string() }),
  query: z.object({
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
})

export const putSellerRegisterPvtSellerLeadsSellerLeadIdHandler = defineHandler({
  param: z.object({ sellerLeadId: z.string() }),
  query: z.object({
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  json: AcceptSellerLeadRequestSchema,
})

export const deleteSellerRegisterPvtSellerLeadsSellerLeadIdHandler = defineHandler({
  param: z.object({ sellerLeadId: z.string() }),
  query: z.object({
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
})

export const putSellerRegisterPvtSellerLeadsSellerLeadIdSellerHandler = defineHandler({
  param: z.object({ sellerLeadId: z.string() }),
  query: z.object({
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
    isActive: z.stringbool().default(false),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
})

export const putSellerRegisterPvtSellerLeadsSellerLeadIdStatusHandler = defineHandler({
  param: z.object({ sellerLeadId: z.string() }),
  query: z.object({
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  json: ResendSellerLeadRequestRequestSchema,
})

export const getSellerRegisterPvtSellersHandler = defineHandler({
  query: z.object({
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
    from: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    to: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(100)
      .exactOptional(),
    keyword: z.string().default('keyword').exactOptional(),
    integration: z.string().default('vtex-seller').exactOptional(),
    'group ': z.string().default('Group').exactOptional(),
    isActive: z.stringbool().default(false).exactOptional(),
    isBetterScope: z.stringbool().default(false).exactOptional(),
    isVtex: z.stringbool().default(false).exactOptional(),
    sc: z.string().default('1').exactOptional(),
    sellerType: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    sort: z.string().default('id:asc').exactOptional(),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
})

export const postSellerRegisterPvtSellersHandler = defineHandler({
  query: z.object({
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  json: UpsertSellerRequestSchema,
})

export const getSellerRegisterPvtSellersSellerIdHandler = defineHandler({
  param: z.object({ sellerId: z.string().default('seller123') }),
  query: z.object({
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
    sc: z.string().default('1').exactOptional(),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
})

export const patchSellerRegisterPvtSellersSellerIdHandler = defineHandler({
  param: z.object({ sellerId: z.string().default('seller123') }),
  query: z.object({
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  json: z
    .array(
      z.object({
        operation: z
          .string()
          .default('replace')
          .meta({
            description: 'The action being performed, which is always going to be `replace`.',
          }),
        path: z
          .string()
          .default('/field')
          .meta({
            description:
              "The path in which the value is being updated. It follows the standardized format `/{field}`, where `{field}` is the path's name.",
          }),
        value: z
          .boolean()
          .default(false)
          .meta({
            description:
              'The value that is being updated. Notice that the type will depend on the path that is being updated.',
          }),
      }),
    )
    .meta({ description: 'array of objects' }),
})

export const getSellerRegisterPvtSellersSellerIdCommissionsHandler = defineHandler({
  param: z.object({ sellerId: z.string().default('seller123') }),
  query: z.object({
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
})

export const putSellerRegisterPvtSellersSellerIdCommissionsCategoriesHandler = defineHandler({
  param: z.object({ sellerId: z.string().default('seller123') }),
  query: z.object({
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  json: z
    .array(BulkUpsertSellerCommissionsRequestSchema)
    .meta({
      description: '',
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
})

export const getSellerRegisterPvtSellersSellerIdCommissionsCategoryIdHandler = defineHandler({
  param: z.object({
    sellerId: z.string().default('seller123'),
    categoryId: z.string().default('6'),
  }),
  query: z.object({
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
})

export const putSellerRegisterPvtSellersSellerIdCommissionsCategoryIdHandler = defineHandler({
  param: z.object({
    sellerId: z.string().default('seller123'),
    categoryId: z.string().default('6'),
  }),
  query: z.object({
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  json: UpsertSellerCommissionsRequestSchema,
})

export const deleteSellerRegisterPvtSellersSellerIdCommissionsCategoryIdHandler = defineHandler({
  param: z.object({
    sellerId: z.string().default('seller123'),
    categoryId: z.string().default('6'),
  }),
  query: z.object({
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
})

export const getSellerRegisterPvtSellersSellerIdSalesChannelMappingHandler = defineHandler({
  param: z.object({ sellerId: z.string().default('seller123') }),
  query: z.object({
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
    an: z.string().default('apiexamples'),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .object({
      marketplaceSalesChannel: z
        .int()
        .default(1)
        .meta({
          description:
            "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
        })
        .exactOptional(),
      sellerChannel: z
        .string()
        .default('GCB')
        .meta({
          description:
            "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
        })
        .exactOptional(),
    })
    .meta({ examples: [[{ marketplaceSalesChannel: '1', sellerChannel: 'GCC' }]] }),
})

export const putSellerRegisterPvtSellersSellerIdSalesChannelMappingHandler = defineHandler({
  param: z.object({ sellerId: z.string().default('seller123') }),
  query: z.object({
    accountName: z.string().default('apiexamples'),
    environment: z.string().default('vtexcommercestable'),
    an: z.string().default('apiexamples'),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.array(UpsertMappingRequestSchema).meta({
    examples: [
      [
        { marketplaceSalesChannel: 1, sellerChannel: 'GCB' },
        { marketplaceSalesChannel: 2, sellerChannel: 'GCB' },
      ],
    ],
  }),
  response: z
    .object({
      marketplaceSalesChannel: z
        .int()
        .default(1)
        .meta({
          description:
            "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
        })
        .exactOptional(),
      sellerChannel: z
        .string()
        .default('GCB')
        .meta({
          description:
            "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
        })
        .exactOptional(),
    })
    .meta({ examples: [[{ marketplaceSalesChannel: '1', sellerChannel: 'GCC' }]] }),
})
