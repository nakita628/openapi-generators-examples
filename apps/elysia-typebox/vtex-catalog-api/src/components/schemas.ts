import { t } from 'elysia'

export const AlternateIdsSchema = t.Object(
  {
    Ean: t.Optional(t.String({ description: 'SKU EAN.' })),
    RefId: t.Optional(t.String({ description: 'SKU Reference ID.' })),
  },
  {
    example: { Ean: '8781', RefId: '878181' },
    title: 'AlternateIds',
    description: 'Array with alternate SKU IDs, such as EAN and RefId.',
  },
)

export const FieldSchema = t.Object(
  {
    DomainValues: t.Union([t.String({ description: 'Allowed key values.' }), t.Null()]),
    FieldName: t.String({ description: 'Attachment field name.' }),
    MaxCaracters: t.String({
      description: 'Maximum number of characters accepted in the attachment field.',
    }),
  },
  {
    example: { DomainValues: 'Adalberto,Pedro,João', FieldName: 'nome', MaxCaracters: '20' },
    title: 'Field',
  },
)

export const AttachmentSchema = t.Object(
  {
    Fields: t.Array(FieldSchema, { description: 'Array containing Attachment fields.' }),
    Id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Attachment ID.',
    }),
    IsActive: t.Boolean({ description: 'Defines if the Attachment is active or not.' }),
    IsRequired: t.Boolean({ description: 'Defines if the Attachment is required or not.' }),
    Keys: t.Array(t.String(), { description: 'Attachment Keys.' }),
    Name: t.String({ description: 'Attachment Name.' }),
  },
  {
    example: {
      Fields: [
        { DomainValues: 'Adalberto,Pedro,João', FieldName: 'nome', MaxCaracters: '20' },
        { DomainValues: null, FieldName: 'foto', MaxCaracters: '40' },
      ],
      Id: 3,
      IsActive: true,
      IsRequired: false,
      Keys: ['nome;20', 'foto;40'],
      Name: 'Mensagem',
    },
    title: 'Attachment',
    description: 'Object containing information about SKU attachments.',
  },
)

export const AttachmentRequestSchema = t.Object(
  {
    Domains: t.Array(
      t.Object(
        {
          DomainValues: t.Optional(
            t.String({
              example: '7,9,10',
              title: 'DomainValues',
              description: 'Allowed key values.',
            }),
          ),
          FieldName: t.Optional(
            t.String({
              example: 'Number',
              title: 'FieldName',
              description: 'Attachment key name.',
            }),
          ),
          MaxCaracters: t.Optional(
            t.String({
              example: '1',
              title: 'MaxCaracters',
              description: 'Maximum number of characters in the attachment key.',
            }),
          ),
        },
        { title: '' },
      ),
      { title: 'Domains', description: 'List of characteristics related to the attachment.' },
    ),
    IsActive: t.Boolean({
      example: false,
      title: 'IsActive',
      description: 'Defines if the attachment is active or not.',
    }),
    IsRequired: t.Boolean({
      example: false,
      title: 'IsRequired',
      description: 'Defines if the attachment is required or not.',
    }),
    Name: t.String({
      example: 'Shirt customization',
      title: 'Name',
      description: 'Attachment Name.',
    }),
  },
  {
    example: {
      Domains: [
        {
          DomainValues: '[1-2]#9[1-1][1]basic;#11[0-1][1]basic',
          FieldName: 'Sauce',
          MaxCaracters: '',
        },
        {
          DomainValues:
            '[0-10]#8[0-3][0]medium;#9[0-3][0]medium;#10[0-3][0]medium;#11[0-3][0]medium;#36[0-3][0]medium;#37[0-3][0]medium;#38[0-3][0]medium',
          FieldName: 'Toppings',
          MaxCaracters: '',
        },
      ],
      IsActive: true,
      IsRequired: true,
      Name: 'Ingredients',
    },
    title: '',
  },
)

export const AttachmentResponseSchema = t.Object(
  {
    Domains: t.Array(
      t.Object(
        {
          DomainValues: t.Optional(
            t.String({
              example: '7,9,10',
              title: 'DomainValues',
              description: 'Allowed key values.',
            }),
          ),
          FieldName: t.Optional(
            t.String({
              example: 'Number',
              title: 'FieldName',
              description: 'Attachment key name.',
            }),
          ),
          MaxCaracters: t.Optional(
            t.String({
              example: '1',
              title: 'MaxCaracters',
              description: 'Maximum number of characters in the attachment key.',
            }),
          ),
        },
        { title: '' },
      ),
      { title: 'Domains', description: 'List of characteristics related to the attachment.' },
    ),
    Id: t.Integer({
      maximum: 9007199254740991,
      example: 8,
      title: 'Id',
      description: 'Attachment ID.',
    }),
    IsActive: t.Boolean({
      example: false,
      title: 'IsActive',
      description: 'Defines if the attachment is active or not.',
    }),
    IsRequired: t.Boolean({
      example: false,
      title: 'IsRequired',
      description: 'Defines if the attachment is required or not.',
    }),
    Name: t.String({
      example: 'Shirt customization',
      title: 'Name',
      description: 'Attachment Name.',
    }),
  },
  {
    example: {
      Domains: [
        {
          DomainValues: '[1-2]#9[1-1][1]basic;#11[0-1][1]basic',
          FieldName: 'Sauce',
          MaxCaracters: '',
        },
        {
          DomainValues:
            '[0-10]#8[0-3][0]medium;#9[0-3][0]medium;#10[0-3][0]medium;#11[0-3][0]medium;#36[0-3][0]medium;#37[0-3][0]medium;#38[0-3][0]medium',
          FieldName: 'Toppings',
          MaxCaracters: '',
        },
      ],
      Id: 8,
      IsActive: true,
      IsRequired: true,
      Name: 'Ingredients',
    },
    title: '',
  },
)

export const BrandCreateUpdateSchema = t.Object(
  {
    Active: t.Optional(
      t.Boolean({
        example: true,
        title: 'Active',
        description: 'Defines if the brand is active (`true`) or not (`false`).',
      }),
    ),
    AdWordsRemarketingCode: t.Optional(
      t.String({
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      }),
    ),
    Id: t.Integer({
      maximum: 9007199254740991,
      example: 2000003,
      description: "Brand's unique numerical identifier.",
    }),
    Keywords: t.Optional(
      t.String({
        example: 'adidas',
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - Alternative search terms that will lead to the specific brand. The user can find the desired brand even when misspelling it. Used especially when words are of foreign origin and have a distinct spelling that is transcribed into a generic one, or when small spelling mistakes occur.\r\n',
      }),
    ),
    LinkId: t.Optional(
      t.Union([
        t.String({
          example: 'adidas-sports',
          title: 'LinkID',
          description: 'Brand page slug. Only lowercase letters and hyphens (`-`) are allowed.',
        }),
        t.Null(),
      ]),
    ),
    LomadeeCampaignCode: t.Optional(
      t.String({
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      }),
    ),
    MenuHome: t.Optional(
      t.Boolean({
        example: true,
        title: 'MenuHome',
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - Defines if the Brand appears in the Department Menu control (`<vtex.cmc:departmentNavigator/>`).\r\n',
      }),
    ),
    Name: t.String({ example: 'Adidas', description: 'Brand name.' }),
    Score: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 10,
          description:
            'Store Framework - Deprecated\r\nLegacy CMS Portal - Value used to set the priority on the search result page.\r\n',
        }),
        t.Null(),
      ]),
    ),
    SiteTitle: t.Optional(
      t.String({
        example: 'Adidas',
        title: 'SiteTitle',
        description: 'Meta Title for the Brand page.',
      }),
    ),
    Text: t.Optional(
      t.String({
        example: 'Adidas',
        title: 'Text',
        description:
          'Meta Description for the Brand page. A brief description of the brand, displayed by search engines. Since search engines can only display less than 150 characters, we recommend not exceeding this character limit when creating the description.',
      }),
    ),
  },
  {
    example: {
      Active: true,
      AdWordsRemarketingCode: '',
      Id: 2000013,
      Keywords: 'orma',
      LinkId: null,
      LomadeeCampaignCode: '',
      MenuHome: true,
      Name: 'Orma Carbono2',
      Score: null,
      SiteTitle: 'Orma Carbon2',
      Text: 'Orma Carbon2',
    },
    description: 'Object containing Brand information.',
  },
)

export const BrandGetSchema = t.Object(
  {
    id: t.Integer({
      maximum: 9007199254740991,
      description: "Brand's unique numerical identifier.",
    }),
    imageUrl: t.Union([t.String({ description: "URL of the brand's image." }), t.Null()]),
    isActive: t.Boolean({
      description: 'Defines if the brand is active (`true`) or not (`false`).',
    }),
    metaTagDescription: t.String({
      description:
        'Meta Description for the Brand page. A brief description of the brand, displayed by search engines. Since search engines can only display less than 150 characters, we recommend not exceeding this character limit when creating the description.',
    }),
    name: t.String({ description: 'Brand name.' }),
    title: t.String({ description: 'Meta Title for the Brand page.' }),
  },
  { description: 'Object containing Brand information.' },
)

