import { Type, type Static } from 'typebox'

export const AlternateIdsSchema = Type.Object(
  {
    Ean: Type.Optional(Type.String({ description: 'SKU EAN.' })),
    RefId: Type.Optional(Type.String({ description: 'SKU Reference ID.' })),
  },
  {
    ref: 'AlternateIds',
    description: 'Array with alternate SKU IDs, such as EAN and RefId.',
    examples: [{ Ean: '8781', RefId: '878181' }],
  },
)

export type AlternateIds = Static<typeof AlternateIdsSchema>

export const FieldSchema = Type.Object(
  {
    DomainValues: Type.Union([Type.String({ description: 'Allowed key values.' }), Type.Null()]),
    FieldName: Type.String({ description: 'Attachment field name.' }),
    MaxCaracters: Type.String({
      description: 'Maximum number of characters accepted in the attachment field.',
    }),
  },
  {
    ref: 'Field',
    examples: [{ DomainValues: 'Adalberto,Pedro,João', FieldName: 'nome', MaxCaracters: '20' }],
  },
)

export type Field = Static<typeof FieldSchema>

export const AttachmentSchema = Type.Object(
  {
    Fields: Type.Array(FieldSchema, { description: 'Array containing Attachment fields.' }),
    Id: Type.Integer({ description: 'Attachment ID.' }),
    IsActive: Type.Boolean({ description: 'Defines if the Attachment is active or not.' }),
    IsRequired: Type.Boolean({ description: 'Defines if the Attachment is required or not.' }),
    Keys: Type.Array(Type.String(), { description: 'Attachment Keys.' }),
    Name: Type.String({ description: 'Attachment Name.' }),
  },
  {
    ref: 'Attachment',
    description: 'Object containing information about SKU attachments.',
    examples: [
      {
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
    ],
  },
)

export type Attachment = Static<typeof AttachmentSchema>

export const AttachmentRequestSchema = Type.Object(
  {
    Domains: Type.Array(
      Type.Object({
        DomainValues: Type.Optional(
          Type.String({ description: 'Allowed key values.', examples: ['7,9,10'] }),
        ),
        FieldName: Type.Optional(
          Type.String({ description: 'Attachment key name.', examples: ['Number'] }),
        ),
        MaxCaracters: Type.Optional(
          Type.String({
            description: 'Maximum number of characters in the attachment key.',
            examples: ['1'],
          }),
        ),
      }),
      { description: 'List of characteristics related to the attachment.' },
    ),
    IsActive: Type.Boolean({
      description: 'Defines if the attachment is active or not.',
      examples: [false],
    }),
    IsRequired: Type.Boolean({
      description: 'Defines if the attachment is required or not.',
      examples: [false],
    }),
    Name: Type.String({ description: 'Attachment Name.', examples: ['Shirt customization'] }),
  },
  {
    ref: 'AttachmentRequest',
    examples: [
      {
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
    ],
  },
)

export type AttachmentRequest = Static<typeof AttachmentRequestSchema>

export const AttachmentResponseSchema = Type.Object(
  {
    Domains: Type.Array(
      Type.Object({
        DomainValues: Type.Optional(
          Type.String({ description: 'Allowed key values.', examples: ['7,9,10'] }),
        ),
        FieldName: Type.Optional(
          Type.String({ description: 'Attachment key name.', examples: ['Number'] }),
        ),
        MaxCaracters: Type.Optional(
          Type.String({
            description: 'Maximum number of characters in the attachment key.',
            examples: ['1'],
          }),
        ),
      }),
      { description: 'List of characteristics related to the attachment.' },
    ),
    Id: Type.Integer({ description: 'Attachment ID.', examples: [8] }),
    IsActive: Type.Boolean({
      description: 'Defines if the attachment is active or not.',
      examples: [false],
    }),
    IsRequired: Type.Boolean({
      description: 'Defines if the attachment is required or not.',
      examples: [false],
    }),
    Name: Type.String({ description: 'Attachment Name.', examples: ['Shirt customization'] }),
  },
  {
    ref: 'AttachmentResponse',
    examples: [
      {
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
    ],
  },
)

export type AttachmentResponse = Static<typeof AttachmentResponseSchema>

export const BrandCreateUpdateSchema = Type.Object(
  {
    Active: Type.Optional(
      Type.Boolean({
        description: 'Defines if the brand is active (`true`) or not (`false`).',
        examples: [true],
      }),
    ),
    AdWordsRemarketingCode: Type.Optional(
      Type.String({
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      }),
    ),
    Id: Type.Integer({ description: "Brand's unique numerical identifier.", examples: [2000003] }),
    Keywords: Type.Optional(
      Type.String({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - Alternative search terms that will lead to the specific brand. The user can find the desired brand even when misspelling it. Used especially when words are of foreign origin and have a distinct spelling that is transcribed into a generic one, or when small spelling mistakes occur.\r\n',
        examples: ['adidas'],
      }),
    ),
    LinkId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Brand page slug. Only lowercase letters and hyphens (`-`) are allowed.',
          examples: ['adidas-sports'],
        }),
        Type.Null(),
      ]),
    ),
    LomadeeCampaignCode: Type.Optional(
      Type.String({
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      }),
    ),
    MenuHome: Type.Optional(
      Type.Boolean({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - Defines if the Brand appears in the Department Menu control (`<vtex.cmc:departmentNavigator/>`).\r\n',
        examples: [true],
      }),
    ),
    Name: Type.String({ description: 'Brand name.', examples: ['Adidas'] }),
    Score: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Store Framework - Deprecated\r\nLegacy CMS Portal - Value used to set the priority on the search result page.\r\n',
          examples: [10],
        }),
        Type.Null(),
      ]),
    ),
    SiteTitle: Type.Optional(
      Type.String({ description: 'Meta Title for the Brand page.', examples: ['Adidas'] }),
    ),
    Text: Type.Optional(
      Type.String({
        description:
          'Meta Description for the Brand page. A brief description of the brand, displayed by search engines. Since search engines can only display less than 150 characters, we recommend not exceeding this character limit when creating the description.',
        examples: ['Adidas'],
      }),
    ),
  },
  {
    ref: 'BrandCreateUpdate',
    description: 'Object containing Brand information.',
    examples: [
      {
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
    ],
  },
)

export type BrandCreateUpdate = Static<typeof BrandCreateUpdateSchema>

export const BrandGetSchema = Type.Object(
  {
    id: Type.Integer({ description: "Brand's unique numerical identifier." }),
    imageUrl: Type.Union([Type.String({ description: "URL of the brand's image." }), Type.Null()]),
    isActive: Type.Boolean({
      description: 'Defines if the brand is active (`true`) or not (`false`).',
    }),
    metaTagDescription: Type.String({
      description:
        'Meta Description for the Brand page. A brief description of the brand, displayed by search engines. Since search engines can only display less than 150 characters, we recommend not exceeding this character limit when creating the description.',
    }),
    name: Type.String({ description: 'Brand name.' }),
    title: Type.String({ description: 'Meta Title for the Brand page.' }),
  },
  { ref: 'BrandGet', description: 'Object containing Brand information.' },
)

export type BrandGet = Static<typeof BrandGetSchema>

