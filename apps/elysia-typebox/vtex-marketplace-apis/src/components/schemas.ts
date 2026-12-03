import { t } from 'elysia'

export const AccountableSchema = t.Object(
  {
    email: t.String({
      title: 'email',
      description: 'Email address of the person responsible for the seller.',
      default: 'email@email.com',
    }),
    name: t.String({
      title: 'name',
      description: 'Name of the person responsible for the seller.',
      default: 'Jane Smith',
    }),
    phone: t.String({
      title: 'phone',
      description: 'Phone number of the person responsible for the seller.',
      default: '1234567890',
    }),
  },
  { title: 'accountable' },
)

export const AddressSchema = t.Object(
  {
    city: t.String({
      title: 'city',
      description: "City name, from the seller's address.",
      default: 'Rio de Janeiro',
    }),
    complement: t.String({
      title: 'complement',
      description: "Seller's address complement.",
      default: 'Appartment 1234',
    }),
    neighborhood: t.String({
      title: 'The neighborhood schema',
      description: "Seller's address neighborhood.",
      default: 'VTEX quarter',
    }),
    number: t.String({
      title: 'number',
      description: "Street's number, from the seller's address.",
      default: '25',
    }),
    postalcode: t.String({
      title: 'postalCode',
      description: "Postal code from the seller's address.",
      default: '12345678',
    }),
    state: t.String({
      title: 'state',
      description: "State, from the seller's address.",
      default: 'RJ',
    }),
    street: t.String({
      title: 'street',
      description: "Street information, from the seller's address.",
      default: 'VTEX street',
    }),
  },
  { title: 'address' },
)

export const AcceptSellerLeadRequestSchema = t.Object(
  {
    accountId: t.String({
      description: "Marketplace's account ID",
      default: '5fb38ace-d95e-45ad-970d-ee97cce9fbcd',
    }),
    accountable: AccountableSchema,
    address: AddressSchema,
    document: t.String({ description: "Company's legal document code.", default: '12345671000' }),
    email: t.String({
      description: 'email of the admin responsible for the seller.',
      default: 'seller@email.com',
    }),
    hasAcceptedLegalTerms: t.Boolean({
      description:
        "Indicates if the seller has accepted the platform's legal terms and conditions.",
      default: true,
    }),
    salesChannel: t.String({
      description:
        'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
      default: '1',
    }),
    sellerAccountName: t.String({
      description: "Name of the seller's account, part of the url of their VTEX Admin.",
      default: 'seller123',
    }),
    sellerEmail: t.String({
      description: "Seller's contact email.",
      default: 'selleremail@email.com',
    }),
    sellerName: t.String({ description: "Seller's store's name.", default: 'Seller Name' }),
    sellerType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
      default: 1,
    }),
  },
  {
    example: {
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
    title: '',
  },
)

export const AvailableSalesChannelSchema = t.Object(
  {
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Sales Channel's ID.",
      default: 1,
    }),
    isSelected: t.Boolean({
      description:
        'Flag defining if the sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) is selected or not.',
      default: true,
    }),
    name: t.String({ description: 'Name of the Sales Channel.', default: 'Main Store' }),
  },
  {
    example: { id: 1, isSelected: true, name: 'Loja Principal' },
    title: 'Available Sales Channel',
  },
)

export const BulkUpsertSellerCommissionsRequestSchema = t.Object(
  {
    categoryFullPath: t.Union([
      t.String({
        description:
          "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
        default: 'Appliances/Oven',
      }),
      t.Null(),
    ]),
    categoryId: t.String({
      description:
        "Marketplace's Category ID that the product belongs to, configured in the Catalog.",
      default: '6',
    }),
    freightCommissionPercentage: t.Number({
      description: 'Percentage of the comission applied to the freight in decimals.',
      default: 2.43,
    }),
    productCommissionPercentage: t.Number({
      description: 'Percentage of the comission applied to the product in decimals.',
      default: 9.85,
    }),
  },
  {
    example: {
      categoryFullPath: null,
      categoryId: '6',
      freightCommissionPercentage: 2.43,
      productCommissionPercentage: 9.85,
    },
    title: '',
  },
)