export const CategorySchema = t.Object(
  {
    ActiveStoreFrontLink: t.Boolean({
      description:
        'Defines if the Category has an active link on the website (`true`) or not (`false`).',
    }),
    AdWordsRemarketingCode: t.String({
      description: 'This is a legacy field. Do not take this information into consideration.',
      deprecated: true,
    }),
    Description: t.String({ description: 'Describes details about the category.' }),
    FatherCategoryId: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'ID of the father category, apply in case of category and subcategory.',
      }),
      t.Null(),
    ]),
    GlobalCategoryId: t.Integer({
      maximum: 9007199254740991,
      description: 'Google Global Category ID.',
    }),
    HasChildren: t.Boolean({
      description: 'Defines if the category has child categories (`true`) or not (`false`).',
    }),
    Id: t.Integer({ maximum: 9007199254740991, description: 'Category ID.' }),
    IsActive: t.Boolean({
      description: 'Shows if the category is active (`true`) or not (`false`).',
    }),
    Keywords: t.String({ description: 'Substitutes words for the category.' }),
    LinkId: t.Union([t.String({ description: 'Text Link.' }), t.Null()]),
    LomadeeCampaignCode: t.String({
      description: 'This is a legacy field. Do not take this information into consideration.',
      deprecated: true,
    }),
    Name: t.String({ description: 'Category name.' }),
    Score: t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Score for search ordination.' }),
      t.Null(),
    ]),
    ShowBrandFilter: t.Boolean({
      description: 'Defines if the category has brand filter (`true`) or not (`false`).',
    }),
    ShowInStoreFront: t.Boolean({
      description:
        'Defines if the category is shown on side and upper menu (`true`) or not (`false`).',
    }),
    StockKeepingUnitSelectionMode: t.String({
      description: 'Defines how the SKU will be exhibited.',
    }),
    Title: t.String({ description: 'Category page title.' }),
  },
  {
    example: {
      ActiveStoreFrontLink: true,
      AdWordsRemarketingCode: '',
      Description:
        'Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.',
      FatherCategoryId: null,
      GlobalCategoryId: 3367,
      HasChildren: true,
      Id: 1,
      IsActive: true,
      Keywords: 'Kitchen, Laundry, Appliances',
      LinkId: 'Alimentacao',
      LomadeeCampaignCode: '',
      Name: 'Home Appliances',
      Score: null,
      ShowBrandFilter: true,
      ShowInStoreFront: true,
      StockKeepingUnitSelectionMode: 'LIST',
      Title: 'Home Appliances',
    },
    title: 'Category',
  },
)

export const CategorySpecificationSchema = t.Array(
  t.Object(
    {
      CategoryId: t.Optional(
        t.Integer({ maximum: 9007199254740991, example: 1, description: 'Category ID.' }),
      ),
      FieldId: t.Optional(
        t.Integer({ maximum: 9007199254740991, example: 1, description: 'Specification ID.' }),
      ),
      IsActive: t.Optional(
        t.Boolean({ example: true, description: 'Defines if the specification is active.' }),
      ),
      IsStockKeepingUnit: t.Optional(
        t.Boolean({ example: true, description: 'Defines if it is an SKU specification.' }),
      ),
      Name: t.Optional(t.String({ example: 'Composition', description: 'Specification name.' })),
    },
    { description: 'Object containing Specification information.' },
  ),
  {
    example: [
      {
        CategoryId: 1,
        FieldId: 33,
        IsActive: true,
        IsStockKeepingUnit: false,
        Name: 'Specification A',
      },
      {
        CategoryId: 1,
        FieldId: 34,
        IsActive: true,
        IsStockKeepingUnit: false,
        Name: 'Specification B',
      },
      {
        CategoryId: 1,
        FieldId: 35,
        IsActive: false,
        IsStockKeepingUnit: false,
        Name: 'Specification C',
      },
    ],
    title: 'Category Specification',
    description: 'Array of objects.',
  },
)

export const CreateCategoryRequestSchema = t.Object(
  {
    ActiveStoreFrontLink: t.Boolean({
      example: true,
      title: 'ActiveStoreFrontLink',
      description: 'If true, the Category link becomes active in store.',
    }),
    AdWordsRemarketingCode: t.Union([
      t.String({
        example: 'Sale',
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      }),
      t.Null(),
    ]),
    Description: t.String({
      example:
        'Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.',
      title: 'Description',
      description: 'Text used in meta description tag for Category page.',
    }),
    FatherCategoryId: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        title: 'FatherCategoryId',
        description: 'ID of the parent category, apply in case of category and subcategory.',
      }),
      t.Null(),
    ]),
    GlobalCategoryId: t.Integer({
      maximum: 9007199254740991,
      example: 222,
      title: 'GlobalCategoryId',
      description: 'Google Global Category ID.',
    }),
    Id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'Id',
        description:
          'Category unique identifier. If not informed, it will be automatically generated by VTEX.',
      }),
    ),
    IsActive: t.Boolean({
      example: true,
      title: 'IsActive',
      description: 'If true, the Category page becomes available in store.',
    }),
    Keywords: t.String({
      example: 'Kitchen, Laundry, Appliances',
      title: 'Keywords',
      description: 'Substitute words for the Category.',
    }),
    LomadeeCampaignCode: t.Union([
      t.String({
        example: 'Sale',
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      }),
      t.Null(),
    ]),
    Name: t.String({ example: 'Home Appliances', title: 'Name', description: 'Category name.' }),
    Score: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        title: 'Score',
        description: 'Score for search sorting order.',
      }),
      t.Null(),
    ]),
    ShowBrandFilter: t.Boolean({
      example: true,
      title: 'ShowBrandFilter',
      description: 'If true, the Category page displays a Brand filter.',
    }),
    ShowInStoreFront: t.Boolean({
      example: true,
      title: 'ShowInStoreFront',
      description: 'If true, the Category is shown in the top and side menu.',
    }),
    StockKeepingUnitSelectionMode: t.String({
      example: 'SPECIFICATION',
      title: 'StockKeepingUnitSelectionMode',
      description: 'Defines how the SKU will be exhibited',
    }),
    Title: t.String({
      example: 'Home Appliances',
      title: 'Title',
      description: 'Text used in title tag for Category page.',
    }),
  },
  {
    example: {
      ActiveStoreFrontLink: true,
      AdWordsRemarketingCode: null,
      Description:
        'Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.',
      FatherCategoryId: null,
      GlobalCategoryId: 800,
      IsActive: true,
      Keywords: 'Kitchen, Laundry, Appliances',
      LomadeeCampaignCode: null,
      Name: 'Home Appliances',
      Score: null,
      ShowBrandFilter: true,
      ShowInStoreFront: true,
      StockKeepingUnitSelectionMode: 'SPECIFICATION',
      Title: 'Home Appliances',
    },
  },
)

export const CreateSellerRequestSchema = t.Object(
  {
    ArchiveId: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Seller archive ID.',
    }),
    CNPJ: t.String({ example: '12035072751', description: 'Company registration number.' }),
    CSCIdentification: t.String({ example: 'pedrostore', description: 'CSC identification.' }),
    CatalogSystemEndpoint: t.String({
      example: 'http://pedrostore.vtexcommercestable.com.br/api/catalog_system/',
      description:
        "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
    }),
    CategoryCommissionPercentage: t.Optional(
      t.String({
        example: '[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]',
        description:
          'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
      }),
    ),
    DeliveryPolicy: t.String({
      example: 'Delivery policy text',
      description:
        'Text describing the delivery policy previously agreed between the marketplace and the seller.',
    }),
    Description: t.String({
      example: 'Brief description',
      description:
        'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
    }),
    Email: t.String({
      example: 'breno@breno.com',
      description: 'Email of the admin responsible for the seller.',
    }),
    ExchangeReturnPolicy: t.String({
      example: 'Exchange return policy text',
      description:
        'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
    }),
    FreightCommissionPercentage: t.Number({
      example: 0,
      description:
        'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
    }),
    FulfillmentEndpoint: t.String({
      example: 'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
      description:
        "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
    }),
    FulfillmentSellerId: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
    }),
    IsActive: t.Boolean({
      example: true,
      description: 'If the selle is active (`true`) or not (`false`).',
    }),
    IsBetterScope: t.Boolean({
      example: false,
      description:
        'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
    }),
    MerchantName: t.Optional(
      t.String({
        example: 'pedrostore',
        description:
          'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-payment--6k5JidhYRUxileNolY2VLx) article to know more.',
      }),
    ),
    Name: t.String({
      example: 'My pedrostore',
      description:
        "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
    }),
    Password: t.String({ example: 'passoword', description: 'Seller password.' }),
    ProductCommissionPercentage: t.Number({
      example: 0,
      description:
        'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
    }),
    SecutityPrivacyPolicy: t.String({
      example: 'Secutity privacy policy text',
      description:
        'Text describing the security policy previously agreed between the marketplace and the seller.',
    }),
    SellerId: t.String({
      example: 'pedrostore',
      description:
        "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
    }),
    SellerType: t.Integer({ maximum: 9007199254740991, example: 1, description: 'Seller type.' }),
    TrustPolicy: t.Optional(
      t.String({
        example: 'Default',
        description:
          "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
      }),
    ),
    UrlLogo: t.String({ example: '/myseller', description: 'Seller URL logo.' }),
    UseHybridPaymentOptions: t.Boolean({
      example: false,
      description:
        'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
    }),
    UserName: t.String({ example: 'myseller', description: 'Seller username.' }),
  },
  { title: '' },
)