export const CategorySchema = Type.Object(
  {
    ActiveStoreFrontLink: Type.Boolean({
      description:
        'Defines if the Category has an active link on the website (`true`) or not (`false`).',
    }),
    AdWordsRemarketingCode: Type.String({
      description: 'This is a legacy field. Do not take this information into consideration.',
      deprecated: true,
    }),
    Description: Type.String({ description: 'Describes details about the category.' }),
    FatherCategoryId: Type.Union([
      Type.Integer({
        description: 'ID of the father category, apply in case of category and subcategory.',
      }),
      Type.Null(),
    ]),
    GlobalCategoryId: Type.Integer({ description: 'Google Global Category ID.' }),
    HasChildren: Type.Boolean({
      description: 'Defines if the category has child categories (`true`) or not (`false`).',
    }),
    Id: Type.Integer({ description: 'Category ID.' }),
    IsActive: Type.Boolean({
      description: 'Shows if the category is active (`true`) or not (`false`).',
    }),
    Keywords: Type.String({ description: 'Substitutes words for the category.' }),
    LinkId: Type.Union([Type.String({ description: 'Text Link.' }), Type.Null()]),
    LomadeeCampaignCode: Type.String({
      description: 'This is a legacy field. Do not take this information into consideration.',
      deprecated: true,
    }),
    Name: Type.String({ description: 'Category name.' }),
    Score: Type.Union([Type.Integer({ description: 'Score for search ordination.' }), Type.Null()]),
    ShowBrandFilter: Type.Boolean({
      description: 'Defines if the category has brand filter (`true`) or not (`false`).',
    }),
    ShowInStoreFront: Type.Boolean({
      description:
        'Defines if the category is shown on side and upper menu (`true`) or not (`false`).',
    }),
    StockKeepingUnitSelectionMode: Type.String({
      description: 'Defines how the SKU will be exhibited.',
    }),
    Title: Type.String({ description: 'Category page title.' }),
  },
  {
    ref: 'Category',
    examples: [
      {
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
    ],
  },
)

export type Category = Static<typeof CategorySchema>

export const CategorySpecificationSchema = Type.Array(
  Type.Object(
    {
      CategoryId: Type.Optional(Type.Integer({ description: 'Category ID.', examples: [1] })),
      FieldId: Type.Optional(Type.Integer({ description: 'Specification ID.', examples: [1] })),
      IsActive: Type.Optional(
        Type.Boolean({ description: 'Defines if the specification is active.', examples: [true] }),
      ),
      IsStockKeepingUnit: Type.Optional(
        Type.Boolean({ description: 'Defines if it is an SKU specification.', examples: [true] }),
      ),
      Name: Type.Optional(
        Type.String({ description: 'Specification name.', examples: ['Composition'] }),
      ),
    },
    { description: 'Object containing Specification information.' },
  ),
  {
    ref: 'CategorySpecification',
    description: 'Array of objects.',
    examples: [
      [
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
    ],
  },
)

export type CategorySpecification = Static<typeof CategorySpecificationSchema>

export const CreateCategoryRequestSchema = Type.Object(
  {
    ActiveStoreFrontLink: Type.Boolean({
      description: 'If true, the Category link becomes active in store.',
      examples: [true],
    }),
    AdWordsRemarketingCode: Type.Union([
      Type.String({
        description: 'This is a legacy field. Do not take this information into consideration.',
        examples: ['Sale'],
        deprecated: true,
      }),
      Type.Null(),
    ]),
    Description: Type.String({
      description: 'Text used in meta description tag for Category page.',
      examples: [
        'Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.',
      ],
    }),
    FatherCategoryId: Type.Union([
      Type.Integer({
        description: 'ID of the parent category, apply in case of category and subcategory.',
        examples: [2],
      }),
      Type.Null(),
    ]),
    GlobalCategoryId: Type.Integer({ description: 'Google Global Category ID.', examples: [222] }),
    Id: Type.Optional(
      Type.Integer({
        description:
          'Category unique identifier. If not informed, it will be automatically generated by VTEX.',
        examples: [1],
      }),
    ),
    IsActive: Type.Boolean({
      description: 'If true, the Category page becomes available in store.',
      examples: [true],
    }),
    Keywords: Type.String({
      description: 'Substitute words for the Category.',
      examples: ['Kitchen, Laundry, Appliances'],
    }),
    LomadeeCampaignCode: Type.Union([
      Type.String({
        description: 'This is a legacy field. Do not take this information into consideration.',
        examples: ['Sale'],
        deprecated: true,
      }),
      Type.Null(),
    ]),
    Name: Type.String({ description: 'Category name.', examples: ['Home Appliances'] }),
    Score: Type.Union([
      Type.Integer({ description: 'Score for search sorting order.', examples: [3] }),
      Type.Null(),
    ]),
    ShowBrandFilter: Type.Boolean({
      description: 'If true, the Category page displays a Brand filter.',
      examples: [true],
    }),
    ShowInStoreFront: Type.Boolean({
      description: 'If true, the Category is shown in the top and side menu.',
      examples: [true],
    }),
    StockKeepingUnitSelectionMode: Type.String({
      description: 'Defines how the SKU will be exhibited',
      examples: ['SPECIFICATION'],
    }),
    Title: Type.String({
      description: 'Text used in title tag for Category page.',
      examples: ['Home Appliances'],
    }),
  },
  {
    ref: 'CreateCategoryRequest',
    examples: [
      {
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
    ],
  },
)

export type CreateCategoryRequest = Static<typeof CreateCategoryRequestSchema>

export const CreateSellerRequestSchema = Type.Object(
  {
    ArchiveId: Type.Integer({ description: 'Seller archive ID.', examples: [1] }),
    CNPJ: Type.String({ description: 'Company registration number.', examples: ['12035072751'] }),
    CSCIdentification: Type.String({
      description: 'CSC identification.',
      examples: ['pedrostore'],
    }),
    CatalogSystemEndpoint: Type.String({
      description:
        "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
      examples: ['http://pedrostore.vtexcommercestable.com.br/api/catalog_system/'],
    }),
    CategoryCommissionPercentage: Type.Optional(
      Type.String({
        description:
          'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        examples: ['[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]'],
      }),
    ),
    DeliveryPolicy: Type.String({
      description:
        'Text describing the delivery policy previously agreed between the marketplace and the seller.',
      examples: ['Delivery policy text'],
    }),
    Description: Type.String({
      description:
        'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
      examples: ['Brief description'],
    }),
    Email: Type.String({
      description: 'Email of the admin responsible for the seller.',
      examples: ['breno@breno.com'],
    }),
    ExchangeReturnPolicy: Type.String({
      description:
        'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
      examples: ['Exchange return policy text'],
    }),
    FreightCommissionPercentage: Type.Number({
      description:
        'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
      examples: [0],
    }),
    FulfillmentEndpoint: Type.String({
      description:
        "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
      examples: [
        'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
      ],
    }),
    FulfillmentSellerId: Type.Integer({
      description:
        'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
      examples: [1],
    }),
    IsActive: Type.Boolean({
      description: 'If the selle is active (`true`) or not (`false`).',
      examples: [true],
    }),
    IsBetterScope: Type.Boolean({
      description:
        'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
      examples: [false],
    }),
    MerchantName: Type.Optional(
      Type.String({
        description:
          'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-payment--6k5JidhYRUxileNolY2VLx) article to know more.',
        examples: ['pedrostore'],
      }),
    ),
    Name: Type.String({
      description:
        "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
      examples: ['My pedrostore'],
    }),
    Password: Type.String({ description: 'Seller password.', examples: ['passoword'] }),
    ProductCommissionPercentage: Type.Number({
      description:
        'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
      examples: [0],
    }),
    SecutityPrivacyPolicy: Type.String({
      description:
        'Text describing the security policy previously agreed between the marketplace and the seller.',
      examples: ['Secutity privacy policy text'],
    }),
    SellerId: Type.String({
      description:
        "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
      examples: ['pedrostore'],
    }),
    SellerType: Type.Integer({ description: 'Seller type.', examples: [1] }),
    TrustPolicy: Type.Optional(
      Type.String({
        description:
          "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
        examples: ['Default'],
      }),
    ),
    UrlLogo: Type.String({ description: 'Seller URL logo.', examples: ['/myseller'] }),
    UseHybridPaymentOptions: Type.Boolean({
      description:
        'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
      examples: [false],
    }),
    UserName: Type.String({ description: 'Seller username.', examples: ['myseller'] }),
  },
  { ref: 'CreateSellerRequest' },
)

export type CreateSellerRequest = Static<typeof CreateSellerRequestSchema>

export const DimensionSchema = Type.Object(
  {
    cubicweight: Type.Number({ description: 'SKU Cubic Weight.' }),
    height: Type.Number({ description: 'SKU Height.' }),
    length: Type.Number({ description: 'SKU Length.' }),
    weight: Type.Number({ description: 'SKU Weight.' }),
    width: Type.Number({ description: 'SKU Width.' }),
  },
  {
    ref: 'Dimension',
    description: 'Object containing the SKU dimensions to be used on the shipping calculation.',
    examples: [{ cubicweight: 81.6833, height: 65, length: 58, weight: 10000, width: 130 }],
  },
)

export type Dimension = Static<typeof DimensionSchema>

export const GetCategoryTreeChildSchema = Type.Object(
  {
    MetaTagDescription: Type.String({
      description: 'Category page Meta tag description.',
      examples: ['New and used dolls for sale.'],
    }),
    Title: Type.String({ description: 'Category page title.', examples: ['Dolls'] }),
    children: Type.Array(Type.Any(), {
      description: "Array with information about the category's children.",
    }),
    hasChildren: Type.Boolean({
      description: 'If the category has a category child (`true`) or not (`false`).',
      examples: [true],
    }),
    id: Type.Integer({ description: 'Category ID.', examples: [1] }),
    name: Type.String({ description: 'Category name.', examples: ['Dolls'] }),
    url: Type.String({
      description: 'Category URL.',
      examples: ['https://lojadobreno.vtexcommercestable.com.br/dolls'],
    }),
  },
  {
    ref: 'GetCategoryTreeChild',
    examples: [
      {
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
    ],
  },
)

export type GetCategoryTreeChild = Static<typeof GetCategoryTreeChildSchema>

export const GetCategoryTreeSchema = Type.Object(
  {
    MetaTagDescription: Type.String({
      description: 'Category page Meta tag description.',
      examples: ['New and used toys for sale.'],
    }),
    Title: Type.String({ description: 'Category page title.', examples: ['Toys'] }),
    children: Type.Array(GetCategoryTreeChildSchema, {
      description: "Array with information about the category's children.",
    }),
    hasChildren: Type.Boolean({
      description: 'If the category has a category child (`true`) or not (`false`).',
      examples: [true],
    }),
    id: Type.Integer({ description: 'Category ID.', examples: [1] }),
    name: Type.String({ description: 'Category name.', examples: ['Toys'] }),
    url: Type.String({
      description: 'Category URL.',
      examples: ['https://lojadobreno.vtexcommercestable.com.br/toys'],
    }),
  },
  {
    ref: 'GetCategoryTree',
    examples: [
      {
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
    ],
  },
)

export type GetCategoryTree = Static<typeof GetCategoryTreeSchema>

export const ImageSchema = Type.Object(
  {
    FileId: Type.Integer({ description: 'SKU image ID.' }),
    ImageName: Type.Union([Type.String({ description: 'Image label.' }), Type.Null()]),
    ImageUrl: Type.String({ description: 'Image URL.' }),
  },
  {
    ref: 'Image',
    description: 'Object containing SKU images details.',
    examples: [
      {
        FileId: 168952,
        ImageName: '',
        ImageUrl: 'http://ambienteqa.vteximg.com.br/arquivos/ids/168952/7508800GG.jpg',
      },
    ],
  },
)

export type Image = Static<typeof ImageSchema>

export const ProductSpecificationSchema = Type.Object(
  {
    FieldId: Type.Integer({ description: 'Specification ID.' }),
    FieldName: Type.String({ description: 'Specification Name.' }),
    FieldValueIds: Type.Array(Type.Integer({ description: 'Specification Value ID.' }), {
      description: 'Array with related Specification Values IDs.',
    }),
    FieldValues: Type.Array(Type.String(), {
      description: 'Array with related Specification Values.',
    }),
  },
  {
    ref: 'ProductSpecification',
    examples: [
      {
        FieldId: 7,
        FieldName: 'Faixa Etária',
        FieldValueIds: [58, 56, 55, 52],
        FieldValues: ['5 a 6 anos', '7 a 8 anos', '9 a 10 anos', 'Acima de 10 anos'],
      },
    ],
  },
)

export type ProductSpecification = Static<typeof ProductSpecificationSchema>

export const RealDimensionSchema = Type.Object(
  {
    realCubicWeight: Type.Number({ description: 'Real SKU Cubic Weight.' }),
    realHeight: Type.Number({ description: 'Real SKU Height.' }),
    realLength: Type.Number({ description: 'Real SKU Length.' }),
    realWeight: Type.Number({ description: 'Real SKU Weight.' }),
    realWidth: Type.Number({ description: 'Real SKU Width.' }),
  },
  {
    ref: 'RealDimension',
    description: 'Object containing the real SKU dimensions, which appear in the product page.',
    examples: [
      {
        realCubicWeight: 274.1375,
        realHeight: 241,
        realLength: 65,
        realWeight: 9800,
        realWidth: 105,
      },
    ],
  },
)

export type RealDimension = Static<typeof RealDimensionSchema>

export const SkuSellerSchema = Type.Object(
  {
    FreightCommissionPercentage: Type.Number({
      description: 'Registered value for Seller Freight Commission.',
    }),
    IsActive: Type.Boolean({ description: 'Defines if the SKU is active.' }),
    ProductCommissionPercentage: Type.Number({
      description: 'Registered value for Seller Product Commission.',
    }),
    SellerId: Type.String({
      description:
        'SKU Seller ID. This is the ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
    }),
    SellerStockKeepingUnitId: Type.String({ description: 'SKU ID for the SKU Seller.' }),
    StockKeepingUnitId: Type.Integer({ description: 'SKU ID.' }),
  },
  {
    ref: 'SkuSeller',
    description: 'Object containing related SKU Sellers data.',
    examples: [
      {
        FreightCommissionPercentage: 0,
        IsActive: true,
        ProductCommissionPercentage: 0,
        SellerId: '1',
        SellerStockKeepingUnitId: '2001773',
        StockKeepingUnitId: 2001773,
      },
    ],
  },
)

export type SkuSeller = Static<typeof SkuSellerSchema>

export const SkuSpecificationSchema = Type.Object(
  {
    FieldId: Type.Integer({ description: 'Specification ID.' }),
    FieldName: Type.String({ description: 'Specification Name.' }),
    FieldValueIds: Type.Array(Type.Integer({ description: 'Specification Value ID.' }), {
      description: 'Array with related Specification Values IDs.',
    }),
    FieldValues: Type.Array(Type.String(), {
      description: 'Array with related Specification Values.',
    }),
  },
  {
    ref: 'SkuSpecification',
    description: 'Object containing related SKU Specifications.',
    examples: [{ FieldId: 102, FieldName: 'Cor', FieldValueIds: [266], FieldValues: ['Padrão'] }],
  },
)

export type SkuSpecification = Static<typeof SkuSpecificationSchema>

export const GetSKUAltIDSchema = Type.Object(
  {
    AlternateIdValues: Type.Array(Type.String({ description: 'Alternative SKU ID.' }), {
      description: 'Array with values of alternative SKU IDs.',
    }),
    AlternateIds: AlternateIdsSchema,
    Attachments: Type.Array(AttachmentSchema, {
      description: 'Array with Attachments ID that are related to the SKU.',
    }),
    BrandId: Type.String({ description: 'Brand ID.' }),
    BrandName: Type.String({ description: 'Brand Name.' }),
    CSCIdentification: Type.Union([
      Type.String({ description: 'SKU Seller Identification.' }),
      Type.Null(),
    ]),
    Categories: Type.Array(Type.String({ description: 'Category ID.' }), {
      description: 'Categories of the related product.',
    }),
    CategoriesFullPath: Type.Optional(
      Type.Array(Type.String({ description: 'Path composed by Category IDs separated by `/`.' }), {
        description: 'Path of Categories of the related product.',
      }),
    ),
    Collections: Type.Array(Type.String({ description: 'Collection ID.' }), {
      description: 'Array with Collections IDs that are related to the Product.',
    }),
    CommercialConditionId: Type.Integer({ description: 'SKU Commercial Condition ID.' }),
    ComplementName: Type.Optional(Type.String({ description: 'Product Complement Name.' })),
    DetailUrl: Type.String({ description: 'Product slug.' }),
    Dimension: DimensionSchema,
    EstimatedDateArrival: Type.Union([
      Type.String({
        description:
          'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
      }),
      Type.Null(),
    ]),
    Id: Type.Integer({ description: 'SKU ID.' }),
    ImageUrl: Type.String({ description: 'SKU image URL.' }),
    Images: Type.Array(ImageSchema, { description: 'Array of objects with SKU image details.' }),
    InformationSource: Type.Union([
      Type.String({ description: 'Information Source.' }),
      Type.Null(),
    ]),
    IsActive: Type.Boolean({ description: 'Defines if the SKU is active or not.' }),
    IsDirectCategoryActive: Type.Optional(
      Type.Boolean({ description: 'Indicates if the direct Product Category is active or not.' }),
    ),
    IsGiftCardRecharge: Type.Boolean({
      description:
        'Defines if the purchase of the SKU will generate reward value for the customer.',
    }),
    IsInventoried: Type.Boolean({ deprecated: true }),
    IsKit: Type.Boolean({ description: 'Defines if the SKU is part of a bundle.' }),
    IsProductActive: Type.Optional(
      Type.Boolean({ description: 'Defines if the product is active or not.' }),
    ),
    IsTransported: Type.Boolean({ deprecated: true }),
    KeyWords: Type.Optional(
      Type.Union([Type.String({ description: 'Keywords related to the product.' }), Type.Null()]),
    ),
    KitItems: Type.Array(Type.String({ description: 'SKU ID of each bundle component.' }), {
      description: 'Array with SKU IDs of bundle components.',
    }),
    ManufacturerCode: Type.String({ description: 'Product Supplier ID.' }),
    MeasurementUnit: Type.String({ description: 'Measurement unit.' }),
    ModalType: Type.Union([
      Type.String({
        description:
          'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
      }),
      Type.Null(),
    ]),
    NameComplete: Type.String({ description: 'Product Name and SKU Name combined.' }),
    PositionsInClusters: Type.Optional(
      Type.Record(Type.String(), Type.Integer({ description: 'Product Cluster ID.' }), {
        description:
          'Product Clusters position in each Cluster. Structure: "{Product Cluster ID}": {Position}.\n\n`{Product Cluster ID}` is a string, while `{Position}` is an integer.',
      }),
    ),
    ProductCategories: Type.Record(Type.String(), Type.String({ description: 'Category ID.' }), {
      description:
        'Object containing product categories. Structure: "{CategoryID}": "{CategoryName}". Both the key and the value are strings.',
    }),
    ProductCategoryIds: Type.String({
      description: 'Category path composed by category IDs separated by `/`.',
    }),
    ProductClusterHighlights: Type.Optional(
      Type.Record(Type.String(), Type.String({ description: 'Product Cluster ID.' }), {
        description:
          'Product Clusters Highlights. Structure: "{Product Cluster ID}": "{Product Cluster Name}". Both the key and the value are strings.',
      }),
    ),
    ProductClusterNames: Type.Optional(
      Type.Record(Type.String(), Type.String({ description: 'Product Cluster ID.' }), {
        description:
          'Product Clusters Names. Structure: "{Product Cluster ID}": "{Product Cluster Name}". Both the key and the value are strings.',
      }),
    ),
    ProductClustersIds: Type.String({
      description: 'Product Cluster IDs separated by comma (`,`).',
    }),
    ProductDescription: Type.String({ description: 'Product Description. HTML is allowed.' }),
    ProductFinalScore: Type.Optional(Type.Integer({ description: 'Product Final Score.' })),
    ProductGlobalCategoryId: Type.Union([
      Type.Integer({ description: 'Product Global Category ID.' }),
      Type.Null(),
    ]),
    ProductId: Type.Integer({ description: 'Product ID.' }),
    ProductIsVisible: Type.Optional(
      Type.Boolean({ description: 'Defines if the product is visible or not.' }),
    ),
    ProductName: Type.String({ description: 'Product Name.' }),
    ProductRefId: Type.Optional(Type.String({ description: 'Product Reference ID.' })),
    ProductSpecifications: Type.Array(ProductSpecificationSchema, {
      description: 'Array with related Product Specifications.',
    }),
    RealDimension: RealDimensionSchema,
    ReleaseDate: Type.Optional(
      Type.Union([Type.String({ description: 'Release date of the product.' }), Type.Null()]),
    ),
    RewardValue: Type.Number({ description: 'Reward value related to the SKU.' }),
    SalesChannels: Type.Array(Type.Integer({ description: 'Trade policy ID.' }), {
      description: 'Array of trade policy IDs.',
    }),
    Services: Type.Array(
      Type.String({ description: 'Service IDs of each service related to the SKU.' }),
      { description: 'Array with Service IDs that are related to the SKU.' },
    ),
    ShowIfNotAvailable: Type.Optional(
      Type.Boolean({ description: 'Defines if the product will be shown if it is not available.' }),
    ),
    SkuName: Type.String({ description: 'SKU Name.' }),
    SkuSellers: Type.Array(SkuSellerSchema, { description: 'Array with related Sellers data.' }),
    SkuSpecifications: Type.Array(SkuSpecificationSchema, {
      description: 'Array with related SKU Specifications.',
    }),
    TaxCode: Type.Optional(Type.String({ description: 'SKU Tax Code.' })),
    UnitMultiplier: Type.Number({
      description:
        'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
    }),
  },
  {
    ref: 'GetSKUAltID',
    examples: [
      {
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
    ],
  },
)

export type GetSKUAltID = Static<typeof GetSKUAltIDSchema>

export const GetSKUandContextSchema = Type.Object(
  {
    AlternateIdValues: Type.Array(Type.String(), {
      description: 'Array with values of alternative SKU IDs.',
    }),
    AlternateIds: AlternateIdsSchema,
    Attachments: Type.Array(AttachmentSchema, {
      description: 'Array with Attachments ID that are related to the SKU.',
    }),
    BrandId: Type.String({ description: 'Product Brand ID.' }),
    BrandName: Type.String({ description: 'Product Brand Name.' }),
    CSCIdentification: Type.Union([
      Type.String({ description: 'SKU Seller identification.' }),
      Type.Null(),
    ]),
    Categories: Type.Array(Type.String({ description: 'Category ID.' }), {
      description: 'Array with Categories from the related Product.',
    }),
    Collections: Type.Array(Type.String({ description: 'Collection ID.' }), {
      description: 'Array with Collections ID that are related to the Product.',
    }),
    CommercialConditionId: Type.Integer({ description: 'SKU Commercial Condition ID.' }),
    ComplementName: Type.Optional(Type.String({ description: 'Product Complement Name.' })),
    DetailUrl: Type.String({ description: 'Product URL.' }),
    Dimension: DimensionSchema,
    EstimatedDateArrival: Type.Union([
      Type.String({
        description:
          'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
      }),
      Type.Null(),
    ]),
    Id: Type.Integer({ description: 'SKU ID.' }),
    ImageUrl: Type.String({ description: 'SKU image URL.' }),
    Images: Type.Array(ImageSchema, { description: 'Array with SKU images.' }),
    InformationSource: Type.Union([
      Type.String({ description: 'Information Source.' }),
      Type.Null(),
    ]),
    IsActive: Type.Boolean({ description: 'Defines if the SKU is active or not.' }),
    IsGiftCardRecharge: Type.Boolean({
      description: 'Defines if the purchase will generate a reward.',
    }),
    IsInventoried: Type.Union([Type.Boolean({ deprecated: true }), Type.Null()]),
    IsKit: Type.Boolean({ description: 'Defines if the SKU is part of a bundle.' }),
    IsProductActive: Type.Optional(
      Type.Boolean({ description: 'Defines if the product is active or not.' }),
    ),
    IsTransported: Type.Union([Type.Boolean({ deprecated: true }), Type.Null()]),
    KeyWords: Type.Optional(
      Type.Union([Type.String({ description: 'Keywords related to the product.' }), Type.Null()]),
    ),
    KitItems: Type.Array(Type.String({ description: 'SKU ID.' }), {
      description: 'Array with SKU IDs of bundle components.',
    }),
    ManufacturerCode: Type.String({ description: 'Product Supplier ID.' }),
    MeasurementUnit: Type.String({ description: 'SKU Measurement Unit.' }),
    ModalType: Type.Union([Type.String({ description: 'Modal Type.' }), Type.Null()]),
    NameComplete: Type.String({ description: 'Product Name and SKU Name concatenated.' }),
    ProductCategories: Type.Record(Type.String(), Type.String({ description: 'Category ID.' }), {
      description:
        'Object containing product categories. Structure: "{CategoryID}": "{CategoryName}".',
    }),
    ProductCategoryIds: Type.String({ description: 'Category Hierarchy with Category IDs.' }),
    ProductClustersIds: Type.String({ description: 'Product Clusters IDs.' }),
    ProductDescription: Type.String({ description: 'Product Description. HTML is allowed.' }),
    ProductFinalScore: Type.Optional(Type.Integer({ description: 'Product Final Score.' })),
    ProductGlobalCategoryId: Type.Union([
      Type.Integer({ description: 'Global Category ID.' }),
      Type.Null(),
    ]),
    ProductId: Type.Integer({ description: 'ID of the related Product.' }),
    ProductIsVisible: Type.Optional(
      Type.Boolean({ description: 'Defines if the product is visible or not.' }),
    ),
    ProductName: Type.String({ description: 'Product Name.' }),
    ProductRefId: Type.Optional(
      Type.String({ description: 'Reference ID of the related Product.' }),
    ),
    ProductSpecifications: Type.Array(ProductSpecificationSchema, {
      description: 'Array with related Product Specifications.',
    }),
    RealDimension: RealDimensionSchema,
    ReleaseDate: Type.Optional(
      Type.Union([Type.String({ description: 'Release date of the product.' }), Type.Null()]),
    ),
    RewardValue: Type.Number({ description: 'Reward value related to the SKU.' }),
    SalesChannels: Type.Array(Type.Integer(), {
      description: 'Array with the ID of all the Sales Channels that are related to the product.',
    }),
    Services: Type.Array(Type.String({ description: 'Service ID.' }), {
      description: 'Array with Service IDs that are related to the SKU.',
    }),
    ShowIfNotAvailable: Type.Optional(
      Type.Boolean({ description: 'Defines if the product will be shown if it is not available.' }),
    ),
    SkuName: Type.String({ description: 'SKU Name.' }),
    SkuSellers: Type.Array(SkuSellerSchema, { description: 'Array with SKU Sellers data.' }),
    SkuSpecifications: Type.Array(SkuSpecificationSchema, {
      description: 'Array with related SKU Specifications.',
    }),
    TaxCode: Type.Optional(Type.String({ description: 'SKU Tax Code.' })),
    UnitMultiplier: Type.Number({
      description:
        'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
    }),
  },
  {
    ref: 'GetSKUandContext',
    examples: [
      {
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
    ],
  },
)

export type GetSKUandContext = Static<typeof GetSKUandContextSchema>

export const GetSpecFieldValueSchema = Type.Object(
  {
    FieldValueId: Type.Integer({ description: 'Specification Field Value ID.' }),
    IsActive: Type.Boolean({
      description: 'Defines if the Specification Field is active (`true`) or inactive (`false`).',
    }),
    Position: Type.Integer({ description: 'Specification Field Value Position.' }),
    Value: Type.String({ description: 'Specification Field Value.' }),
  },
  {
    ref: 'GetSpecFieldValue',
    examples: [{ FieldValueId: 52, IsActive: true, Position: 1, Value: '0 a 6 meses' }],
  },
)

export type GetSpecFieldValue = Static<typeof GetSpecFieldValueSchema>

export const GetorUpdateProductSpecificationSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'ID of the Specification.', examples: [7] })),
    Name: Type.Optional(
      Type.String({ description: 'Name of the Specification.', examples: ['Fabric'] }),
    ),
    Value: Type.Array(Type.String({ description: 'Specification value.', examples: ['Cotton'] }), {
      description: 'Array with Specification values.',
    }),
  },
  {
    ref: 'GetorUpdateProductSpecification',
    examples: [{ Id: 30, Name: 'Material', Value: ['Iron', 'Plastic'] }],
  },
)

export type GetorUpdateProductSpecification = Static<typeof GetorUpdateProductSpecificationSchema>

export const SKUFileSchema = Type.String({
  ref: 'SKUFile',
  description: 'The image file has a size limit of 3200 x 3200 pixels.',
})

export type SKUFile = Static<typeof SKUFileSchema>

export const SKUFileURLSchema = Type.Object(
  {
    IsMain: Type.Optional(
      Type.Boolean({
        description: 'Defines if the Image is the main image of the SKU.',
        examples: [true],
      }),
    ),
    Label: Type.Optional(Type.String({ description: 'SKU image label.', examples: ['Main'] })),
    Name: Type.String({ description: 'SKU image name.', examples: ['Nike-Red-Janoski-1'] }),
    Text: Type.Optional(
      Type.Union([
        Type.String({ description: 'General text of the image.', examples: ['Nike-Red-Janoski'] }),
        Type.Null(),
      ]),
    ),
    Url: Type.String({
      description:
        "External Image's URL.  The URL must start with the protocol identifier (`http://` or `https://`) and end with the file extension (`.jpg`, `.png` or `.gif`).",
      examples: ['https://m.media-amazon.com/images/I/610G2-sJx5L._AC_UX695_.jpg'],
    }),
  },
  { ref: 'SKUFileURL' },
)

export type SKUFileURL = Static<typeof SKUFileURLSchema>

export const SKUServiceSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'SKU Service ID.', examples: [1] })),
    IsActive: Type.Optional(
      Type.Boolean({
        description: 'Defines if the SKU Service is active or not.',
        examples: [true],
      }),
    ),
    Name: Type.Optional(
      Type.String({
        description: 'SKU Service Name. Maximum of 50 characters.',
        examples: ['Engraving'],
      }),
    ),
    SkuId: Type.Optional(Type.Integer({ description: 'SKU ID.', examples: [1] })),
    SkuServiceTypeId: Type.Optional(
      Type.Integer({ description: 'SKU Service Type ID.', examples: [1] }),
    ),
    SkuServiceValueId: Type.Optional(
      Type.Integer({ description: 'SKU Service Value ID.', examples: [1] }),
    ),
    Text: Type.Optional(
      Type.String({
        description: 'Internal description of the SKU Service. Maximum of 100 characters.',
        examples: ['Name engraving additional service.'],
      }),
    ),
  },
  {
    ref: 'SKUService',
    examples: [
      {
        Id: 1,
        IsActive: false,
        Name: 'name',
        SkuId: 1,
        SkuServiceTypeId: 1,
        SkuServiceValueId: 1,
        Text: 'text',
      },
    ],
  },
)