export const CreateSellerLeadRequestSchema = t.Object(
  {
    accountId: t.String({
      description: "Marketplace's account ID",
      default: '5fb38ace-d95e-45ad-970d-ee97cce9fbcd',
    }),
    accountable: AccountableSchema,
    address: AddressSchema,
    document: t.String({ description: "Company's legal document code.", default: '12345671000' }),
    email: t.String({ default: 'email@email.com' }),
    hasAcceptedLegalTerms: t.Boolean({
      description:
        "Indicates if the seller has accepted the platform's legal terms and conditions.",
      default: true,
    }),
    salesChannel: t.String({
      description:
        'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
      default: '1',
    }),
    sellerAccountName: t.String({
      description: "Name of the seller's account, part of the url of their VTEX Admin.",
      default: 'seller123',
    }),
    sellerEmail: t.String({
      description: "Seller's contact email;",
      default: 'selleremail@email.com',
    }),
    sellerName: t.String({ description: "Seller's store's name.", default: 'Seller Name' }),
    sellerType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
      default: 1,
    }),
  },
  { title: '' },
)

export const GroupsSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description: "Group's unique identifier code.",
        default: '8d845239bf1448dc8bc3ed3121837511',
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'Name of the tag chosen to identify the group.',
        default: 'franchise Accounts',
      }),
    ),
  },
  {
    example: {
      groups: [
        { id: '8d845239bf1448dc8bc3ed3121837511', name: 'long tail' },
        { id: 'b9bcd348ab9c4cec8285ff9485c27a72', name: 'franchise accounts' },
      ],
    },
    title: 'groups',
    description:
      'Array of groups attached to the seller. Groups are defined by key-words that group sellers into categories defined by the marketplace when adding a new seller through the [Configure Seller Account](https://developers.vtex.com/vtex-rest-api/reference/sellers#putupsertseller) endpoint. It is possible to filter sellers by group in the Seller Management page in your VTEX Admin. Know more about groups through our [Seller Management](https://help.vtex.com/en/tutorial/gerenciamento-de-sellers-beta--6eEiOISwxuAWJ8w6MtK7iv#groups) documentation.',
  },
)

export const MainImageSchema = t.Object(
  {
    ImageId: t.String({ description: "Code identifying the image's file.", default: '53878805' }),
    ImageLabel: t.Union([
      t.String({ description: "Image's label.", default: 'Image 1' }),
      t.Null(),
    ]),
    ImagePath: t.String({
      description: "Path for the image's file.",
      default: '~/archives/ids/155411-#width#-#height#/Webp.net-resizeimage.jpg',
    }),
    ImageTag: t.String({
      description: 'HTML tag for the selected image.',
      default:
        '<img src="~/archives/ids/155411-#width#-#height#/Webp.net-resizeimage.jpg" width="#width#" height="#height#" alt="Image name and description" id="" />',
    }),
    ImageText: t.String({
      description: 'Alt text for the image.',
      default: 'Image name and description',
    }),
    IsMain: t.Boolean({ description: 'Whether the image is the main one or not.', default: true }),
    IsZoomSize: t.Boolean({ description: 'If zoom can be applied to the image.', default: true }),
    LastModified: t.String({
      description: 'Date of the last changed made to the offer.',
      default: '2021-05-06T21:37:24.262529',
    }),
  },
  {
    example: {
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
    title: 'MainImage',
  },
)

export const OffersPerSalesChannelSchema = t.Object(
  {
    AvailableQuantity: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Available SKU stock quantity',
      default: 30,
    }),
    ListPrice: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "SKU's suggested selling price",
      default: 1200,
    }),
    Price: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "SKU's price.",
      default: 1300,
    }),
    PriceWithoutDiscount: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "SKU's price without discount applied.",
      default: 1400,
    }),
    SaleChannel: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) of the SKU.',
      default: 1,
    }),
  },
  {
    example: {
      AvailableQuantity: 0,
      ListPrice: 0,
      Price: 0,
      PriceWithoutDiscount: 0,
      SaleChannel: 1,
    },
    title: 'OffersPerSalesChannel',
  },
)

export const OfferSchema = t.Object(
  {
    AvailableSalesChannels: t.Union([
      t.String({
        description:
          'The sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) ID in which the SKU is available.',
        default: '1',
      }),
      t.Null(),
    ]),
    OffersPerSalesChannel: t.Array(OffersPerSalesChannelSchema, { description: '' }),
    SellerId: t.String({
      description:
        'ID of the seller in the marketplace. This ID must be created by the marketplace.',
      default: '1',
    }),
    SellerSkuId: t.String({
      description:
        'A string that identifies the SKU in the seller. This is the ID that the marketplace will use for future references to this SKU, such as price and inventory notifications.',
      default: '1070268',
    }),
  },
  {
    example: {
      AvailableSalesChannels: null,
      OffersPerSalesChannel: [
        { AvailableQuantity: 0, ListPrice: 0, Price: 0, PriceWithoutDiscount: 0, SaleChannel: 1 },
      ],
      SellerId: '1',
      SellerSkuId: '1070268',
    },
    title: 'Offer',
  },
)