export const DimensionSchema = t.Object(
  {
    cubicweight: t.Number({ description: 'SKU Cubic Weight.' }),
    height: t.Number({ description: 'SKU Height.' }),
    length: t.Number({ description: 'SKU Length.' }),
    weight: t.Number({ description: 'SKU Weight.' }),
    width: t.Number({ description: 'SKU Width.' }),
  },
  {
    example: { cubicweight: 81.6833, height: 65, length: 58, weight: 10000, width: 130 },
    title: 'Dimension',
    description: 'Object containing the SKU dimensions to be used on the shipping calculation.',
  },
)

export const GetCategoryTreeChildSchema = t.Object(
  {
    MetaTagDescription: t.String({
      example: 'New and used dolls for sale.',
      description: 'Category page Meta tag description.',
    }),
    Title: t.String({ example: 'Dolls', description: 'Category page title.' }),
    children: t.Array(t.Unknown(), {
      description: "Array with information about the category's children.",
    }),
    hasChildren: t.Boolean({
      example: true,
      description: 'If the category has a category child (`true`) or not (`false`).',
    }),
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description: 'Category ID.',
    }),
    name: t.String({ example: 'Dolls', description: 'Category name.' }),
    url: t.String({
      example: 'https://lojadobreno.vtexcommercestable.com.br/dolls',
      description: 'Category URL.',
    }),
  },
  {
    example: {
      MetaTagDescription: 'Video games.',
      Title: 'Games',
      children: [
        {
          children: [],
          hasChildren: false,
          id: 79,
          name: 'Consoles',
          url: 'https://ambienteqa.vtexcommercestable.com.br/games/xbox-360/consoles',
        },
        {
          children: [],
          hasChildren: false,
          id: 126,
          name: 'Acessorio',
          url: 'https://ambienteqa.vtexcommercestable.com.br/games/xbox-360/acessorio',
        },
      ],
      hasChildren: false,
      id: 78,
      name: 'Xbox 360',
      url: 'https://ambienteqa.vtexcommercestable.com.br/games/xbox-360',
    },
    title: 'GetCategoryTreeChild',
  },
)

export const GetCategoryTreeSchema = t.Object(
  {
    MetaTagDescription: t.String({
      example: 'New and used toys for sale.',
      description: 'Category page Meta tag description.',
    }),
    Title: t.String({ example: 'Toys', description: 'Category page title.' }),
    children: t.Array(GetCategoryTreeChildSchema, {
      description: "Array with information about the category's children.",
    }),
    hasChildren: t.Boolean({
      example: true,
      description: 'If the category has a category child (`true`) or not (`false`).',
    }),
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description: 'Category ID.',
    }),
    name: t.String({ example: 'Toys', description: 'Category name.' }),
    url: t.String({
      example: 'https://lojadobreno.vtexcommercestable.com.br/toys',
      description: 'Category URL.',
    }),
  },
  {
    example: {
      MetaTagDescription: '',
      Title: 'Alimentação para Gatos',
      children: [
        {
          MetaTagDescription: '',
          Title: 'Bebedouro para Gatos',
          children: [],
          hasChildren: false,
          id: 6,
          name: 'Bebedouro',
          url: 'https://lojadobreno.vtexcommercestable.com.br/alimentacao/bebedouro',
        },
        {
          MetaTagDescription: '',
          Title: 'Comedouro para Gatos',
          children: [],
          hasChildren: false,
          id: 7,
          name: 'Comedouro',
          url: 'https://lojadobreno.vtexcommercestable.com.br/alimentacao/comedouro',
        },
        {
          MetaTagDescription: '',
          Title: 'Biscoitos para Gatos',
          children: [],
          hasChildren: false,
          id: 8,
          name: 'Biscoitos',
          url: 'https://lojadobreno.vtexcommercestable.com.br/alimentacao/biscoitos',
        },
        {
          MetaTagDescription: '',
          Title: 'Petiscos para Gatos',
          children: [],
          hasChildren: false,
          id: 9,
          name: 'Petiscos',
          url: 'https://lojadobreno.vtexcommercestable.com.br/alimentacao/petiscos',
        },
        {
          MetaTagDescription: '',
          Title: 'Ração Seca para Gatos',
          children: [],
          hasChildren: false,
          id: 10,
          name: 'Ração Seca',
          url: 'https://lojadobreno.vtexcommercestable.com.br/alimentacao/racao-seca',
        },
        {
          MetaTagDescription: '',
          Title: 'Ração Úmida para Gatos',
          children: [],
          hasChildren: false,
          id: 11,
          name: 'Ração Úmida',
          url: 'https://lojadobreno.vtexcommercestable.com.br/alimentacao/racao-umida',
        },
      ],
      hasChildren: true,
      id: 1,
      name: 'Alimentação',
      url: 'https://lojadobreno.vtexcommercestable.com.br/alimentacao',
    },
    title: 'GetCategoryTree',
  },
)

export const ImageSchema = t.Object(
  {
    FileId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'SKU image ID.',
    }),
    ImageName: t.Union([t.String({ description: 'Image label.' }), t.Null()]),
    ImageUrl: t.String({ description: 'Image URL.' }),
  },
  {
    example: {
      FileId: 168952,
      ImageName: '',
      ImageUrl: 'http://ambienteqa.vteximg.com.br/arquivos/ids/168952/7508800GG.jpg',
    },
    title: 'Image',
    description: 'Object containing SKU images details.',
  },
)

export const ProductSpecificationSchema = t.Object(
  {
    FieldId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Specification ID.',
    }),
    FieldName: t.String({ description: 'Specification Name.' }),
    FieldValueIds: t.Array(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specification Value ID.',
      }),
      { description: 'Array with related Specification Values IDs.' },
    ),
    FieldValues: t.Array(t.String(), { description: 'Array with related Specification Values.' }),
  },
  {
    example: {
      FieldId: 7,
      FieldName: 'Faixa Etária',
      FieldValueIds: [58, 56, 55, 52],
      FieldValues: ['5 a 6 anos', '7 a 8 anos', '9 a 10 anos', 'Acima de 10 anos'],
    },
    title: 'ProductSpecification',
  },
)

export const RealDimensionSchema = t.Object(
  {
    realCubicWeight: t.Number({ description: 'Real SKU Cubic Weight.' }),
    realHeight: t.Number({ description: 'Real SKU Height.' }),
    realLength: t.Number({ description: 'Real SKU Length.' }),
    realWeight: t.Number({ description: 'Real SKU Weight.' }),
    realWidth: t.Number({ description: 'Real SKU Width.' }),
  },
  {
    example: {
      realCubicWeight: 274.1375,
      realHeight: 241,
      realLength: 65,
      realWeight: 9800,
      realWidth: 105,
    },
    title: 'RealDimension',
    description: 'Object containing the real SKU dimensions, which appear in the product page.',
  },
)

export const SkuSellerSchema = t.Object(
  {
    FreightCommissionPercentage: t.Number({
      description: 'Registered value for Seller Freight Commission.',
    }),
    IsActive: t.Boolean({ description: 'Defines if the SKU is active.' }),
    ProductCommissionPercentage: t.Number({
      description: 'Registered value for Seller Product Commission.',
    }),
    SellerId: t.String({
      description:
        'SKU Seller ID. This is the ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
    }),
    SellerStockKeepingUnitId: t.String({ description: 'SKU ID for the SKU Seller.' }),
    StockKeepingUnitId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'SKU ID.',
    }),
  },
  {
    example: {
      FreightCommissionPercentage: 0,
      IsActive: true,
      ProductCommissionPercentage: 0,
      SellerId: '1',
      SellerStockKeepingUnitId: '2001773',
      StockKeepingUnitId: 2001773,
    },
    title: 'SkuSeller',
    description: 'Object containing related SKU Sellers data.',
  },
)

export const SkuSpecificationSchema = t.Object(
  {
    FieldId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Specification ID.',
    }),
    FieldName: t.String({ description: 'Specification Name.' }),
    FieldValueIds: t.Array(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specification Value ID.',
      }),
      { description: 'Array with related Specification Values IDs.' },
    ),
    FieldValues: t.Array(t.String(), { description: 'Array with related Specification Values.' }),
  },
  {
    example: { FieldId: 102, FieldName: 'Cor', FieldValueIds: [266], FieldValues: ['Padrão'] },
    title: 'SkuSpecification',
    description: 'Object containing related SKU Specifications.',
  },
)