export type SKUService = Static<typeof SKUServiceSchema>

export const SKUServiceTypeRequestSchema = Type.Object(
  {
    IsActive: Type.Optional(
      Type.Boolean({
        description: 'Defines if the SKU Service Type is active or not.',
        default: true,
      }),
    ),
    IsGiftCard: Type.Boolean({
      description: 'Defines if the SKU Service Type is displayed as a Gift Card.',
      examples: [false],
    }),
    IsRequired: Type.Boolean({
      description: 'Defines if the SKU Service type is mandatory.',
      examples: [false],
    }),
    Name: Type.Optional(
      Type.String({
        description: 'SKU Service Type Name. Maximum of 100 characters.',
        default: 'Test API Sku Services',
      }),
    ),
    ShowOnAttachmentFront: Type.Boolean({
      description: 'Defines if the SKU Service Type has an attachment.',
      examples: [false],
    }),
    ShowOnCartFront: Type.Boolean({
      description: 'Defines if the SKU Service Type is displayed on the cart screen.',
      examples: [false],
    }),
    ShowOnFileUpload: Type.Boolean({
      description: 'Defines if the SKU Service Type can be associated with an attachment or not.',
      examples: [false],
    }),
    ShowOnProductFront: Type.Boolean({
      description: 'Deprecated',
      examples: [false],
      deprecated: true,
    }),
  },
  { ref: 'SKUServiceTypeRequest' },
)