export const ResendSellerLeadRequestRequestSchema = t.Object(
  {
    status: t.String({
      description: "Seller Lead's status. Includes `accepted`, `connected` or `invited`.",
      default: 'accepted',
    }),
  },
  { example: { status: 'accepted' }, title: '' },
)

export const SellerCommissionConfigurationSchema = t.Object(
  {
    categoriesCommissionConfiguration: t.Array(t.String(), {
      description: 'Array with percentage of the comission applied to categories in decimals.',
      default: [],
    }),
    freightCommissionPercentage: t.Number({
      description: 'Percentage of the comission applied to the freight in decimals.',
      default: 2.43,
    }),
    productCommissionPercentage: t.Number({
      description: 'Percentage of the comission applied to the product in decimals.',
      default: 9.85,
    }),
  },
  {
    example: {
      categoriesCommissionConfiguration: [],
      freightCommissionPercentage: 4,
      productCommissionPercentage: 3,
    },
    title: 'Seller Commission Configuration',
  },
)

export const Sku2Schema = t.Object(
  {
    EanId: t.Union([
      t.String({ description: "EAN's unique identifier number", default: '768655' }),
      t.Null(),
    ]),
    IsActive: t.Boolean({
      description: 'Whether the SKU is active in the sales channel (true), or not (false).',
      default: true,
    }),
    MainImage: t.Object({}, { description: "Main image's information." }),
    Name: t.String({ description: 'Summarized name of the SKU', default: 'Color: Black' }),
    NameComplete: t.String({
      description: 'Complete name of the SKU',
      default: 'Name of the Product - 123 Color: Black',
    }),
    Offers: t.Array(OfferSchema, { description: 'Array with offers' }),
    RefId: t.Union([t.String({ description: "SKU's Reference ID", default: '1234' }), t.Null()]),
    SkuId: t.String({ description: "SKU's unique identifier number", default: '1070268' }),
  },
  {
    example: {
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
    title: 'Sku',
  },
)

export const UpsertMappingRequestSchema = t.Object(
  {
    marketplaceSalesChannel: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
      default: 1,
    }),
    sellerChannel: t.String({
      description:
        "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
      default: 'GCB',
    }),
  },
  { example: { marketplaceSalesChannel: 1, sellerChannel: 'GCB' }, title: 'UpsertMappingRequest' },
)

export const UpsertSellerCommissionsRequestSchema = t.Object(
  {
    categoryFullPath: t.Union([
      t.String({
        description:
          "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
        default: 'Appliances/Oven',
      }),
      t.Null(),
    ]),
    categoryId: t.String({
      description:
        "Marketplace's Category ID that the product belongs to, configured in the Catalog.",
      default: '6',
    }),
    freightCommissionPercentage: t.Number({
      description: 'Percentage of the comission applied to the freight in decimals.',
      default: 2.43,
    }),
    productCommissionPercentage: t.Number({
      description: 'Percentage of the comission applied to the product in decimals.',
      default: 9.85,
    }),
  },
  {
    example: {
      categoryFullPath: null,
      categoryId: '6',
      freightCommissionPercentage: 2.43,
      productCommissionPercentage: 9.85,
    },
    title: '',
  },
)