export const GetSKUAltIDSchema = t.Object(
  {
    AlternateIdValues: t.Array(t.String({ description: 'Alternative SKU ID.' }), {
      description: 'Array with values of alternative SKU IDs.',
    }),
    AlternateIds: AlternateIdsSchema,
    Attachments: t.Array(AttachmentSchema, {
      description: 'Array with Attachments ID that are related to the SKU.',
    }),
    BrandId: t.String({ description: 'Brand ID.' }),
    BrandName: t.String({ description: 'Brand Name.' }),
    CSCIdentification: t.Union([t.String({ description: 'SKU Seller Identification.' }), t.Null()]),
    Categories: t.Array(t.String({ description: 'Category ID.' }), {
      description: 'Categories of the related product.',
    }),
    CategoriesFullPath: t.Optional(
      t.Array(t.String({ description: 'Path composed by Category IDs separated by `/`.' }), {
        description: 'Path of Categories of the related product.',
      }),
    ),
    Collections: t.Array(t.String({ description: 'Collection ID.' }), {
      description: 'Array with Collections IDs that are related to the Product.',
    }),
    CommercialConditionId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'SKU Commercial Condition ID.',
    }),
    ComplementName: t.Optional(t.String({ description: 'Product Complement Name.' })),
    DetailUrl: t.String({ description: 'Product slug.' }),
    Dimension: DimensionSchema,
    EstimatedDateArrival: t.Union([
      t.String({
        description:
          'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
      }),
      t.Null(),
    ]),
    Id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'SKU ID.',
    }),
    ImageUrl: t.String({ description: 'SKU image URL.' }),
    Images: t.Array(ImageSchema, { description: 'Array of objects with SKU image details.' }),
    InformationSource: t.Union([t.String({ description: 'Information Source.' }), t.Null()]),
    IsActive: t.Boolean({ description: 'Defines if the SKU is active or not.' }),
    IsDirectCategoryActive: t.Optional(
      t.Boolean({ description: 'Indicates if the direct Product Category is active or not.' }),
    ),
    IsGiftCardRecharge: t.Boolean({
      description:
        'Defines if the purchase of the SKU will generate reward value for the customer.',
    }),
    IsInventoried: t.Boolean({ deprecated: true }),
    IsKit: t.Boolean({ description: 'Defines if the SKU is part of a bundle.' }),
    IsProductActive: t.Optional(
      t.Boolean({ description: 'Defines if the product is active or not.' }),
    ),
    IsTransported: t.Boolean({ deprecated: true }),
    KeyWords: t.Optional(
      t.Union([t.String({ description: 'Keywords related to the product.' }), t.Null()]),
    ),
    KitItems: t.Array(t.String({ description: 'SKU ID of each bundle component.' }), {
      description: 'Array with SKU IDs of bundle components.',
    }),
    ManufacturerCode: t.String({ description: 'Product Supplier ID.' }),
    MeasurementUnit: t.String({ description: 'Measurement unit.' }),
    ModalType: t.Union([
      t.String({
        description:
          'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
      }),
      t.Null(),
    ]),
    NameComplete: t.String({ description: 'Product Name and SKU Name combined.' }),
    PositionsInClusters: t.Optional(
      t.Record(
        t.String(),
        t.Integer({ maximum: 9007199254740991, description: 'Product Cluster ID.' }),
        {
          description:
            'Product Clusters position in each Cluster. Structure: "{Product Cluster ID}": {Position}.\n\n`{Product Cluster ID}` is a string, while `{Position}` is an integer.',
        },
      ),
    ),
    ProductCategories: t.Record(t.String(), t.String({ description: 'Category ID.' }), {
      description:
        'Object containing product categories. Structure: "{CategoryID}": "{CategoryName}". Both the key and the value are strings.',
    }),
    ProductCategoryIds: t.String({
      description: 'Category path composed by category IDs separated by `/`.',
    }),
    ProductClusterHighlights: t.Optional(
      t.Record(t.String(), t.String({ description: 'Product Cluster ID.' }), {
        description:
          'Product Clusters Highlights. Structure: "{Product Cluster ID}": "{Product Cluster Name}". Both the key and the value are strings.',
      }),
    ),
    ProductClusterNames: t.Optional(
      t.Record(t.String(), t.String({ description: 'Product Cluster ID.' }), {
        description:
          'Product Clusters Names. Structure: "{Product Cluster ID}": "{Product Cluster Name}". Both the key and the value are strings.',
      }),
    ),
    ProductClustersIds: t.String({ description: 'Product Cluster IDs separated by comma (`,`).' }),
    ProductDescription: t.String({ description: 'Product Description. HTML is allowed.' }),
    ProductFinalScore: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Product Final Score.' }),
    ),
    ProductGlobalCategoryId: t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Product Global Category ID.' }),
      t.Null(),
    ]),
    ProductId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Product ID.',
    }),
    ProductIsVisible: t.Optional(
      t.Boolean({ description: 'Defines if the product is visible or not.' }),
    ),
    ProductName: t.String({ description: 'Product Name.' }),
    ProductRefId: t.Optional(t.String({ description: 'Product Reference ID.' })),
    ProductSpecifications: t.Array(ProductSpecificationSchema, {
      description: 'Array with related Product Specifications.',
    }),
    RealDimension: RealDimensionSchema,
    ReleaseDate: t.Optional(
      t.Union([t.String({ description: 'Release date of the product.' }), t.Null()]),
    ),
    RewardValue: t.Number({ description: 'Reward value related to the SKU.' }),
    SalesChannels: t.Array(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Trade policy ID.',
      }),
      { description: 'Array of trade policy IDs.' },
    ),
    Services: t.Array(
      t.String({ description: 'Service IDs of each service related to the SKU.' }),
      { description: 'Array with Service IDs that are related to the SKU.' },
    ),
    ShowIfNotAvailable: t.Optional(
      t.Boolean({ description: 'Defines if the product will be shown if it is not available.' }),
    ),
    SkuName: t.String({ description: 'SKU Name.' }),
    SkuSellers: t.Array(SkuSellerSchema, { description: 'Array with related Sellers data.' }),
    SkuSpecifications: t.Array(SkuSpecificationSchema, {
      description: 'Array with related SKU Specifications.',
    }),
    TaxCode: t.Optional(t.String({ description: 'SKU Tax Code.' })),
    UnitMultiplier: t.Number({
      description:
        'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
    }),
  },
  {
    example: {
      AlternateIdValues: ['1'],
      AlternateIds: { RefId: '1' },
      Attachments: [],
      BrandId: '2000005',
      BrandName: 'Petmate',
      CSCIdentification: null,
      Categories: [],
      CategoriesFullPath: ['/3/15/', '/3/', '/1/'],
      Collections: [],
      CommercialConditionId: 1,
      ComplementName: '',
      DetailUrl: '/caixa-de-areia-azul-petmate/p',
      Dimension: { cubicweight: 0.2083, height: 10, length: 10, weight: 10, width: 10 },
      EstimatedDateArrival: null,
      Id: 310118450,
      ImageUrl:
        'https://lojadobreno.vteximg.com.br/arquivos/ids/155451-55-55/caixa-areia-azul-petmate.jpg?v=637139451191670000',
      Images: [
        {
          FileId: 155451,
          ImageName: null,
          ImageUrl:
            'https://lojadobreno.vteximg.com.br/arquivos/ids/155451/caixa-areia-azul-petmate.jpg?v=637139451191670000',
        },
      ],
      InformationSource: null,
      IsActive: true,
      IsBrandActive: true,
      IsDirectCategoryActive: true,
      IsGiftCardRecharge: false,
      IsInventoried: true,
      IsKit: false,
      IsProductActive: true,
      IsTransported: true,
      KeyWords: '',
      KitItems: [],
      ManufacturerCode: '123',
      MeasurementUnit: 'un',
      ModalType: null,
      NameComplete: 'Caixa de Areia Azul Petmate sku test',
      PositionsInClusters: { '151': 1, '158': 2 },
      ProductCategories: { '1': 'Alimentação', '3': 'Higiene', '15': 'Caixa de Areia' },
      ProductCategoryIds: '/3/15/',
      ProductClusterHighlights: { '151': 'asdfghj' },
      ProductClusterNames: { '151': 'asdfghj', '158': 'Coleção halloween' },
      ProductClustersIds: '151,158',
      ProductDescription: '',
      ProductFinalScore: 0,
      ProductGlobalCategoryId: 5000,
      ProductId: 2,
      ProductIsVisible: true,
      ProductName: 'Caixa de Areia Azul Petmate',
      ProductRefId: '',
      ProductSpecifications: [],
      RealDimension: {
        realCubicWeight: 0,
        realHeight: 0,
        realLength: 0,
        realWeight: 0,
        realWidth: 0,
      },
      ReleaseDate: '2020-01-06T00:00:00Z',
      RewardValue: 0,
      SalesChannels: [1, 3],
      Services: [],
      ShowIfNotAvailable: true,
      SkuName: 'sku test',
      SkuSellers: [
        {
          FreightCommissionPercentage: 0,
          IsActive: true,
          ProductCommissionPercentage: 0,
          SellerId: '1',
          SellerStockKeepingUnitId: '310118450',
          StockKeepingUnitId: 310118450,
        },
      ],
      SkuSpecifications: [],
      TaxCode: '',
      UnitMultiplier: 1,
      Videos: [],
    },
    title: 'GetSKUAltID',
  },
)