export type SKUServiceTypeRequest = Static<typeof SKUServiceTypeRequestSchema>

export const SKUServiceTypeResponseSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'SKU Service Type ID.', examples: [2] })),
    IsActive: Type.Optional(
      Type.Boolean({
        description: 'Defines if the SKU Service Type is active or not.',
        examples: [true],
      }),
    ),
    IsGiftCard: Type.Optional(
      Type.Boolean({
        description: 'Defines if the SKU Service Type is displayed as a Gift Card.',
        default: false,
      }),
    ),
    IsRequired: Type.Optional(
      Type.Boolean({
        description: 'Defines if the SKU Service type is mandatory.',
        default: false,
      }),
    ),
    Name: Type.Optional(
      Type.String({
        description: 'SKU Service Type Name. Maximum of 100 characters.',
        examples: ['Test API Sku Services'],
      }),
    ),
    ShowOnAttachmentFront: Type.Optional(
      Type.Boolean({
        description: 'Defines if the SKU Service Type has an attachment.',
        default: false,
      }),
    ),
    ShowOnCartFront: Type.Optional(
      Type.Boolean({
        description: 'Defines if the SKU Service Type is displayed on the cart screen.',
        examples: [false],
      }),
    ),
    ShowOnFileUpload: Type.Optional(
      Type.Boolean({
        description: 'Defines if the SKU Service Type can be associated with an attachment or not.',
        default: false,
      }),
    ),
    ShowOnProductFront: Type.Optional(
      Type.Boolean({ description: 'Deprecated.', examples: [false], deprecated: true }),
    ),
  },
  {
    ref: 'SKUServiceTypeResponse',
    examples: [
      {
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
    ],
  },
)