export const UpsertSellerRequestSchema = t.Object(
  {
    CSCIdentification: t.String({
      description: 'SKU Seller Identification',
      default: 'cscidentification 123',
    }),
    account: t.String({ description: "Seller's account name", default: 'partner01' }),
    allowHybridPayments: t.Boolean({
      description:
        'Flag that allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
      default: false,
    }),
    availableSalesChannels: t.Array(AvailableSalesChannelSchema, {
      description:
        'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) available.',
      default: [],
    }),
    catalogSystemEndpoint: t.String({
      title: 'Catalog System Endpoint schema',
      description:
        "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `https://{sellerName}.vtexcommercestable.com.br/api/catalog_system/.`",
      default: 'https://pedrostore.vtexcommercestable.com.br/api/catalog_system/',
    }),
    channel: t.String({ description: "Channel's name.", default: 'channel name' }),
    deliveryPolicy: t.String({
      description:
        'Text describing the delivery policy previously agreed between the marketplace and the seller.',
      default: 'Describe delivery policy',
    }),
    description: t.String({
      description: 'String describing the seller',
      default: 'Seller A, from the B industry.',
    }),
    email: t.String({
      description: 'email of the admin responsible for the seller.',
      default: 'seller@email.com',
    }),
    exchangeReturnPolicy: t.String({
      description:
        'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
      default: 'Describe exchange and returns policy',
    }),
    fulfillmentEndpoint: t.String({
      description:
        "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. \n\nFor **external sellers**, please include the URL of the seller's endpoint. External sellers have different endpoint standards. The seller must inform this endpoint to the marketplace so that the marketplace can complete the configuration process. \n\nFor **VTEX Stores**, the field format will be as follows: `https://{SellerName}.vtexcommercestable.com.br/api/fulfillment?&sc={TradePolicyID}`. \n\nThe value `SellerName` corresponds to the store name if the seller is a VTEX store. \n\nThe value `TradePolicyID` corresponds to the [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV#master-data) created by the seller in their own VTEX environment. The seller must inform this ID to the marketplace so that the marketplace can complete the configuration process. \n\nThe value `AffiliateID` corresponds to the 3-digit affiliate identification code created by the seller. The seller must inform this ID to the marketplace so that the marketplace can complete the configuration process. \n\nTo configure the [Multilevel Omnichannel Inventory](https://developers.vtex.com/vtex-rest-api/docs/multilevel-omnichannel-inventory) feature, fill in this field with the checkout endpoint following this example: `https://{{sellerAccount}}.vtexcommercestable.com.br/api/checkout?affiliateid={{affiliateId}}&sc={{salesChannel`",
      default: 'http://{SellerName}.vtexcommercestable.com.br/api/fulfillment?&sc={TradePolicyID}',
    }),
    fulfillmentSellerId: t.String({
      description:
        ' Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be nulled.',
      default: 'seller1',
    }),
    groups: t.Optional(
      t.Array(GroupsSchema, {
        description:
          'Array of groups attached to the seller. Groups are defined by key-words that group sellers into categories defined by the marketplace when adding a new seller through the [Configure Seller Account](https://developers.vtex.com/vtex-rest-api/reference/sellers#putupsertseller) endpoint. It is possible to filter sellers by group in the Seller Management page in your VTEX Admin. Know more about groups through our [Seller Management](https://help.vtex.com/en/tutorial/gerenciamento-de-sellers-beta--6eEiOISwxuAWJ8w6MtK7iv#groups) documentation.',
      }),
    ),
    id: t.String({
      description:
        "Seller ID assigned by the marketplace. We recommend filling it in with the seller's account name.",
      default: 'seller123',
    }),
    isActive: t.Boolean({
      description: 'Whether the seller is active on the marketplace or not.',
      default: true,
    }),
    isBetterScope: t.Boolean({
      description:
        'Flag used by the VTEX Checkout to simmulate shopping carts, products and shipping only in sellers with the boolean set as `true`, avoiding performance issues.',
      default: true,
    }),
    isVtex: t.Boolean({
      description: 'Flag determining whether the seller configured is a VTEX store or not.',
      default: true,
    }),
    name: t.String({
      description: "Name of the seller's store, configured in the seller's environment.",
      default: 'Seller Name',
    }),
    password: t.Union([
      t.String({
        title: 'password',
        description: 'User password, if you are using a hub to integrate with the external seller.',
        default: 'integrationHubPassword',
      }),
      t.Null(),
    ]),
    salesChannel: t.String({
      description:
        "Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) associated to the seller account created. If no value is specified, the system will automatically use the sales channel configured in the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) ID.",
      default: '1',
    }),
    score: t.Number({
      title: 'Score',
      description: 'Score attributed to this seller.',
      default: 0,
    }),
    securityPrivacyPolicy: t.Union([
      t.String({
        description:
          ' Text describing the security policy previously agreed between the marketplace and the seller.',
        default: 'Describe privacy and security policy',
      }),
      t.Null(),
    ]),
    sellerCommissionConfiguration: t.Object({}),
    sellerType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
      default: 1,
    }),
    taxCode: t.String({
      description:
        'This code is the Identity Number for the legal entity and is linked to information in its base country.',
      default: '34444',
    }),
    trustPolicy: t.String({
      title: 'Trust Policy',
      description:
        " the marketplace must first allow VTEX to share clients’ email addresses with the seller. To do so, it is necessary to set 'AllowEmailSharing' as the value for the TrustPolicy field",
      default: 'AllowEmailSharing',
    }),
    user: t.Union([
      t.String({
        title: 'user',
        description: 'Username, if you are using a hub to integrate with the external seller.',
        default: 'integrationHubUserName',
      }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Configure Seller Account',
  },
)