export const GetSKUandContextSchema = t.Object(
  {
    AlternateIdValues: t.Array(t.String(), {
      description: 'Array with values of alternative SKU IDs.',
    }),
    AlternateIds: AlternateIdsSchema,
    Attachments: t.Array(AttachmentSchema, {
      description: 'Array with Attachments ID that are related to the SKU.',
    }),
    BrandId: t.String({ description: 'Product Brand ID.' }),
    BrandName: t.String({ description: 'Product Brand Name.' }),
    CSCIdentification: t.Union([t.String({ description: 'SKU Seller identification.' }), t.Null()]),
    Categories: t.Array(t.String({ description: 'Category ID.' }), {
      description: 'Array with Categories from the related Product.',
    }),
    Collections: t.Array(t.String({ description: 'Collection ID.' }), {
      description: 'Array with Collections ID that are related to the Product.',
    }),
    CommercialConditionId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'SKU Commercial Condition ID.',
    }),
    ComplementName: t.Optional(t.String({ description: 'Product Complement Name.' })),
    DetailUrl: t.String({ description: 'Product URL.' }),
    Dimension: DimensionSchema,
    EstimatedDateArrival: t.Union([
      t.String({
        description:
          'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
      }),
      t.Null(),
    ]),
    Id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'SKU ID.',
    }),
    ImageUrl: t.String({ description: 'SKU image URL.' }),
    Images: t.Array(ImageSchema, { description: 'Array with SKU images.' }),
    InformationSource: t.Union([t.String({ description: 'Information Source.' }), t.Null()]),
    IsActive: t.Boolean({ description: 'Defines if the SKU is active or not.' }),
    IsGiftCardRecharge: t.Boolean({
      description: 'Defines if the purchase will generate a reward.',
    }),
    IsInventoried: t.Union([t.Boolean({ deprecated: true }), t.Null()]),
    IsKit: t.Boolean({ description: 'Defines if the SKU is part of a bundle.' }),
    IsProductActive: t.Optional(
      t.Boolean({ description: 'Defines if the product is active or not.' }),
    ),
    IsTransported: t.Union([t.Boolean({ deprecated: true }), t.Null()]),
    KeyWords: t.Optional(
      t.Union([t.String({ description: 'Keywords related to the product.' }), t.Null()]),
    ),
    KitItems: t.Array(t.String({ description: 'SKU ID.' }), {
      description: 'Array with SKU IDs of bundle components.',
    }),
    ManufacturerCode: t.String({ description: 'Product Supplier ID.' }),
    MeasurementUnit: t.String({ description: 'SKU Measurement Unit.' }),
    ModalType: t.Union([t.String({ description: 'Modal Type.' }), t.Null()]),
    NameComplete: t.String({ description: 'Product Name and SKU Name concatenated.' }),
    ProductCategories: t.Record(t.String(), t.String({ description: 'Category ID.' }), {
      description:
        'Object containing product categories. Structure: "{CategoryID}": "{CategoryName}".',
    }),
    ProductCategoryIds: t.String({ description: 'Category Hierarchy with Category IDs.' }),
    ProductClustersIds: t.String({ description: 'Product Clusters IDs.' }),
    ProductDescription: t.String({ description: 'Product Description. HTML is allowed.' }),
    ProductFinalScore: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Product Final Score.' }),
    ),
    ProductGlobalCategoryId: t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Global Category ID.' }),
      t.Null(),
    ]),
    ProductId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'ID of the related Product.',
    }),
    ProductIsVisible: t.Optional(
      t.Boolean({ description: 'Defines if the product is visible or not.' }),
    ),
    ProductName: t.String({ description: 'Product Name.' }),
    ProductRefId: t.Optional(t.String({ description: 'Reference ID of the related Product.' })),
    ProductSpecifications: t.Array(ProductSpecificationSchema, {
      description: 'Array with related Product Specifications.',
    }),
    RealDimension: RealDimensionSchema,
    ReleaseDate: t.Optional(
      t.Union([t.String({ description: 'Release date of the product.' }), t.Null()]),
    ),
    RewardValue: t.Number({ description: 'Reward value related to the SKU.' }),
    SalesChannels: t.Array(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      {
        description: 'Array with the ID of all the Sales Channels that are related to the product.',
      },
    ),
    Services: t.Array(t.String({ description: 'Service ID.' }), {
      description: 'Array with Service IDs that are related to the SKU.',
    }),
    ShowIfNotAvailable: t.Optional(
      t.Boolean({ description: 'Defines if the product will be shown if it is not available.' }),
    ),
    SkuName: t.String({ description: 'SKU Name.' }),
    SkuSellers: t.Array(SkuSellerSchema, { description: 'Array with SKU Sellers data.' }),
    SkuSpecifications: t.Array(SkuSpecificationSchema, {
      description: 'Array with related SKU Specifications.',
    }),
    TaxCode: t.Optional(t.String({ description: 'SKU Tax Code.' })),
    UnitMultiplier: t.Number({
      description:
        'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
    }),
  },
  {
    example: {
      AlternateIdValues: ['1'],
      AlternateIds: { RefId: '1' },
      Attachments: [],
      BrandId: '2000005',
      BrandName: 'Petmate',
      CSCIdentification: null,
      Categories: [],
      CategoriesFullPath: ['/3/15/', '/3/', '/1/'],
      Collections: [],
      CommercialConditionId: 1,
      ComplementName: '',
      DetailUrl: '/caixa-de-areia-azul-petmate/p',
      Dimension: { cubicweight: 0.2083, height: 10, length: 10, weight: 10, width: 10 },
      EstimatedDateArrival: null,
      Id: 310118450,
      ImageUrl:
        'https://lojadobreno.vteximg.com.br/arquivos/ids/155451-55-55/caixa-areia-azul-petmate.jpg?v=637139451191670000',
      Images: [
        {
          FileId: 155451,
          ImageName: null,
          ImageUrl:
            'https://lojadobreno.vteximg.com.br/arquivos/ids/155451/caixa-areia-azul-petmate.jpg?v=637139451191670000',
        },
      ],
      InformationSource: null,
      IsActive: true,
      IsBrandActive: true,
      IsDirectCategoryActive: true,
      IsGiftCardRecharge: false,
      IsInventoried: true,
      IsKit: false,
      IsProductActive: true,
      IsTransported: true,
      KeyWords: '',
      KitItems: [],
      ManufacturerCode: '123',
      MeasurementUnit: 'un',
      ModalType: null,
      NameComplete: 'Caixa de Areia Azul Petmate sku test',
      PositionsInClusters: { '151': 1, '158': 2 },
      ProductCategories: { '1': 'Alimentação', '3': 'Higiene', '15': 'Caixa de Areia' },
      ProductCategoryIds: '/3/15/',
      ProductClusterHighlights: { '151': 'asdfghj' },
      ProductClusterNames: { '151': 'asdfghj', '158': 'Coleção halloween' },
      ProductClustersIds: '151,158',
      ProductDescription: '',
      ProductFinalScore: 0,
      ProductGlobalCategoryId: 5000,
      ProductId: 2,
      ProductIsVisible: true,
      ProductName: 'Caixa de Areia Azul Petmate',
      ProductRefId: '',
      ProductSpecifications: [],
      RealDimension: {
        realCubicWeight: 0,
        realHeight: 0,
        realLength: 0,
        realWeight: 0,
        realWidth: 0,
      },
      ReleaseDate: '2020-01-06T00:00:00Z',
      RewardValue: 0,
      SalesChannels: [1, 3],
      Services: [],
      ShowIfNotAvailable: true,
      SkuName: 'sku test',
      SkuSellers: [
        {
          FreightCommissionPercentage: 0,
          IsActive: true,
          ProductCommissionPercentage: 0,
          SellerId: '1',
          SellerStockKeepingUnitId: '310118450',
          StockKeepingUnitId: 310118450,
        },
      ],
      SkuSpecifications: [],
      TaxCode: '',
      UnitMultiplier: 1,
      Videos: [],
    },
    title: 'GetSKUandContext',
  },
)