export type SKUServiceTypeResponse = Static<typeof SKUServiceTypeResponseSchema>

export const SKUServiceValueRequestSchema = Type.Object(
  {
    Cost: Type.Number({ description: 'SKU Service Value cost.', examples: [10.5] }),
    Name: Type.String({
      description: 'SKU Service Value name. Maximum of 100 characters.',
      examples: ['Test ServiceValue API'],
    }),
    SkuServiceTypeId: Type.Integer({ description: 'SKU Service Type ID.', examples: [2] }),
    Value: Type.Number({ description: 'SKU Service Value value.', examples: [10.5] }),
  },
  {
    ref: 'SKUServiceValueRequest',
    examples: [{ Cost: 10.5, Name: 'Test ServiceValue API', SkuServiceTypeId: 2, Value: 10.5 }],
  },
)

export type SKUServiceValueRequest = Static<typeof SKUServiceValueRequestSchema>

export const SKUServiceValueResponseSchema = Type.Object(
  {
    Cost: Type.Number({ description: 'SKU Service Value cost.', examples: [10.5] }),
    Id: Type.Optional(Type.Integer({ description: 'SKU Service Value ID.', examples: [2] })),
    Name: Type.String({
      description: 'SKU Service Value name. Maximum of 100 characters.',
      examples: ['Test ServiceValue API'],
    }),
    SkuServiceTypeId: Type.Integer({ description: 'SKU Service Type ID.', examples: [2] }),
    Value: Type.Number({ description: 'SKU Service Value value.', examples: [10.5] }),
  },
  {
    ref: 'SKUServiceValueResponse',
    examples: [
      { Cost: 10.5, Id: 2, Name: 'Test ServiceValue API', SkuServiceTypeId: 2, Value: 10.5 },
    ],
  },
)

export type SKUServiceValueResponse = Static<typeof SKUServiceValueResponseSchema>

export const SKUSpecificationResponseSchema = Type.Object(
  {
    FieldId: Type.Optional(Type.Integer({ description: 'Specification ID.' })),
    FieldValueId: Type.Optional(
      Type.Integer({
        description: 'Specification Value ID. Required only for `FieldTypeId` as `5`, `6` and `7`.',
      }),
    ),
    Id: Type.Optional(
      Type.Integer({
        description:
          'ID of the association of the specification and the SKU. This ID is used to update or delete the specification.',
      }),
    ),
    SkuId: Type.Optional(Type.Integer({ description: 'SKU ID.' })),
    Text: Type.Optional(
      Type.String({
        description:
          'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
      }),
    ),
  },
  {
    ref: 'SKUSpecificationResponse',
    examples: [{ FieldId: 193, FieldValueId: 360, Id: 1505, SkuId: 1234568387, Text: 'Size 10' }],
  },
)

export type SKUSpecificationResponse = Static<typeof SKUSpecificationResponseSchema>

export const SkuComplementSchema = Type.Array(
  Type.Object({
    ComplementTypeId: Type.Optional(
      Type.Integer({
        description:
          'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
      }),
    ),
    Id: Type.Optional(
      Type.Integer({ description: 'SKU Complement’s unique numerical identifier.' }),
    ),
    ParentSkuId: Type.Optional(
      Type.Integer({ description: 'ID of the Parent SKU, where the Complement will be inserted.' }),
    ),
    SkuId: Type.Optional(
      Type.Integer({
        description: 'ID of the SKU which will be inserted as a Complement in the Parent SKU.',
      }),
    ),
  }),
  { ref: 'SkuComplement', examples: [[{ ComplementTypeId: 1, Id: 61, ParentSkuId: 1, SkuId: 7 }]] },
)

export type SkuComplement = Static<typeof SkuComplementSchema>

export const SkuKitSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Integer({ description: 'SKU Kit ID, same as `StockKeepingUnitParent`.' }),
    ),
    Quantity: Type.Optional(Type.Integer({ description: 'Component quantity.' })),
    StockKeepingUnitId: Type.Optional(
      Type.Integer({ description: 'SKU ID of the kit component.' }),
    ),
    StockKeepingUnitParent: Type.Optional(Type.Integer({ description: 'Parent SKU ID.' })),
    UnitPrice: Type.Optional(Type.Integer({ description: 'Component price per unit.' })),
  },
  {
    ref: 'SkuKit',
    examples: [
      { Id: 7, Quantity: 1, StockKeepingUnitId: 1, StockKeepingUnitParent: 7, UnitPrice: 50 },
    ],
  },
)

export type SkuKit = Static<typeof SkuKitSchema>