export const GetSpecFieldValueSchema = t.Object(
  {
    FieldValueId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Specification Field Value ID.',
    }),
    IsActive: t.Boolean({
      description: 'Defines if the Specification Field is active (`true`) or inactive (`false`).',
    }),
    Position: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Specification Field Value Position.',
    }),
    Value: t.String({ description: 'Specification Field Value.' }),
  },
  {
    example: { FieldValueId: 52, IsActive: true, Position: 1, Value: '0 a 6 meses' },
    title: 'GetSpecFieldValue',
  },
)

export const GetorUpdateProductSpecificationSchema = t.Object(
  {
    Id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 7,
        description: 'ID of the Specification.',
      }),
    ),
    Name: t.Optional(t.String({ example: 'Fabric', description: 'Name of the Specification.' })),
    Value: t.Array(t.String({ example: 'Cotton', description: 'Specification value.' }), {
      description: 'Array with Specification values.',
    }),
  },
  {
    example: { Id: 30, Name: 'Material', Value: ['Iron', 'Plastic'] },
    title: 'GetorUpdateProductSpecification',
  },
)

export const SKUFileSchema = t.File({
  description: 'The image file has a size limit of 3200 x 3200 pixels.',
})

export const SKUFileURLSchema = t.Object({
  IsMain: t.Optional(
    t.Boolean({
      example: true,
      title: 'IsMain',
      description: 'Defines if the Image is the main image of the SKU.',
    }),
  ),
  Label: t.Optional(t.String({ example: 'Main', title: 'Label', description: 'SKU image label.' })),
  Name: t.String({ example: 'Nike-Red-Janoski-1', title: 'Name', description: 'SKU image name.' }),
  Text: t.Optional(
    t.Union([
      t.String({
        example: 'Nike-Red-Janoski',
        title: 'Text',
        description: 'General text of the image.',
      }),
      t.Null(),
    ]),
  ),
  Url: t.String({
    example: 'https://m.media-amazon.com/images/I/610G2-sJx5L._AC_UX695_.jpg',
    title: 'Url',
    description:
      "External Image's URL.  The URL must start with the protocol identifier (`http://` or `https://`) and end with the file extension (`.jpg`, `.png` or `.gif`).",
  }),
})

export const SKUServiceSchema = t.Object(
  {
    Id: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1, description: 'SKU Service ID.' }),
    ),
    IsActive: t.Optional(
      t.Boolean({ example: true, description: 'Defines if the SKU Service is active or not.' }),
    ),
    Name: t.Optional(
      t.String({
        example: 'Engraving',
        description: 'SKU Service Name. Maximum of 50 characters.',
      }),
    ),
    SkuId: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, description: 'SKU ID.' })),
    SkuServiceTypeId: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1, description: 'SKU Service Type ID.' }),
    ),
    SkuServiceValueId: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1, description: 'SKU Service Value ID.' }),
    ),
    Text: t.Optional(
      t.String({
        example: 'Name engraving additional service.',
        description: 'Internal description of the SKU Service. Maximum of 100 characters.',
      }),
    ),
  },
  {
    example: {
      Id: 1,
      IsActive: false,
      Name: 'name',
      SkuId: 1,
      SkuServiceTypeId: 1,
      SkuServiceValueId: 1,
      Text: 'text',
    },
  },
)

export const SKUServiceTypeRequestSchema = t.Object({
  IsActive: t.Boolean({
    title: 'IsActive',
    description: 'Defines if the SKU Service Type is active or not.',
    default: true,
  }),
  IsGiftCard: t.Boolean({
    example: false,
    title: 'IsGiftCard',
    description: 'Defines if the SKU Service Type is displayed as a Gift Card.',
  }),
  IsRequired: t.Boolean({
    example: false,
    title: 'IsRequired',
    description: 'Defines if the SKU Service type is mandatory.',
  }),
  Name: t.String({
    title: 'Name',
    description: 'SKU Service Type Name. Maximum of 100 characters.',
    default: 'Test API Sku Services',
  }),
  ShowOnAttachmentFront: t.Boolean({
    example: false,
    title: 'ShowOnAttachmentFront',
    description: 'Defines if the SKU Service Type has an attachment.',
  }),
  ShowOnCartFront: t.Boolean({
    example: false,
    title: 'ShowOnCartFront',
    description: 'Defines if the SKU Service Type is displayed on the cart screen.',
  }),
  ShowOnFileUpload: t.Boolean({
    example: false,
    title: 'ShowOnFileUpload',
    description: 'Defines if the SKU Service Type can be associated with an attachment or not.',
  }),
  ShowOnProductFront: t.Boolean({
    example: false,
    title: 'ShowOnProductFront',
    description: 'Deprecated',
    deprecated: true,
  }),
})

export const SKUServiceTypeResponseSchema = t.Object(
  {
    Id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        title: 'Id',
        description: 'SKU Service Type ID.',
      }),
    ),
    IsActive: t.Optional(
      t.Boolean({
        example: true,
        title: 'IsActive',
        description: 'Defines if the SKU Service Type is active or not.',
      }),
    ),
    IsGiftCard: t.Optional(
      t.Boolean({
        title: 'IsGiftCard',
        description: 'Defines if the SKU Service Type is displayed as a Gift Card.',
        default: false,
      }),
    ),
    IsRequired: t.Optional(
      t.Boolean({
        title: 'IsRequired',
        description: 'Defines if the SKU Service type is mandatory.',
        default: false,
      }),
    ),
    Name: t.Optional(
      t.String({
        example: 'Test API Sku Services',
        title: 'Name',
        description: 'SKU Service Type Name. Maximum of 100 characters.',
      }),
    ),
    ShowOnAttachmentFront: t.Optional(
      t.Boolean({
        title: 'ShowOnAttachmentFront',
        description: 'Defines if the SKU Service Type has an attachment.',
        default: false,
      }),
    ),
    ShowOnCartFront: t.Optional(
      t.Boolean({
        example: false,
        title: 'ShowOnCartFront',
        description: 'Defines if the SKU Service Type is displayed on the cart screen.',
      }),
    ),
    ShowOnFileUpload: t.Optional(
      t.Boolean({
        title: 'ShowOnFileUpload',
        description: 'Defines if the SKU Service Type can be associated with an attachment or not.',
        default: false,
      }),
    ),
    ShowOnProductFront: t.Optional(
      t.Boolean({
        example: false,
        title: 'ShowOnProductFront',
        description: 'Deprecated.',
        deprecated: true,
      }),
    ),
  },
  {
    example: {
      Id: 2,
      IsActive: true,
      IsGiftCard: true,
      IsRequired: true,
      Name: 'Test API SKU Services',
      ShowOnAttachmentFront: true,
      ShowOnCartFront: true,
      ShowOnFileUpload: true,
      ShowOnProductFront: true,
    },
  },
)

export const SKUServiceValueRequestSchema = t.Object(
  {
    Cost: t.Number({ example: 10.5, title: 'Cost', description: 'SKU Service Value cost.' }),
    Name: t.String({
      example: 'Test ServiceValue API',
      title: 'Name',
      description: 'SKU Service Value name. Maximum of 100 characters.',
    }),
    SkuServiceTypeId: t.Integer({
      maximum: 9007199254740991,
      example: 2,
      title: 'SkuServiceTypeId',
      description: 'SKU Service Type ID.',
    }),
    Value: t.Number({ example: 10.5, title: 'Value', description: 'SKU Service Value value.' }),
  },
  {
    example: { Cost: 10.5, Name: 'Test ServiceValue API', SkuServiceTypeId: 2, Value: 10.5 },
    title: 'Request body',
  },
)

export const SKUServiceValueResponseSchema = t.Object(
  {
    Cost: t.Number({ example: 10.5, title: 'Cost', description: 'SKU Service Value cost.' }),
    Id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        title: 'Id',
        description: 'SKU Service Value ID.',
      }),
    ),
    Name: t.String({
      example: 'Test ServiceValue API',
      title: 'Name',
      description: 'SKU Service Value name. Maximum of 100 characters.',
    }),
    SkuServiceTypeId: t.Integer({
      maximum: 9007199254740991,
      example: 2,
      title: 'SkuServiceTypeId',
      description: 'SKU Service Type ID.',
    }),
    Value: t.Number({ example: 10.5, title: 'Value', description: 'SKU Service Value value.' }),
  },
  {
    example: { Cost: 10.5, Id: 2, Name: 'Test ServiceValue API', SkuServiceTypeId: 2, Value: 10.5 },
    title: 'Request body',
  },
)

export const SKUSpecificationResponseSchema = t.Object(
  {
    FieldId: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Specification ID.' })),
    FieldValueId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Specification Value ID. Required only for `FieldTypeId` as `5`, `6` and `7`.',
      }),
    ),
    Id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'ID of the association of the specification and the SKU. This ID is used to update or delete the specification.',
      }),
    ),
    SkuId: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'SKU ID.' })),
    Text: t.Optional(
      t.String({
        description:
          'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
      }),
    ),
  },
  {
    example: { FieldId: 193, FieldValueId: 360, Id: 1505, SkuId: 1234568387, Text: 'Size 10' },
    title: '',
  },
)