export const SkulistbyProductIdSchema = Type.Object(
  {
    ActivateIfPossible: Type.Optional(
      Type.Boolean({
        description:
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
      }),
    ),
    CommercialConditionId: Type.Optional(
      Type.Integer({ description: 'SKU Commercial Condition ID.' }),
    ),
    CubicWeight: Type.Optional(
      Type.Number({
        description:
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
      }),
    ),
    DateUpdated: Type.Optional(
      Type.String({ description: 'Date when the product was updated for the most recent time.' }),
    ),
    EstimatedDateArrival: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        }),
        Type.Null(),
      ]),
    ),
    FlagKitItensSellApart: Type.Optional(
      Type.Boolean({ description: 'Defines if the SKU bundle items can be sold separately.' }),
    ),
    Height: Type.Optional(Type.Number({ description: 'SKU Height.' })),
    Id: Type.Optional(Type.Integer({ description: 'SKU ID.' })),
    InternalNote: Type.Optional(
      Type.Union([Type.String({ description: 'Internal note.' }), Type.Null()]),
    ),
    IsActive: Type.Optional(Type.Boolean({ description: 'Defines if the SKU is active or not.' })),
    IsDynamicKit: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    IsGiftCardRecharge: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Defines if the purchase of the SKU will generate reward value for the customer.',
        }),
        Type.Null(),
      ]),
    ),
    IsInventoried: Type.Optional(Type.Union([Type.Boolean({ deprecated: true }), Type.Null()])),
    IsKit: Type.Optional(
      Type.Boolean({
        description:
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
      }),
    ),
    IsPersisted: Type.Optional(Type.Boolean({ description: 'Defines if the SKU is persisted.' })),
    IsRemoved: Type.Optional(
      Type.Boolean({ description: 'Defines if the SKU is removed.', deprecated: true }),
    ),
    IsTransported: Type.Optional(Type.Union([Type.Boolean({ deprecated: true }), Type.Null()])),
    Length: Type.Optional(Type.Number({ description: 'SKU Length.' })),
    ManufacturerCode: Type.Optional(Type.String({ description: 'Product Supplier ID.' })),
    MeasurementUnit: Type.Optional(Type.String({ description: 'Measurement unit.' })),
    ModalId: Type.Optional(Type.Integer({ description: 'Delivery Method (Modal Type) ID.' })),
    ModalType: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        }),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(Type.String({ description: 'SKU Name.' })),
    Position: Type.Optional(Type.Integer({ description: 'SKU Position.' })),
    ProductId: Type.Optional(Type.Integer({ description: 'Product ID.' })),
    RealHeight: Type.Optional(
      Type.Union([Type.Number({ description: 'Real SKU Height.' }), Type.Null()]),
    ),
    RealLength: Type.Optional(
      Type.Union([Type.Number({ description: 'Real SKU Length.' }), Type.Null()]),
    ),
    RealWeightKg: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Real Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        }),
        Type.Null(),
      ]),
    ),
    RealWidth: Type.Optional(
      Type.Union([Type.Number({ description: 'Real SKU Width.' }), Type.Null()]),
    ),
    RefId: Type.Optional(Type.String({ description: 'Product Reference ID.' })),
    ReferenceStockKeepingUnitId: Type.Optional(
      Type.Union([Type.String({ description: 'SKU Reference ID.' }), Type.Null()]),
    ),
    RewardValue: Type.Optional(
      Type.Union([Type.Number({ description: 'Reward value related to the SKU.' }), Type.Null()]),
    ),
    UnitMultiplier: Type.Optional(
      Type.Number({
        description:
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
      }),
    ),
    WeightKg: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        }),
        Type.Null(),
      ]),
    ),
    Width: Type.Optional(Type.Number({ description: 'SKU Width.' })),
    isKitOptimized: Type.Optional(
      Type.Boolean({ description: 'Defines if the SKU is a Optimized bundle.' }),
    ),
  },
  {
    ref: 'SkulistbyProductId',
    examples: [
      {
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
    ],
  },
)

export type SkulistbyProductId = Static<typeof SkulistbyProductIdSchema>

export const SpecificationGroupInsertRequestSchema = Type.Object(
  {
    CategoryId: Type.Integer({ description: 'Category ID.' }),
    Name: Type.String({ description: 'Specification Group Name.' }),
  },
  { ref: 'SpecificationGroupInsertRequest', examples: [{ CategoryId: 1, Name: 'GroupName1' }] },
)

export type SpecificationGroupInsertRequest = Static<typeof SpecificationGroupInsertRequestSchema>

export const SpecificationsGroupSchema = Type.Object(
  {
    CategoryId: Type.Union([Type.Integer({ description: 'Category ID.' }), Type.Null()]),
    Id: Type.Integer({ description: 'Specification Group ID.' }),
    Name: Type.String({ description: 'Specification Group Name.' }),
    Position: Type.Union([
      Type.Integer({ description: 'Specification Group Position.' }),
      Type.Null(),
    ]),
  },
  { ref: 'SpecificationsGroup', examples: [{ CategoryId: 1, Id: 4, Name: 'Sizes', Position: 1 }] },
)

export type SpecificationsGroup = Static<typeof SpecificationsGroupSchema>

export const SpecificationsInsertFieldRequestSchema = Type.Object(
  {
    CategoryId: Type.Union([Type.Integer({ description: 'Category ID.' }), Type.Null()]),
    DefaultValue: Type.Union([
      Type.String({ description: 'Specification Field default Value.' }),
      Type.Null(),
    ]),
    Description: Type.Union([
      Type.String({ description: 'Specification Field Description.' }),
      Type.Null(),
    ]),
    FieldGroupId: Type.Integer({ description: 'Specification Field Group ID.' }),
    FieldGroupName: Type.String({ description: 'Specification Field Group Name.' }),
    FieldId: Type.Union([Type.Integer({ description: 'Specification Field ID.' }), Type.Null()]),
    FieldTypeId: Type.Integer({ description: 'Specification Field Type ID.' }),
    FieldValueId: Type.Union([
      Type.Integer({ description: 'Specification Field Value ID.' }),
      Type.Null(),
    ]),
    IsActive: Type.Boolean({
      description: 'Defines if the Specification Field is active. The default value is `true`.',
    }),
    IsFilter: Type.Boolean({
      description:
        'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
    }),
    IsOnProductDetails: Type.Boolean({
      description:
        'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
    }),
    IsRequired: Type.Boolean({
      description: 'Makes the Specification Field mandatory (`true`) or optional (`false`).',
    }),
    IsSideMenuLinkActive: Type.Boolean({
      description:
        'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
    }),
    IsStockKeepingUnit: Type.Boolean({
      description:
        'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
    }),
    IsTopMenuLinkActive: Type.Boolean({
      description:
        "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
    }),
    IsWizard: Type.Boolean({ description: 'Deprecated field.', deprecated: true }),
    Name: Type.String({ description: 'Specification Field ID.' }),
    Position: Type.Integer({ description: 'Specification Field Position.' }),
  },
  {
    ref: 'SpecificationsInsertFieldRequest',
    examples: [
      {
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
    ],
  },
)

export type SpecificationsInsertFieldRequest = Static<typeof SpecificationsInsertFieldRequestSchema>

export const SpecificationsInsertFieldUpdateRequestSchema = Type.Object(
  {
    CategoryId: Type.Union([Type.Integer({ description: 'Category ID.' }), Type.Null()]),
    DefaultValue: Type.Union([
      Type.String({ description: 'Specification Field default Value.' }),
      Type.Null(),
    ]),
    Description: Type.Union([
      Type.String({ description: 'Specification Field Description.' }),
      Type.Null(),
    ]),
    FieldGroupId: Type.Integer({ description: 'Specification Field Group ID.' }),
    FieldGroupName: Type.String({ description: 'Specification Field Group Name.' }),
    FieldId: Type.Union([Type.Integer({ description: 'Specification Field ID.' }), Type.Null()]),
    FieldTypeId: Type.Integer({ description: 'Specification Field Type ID.' }),
    FieldValueId: Type.Optional(
      Type.Union([Type.Integer({ description: 'Specification Field Value ID.' }), Type.Null()]),
    ),
    IsActive: Type.Boolean({
      description: 'Enables(`true`) or disables (`false`) the Specification Field.',
      examples: [true],
    }),
    IsFilter: Type.Boolean({
      description:
        'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
    }),
    IsOnProductDetails: Type.Boolean({
      description:
        'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
    }),
    IsRequired: Type.Boolean({
      description: 'Makes the Specification Field mandatory (`true`) or optional (`false`).',
    }),
    IsSideMenuLinkActive: Type.Boolean({
      description:
        'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
      examples: [false],
    }),
    IsStockKeepingUnit: Type.Boolean({
      description:
        'If `true`, it will be added as a SKU specification field. If `false`, it will be added as a product specification field.',
    }),
    IsTopMenuLinkActive: Type.Boolean({
      description:
        "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
    }),
    IsWizard: Type.Boolean({ description: 'Deprecated field.', deprecated: true }),
    Name: Type.String({ description: 'Specification Field ID.' }),
    Position: Type.Integer({ description: 'Specification Field Position.' }),
  },
  { ref: 'SpecificationsInsertFieldUpdateRequest' },
)

export type SpecificationsInsertFieldUpdateRequest = Static<
  typeof SpecificationsInsertFieldUpdateRequestSchema
>

export const SpecificationsInsertFieldValueRequestSchema = Type.Object(
  {
    FieldId: Type.Integer({ description: 'Specification Field ID.' }),
    IsActive: Type.Boolean({
      description:
        'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
    }),
    Name: Type.String({ description: 'Specification Field Value Name.' }),
    Position: Type.Integer({ description: 'Specification Field Value Position.' }),
    Text: Type.String({ description: 'Specification Field Value Description.' }),
  },
  {
    ref: 'SpecificationsInsertFieldValueRequest',
    examples: [
      {
        FieldId: 34,
        FieldValueId: 143,
        IsActive: true,
        Name: 'Cotton',
        Position: 100,
        Text: 'Cotton fibers',
      },
    ],
  },
)

export type SpecificationsInsertFieldValueRequest = Static<
  typeof SpecificationsInsertFieldValueRequestSchema
>

export const SpecificationsUpdateFieldValueRequestSchema = Type.Object(
  {
    FieldId: Type.Union([Type.Integer({ description: 'Specification Field ID.' }), Type.Null()]),
    IsActive: Type.Boolean({
      description:
        'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
    }),
    Name: Type.String({ description: 'Specification Field Value Name.' }),
    Position: Type.Integer({ description: 'Specification Field Position.' }),
    Text: Type.Union([
      Type.String({ description: 'Specification Field Value Description.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'SpecificationsUpdateFieldValueRequest',
    examples: [
      {
        FieldId: 1,
        FieldValueId: 143,
        IsActive: true,
        Name: 'Cotton',
        Position: 100,
        Text: 'Cotton fibers',
      },
    ],
  },
)

export type SpecificationsUpdateFieldValueRequest = Static<
  typeof SpecificationsUpdateFieldValueRequestSchema
>

export const SupplierRequestSchema = Type.Object(
  {
    CellPhone: Type.String({ description: 'Supplier Cellphone.', examples: ['4444444444'] }),
    Cnpj: Type.String({ description: 'Corporate legal ID.', examples: ['33304981001272'] }),
    CorporateName: Type.String({ description: 'Supplier Corporate Name.', examples: ['TopStore'] }),
    CorportePhone: Type.String({
      description: 'Supplier Corporate Phone.',
      examples: ['5555555555'],
    }),
    Email: Type.String({ description: 'Supplier email.', examples: ['email@email.com'] }),
    IsActive: Type.Boolean({
      description: 'Defines if the Supplier is active (`true`) or not (`false`).',
      examples: [false],
    }),
    Name: Type.String({ description: 'Supplier Name.', examples: ['Supplier'] }),
    Phone: Type.String({ description: 'Supplier Phone.', examples: ['3333333333'] }),
    StateInscription: Type.String({ description: 'State Inscription.', examples: ['123456'] }),
  },
  { ref: 'SupplierRequest' },
)

export type SupplierRequest = Static<typeof SupplierRequestSchema>

export const SupplierResponseSchema = Type.Object(
  {
    CellPhone: Type.Optional(
      Type.String({ description: 'Supplier Cellphone.', examples: ['4444444444'] }),
    ),
    Cnpj: Type.Optional(
      Type.String({ description: 'Corporate legal ID.', examples: ['33304981001272'] }),
    ),
    CorporateName: Type.Optional(
      Type.String({ description: 'Supplier Corporate Name.', examples: ['TopStore'] }),
    ),
    CorportePhone: Type.Optional(
      Type.String({ description: 'Supplier Corporate Phone.', examples: ['5555555555'] }),
    ),
    Email: Type.Optional(
      Type.String({ description: 'Supplier email.', examples: ['email@email.com'] }),
    ),
    Id: Type.Optional(
      Type.Integer({ description: 'Supplier unique identifier code.', examples: [123] }),
    ),
    IsActive: Type.Optional(
      Type.Boolean({
        description: 'Defines if the Supplier is active (`true`) or not (`false`).',
        examples: [false],
      }),
    ),
    Name: Type.Optional(Type.String({ description: 'Supplier Name.', examples: ['Supplier'] })),
    Phone: Type.Optional(Type.String({ description: 'Supplier Phone.', examples: ['3333333333'] })),
    StateInscription: Type.Optional(
      Type.String({ description: 'State Inscription.', examples: ['123456'] }),
    ),
  },
  { ref: 'SupplierResponse' },
)

export type SupplierResponse = Static<typeof SupplierResponseSchema>

export const UpdateSellerRequestSchema = Type.Object(
  {
    ArchiveId: Type.Integer({ description: 'Seller archive ID.', examples: [1] }),
    CNPJ: Type.String({ description: 'Company registration number.', examples: ['12035072751'] }),
    CSCIdentification: Type.String({
      description: 'CSC identification.',
      examples: ['pedrostore'],
    }),
    CatalogSystemEndpoint: Type.String({
      description:
        "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
      examples: ['http://pedrostore.vtexcommercestable.com.br/api/catalog_system/'],
    }),
    CategoryCommissionPercentage: Type.Optional(
      Type.String({
        description:
          'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        examples: ['[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]'],
      }),
    ),
    DeliveryPolicy: Type.String({
      description:
        'Text describing the delivery policy previously agreed between the marketplace and the seller.',
      examples: ['Delivery policy text'],
    }),
    Description: Type.String({
      description:
        'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
      examples: ['Brief description'],
    }),
    Email: Type.String({
      description: 'Email of the admin responsible for the seller.',
      examples: ['breno@breno.com'],
    }),
    ExchangeReturnPolicy: Type.String({
      description:
        'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
      examples: ['Exchange return policy text'],
    }),
    FreightCommissionPercentage: Type.Number({
      description:
        'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
      examples: [0],
    }),
    FulfillmentEndpoint: Type.String({
      description:
        "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
      examples: [
        'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
      ],
    }),
    FulfillmentSellerId: Type.Integer({
      description:
        'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
      examples: [1],
    }),
    IsActive: Type.Boolean({
      description: 'If the selle is active (`true`) or not (`false`).',
      examples: [true],
    }),
    IsBetterScope: Type.Boolean({
      description:
        'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
      examples: [false],
    }),
    MerchantName: Type.Optional(
      Type.String({
        description:
          'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-payment--6k5JidhYRUxileNolY2VLx) article to know more.',
        examples: ['pedrostore'],
      }),
    ),
    Name: Type.String({
      description:
        "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
      examples: ['My pedrostore'],
    }),
    Password: Type.String({ description: 'Seller password.', examples: ['passoword'] }),
    ProductCommissionPercentage: Type.Number({
      description:
        'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
      examples: [0],
    }),
    SecutityPrivacyPolicy: Type.String({
      description:
        'Text describing the security policy previously agreed between the marketplace and the seller.',
      examples: ['Secutity privacy policy text'],
    }),
    SellerId: Type.String({
      description:
        'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
      examples: ['pedrostore'],
    }),
    SellerType: Type.Integer({ description: 'Seller type.', examples: [1] }),
    TrustPolicy: Type.Optional(
      Type.String({
        description:
          "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
        examples: ['Default'],
      }),
    ),
    UrlLogo: Type.String({ description: 'Seller URL logo.', examples: ['/myseller'] }),
    UseHybridPaymentOptions: Type.Boolean({
      description:
        'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
      examples: [false],
    }),
    UserName: Type.String({ description: 'Seller username.', examples: ['myseller'] }),
  },
  { ref: 'UpdateSellerRequest' },
)

export type UpdateSellerRequest = Static<typeof UpdateSellerRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