export const SkuComplementSchema = t.Array(
  t.Object({
    ComplementTypeId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
      }),
    ),
    Id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'SKU Complement’s unique numerical identifier.',
      }),
    ),
    ParentSkuId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'ID of the Parent SKU, where the Complement will be inserted.',
      }),
    ),
    SkuId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'ID of the SKU which will be inserted as a Complement in the Parent SKU.',
      }),
    ),
  }),
  { example: [{ ComplementTypeId: 1, Id: 61, ParentSkuId: 1, SkuId: 7 }], title: 'SKU Complement' },
)

export const SkuKitSchema = t.Object(
  {
    Id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'SKU Kit ID, same as `StockKeepingUnitParent`.',
      }),
    ),
    Quantity: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Component quantity.' }),
    ),
    StockKeepingUnitId: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'SKU ID of the kit component.' }),
    ),
    StockKeepingUnitParent: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Parent SKU ID.' }),
    ),
    UnitPrice: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Component price per unit.' }),
    ),
  },
  {
    example: {
      Id: 7,
      Quantity: 1,
      StockKeepingUnitId: 1,
      StockKeepingUnitParent: 7,
      UnitPrice: 50,
    },
    title: '',
  },
)

export const SkulistbyProductIdSchema = t.Object(
  {
    ActivateIfPossible: t.Optional(
      t.Boolean({
        description:
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
      }),
    ),
    CommercialConditionId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'SKU Commercial Condition ID.',
      }),
    ),
    CubicWeight: t.Optional(
      t.Number({
        description:
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
      }),
    ),
    DateUpdated: t.Optional(
      t.String({ description: 'Date when the product was updated for the most recent time.' }),
    ),
    EstimatedDateArrival: t.Optional(
      t.Union([
        t.String({
          description:
            'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        }),
        t.Null(),
      ]),
    ),
    FlagKitItensSellApart: t.Optional(
      t.Boolean({ description: 'Defines if the SKU bundle items can be sold separately.' }),
    ),
    Height: t.Optional(t.Number({ description: 'SKU Height.' })),
    Id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'SKU ID.',
      }),
    ),
    InternalNote: t.Optional(t.Union([t.String({ description: 'Internal note.' }), t.Null()])),
    IsActive: t.Optional(t.Boolean({ description: 'Defines if the SKU is active or not.' })),
    IsDynamicKit: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    IsGiftCardRecharge: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Defines if the purchase of the SKU will generate reward value for the customer.',
        }),
        t.Null(),
      ]),
    ),
    IsInventoried: t.Optional(t.Union([t.Boolean({ deprecated: true }), t.Null()])),
    IsKit: t.Optional(
      t.Boolean({
        description:
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
      }),
    ),
    IsPersisted: t.Optional(t.Boolean({ description: 'Defines if the SKU is persisted.' })),
    IsRemoved: t.Optional(
      t.Boolean({ description: 'Defines if the SKU is removed.', deprecated: true }),
    ),
    IsTransported: t.Optional(t.Union([t.Boolean({ deprecated: true }), t.Null()])),
    Length: t.Optional(t.Number({ description: 'SKU Length.' })),
    ManufacturerCode: t.Optional(t.String({ description: 'Product Supplier ID.' })),
    MeasurementUnit: t.Optional(t.String({ description: 'Measurement unit.' })),
    ModalId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Delivery Method (Modal Type) ID.',
      }),
    ),
    ModalType: t.Optional(
      t.Union([
        t.String({
          description:
            'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        }),
        t.Null(),
      ]),
    ),
    Name: t.Optional(t.String({ description: 'SKU Name.' })),
    Position: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'SKU Position.',
      }),
    ),
    ProductId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Product ID.',
      }),
    ),
    RealHeight: t.Optional(t.Union([t.Number({ description: 'Real SKU Height.' }), t.Null()])),
    RealLength: t.Optional(t.Union([t.Number({ description: 'Real SKU Length.' }), t.Null()])),
    RealWeightKg: t.Optional(
      t.Union([
        t.Number({
          description:
            'Real Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        }),
        t.Null(),
      ]),
    ),
    RealWidth: t.Optional(t.Union([t.Number({ description: 'Real SKU Width.' }), t.Null()])),
    RefId: t.Optional(t.String({ description: 'Product Reference ID.' })),
    ReferenceStockKeepingUnitId: t.Optional(
      t.Union([t.String({ description: 'SKU Reference ID.' }), t.Null()]),
    ),
    RewardValue: t.Optional(
      t.Union([t.Number({ description: 'Reward value related to the SKU.' }), t.Null()]),
    ),
    UnitMultiplier: t.Optional(
      t.Number({
        description:
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
      }),
    ),
    WeightKg: t.Optional(
      t.Union([
        t.Number({
          description:
            'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        }),
        t.Null(),
      ]),
    ),
    Width: t.Optional(t.Number({ description: 'SKU Width.' })),
    isKitOptimized: t.Optional(
      t.Boolean({ description: 'Defines if the SKU is a Optimized bundle.' }),
    ),
  },
  {
    example: {
      ActivateIfPossible: true,
      CommercialConditionId: 1,
      CubicWeight: 1,
      DateUpdated: '2021-10-29T18:25:00',
      EstimatedDateArrival: null,
      FlagKitItensSellApart: false,
      Height: 6.5,
      Id: 1,
      InternalNote: null,
      IsActive: true,
      IsGiftCardRecharge: false,
      IsInventoried: true,
      IsKit: false,
      IsPersisted: true,
      IsTransported: true,
      Length: 24,
      ManufacturerCode: '',
      MeasurementUnit: 'un',
      ModalId: 1,
      ModalType: null,
      Name: 'Ração Royal Canin Feline Urinary 500g',
      Position: 1,
      ProductId: 1,
      RealHeight: 2.2,
      RealLength: 4.4,
      RealWeightKg: 1.1,
      RealWidth: 3.3,
      RefId: '0001',
      ReferenceStockKeepingUnitId: null,
      RewardValue: null,
      UnitMultiplier: 300,
      WeightKg: 550,
      Width: 14,
      isKitOptimized: false,
    },
    title: 'SkulistbyProductId',
  },
)

export const SpecificationGroupInsertRequestSchema = t.Object(
  {
    CategoryId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Category ID.',
    }),
    Name: t.String({ description: 'Specification Group Name.' }),
  },
  { example: { CategoryId: 1, Name: 'GroupName1' }, title: 'Request body' },
)

export const SpecificationsGroupSchema = t.Object(
  {
    CategoryId: t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Category ID.' }),
      t.Null(),
    ]),
    Id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Specification Group ID.',
    }),
    Name: t.String({ description: 'Specification Group Name.' }),
    Position: t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specification Group Position.',
      }),
      t.Null(),
    ]),
  },
  { example: { CategoryId: 1, Id: 4, Name: 'Sizes', Position: 1 }, title: 'SpecificationsGroup' },
)

export const SpecificationsInsertFieldRequestSchema = t.Object(
  {
    CategoryId: t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Category ID.' }),
      t.Null(),
    ]),
    DefaultValue: t.Union([
      t.String({ description: 'Specification Field default Value.' }),
      t.Null(),
    ]),
    Description: t.Union([t.String({ description: 'Specification Field Description.' }), t.Null()]),
    FieldGroupId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Specification Field Group ID.',
    }),
    FieldGroupName: t.String({ description: 'Specification Field Group Name.' }),
    FieldId: t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Specification Field ID.' }),
      t.Null(),
    ]),
    FieldTypeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Specification Field Type ID.',
    }),
    FieldValueId: t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Specification Field Value ID.' }),
      t.Null(),
    ]),
    IsActive: t.Boolean({
      description: 'Defines if the Specification Field is active. The default value is `true`.',
    }),
    IsFilter: t.Boolean({
      description:
        'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
    }),
    IsOnProductDetails: t.Boolean({
      description:
        'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
    }),
    IsRequired: t.Boolean({
      description: 'Makes the Specification Field mandatory (`true`) or optional (`false`).',
    }),
    IsSideMenuLinkActive: t.Boolean({
      description:
        'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
    }),
    IsStockKeepingUnit: t.Boolean({
      description:
        'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
    }),
    IsTopMenuLinkActive: t.Boolean({
      description:
        "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
    }),
    IsWizard: t.Boolean({ description: 'Deprecated field.', deprecated: true }),
    Name: t.String({ description: 'Specification Field ID.' }),
    Position: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Specification Field Position.',
    }),
  },
  {
    example: {
      CategoryId: 4,
      DefaultValue: null,
      Description: 'Composition of the product.',
      FieldGroupId: 20,
      FieldGroupName: 'Clothes specifications',
      FieldId: 88,
      FieldTypeId: 1,
      FieldValueId: 1,
      IsActive: true,
      IsFilter: true,
      IsOnProductDetails: false,
      IsRequired: true,
      IsSideMenuLinkActive: true,
      IsStockKeepingUnit: false,
      IsTopMenuLinkActive: true,
      IsWizard: false,
      Name: 'Material',
      Position: 1,
    },
    title: 'Request body',
  },
)

export const SpecificationsInsertFieldUpdateRequestSchema = t.Object(
  {
    CategoryId: t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Category ID.' }),
      t.Null(),
    ]),
    DefaultValue: t.Union([
      t.String({ description: 'Specification Field default Value.' }),
      t.Null(),
    ]),
    Description: t.Union([t.String({ description: 'Specification Field Description.' }), t.Null()]),
    FieldGroupId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Specification Field Group ID.',
    }),
    FieldGroupName: t.String({ description: 'Specification Field Group Name.' }),
    FieldId: t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Specification Field ID.' }),
      t.Null(),
    ]),
    FieldTypeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Specification Field Type ID.',
    }),
    FieldValueId: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Specification Field Value ID.' }),
        t.Null(),
      ]),
    ),
    IsActive: t.Boolean({
      example: true,
      description: 'Enables(`true`) or disables (`false`) the Specification Field.',
    }),
    IsFilter: t.Boolean({
      description:
        'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
    }),
    IsOnProductDetails: t.Boolean({
      description:
        'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
    }),
    IsRequired: t.Boolean({
      description: 'Makes the Specification Field mandatory (`true`) or optional (`false`).',
    }),
    IsSideMenuLinkActive: t.Boolean({
      example: false,
      description:
        'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
    }),
    IsStockKeepingUnit: t.Boolean({
      description:
        'If `true`, it will be added as a SKU specification field. If `false`, it will be added as a product specification field.',
    }),
    IsTopMenuLinkActive: t.Boolean({
      description:
        "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
    }),
    IsWizard: t.Boolean({ description: 'Deprecated field.', deprecated: true }),
    Name: t.String({ description: 'Specification Field ID.' }),
    Position: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Specification Field Position.',
    }),
  },
  { title: 'Request body' },
)

export const SpecificationsInsertFieldValueRequestSchema = t.Object(
  {
    FieldId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Specification Field ID.',
    }),
    IsActive: t.Boolean({
      description:
        'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
    }),
    Name: t.String({ description: 'Specification Field Value Name.' }),
    Position: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Specification Field Value Position.',
    }),
    Text: t.String({ description: 'Specification Field Value Description.' }),
  },
  {
    example: {
      FieldId: 34,
      FieldValueId: 143,
      IsActive: true,
      Name: 'Cotton',
      Position: 100,
      Text: 'Cotton fibers',
    },
    title: 'SpecificationsInsertFieldValueRequest',
  },
)

export const SpecificationsUpdateFieldValueRequestSchema = t.Object(
  {
    FieldId: t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Specification Field ID.' }),
      t.Null(),
    ]),
    IsActive: t.Boolean({
      description:
        'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
    }),
    Name: t.String({ description: 'Specification Field Value Name.' }),
    Position: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Specification Field Position.',
    }),
    Text: t.Union([t.String({ description: 'Specification Field Value Description.' }), t.Null()]),
  },
  {
    example: {
      FieldId: 1,
      FieldValueId: 143,
      IsActive: true,
      Name: 'Cotton',
      Position: 100,
      Text: 'Cotton fibers',
    },
    title: 'Request body',
  },
)

export const SupplierRequestSchema = t.Object(
  {
    CellPhone: t.String({
      example: '4444444444',
      title: 'CellPhone',
      description: 'Supplier Cellphone.',
    }),
    Cnpj: t.String({
      example: '33304981001272',
      title: 'Cnpj',
      description: 'Corporate legal ID.',
    }),
    CorporateName: t.String({
      example: 'TopStore',
      title: 'CorporateName',
      description: 'Supplier Corporate Name.',
    }),
    CorportePhone: t.String({
      example: '5555555555',
      title: 'CorportePhone',
      description: 'Supplier Corporate Phone.',
    }),
    Email: t.String({ example: 'email@email.com', title: 'Email', description: 'Supplier email.' }),
    IsActive: t.Boolean({
      example: false,
      title: 'IsActive',
      description: 'Defines if the Supplier is active (`true`) or not (`false`).',
    }),
    Name: t.String({ example: 'Supplier', title: 'Name', description: 'Supplier Name.' }),
    Phone: t.String({ example: '3333333333', title: 'Phone', description: 'Supplier Phone.' }),
    StateInscription: t.String({
      example: '123456',
      title: 'StateInscription',
      description: 'State Inscription.',
    }),
  },
  { title: 'Request body' },
)

export const SupplierResponseSchema = t.Object(
  {
    CellPhone: t.Optional(
      t.String({ example: '4444444444', title: 'CellPhone', description: 'Supplier Cellphone.' }),
    ),
    Cnpj: t.Optional(
      t.String({ example: '33304981001272', title: 'Cnpj', description: 'Corporate legal ID.' }),
    ),
    CorporateName: t.Optional(
      t.String({
        example: 'TopStore',
        title: 'CorporateName',
        description: 'Supplier Corporate Name.',
      }),
    ),
    CorportePhone: t.Optional(
      t.String({
        example: '5555555555',
        title: 'CorportePhone',
        description: 'Supplier Corporate Phone.',
      }),
    ),
    Email: t.Optional(
      t.String({ example: 'email@email.com', title: 'Email', description: 'Supplier email.' }),
    ),
    Id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 123,
        title: 'Id',
        description: 'Supplier unique identifier code.',
      }),
    ),
    IsActive: t.Optional(
      t.Boolean({
        example: false,
        title: 'IsActive',
        description: 'Defines if the Supplier is active (`true`) or not (`false`).',
      }),
    ),
    Name: t.Optional(
      t.String({ example: 'Supplier', title: 'Name', description: 'Supplier Name.' }),
    ),
    Phone: t.Optional(
      t.String({ example: '3333333333', title: 'Phone', description: 'Supplier Phone.' }),
    ),
    StateInscription: t.Optional(
      t.String({ example: '123456', title: 'StateInscription', description: 'State Inscription.' }),
    ),
  },
  { title: 'Response body' },
)

export const UpdateSellerRequestSchema = t.Object(
  {
    ArchiveId: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Seller archive ID.',
    }),
    CNPJ: t.String({ example: '12035072751', description: 'Company registration number.' }),
    CSCIdentification: t.String({ example: 'pedrostore', description: 'CSC identification.' }),
    CatalogSystemEndpoint: t.String({
      example: 'http://pedrostore.vtexcommercestable.com.br/api/catalog_system/',
      description:
        "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
    }),
    CategoryCommissionPercentage: t.Optional(
      t.String({
        example: '[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]',
        description:
          'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
      }),
    ),
    DeliveryPolicy: t.String({
      example: 'Delivery policy text',
      description:
        'Text describing the delivery policy previously agreed between the marketplace and the seller.',
    }),
    Description: t.String({
      example: 'Brief description',
      description:
        'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
    }),
    Email: t.String({
      example: 'breno@breno.com',
      description: 'Email of the admin responsible for the seller.',
    }),
    ExchangeReturnPolicy: t.String({
      example: 'Exchange return policy text',
      description:
        'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
    }),
    FreightCommissionPercentage: t.Number({
      example: 0,
      description:
        'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
    }),
    FulfillmentEndpoint: t.String({
      example: 'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
      description:
        "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
    }),
    FulfillmentSellerId: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
    }),
    IsActive: t.Boolean({
      example: true,
      description: 'If the selle is active (`true`) or not (`false`).',
    }),
    IsBetterScope: t.Boolean({
      example: false,
      description:
        'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
    }),
    MerchantName: t.Optional(
      t.String({
        example: 'pedrostore',
        description:
          'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-payment--6k5JidhYRUxileNolY2VLx) article to know more.',
      }),
    ),
    Name: t.String({
      example: 'My pedrostore',
      description:
        "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
    }),
    Password: t.String({ example: 'passoword', description: 'Seller password.' }),
    ProductCommissionPercentage: t.Number({
      example: 0,
      description:
        'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
    }),
    SecutityPrivacyPolicy: t.String({
      example: 'Secutity privacy policy text',
      description:
        'Text describing the security policy previously agreed between the marketplace and the seller.',
    }),
    SellerId: t.String({
      example: 'pedrostore',
      description:
        'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
    }),
    SellerType: t.Integer({ maximum: 9007199254740991, example: 1, description: 'Seller type.' }),
    TrustPolicy: t.Optional(
      t.String({
        example: 'Default',
        description:
          "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
      }),
    ),
    UrlLogo: t.String({ example: '/myseller', description: 'Seller URL logo.' }),
    UseHybridPaymentOptions: t.Boolean({
      example: false,
      description:
        'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
    }),
    UserName: t.String({ example: 'myseller', description: 'Seller username.' }),
  },
  { title: '' },
)
