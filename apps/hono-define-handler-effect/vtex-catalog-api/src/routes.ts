import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AlternateIdsSchema = Schema.Struct({
  Ean: Schema.optionalKey(Schema.String.annotate({ description: 'SKU EAN.' })),
  RefId: Schema.optionalKey(Schema.String.annotate({ description: 'SKU Reference ID.' })),
}).annotate({
  description: 'Array with alternate SKU IDs, such as EAN and RefId.',
  jsonSchemaExamples: [{ Ean: '8781', RefId: '878181' }],
})

export type AlternateIds = Schema.Schema.Type<typeof AlternateIdsSchema>

export const FieldSchema = Schema.Struct({
  DomainValues: Schema.NullOr(Schema.String).annotate({ description: 'Allowed key values.' }),
  FieldName: Schema.String.annotate({ description: 'Attachment field name.' }),
  MaxCaracters: Schema.String.annotate({
    description: 'Maximum number of characters accepted in the attachment field.',
  }),
}).annotate({
  jsonSchemaExamples: [
    { DomainValues: 'Adalberto,Pedro,João', FieldName: 'nome', MaxCaracters: '20' },
  ],
})

export type Field = Schema.Schema.Type<typeof FieldSchema>

export const AttachmentSchema = Schema.Struct({
  Fields: Schema.Array(FieldSchema).annotate({
    description: 'Array containing Attachment fields.',
  }),
  Id: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Attachment ID.' }),
  IsActive: Schema.Boolean.annotate({ description: 'Defines if the Attachment is active or not.' }),
  IsRequired: Schema.Boolean.annotate({
    description: 'Defines if the Attachment is required or not.',
  }),
  Keys: Schema.Array(Schema.String).annotate({ description: 'Attachment Keys.' }),
  Name: Schema.String.annotate({ description: 'Attachment Name.' }),
}).annotate({
  description: 'Object containing information about SKU attachments.',
  jsonSchemaExamples: [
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
})

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const AttachmentRequestSchema = Schema.Struct({
  Domains: Schema.Array(
    Schema.Struct({
      DomainValues: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Allowed key values.',
          jsonSchemaExamples: ['7,9,10'],
        }),
      ),
      FieldName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Attachment key name.',
          jsonSchemaExamples: ['Number'],
        }),
      ),
      MaxCaracters: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Maximum number of characters in the attachment key.',
          jsonSchemaExamples: ['1'],
        }),
      ),
    }),
  ).annotate({ description: 'List of characteristics related to the attachment.' }),
  IsActive: Schema.Boolean.annotate({
    description: 'Defines if the attachment is active or not.',
    jsonSchemaExamples: [false],
  }),
  IsRequired: Schema.Boolean.annotate({
    description: 'Defines if the attachment is required or not.',
    jsonSchemaExamples: [false],
  }),
  Name: Schema.String.annotate({
    description: 'Attachment Name.',
    jsonSchemaExamples: ['Shirt customization'],
  }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type AttachmentRequest = Schema.Schema.Type<typeof AttachmentRequestSchema>

export const AttachmentResponseSchema = Schema.Struct({
  Domains: Schema.Array(
    Schema.Struct({
      DomainValues: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Allowed key values.',
          jsonSchemaExamples: ['7,9,10'],
        }),
      ),
      FieldName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Attachment key name.',
          jsonSchemaExamples: ['Number'],
        }),
      ),
      MaxCaracters: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Maximum number of characters in the attachment key.',
          jsonSchemaExamples: ['1'],
        }),
      ),
    }),
  ).annotate({ description: 'List of characteristics related to the attachment.' }),
  Id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Attachment ID.',
    jsonSchemaExamples: [8],
  }),
  IsActive: Schema.Boolean.annotate({
    description: 'Defines if the attachment is active or not.',
    jsonSchemaExamples: [false],
  }),
  IsRequired: Schema.Boolean.annotate({
    description: 'Defines if the attachment is required or not.',
    jsonSchemaExamples: [false],
  }),
  Name: Schema.String.annotate({
    description: 'Attachment Name.',
    jsonSchemaExamples: ['Shirt customization'],
  }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type AttachmentResponse = Schema.Schema.Type<typeof AttachmentResponseSchema>

export const BrandCreateUpdateSchema = Schema.Struct({
  Active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines if the brand is active (`true`) or not (`false`).',
      jsonSchemaExamples: [true],
    }),
  ),
  AdWordsRemarketingCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is a legacy field. Do not take this information into consideration.',
      jsonSchemaDeprecated: true,
    }),
  ),
  Id: Schema.Number.check(Schema.isInt()).annotate({
    description: "Brand's unique numerical identifier.",
    jsonSchemaExamples: [2000003],
  }),
  Keywords: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Store Framework - Deprecated.\r\nLegacy CMS Portal - Alternative search terms that will lead to the specific brand. The user can find the desired brand even when misspelling it. Used especially when words are of foreign origin and have a distinct spelling that is transcribed into a generic one, or when small spelling mistakes occur.\r\n',
      jsonSchemaExamples: ['adidas'],
    }),
  ),
  LinkId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Brand page slug. Only lowercase letters and hyphens (`-`) are allowed.',
      jsonSchemaExamples: ['adidas-sports'],
    }),
  ),
  LomadeeCampaignCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is a legacy field. Do not take this information into consideration.',
      jsonSchemaDeprecated: true,
    }),
  ),
  MenuHome: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Store Framework - Deprecated.\r\nLegacy CMS Portal - Defines if the Brand appears in the Department Menu control (`<vtex.cmc:departmentNavigator/>`).\r\n',
      jsonSchemaExamples: [true],
    }),
  ),
  Name: Schema.String.annotate({ description: 'Brand name.', jsonSchemaExamples: ['Adidas'] }),
  Score: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Store Framework - Deprecated\r\nLegacy CMS Portal - Value used to set the priority on the search result page.\r\n',
      jsonSchemaExamples: [10],
    }),
  ),
  SiteTitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meta Title for the Brand page.',
      jsonSchemaExamples: ['Adidas'],
    }),
  ),
  Text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Meta Description for the Brand page. A brief description of the brand, displayed by search engines. Since search engines can only display less than 150 characters, we recommend not exceeding this character limit when creating the description.',
      jsonSchemaExamples: ['Adidas'],
    }),
  ),
}).annotate({
  description: 'Object containing Brand information.',
  jsonSchemaExamples: [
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
})

export type BrandCreateUpdate = Schema.Schema.Type<typeof BrandCreateUpdateSchema>

export const BrandGetSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: "Brand's unique numerical identifier.",
  }),
  imageUrl: Schema.NullOr(Schema.String).annotate({ description: "URL of the brand's image." }),
  isActive: Schema.Boolean.annotate({
    description: 'Defines if the brand is active (`true`) or not (`false`).',
  }),
  metaTagDescription: Schema.String.annotate({
    description:
      'Meta Description for the Brand page. A brief description of the brand, displayed by search engines. Since search engines can only display less than 150 characters, we recommend not exceeding this character limit when creating the description.',
  }),
  name: Schema.String.annotate({ description: 'Brand name.' }),
  title: Schema.String.annotate({ description: 'Meta Title for the Brand page.' }),
}).annotate({ description: 'Object containing Brand information.' })

export type BrandGet = Schema.Schema.Type<typeof BrandGetSchema>

export const CategorySchema = Schema.Struct({
  ActiveStoreFrontLink: Schema.Boolean.annotate({
    description:
      'Defines if the Category has an active link on the website (`true`) or not (`false`).',
  }),
  AdWordsRemarketingCode: Schema.String.annotate({
    description: 'This is a legacy field. Do not take this information into consideration.',
    jsonSchemaDeprecated: true,
  }),
  Description: Schema.String.annotate({ description: 'Describes details about the category.' }),
  FatherCategoryId: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'ID of the father category, apply in case of category and subcategory.',
  }),
  GlobalCategoryId: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Google Global Category ID.',
  }),
  HasChildren: Schema.Boolean.annotate({
    description: 'Defines if the category has child categories (`true`) or not (`false`).',
  }),
  Id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Category ID.' }),
  IsActive: Schema.Boolean.annotate({
    description: 'Shows if the category is active (`true`) or not (`false`).',
  }),
  Keywords: Schema.String.annotate({ description: 'Substitutes words for the category.' }),
  LinkId: Schema.NullOr(Schema.String).annotate({ description: 'Text Link.' }),
  LomadeeCampaignCode: Schema.String.annotate({
    description: 'This is a legacy field. Do not take this information into consideration.',
    jsonSchemaDeprecated: true,
  }),
  Name: Schema.String.annotate({ description: 'Category name.' }),
  Score: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Score for search ordination.',
  }),
  ShowBrandFilter: Schema.Boolean.annotate({
    description: 'Defines if the category has brand filter (`true`) or not (`false`).',
  }),
  ShowInStoreFront: Schema.Boolean.annotate({
    description:
      'Defines if the category is shown on side and upper menu (`true`) or not (`false`).',
  }),
  StockKeepingUnitSelectionMode: Schema.String.annotate({
    description: 'Defines how the SKU will be exhibited.',
  }),
  Title: Schema.String.annotate({ description: 'Category page title.' }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const CategorySpecificationSchema = Schema.Array(
  Schema.Struct({
    CategoryId: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Category ID.',
        jsonSchemaExamples: [1],
      }),
    ),
    FieldId: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Specification ID.',
        jsonSchemaExamples: [1],
      }),
    ),
    IsActive: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Defines if the specification is active.',
        jsonSchemaExamples: [true],
      }),
    ),
    IsStockKeepingUnit: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Defines if it is an SKU specification.',
        jsonSchemaExamples: [true],
      }),
    ),
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Specification name.',
        jsonSchemaExamples: ['Composition'],
      }),
    ),
  }).annotate({ description: 'Object containing Specification information.' }),
).annotate({
  description: 'Array of objects.',
  jsonSchemaExamples: [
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
})

export type CategorySpecification = Schema.Schema.Type<typeof CategorySpecificationSchema>

export const CreateCategoryRequestSchema = Schema.Struct({
  ActiveStoreFrontLink: Schema.Boolean.annotate({
    description: 'If true, the Category link becomes active in store.',
    jsonSchemaExamples: [true],
  }),
  AdWordsRemarketingCode: Schema.NullOr(Schema.String).annotate({
    description: 'This is a legacy field. Do not take this information into consideration.',
    jsonSchemaExamples: ['Sale'],
    jsonSchemaDeprecated: true,
  }),
  Description: Schema.String.annotate({
    description: 'Text used in meta description tag for Category page.',
    jsonSchemaExamples: [
      'Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.',
    ],
  }),
  FatherCategoryId: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'ID of the parent category, apply in case of category and subcategory.',
    jsonSchemaExamples: [2],
  }),
  GlobalCategoryId: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Google Global Category ID.',
    jsonSchemaExamples: [222],
  }),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Category unique identifier. If not informed, it will be automatically generated by VTEX.',
      jsonSchemaExamples: [1],
    }),
  ),
  IsActive: Schema.Boolean.annotate({
    description: 'If true, the Category page becomes available in store.',
    jsonSchemaExamples: [true],
  }),
  Keywords: Schema.String.annotate({
    description: 'Substitute words for the Category.',
    jsonSchemaExamples: ['Kitchen, Laundry, Appliances'],
  }),
  LomadeeCampaignCode: Schema.NullOr(Schema.String).annotate({
    description: 'This is a legacy field. Do not take this information into consideration.',
    jsonSchemaExamples: ['Sale'],
    jsonSchemaDeprecated: true,
  }),
  Name: Schema.String.annotate({
    description: 'Category name.',
    jsonSchemaExamples: ['Home Appliances'],
  }),
  Score: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Score for search sorting order.',
    jsonSchemaExamples: [3],
  }),
  ShowBrandFilter: Schema.Boolean.annotate({
    description: 'If true, the Category page displays a Brand filter.',
    jsonSchemaExamples: [true],
  }),
  ShowInStoreFront: Schema.Boolean.annotate({
    description: 'If true, the Category is shown in the top and side menu.',
    jsonSchemaExamples: [true],
  }),
  StockKeepingUnitSelectionMode: Schema.String.annotate({
    description: 'Defines how the SKU will be exhibited',
    jsonSchemaExamples: ['SPECIFICATION'],
  }),
  Title: Schema.String.annotate({
    description: 'Text used in title tag for Category page.',
    jsonSchemaExamples: ['Home Appliances'],
  }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type CreateCategoryRequest = Schema.Schema.Type<typeof CreateCategoryRequestSchema>

export const CreateSellerRequestSchema = Schema.Struct({
  ArchiveId: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Seller archive ID.',
    jsonSchemaExamples: [1],
  }),
  CNPJ: Schema.String.annotate({
    description: 'Company registration number.',
    jsonSchemaExamples: ['12035072751'],
  }),
  CSCIdentification: Schema.String.annotate({
    description: 'CSC identification.',
    jsonSchemaExamples: ['pedrostore'],
  }),
  CatalogSystemEndpoint: Schema.String.annotate({
    description:
      "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
    jsonSchemaExamples: ['http://pedrostore.vtexcommercestable.com.br/api/catalog_system/'],
  }),
  CategoryCommissionPercentage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
      jsonSchemaExamples: ['[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]'],
    }),
  ),
  DeliveryPolicy: Schema.String.annotate({
    description:
      'Text describing the delivery policy previously agreed between the marketplace and the seller.',
    jsonSchemaExamples: ['Delivery policy text'],
  }),
  Description: Schema.String.annotate({
    description:
      'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
    jsonSchemaExamples: ['Brief description'],
  }),
  Email: Schema.String.annotate({
    description: 'Email of the admin responsible for the seller.',
    jsonSchemaExamples: ['breno@breno.com'],
  }),
  ExchangeReturnPolicy: Schema.String.annotate({
    description:
      'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
    jsonSchemaExamples: ['Exchange return policy text'],
  }),
  FreightCommissionPercentage: Schema.Number.annotate({
    description:
      'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
    jsonSchemaExamples: [0],
  }),
  FulfillmentEndpoint: Schema.String.annotate({
    description:
      "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
    jsonSchemaExamples: [
      'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
    ],
  }),
  FulfillmentSellerId: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
    jsonSchemaExamples: [1],
  }),
  IsActive: Schema.Boolean.annotate({
    description: 'If the selle is active (`true`) or not (`false`).',
    jsonSchemaExamples: [true],
  }),
  IsBetterScope: Schema.Boolean.annotate({
    description:
      'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
    jsonSchemaExamples: [false],
  }),
  MerchantName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-payment--6k5JidhYRUxileNolY2VLx) article to know more.',
      jsonSchemaExamples: ['pedrostore'],
    }),
  ),
  Name: Schema.String.annotate({
    description:
      "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
    jsonSchemaExamples: ['My pedrostore'],
  }),
  Password: Schema.String.annotate({
    description: 'Seller password.',
    jsonSchemaExamples: ['passoword'],
  }),
  ProductCommissionPercentage: Schema.Number.annotate({
    description:
      'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
    jsonSchemaExamples: [0],
  }),
  SecutityPrivacyPolicy: Schema.String.annotate({
    description:
      'Text describing the security policy previously agreed between the marketplace and the seller.',
    jsonSchemaExamples: ['Secutity privacy policy text'],
  }),
  SellerId: Schema.String.annotate({
    description:
      "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
    jsonSchemaExamples: ['pedrostore'],
  }),
  SellerType: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Seller type.',
    jsonSchemaExamples: [1],
  }),
  TrustPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
      jsonSchemaExamples: ['Default'],
    }),
  ),
  UrlLogo: Schema.String.annotate({
    description: 'Seller URL logo.',
    jsonSchemaExamples: ['/myseller'],
  }),
  UseHybridPaymentOptions: Schema.Boolean.annotate({
    description:
      'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
    jsonSchemaExamples: [false],
  }),
  UserName: Schema.String.annotate({
    description: 'Seller username.',
    jsonSchemaExamples: ['myseller'],
  }),
})

export type CreateSellerRequest = Schema.Schema.Type<typeof CreateSellerRequestSchema>

export const DimensionSchema = Schema.Struct({
  cubicweight: Schema.Number.annotate({ description: 'SKU Cubic Weight.' }),
  height: Schema.Number.annotate({ description: 'SKU Height.' }),
  length: Schema.Number.annotate({ description: 'SKU Length.' }),
  weight: Schema.Number.annotate({ description: 'SKU Weight.' }),
  width: Schema.Number.annotate({ description: 'SKU Width.' }),
}).annotate({
  description: 'Object containing the SKU dimensions to be used on the shipping calculation.',
  jsonSchemaExamples: [{ cubicweight: 81.6833, height: 65, length: 58, weight: 10000, width: 130 }],
})

export type Dimension = Schema.Schema.Type<typeof DimensionSchema>

export const GetCategoryTreeChildSchema = Schema.Struct({
  MetaTagDescription: Schema.String.annotate({
    description: 'Category page Meta tag description.',
    jsonSchemaExamples: ['New and used dolls for sale.'],
  }),
  Title: Schema.String.annotate({
    description: 'Category page title.',
    jsonSchemaExamples: ['Dolls'],
  }),
  children: Schema.Array(Schema.Unknown).annotate({
    description: "Array with information about the category's children.",
  }),
  hasChildren: Schema.Boolean.annotate({
    description: 'If the category has a category child (`true`) or not (`false`).',
    jsonSchemaExamples: [true],
  }),
  id: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Category ID.',
    jsonSchemaExamples: [1],
  }),
  name: Schema.String.annotate({ description: 'Category name.', jsonSchemaExamples: ['Dolls'] }),
  url: Schema.String.annotate({
    description: 'Category URL.',
    jsonSchemaExamples: ['https://lojadobreno.vtexcommercestable.com.br/dolls'],
  }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type GetCategoryTreeChild = Schema.Schema.Type<typeof GetCategoryTreeChildSchema>

export const GetCategoryTreeSchema = Schema.Struct({
  MetaTagDescription: Schema.String.annotate({
    description: 'Category page Meta tag description.',
    jsonSchemaExamples: ['New and used toys for sale.'],
  }),
  Title: Schema.String.annotate({
    description: 'Category page title.',
    jsonSchemaExamples: ['Toys'],
  }),
  children: Schema.Array(GetCategoryTreeChildSchema).annotate({
    description: "Array with information about the category's children.",
  }),
  hasChildren: Schema.Boolean.annotate({
    description: 'If the category has a category child (`true`) or not (`false`).',
    jsonSchemaExamples: [true],
  }),
  id: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Category ID.',
    jsonSchemaExamples: [1],
  }),
  name: Schema.String.annotate({ description: 'Category name.', jsonSchemaExamples: ['Toys'] }),
  url: Schema.String.annotate({
    description: 'Category URL.',
    jsonSchemaExamples: ['https://lojadobreno.vtexcommercestable.com.br/toys'],
  }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type GetCategoryTree = Schema.Schema.Type<typeof GetCategoryTreeSchema>

export const ImageSchema = Schema.Struct({
  FileId: Schema.Number.check(Schema.isInt32()).annotate({ description: 'SKU image ID.' }),
  ImageName: Schema.NullOr(Schema.String).annotate({ description: 'Image label.' }),
  ImageUrl: Schema.String.annotate({ description: 'Image URL.' }),
}).annotate({
  description: 'Object containing SKU images details.',
  jsonSchemaExamples: [
    {
      FileId: 168952,
      ImageName: '',
      ImageUrl: 'http://ambienteqa.vteximg.com.br/arquivos/ids/168952/7508800GG.jpg',
    },
  ],
})

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const ProductSpecificationSchema = Schema.Struct({
  FieldId: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Specification ID.' }),
  FieldName: Schema.String.annotate({ description: 'Specification Name.' }),
  FieldValueIds: Schema.Array(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Specification Value ID.' }),
  ).annotate({ description: 'Array with related Specification Values IDs.' }),
  FieldValues: Schema.Array(Schema.String).annotate({
    description: 'Array with related Specification Values.',
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      FieldId: 7,
      FieldName: 'Faixa Etária',
      FieldValueIds: [58, 56, 55, 52],
      FieldValues: ['5 a 6 anos', '7 a 8 anos', '9 a 10 anos', 'Acima de 10 anos'],
    },
  ],
})

export type ProductSpecification = Schema.Schema.Type<typeof ProductSpecificationSchema>

export const RealDimensionSchema = Schema.Struct({
  realCubicWeight: Schema.Number.annotate({ description: 'Real SKU Cubic Weight.' }),
  realHeight: Schema.Number.annotate({ description: 'Real SKU Height.' }),
  realLength: Schema.Number.annotate({ description: 'Real SKU Length.' }),
  realWeight: Schema.Number.annotate({ description: 'Real SKU Weight.' }),
  realWidth: Schema.Number.annotate({ description: 'Real SKU Width.' }),
}).annotate({
  description: 'Object containing the real SKU dimensions, which appear in the product page.',
  jsonSchemaExamples: [
    {
      realCubicWeight: 274.1375,
      realHeight: 241,
      realLength: 65,
      realWeight: 9800,
      realWidth: 105,
    },
  ],
})

export type RealDimension = Schema.Schema.Type<typeof RealDimensionSchema>

export const SkuSellerSchema = Schema.Struct({
  FreightCommissionPercentage: Schema.Number.annotate({
    description: 'Registered value for Seller Freight Commission.',
  }),
  IsActive: Schema.Boolean.annotate({ description: 'Defines if the SKU is active.' }),
  ProductCommissionPercentage: Schema.Number.annotate({
    description: 'Registered value for Seller Product Commission.',
  }),
  SellerId: Schema.String.annotate({
    description:
      'SKU Seller ID. This is the ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
  }),
  SellerStockKeepingUnitId: Schema.String.annotate({ description: 'SKU ID for the SKU Seller.' }),
  StockKeepingUnitId: Schema.Number.check(Schema.isInt32()).annotate({ description: 'SKU ID.' }),
}).annotate({
  description: 'Object containing related SKU Sellers data.',
  jsonSchemaExamples: [
    {
      FreightCommissionPercentage: 0,
      IsActive: true,
      ProductCommissionPercentage: 0,
      SellerId: '1',
      SellerStockKeepingUnitId: '2001773',
      StockKeepingUnitId: 2001773,
    },
  ],
})

export type SkuSeller = Schema.Schema.Type<typeof SkuSellerSchema>

export const SkuSpecificationSchema = Schema.Struct({
  FieldId: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Specification ID.' }),
  FieldName: Schema.String.annotate({ description: 'Specification Name.' }),
  FieldValueIds: Schema.Array(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Specification Value ID.' }),
  ).annotate({ description: 'Array with related Specification Values IDs.' }),
  FieldValues: Schema.Array(Schema.String).annotate({
    description: 'Array with related Specification Values.',
  }),
}).annotate({
  description: 'Object containing related SKU Specifications.',
  jsonSchemaExamples: [
    { FieldId: 102, FieldName: 'Cor', FieldValueIds: [266], FieldValues: ['Padrão'] },
  ],
})

export type SkuSpecification = Schema.Schema.Type<typeof SkuSpecificationSchema>

export const GetSKUAltIDSchema = Schema.Struct({
  AlternateIdValues: Schema.Array(
    Schema.String.annotate({ description: 'Alternative SKU ID.' }),
  ).annotate({ description: 'Array with values of alternative SKU IDs.' }),
  AlternateIds: AlternateIdsSchema,
  Attachments: Schema.Array(AttachmentSchema).annotate({
    description: 'Array with Attachments ID that are related to the SKU.',
  }),
  BrandId: Schema.String.annotate({ description: 'Brand ID.' }),
  BrandName: Schema.String.annotate({ description: 'Brand Name.' }),
  CSCIdentification: Schema.NullOr(Schema.String).annotate({
    description: 'SKU Seller Identification.',
  }),
  Categories: Schema.Array(Schema.String.annotate({ description: 'Category ID.' })).annotate({
    description: 'Categories of the related product.',
  }),
  CategoriesFullPath: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'Path composed by Category IDs separated by `/`.' }),
    ).annotate({ description: 'Path of Categories of the related product.' }),
  ),
  Collections: Schema.Array(Schema.String.annotate({ description: 'Collection ID.' })).annotate({
    description: 'Array with Collections IDs that are related to the Product.',
  }),
  CommercialConditionId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'SKU Commercial Condition ID.',
  }),
  ComplementName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Product Complement Name.' }),
  ),
  DetailUrl: Schema.String.annotate({ description: 'Product slug.' }),
  Dimension: DimensionSchema,
  EstimatedDateArrival: Schema.NullOr(Schema.String).annotate({
    description:
      'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
  }),
  Id: Schema.Number.check(Schema.isInt32()).annotate({ description: 'SKU ID.' }),
  ImageUrl: Schema.String.annotate({ description: 'SKU image URL.' }),
  Images: Schema.Array(ImageSchema).annotate({
    description: 'Array of objects with SKU image details.',
  }),
  InformationSource: Schema.NullOr(Schema.String).annotate({ description: 'Information Source.' }),
  IsActive: Schema.Boolean.annotate({ description: 'Defines if the SKU is active or not.' }),
  IsDirectCategoryActive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the direct Product Category is active or not.',
    }),
  ),
  IsGiftCardRecharge: Schema.Boolean.annotate({
    description: 'Defines if the purchase of the SKU will generate reward value for the customer.',
  }),
  IsInventoried: Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
  IsKit: Schema.Boolean.annotate({ description: 'Defines if the SKU is part of a bundle.' }),
  IsProductActive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Defines if the product is active or not.' }),
  ),
  IsTransported: Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
  KeyWords: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Keywords related to the product.' }),
  ),
  KitItems: Schema.Array(
    Schema.String.annotate({ description: 'SKU ID of each bundle component.' }),
  ).annotate({ description: 'Array with SKU IDs of bundle components.' }),
  ManufacturerCode: Schema.String.annotate({ description: 'Product Supplier ID.' }),
  MeasurementUnit: Schema.String.annotate({ description: 'Measurement unit.' }),
  ModalType: Schema.NullOr(Schema.String).annotate({
    description:
      'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
  }),
  NameComplete: Schema.String.annotate({ description: 'Product Name and SKU Name combined.' }),
  PositionsInClusters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Product Cluster ID.' }),
    ).annotate({
      description:
        'Product Clusters position in each Cluster. Structure: "{Product Cluster ID}": {Position}.\n\n`{Product Cluster ID}` is a string, while `{Position}` is an integer.',
    }),
  ),
  ProductCategories: Schema.Record(
    Schema.String,
    Schema.String.annotate({ description: 'Category ID.' }),
  ).annotate({
    description:
      'Object containing product categories. Structure: "{CategoryID}": "{CategoryName}". Both the key and the value are strings.',
  }),
  ProductCategoryIds: Schema.String.annotate({
    description: 'Category path composed by category IDs separated by `/`.',
  }),
  ProductClusterHighlights: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({ description: 'Product Cluster ID.' }),
    ).annotate({
      description:
        'Product Clusters Highlights. Structure: "{Product Cluster ID}": "{Product Cluster Name}". Both the key and the value are strings.',
    }),
  ),
  ProductClusterNames: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({ description: 'Product Cluster ID.' }),
    ).annotate({
      description:
        'Product Clusters Names. Structure: "{Product Cluster ID}": "{Product Cluster Name}". Both the key and the value are strings.',
    }),
  ),
  ProductClustersIds: Schema.String.annotate({
    description: 'Product Cluster IDs separated by comma (`,`).',
  }),
  ProductDescription: Schema.String.annotate({
    description: 'Product Description. HTML is allowed.',
  }),
  ProductFinalScore: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Product Final Score.' }),
  ),
  ProductGlobalCategoryId: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Product Global Category ID.',
  }),
  ProductId: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Product ID.' }),
  ProductIsVisible: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Defines if the product is visible or not.' }),
  ),
  ProductName: Schema.String.annotate({ description: 'Product Name.' }),
  ProductRefId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Product Reference ID.' }),
  ),
  ProductSpecifications: Schema.Array(ProductSpecificationSchema).annotate({
    description: 'Array with related Product Specifications.',
  }),
  RealDimension: RealDimensionSchema,
  ReleaseDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Release date of the product.' }),
  ),
  RewardValue: Schema.Number.annotate({ description: 'Reward value related to the SKU.' }),
  SalesChannels: Schema.Array(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Trade policy ID.' }),
  ).annotate({ description: 'Array of trade policy IDs.' }),
  Services: Schema.Array(
    Schema.String.annotate({ description: 'Service IDs of each service related to the SKU.' }),
  ).annotate({ description: 'Array with Service IDs that are related to the SKU.' }),
  ShowIfNotAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines if the product will be shown if it is not available.',
    }),
  ),
  SkuName: Schema.String.annotate({ description: 'SKU Name.' }),
  SkuSellers: Schema.Array(SkuSellerSchema).annotate({
    description: 'Array with related Sellers data.',
  }),
  SkuSpecifications: Schema.Array(SkuSpecificationSchema).annotate({
    description: 'Array with related SKU Specifications.',
  }),
  TaxCode: Schema.optionalKey(Schema.String.annotate({ description: 'SKU Tax Code.' })),
  UnitMultiplier: Schema.Number.annotate({
    description:
      'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
  }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type GetSKUAltID = Schema.Schema.Type<typeof GetSKUAltIDSchema>

export const GetSKUandContextSchema = Schema.Struct({
  AlternateIdValues: Schema.Array(Schema.String).annotate({
    description: 'Array with values of alternative SKU IDs.',
  }),
  AlternateIds: AlternateIdsSchema,
  Attachments: Schema.Array(AttachmentSchema).annotate({
    description: 'Array with Attachments ID that are related to the SKU.',
  }),
  BrandId: Schema.String.annotate({ description: 'Product Brand ID.' }),
  BrandName: Schema.String.annotate({ description: 'Product Brand Name.' }),
  CSCIdentification: Schema.NullOr(Schema.String).annotate({
    description: 'SKU Seller identification.',
  }),
  Categories: Schema.Array(Schema.String.annotate({ description: 'Category ID.' })).annotate({
    description: 'Array with Categories from the related Product.',
  }),
  Collections: Schema.Array(Schema.String.annotate({ description: 'Collection ID.' })).annotate({
    description: 'Array with Collections ID that are related to the Product.',
  }),
  CommercialConditionId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'SKU Commercial Condition ID.',
  }),
  ComplementName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Product Complement Name.' }),
  ),
  DetailUrl: Schema.String.annotate({ description: 'Product URL.' }),
  Dimension: DimensionSchema,
  EstimatedDateArrival: Schema.NullOr(Schema.String).annotate({
    description:
      'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
  }),
  Id: Schema.Number.check(Schema.isInt32()).annotate({ description: 'SKU ID.' }),
  ImageUrl: Schema.String.annotate({ description: 'SKU image URL.' }),
  Images: Schema.Array(ImageSchema).annotate({ description: 'Array with SKU images.' }),
  InformationSource: Schema.NullOr(Schema.String).annotate({ description: 'Information Source.' }),
  IsActive: Schema.Boolean.annotate({ description: 'Defines if the SKU is active or not.' }),
  IsGiftCardRecharge: Schema.Boolean.annotate({
    description: 'Defines if the purchase will generate a reward.',
  }),
  IsInventoried: Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaDeprecated: true }),
  IsKit: Schema.Boolean.annotate({ description: 'Defines if the SKU is part of a bundle.' }),
  IsProductActive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Defines if the product is active or not.' }),
  ),
  IsTransported: Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaDeprecated: true }),
  KeyWords: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Keywords related to the product.' }),
  ),
  KitItems: Schema.Array(Schema.String.annotate({ description: 'SKU ID.' })).annotate({
    description: 'Array with SKU IDs of bundle components.',
  }),
  ManufacturerCode: Schema.String.annotate({ description: 'Product Supplier ID.' }),
  MeasurementUnit: Schema.String.annotate({ description: 'SKU Measurement Unit.' }),
  ModalType: Schema.NullOr(Schema.String).annotate({ description: 'Modal Type.' }),
  NameComplete: Schema.String.annotate({ description: 'Product Name and SKU Name concatenated.' }),
  ProductCategories: Schema.Record(
    Schema.String,
    Schema.String.annotate({ description: 'Category ID.' }),
  ).annotate({
    description:
      'Object containing product categories. Structure: "{CategoryID}": "{CategoryName}".',
  }),
  ProductCategoryIds: Schema.String.annotate({
    description: 'Category Hierarchy with Category IDs.',
  }),
  ProductClustersIds: Schema.String.annotate({ description: 'Product Clusters IDs.' }),
  ProductDescription: Schema.String.annotate({
    description: 'Product Description. HTML is allowed.',
  }),
  ProductFinalScore: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Product Final Score.' }),
  ),
  ProductGlobalCategoryId: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Global Category ID.',
  }),
  ProductId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'ID of the related Product.',
  }),
  ProductIsVisible: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Defines if the product is visible or not.' }),
  ),
  ProductName: Schema.String.annotate({ description: 'Product Name.' }),
  ProductRefId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reference ID of the related Product.' }),
  ),
  ProductSpecifications: Schema.Array(ProductSpecificationSchema).annotate({
    description: 'Array with related Product Specifications.',
  }),
  RealDimension: RealDimensionSchema,
  ReleaseDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Release date of the product.' }),
  ),
  RewardValue: Schema.Number.annotate({ description: 'Reward value related to the SKU.' }),
  SalesChannels: Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
    description: 'Array with the ID of all the Sales Channels that are related to the product.',
  }),
  Services: Schema.Array(Schema.String.annotate({ description: 'Service ID.' })).annotate({
    description: 'Array with Service IDs that are related to the SKU.',
  }),
  ShowIfNotAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines if the product will be shown if it is not available.',
    }),
  ),
  SkuName: Schema.String.annotate({ description: 'SKU Name.' }),
  SkuSellers: Schema.Array(SkuSellerSchema).annotate({
    description: 'Array with SKU Sellers data.',
  }),
  SkuSpecifications: Schema.Array(SkuSpecificationSchema).annotate({
    description: 'Array with related SKU Specifications.',
  }),
  TaxCode: Schema.optionalKey(Schema.String.annotate({ description: 'SKU Tax Code.' })),
  UnitMultiplier: Schema.Number.annotate({
    description:
      'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
  }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type GetSKUandContext = Schema.Schema.Type<typeof GetSKUandContextSchema>

export const GetSpecFieldValueSchema = Schema.Struct({
  FieldValueId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Specification Field Value ID.',
  }),
  IsActive: Schema.Boolean.annotate({
    description: 'Defines if the Specification Field is active (`true`) or inactive (`false`).',
  }),
  Position: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Specification Field Value Position.',
  }),
  Value: Schema.String.annotate({ description: 'Specification Field Value.' }),
}).annotate({
  jsonSchemaExamples: [{ FieldValueId: 52, IsActive: true, Position: 1, Value: '0 a 6 meses' }],
})

export type GetSpecFieldValue = Schema.Schema.Type<typeof GetSpecFieldValueSchema>

export const GetorUpdateProductSpecificationSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'ID of the Specification.',
      jsonSchemaExamples: [7],
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the Specification.',
      jsonSchemaExamples: ['Fabric'],
    }),
  ),
  Value: Schema.Array(
    Schema.String.annotate({ description: 'Specification value.', jsonSchemaExamples: ['Cotton'] }),
  ).annotate({ description: 'Array with Specification values.' }),
}).annotate({ jsonSchemaExamples: [{ Id: 30, Name: 'Material', Value: ['Iron', 'Plastic'] }] })

export type GetorUpdateProductSpecification = Schema.Schema.Type<
  typeof GetorUpdateProductSpecificationSchema
>

export const SKUFileSchema = Schema.instanceOf(File).annotate({
  description: 'The image file has a size limit of 3200 x 3200 pixels.',
})

export type SKUFile = Schema.Schema.Type<typeof SKUFileSchema>

export const SKUFileURLSchema = Schema.Struct({
  IsMain: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines if the Image is the main image of the SKU.',
      jsonSchemaExamples: [true],
    }),
  ),
  Label: Schema.optionalKey(
    Schema.String.annotate({ description: 'SKU image label.', jsonSchemaExamples: ['Main'] }),
  ),
  Name: Schema.String.annotate({
    description: 'SKU image name.',
    jsonSchemaExamples: ['Nike-Red-Janoski-1'],
  }),
  Text: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'General text of the image.',
      jsonSchemaExamples: ['Nike-Red-Janoski'],
    }),
  ),
  Url: Schema.String.annotate({
    description:
      "External Image's URL.  The URL must start with the protocol identifier (`http://` or `https://`) and end with the file extension (`.jpg`, `.png` or `.gif`).",
    jsonSchemaExamples: ['https://m.media-amazon.com/images/I/610G2-sJx5L._AC_UX695_.jpg'],
  }),
})

export type SKUFileURL = Schema.Schema.Type<typeof SKUFileURLSchema>

export const SKUServiceSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'SKU Service ID.',
      jsonSchemaExamples: [1],
    }),
  ),
  IsActive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines if the SKU Service is active or not.',
      jsonSchemaExamples: [true],
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SKU Service Name. Maximum of 50 characters.',
      jsonSchemaExamples: ['Engraving'],
    }),
  ),
  SkuId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'SKU ID.',
      jsonSchemaExamples: [1],
    }),
  ),
  SkuServiceTypeId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'SKU Service Type ID.',
      jsonSchemaExamples: [1],
    }),
  ),
  SkuServiceValueId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'SKU Service Value ID.',
      jsonSchemaExamples: [1],
    }),
  ),
  Text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal description of the SKU Service. Maximum of 100 characters.',
      jsonSchemaExamples: ['Name engraving additional service.'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type SKUService = Schema.Schema.Type<typeof SKUServiceSchema>

export const SKUServiceTypeRequestSchema = Schema.Struct({
  IsActive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Defines if the SKU Service Type is active or not.',
  }),
  IsGiftCard: Schema.Boolean.annotate({
    description: 'Defines if the SKU Service Type is displayed as a Gift Card.',
    jsonSchemaExamples: [false],
  }),
  IsRequired: Schema.Boolean.annotate({
    description: 'Defines if the SKU Service type is mandatory.',
    jsonSchemaExamples: [false],
  }),
  Name: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('Test API Sku Services')),
  ).annotate({ description: 'SKU Service Type Name. Maximum of 100 characters.' }),
  ShowOnAttachmentFront: Schema.Boolean.annotate({
    description: 'Defines if the SKU Service Type has an attachment.',
    jsonSchemaExamples: [false],
  }),
  ShowOnCartFront: Schema.Boolean.annotate({
    description: 'Defines if the SKU Service Type is displayed on the cart screen.',
    jsonSchemaExamples: [false],
  }),
  ShowOnFileUpload: Schema.Boolean.annotate({
    description: 'Defines if the SKU Service Type can be associated with an attachment or not.',
    jsonSchemaExamples: [false],
  }),
  ShowOnProductFront: Schema.Boolean.annotate({
    description: 'Deprecated',
    jsonSchemaExamples: [false],
    jsonSchemaDeprecated: true,
  }),
})

export type SKUServiceTypeRequest = Schema.Schema.Type<typeof SKUServiceTypeRequestSchema>

export const SKUServiceTypeResponseSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'SKU Service Type ID.',
      jsonSchemaExamples: [2],
    }),
  ),
  IsActive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines if the SKU Service Type is active or not.',
      jsonSchemaExamples: [true],
    }),
  ),
  IsGiftCard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Defines if the SKU Service Type is displayed as a Gift Card.',
  }),
  IsRequired: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Defines if the SKU Service type is mandatory.',
  }),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SKU Service Type Name. Maximum of 100 characters.',
      jsonSchemaExamples: ['Test API Sku Services'],
    }),
  ),
  ShowOnAttachmentFront: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Defines if the SKU Service Type has an attachment.' }),
  ShowOnCartFront: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines if the SKU Service Type is displayed on the cart screen.',
      jsonSchemaExamples: [false],
    }),
  ),
  ShowOnFileUpload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    { description: 'Defines if the SKU Service Type can be associated with an attachment or not.' },
  ),
  ShowOnProductFront: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated.',
      jsonSchemaExamples: [false],
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type SKUServiceTypeResponse = Schema.Schema.Type<typeof SKUServiceTypeResponseSchema>

export const SKUServiceValueRequestSchema = Schema.Struct({
  Cost: Schema.Number.annotate({
    description: 'SKU Service Value cost.',
    jsonSchemaExamples: [10.5],
  }),
  Name: Schema.String.annotate({
    description: 'SKU Service Value name. Maximum of 100 characters.',
    jsonSchemaExamples: ['Test ServiceValue API'],
  }),
  SkuServiceTypeId: Schema.Number.check(Schema.isInt()).annotate({
    description: 'SKU Service Type ID.',
    jsonSchemaExamples: [2],
  }),
  Value: Schema.Number.annotate({
    description: 'SKU Service Value value.',
    jsonSchemaExamples: [10.5],
  }),
}).annotate({
  jsonSchemaExamples: [
    { Cost: 10.5, Name: 'Test ServiceValue API', SkuServiceTypeId: 2, Value: 10.5 },
  ],
})

export type SKUServiceValueRequest = Schema.Schema.Type<typeof SKUServiceValueRequestSchema>

export const SKUServiceValueResponseSchema = Schema.Struct({
  Cost: Schema.Number.annotate({
    description: 'SKU Service Value cost.',
    jsonSchemaExamples: [10.5],
  }),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'SKU Service Value ID.',
      jsonSchemaExamples: [2],
    }),
  ),
  Name: Schema.String.annotate({
    description: 'SKU Service Value name. Maximum of 100 characters.',
    jsonSchemaExamples: ['Test ServiceValue API'],
  }),
  SkuServiceTypeId: Schema.Number.check(Schema.isInt()).annotate({
    description: 'SKU Service Type ID.',
    jsonSchemaExamples: [2],
  }),
  Value: Schema.Number.annotate({
    description: 'SKU Service Value value.',
    jsonSchemaExamples: [10.5],
  }),
}).annotate({
  jsonSchemaExamples: [
    { Cost: 10.5, Id: 2, Name: 'Test ServiceValue API', SkuServiceTypeId: 2, Value: 10.5 },
  ],
})

export type SKUServiceValueResponse = Schema.Schema.Type<typeof SKUServiceValueResponseSchema>

export const SKUSpecificationResponseSchema = Schema.Struct({
  FieldId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Specification ID.' }),
  ),
  FieldValueId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Specification Value ID. Required only for `FieldTypeId` as `5`, `6` and `7`.',
    }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'ID of the association of the specification and the SKU. This ID is used to update or delete the specification.',
    }),
  ),
  SkuId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'SKU ID.' }),
  ),
  Text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    { FieldId: 193, FieldValueId: 360, Id: 1505, SkuId: 1234568387, Text: 'Size 10' },
  ],
})

export type SKUSpecificationResponse = Schema.Schema.Type<typeof SKUSpecificationResponseSchema>

export const SkuComplementSchema = Schema.Array(
  Schema.Struct({
    ComplementTypeId: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
      }),
    ),
    Id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'SKU Complement’s unique numerical identifier.',
      }),
    ),
    ParentSkuId: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'ID of the Parent SKU, where the Complement will be inserted.',
      }),
    ),
    SkuId: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'ID of the SKU which will be inserted as a Complement in the Parent SKU.',
      }),
    ),
  }),
).annotate({ jsonSchemaExamples: [[{ ComplementTypeId: 1, Id: 61, ParentSkuId: 1, SkuId: 7 }]] })

export type SkuComplement = Schema.Schema.Type<typeof SkuComplementSchema>

export const SkuKitSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'SKU Kit ID, same as `StockKeepingUnitParent`.',
    }),
  ),
  Quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Component quantity.' }),
  ),
  StockKeepingUnitId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'SKU ID of the kit component.' }),
  ),
  StockKeepingUnitParent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Parent SKU ID.' }),
  ),
  UnitPrice: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Component price per unit.' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    { Id: 7, Quantity: 1, StockKeepingUnitId: 1, StockKeepingUnitParent: 7, UnitPrice: 50 },
  ],
})

export type SkuKit = Schema.Schema.Type<typeof SkuKitSchema>

export const SkulistbyProductIdSchema = Schema.Struct({
  ActivateIfPossible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
    }),
  ),
  CommercialConditionId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'SKU Commercial Condition ID.' }),
  ),
  CubicWeight: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
    }),
  ),
  DateUpdated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date when the product was updated for the most recent time.',
    }),
  ),
  EstimatedDateArrival: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
    }),
  ),
  FlagKitItensSellApart: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines if the SKU bundle items can be sold separately.',
    }),
  ),
  Height: Schema.optionalKey(Schema.Number.annotate({ description: 'SKU Height.' })),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'SKU ID.' }),
  ),
  InternalNote: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Internal note.' }),
  ),
  IsActive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Defines if the SKU is active or not.' }),
  ),
  IsDynamicKit: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
  ),
  IsGiftCardRecharge: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Defines if the purchase of the SKU will generate reward value for the customer.',
    }),
  ),
  IsInventoried: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaDeprecated: true }),
  ),
  IsKit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
    }),
  ),
  IsPersisted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Defines if the SKU is persisted.' }),
  ),
  IsRemoved: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines if the SKU is removed.',
      jsonSchemaDeprecated: true,
    }),
  ),
  IsTransported: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaDeprecated: true }),
  ),
  Length: Schema.optionalKey(Schema.Number.annotate({ description: 'SKU Length.' })),
  ManufacturerCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Product Supplier ID.' }),
  ),
  MeasurementUnit: Schema.optionalKey(Schema.String.annotate({ description: 'Measurement unit.' })),
  ModalId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Delivery Method (Modal Type) ID.',
    }),
  ),
  ModalType: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
    }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'SKU Name.' })),
  Position: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'SKU Position.' }),
  ),
  ProductId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Product ID.' }),
  ),
  RealHeight: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Real SKU Height.' }),
  ),
  RealLength: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Real SKU Length.' }),
  ),
  RealWeightKg: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Real Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
    }),
  ),
  RealWidth: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Real SKU Width.' }),
  ),
  RefId: Schema.optionalKey(Schema.String.annotate({ description: 'Product Reference ID.' })),
  ReferenceStockKeepingUnitId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'SKU Reference ID.' }),
  ),
  RewardValue: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Reward value related to the SKU.' }),
  ),
  UnitMultiplier: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
    }),
  ),
  WeightKg: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
    }),
  ),
  Width: Schema.optionalKey(Schema.Number.annotate({ description: 'SKU Width.' })),
  isKitOptimized: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Defines if the SKU is a Optimized bundle.' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type SkulistbyProductId = Schema.Schema.Type<typeof SkulistbyProductIdSchema>

export const SpecificationGroupInsertRequestSchema = Schema.Struct({
  CategoryId: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Category ID.' }),
  Name: Schema.String.annotate({ description: 'Specification Group Name.' }),
}).annotate({ jsonSchemaExamples: [{ CategoryId: 1, Name: 'GroupName1' }] })

export type SpecificationGroupInsertRequest = Schema.Schema.Type<
  typeof SpecificationGroupInsertRequestSchema
>

export const SpecificationsGroupSchema = Schema.Struct({
  CategoryId: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Category ID.',
  }),
  Id: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Specification Group ID.' }),
  Name: Schema.String.annotate({ description: 'Specification Group Name.' }),
  Position: Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
    description: 'Specification Group Position.',
  }),
}).annotate({ jsonSchemaExamples: [{ CategoryId: 1, Id: 4, Name: 'Sizes', Position: 1 }] })

export type SpecificationsGroup = Schema.Schema.Type<typeof SpecificationsGroupSchema>

export const SpecificationsInsertFieldRequestSchema = Schema.Struct({
  CategoryId: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Category ID.',
  }),
  DefaultValue: Schema.NullOr(Schema.String).annotate({
    description: 'Specification Field default Value.',
  }),
  Description: Schema.NullOr(Schema.String).annotate({
    description: 'Specification Field Description.',
  }),
  FieldGroupId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Specification Field Group ID.',
  }),
  FieldGroupName: Schema.String.annotate({ description: 'Specification Field Group Name.' }),
  FieldId: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Specification Field ID.',
  }),
  FieldTypeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Specification Field Type ID.',
  }),
  FieldValueId: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Specification Field Value ID.',
  }),
  IsActive: Schema.Boolean.annotate({
    description: 'Defines if the Specification Field is active. The default value is `true`.',
  }),
  IsFilter: Schema.Boolean.annotate({
    description:
      'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
  }),
  IsOnProductDetails: Schema.Boolean.annotate({
    description:
      'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
  }),
  IsRequired: Schema.Boolean.annotate({
    description: 'Makes the Specification Field mandatory (`true`) or optional (`false`).',
  }),
  IsSideMenuLinkActive: Schema.Boolean.annotate({
    description:
      'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
  }),
  IsStockKeepingUnit: Schema.Boolean.annotate({
    description:
      'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
  }),
  IsTopMenuLinkActive: Schema.Boolean.annotate({
    description:
      "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
  }),
  IsWizard: Schema.Boolean.annotate({
    description: 'Deprecated field.',
    jsonSchemaDeprecated: true,
  }),
  Name: Schema.String.annotate({ description: 'Specification Field ID.' }),
  Position: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Specification Field Position.',
  }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type SpecificationsInsertFieldRequest = Schema.Schema.Type<
  typeof SpecificationsInsertFieldRequestSchema
>

export const SpecificationsInsertFieldUpdateRequestSchema = Schema.Struct({
  CategoryId: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Category ID.',
  }),
  DefaultValue: Schema.NullOr(Schema.String).annotate({
    description: 'Specification Field default Value.',
  }),
  Description: Schema.NullOr(Schema.String).annotate({
    description: 'Specification Field Description.',
  }),
  FieldGroupId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Specification Field Group ID.',
  }),
  FieldGroupName: Schema.String.annotate({ description: 'Specification Field Group Name.' }),
  FieldId: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Specification Field ID.',
  }),
  FieldTypeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Specification Field Type ID.',
  }),
  FieldValueId: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Specification Field Value ID.',
    }),
  ),
  IsActive: Schema.Boolean.annotate({
    description: 'Enables(`true`) or disables (`false`) the Specification Field.',
    jsonSchemaExamples: [true],
  }),
  IsFilter: Schema.Boolean.annotate({
    description:
      'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
  }),
  IsOnProductDetails: Schema.Boolean.annotate({
    description:
      'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
  }),
  IsRequired: Schema.Boolean.annotate({
    description: 'Makes the Specification Field mandatory (`true`) or optional (`false`).',
  }),
  IsSideMenuLinkActive: Schema.Boolean.annotate({
    description:
      'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
    jsonSchemaExamples: [false],
  }),
  IsStockKeepingUnit: Schema.Boolean.annotate({
    description:
      'If `true`, it will be added as a SKU specification field. If `false`, it will be added as a product specification field.',
  }),
  IsTopMenuLinkActive: Schema.Boolean.annotate({
    description:
      "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
  }),
  IsWizard: Schema.Boolean.annotate({
    description: 'Deprecated field.',
    jsonSchemaDeprecated: true,
  }),
  Name: Schema.String.annotate({ description: 'Specification Field ID.' }),
  Position: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Specification Field Position.',
  }),
})

export type SpecificationsInsertFieldUpdateRequest = Schema.Schema.Type<
  typeof SpecificationsInsertFieldUpdateRequestSchema
>

export const SpecificationsInsertFieldValueRequestSchema = Schema.Struct({
  FieldId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Specification Field ID.',
  }),
  IsActive: Schema.Boolean.annotate({
    description:
      'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
  }),
  Name: Schema.String.annotate({ description: 'Specification Field Value Name.' }),
  Position: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Specification Field Value Position.',
  }),
  Text: Schema.String.annotate({ description: 'Specification Field Value Description.' }),
}).annotate({
  jsonSchemaExamples: [
    {
      FieldId: 34,
      FieldValueId: 143,
      IsActive: true,
      Name: 'Cotton',
      Position: 100,
      Text: 'Cotton fibers',
    },
  ],
})

export type SpecificationsInsertFieldValueRequest = Schema.Schema.Type<
  typeof SpecificationsInsertFieldValueRequestSchema
>

export const SpecificationsUpdateFieldValueRequestSchema = Schema.Struct({
  FieldId: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Specification Field ID.',
  }),
  IsActive: Schema.Boolean.annotate({
    description:
      'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
  }),
  Name: Schema.String.annotate({ description: 'Specification Field Value Name.' }),
  Position: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Specification Field Position.',
  }),
  Text: Schema.NullOr(Schema.String).annotate({
    description: 'Specification Field Value Description.',
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      FieldId: 1,
      FieldValueId: 143,
      IsActive: true,
      Name: 'Cotton',
      Position: 100,
      Text: 'Cotton fibers',
    },
  ],
})

export type SpecificationsUpdateFieldValueRequest = Schema.Schema.Type<
  typeof SpecificationsUpdateFieldValueRequestSchema
>

export const SupplierRequestSchema = Schema.Struct({
  CellPhone: Schema.String.annotate({
    description: 'Supplier Cellphone.',
    jsonSchemaExamples: ['4444444444'],
  }),
  Cnpj: Schema.String.annotate({
    description: 'Corporate legal ID.',
    jsonSchemaExamples: ['33304981001272'],
  }),
  CorporateName: Schema.String.annotate({
    description: 'Supplier Corporate Name.',
    jsonSchemaExamples: ['TopStore'],
  }),
  CorportePhone: Schema.String.annotate({
    description: 'Supplier Corporate Phone.',
    jsonSchemaExamples: ['5555555555'],
  }),
  Email: Schema.String.annotate({
    description: 'Supplier email.',
    jsonSchemaExamples: ['email@email.com'],
  }),
  IsActive: Schema.Boolean.annotate({
    description: 'Defines if the Supplier is active (`true`) or not (`false`).',
    jsonSchemaExamples: [false],
  }),
  Name: Schema.String.annotate({ description: 'Supplier Name.', jsonSchemaExamples: ['Supplier'] }),
  Phone: Schema.String.annotate({
    description: 'Supplier Phone.',
    jsonSchemaExamples: ['3333333333'],
  }),
  StateInscription: Schema.String.annotate({
    description: 'State Inscription.',
    jsonSchemaExamples: ['123456'],
  }),
})

export type SupplierRequest = Schema.Schema.Type<typeof SupplierRequestSchema>

export const SupplierResponseSchema = Schema.Struct({
  CellPhone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Supplier Cellphone.',
      jsonSchemaExamples: ['4444444444'],
    }),
  ),
  Cnpj: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Corporate legal ID.',
      jsonSchemaExamples: ['33304981001272'],
    }),
  ),
  CorporateName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Supplier Corporate Name.',
      jsonSchemaExamples: ['TopStore'],
    }),
  ),
  CorportePhone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Supplier Corporate Phone.',
      jsonSchemaExamples: ['5555555555'],
    }),
  ),
  Email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Supplier email.',
      jsonSchemaExamples: ['email@email.com'],
    }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Supplier unique identifier code.',
      jsonSchemaExamples: [123],
    }),
  ),
  IsActive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines if the Supplier is active (`true`) or not (`false`).',
      jsonSchemaExamples: [false],
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Supplier Name.', jsonSchemaExamples: ['Supplier'] }),
  ),
  Phone: Schema.optionalKey(
    Schema.String.annotate({ description: 'Supplier Phone.', jsonSchemaExamples: ['3333333333'] }),
  ),
  StateInscription: Schema.optionalKey(
    Schema.String.annotate({ description: 'State Inscription.', jsonSchemaExamples: ['123456'] }),
  ),
})

export type SupplierResponse = Schema.Schema.Type<typeof SupplierResponseSchema>

export const UpdateSellerRequestSchema = Schema.Struct({
  ArchiveId: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Seller archive ID.',
    jsonSchemaExamples: [1],
  }),
  CNPJ: Schema.String.annotate({
    description: 'Company registration number.',
    jsonSchemaExamples: ['12035072751'],
  }),
  CSCIdentification: Schema.String.annotate({
    description: 'CSC identification.',
    jsonSchemaExamples: ['pedrostore'],
  }),
  CatalogSystemEndpoint: Schema.String.annotate({
    description:
      "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
    jsonSchemaExamples: ['http://pedrostore.vtexcommercestable.com.br/api/catalog_system/'],
  }),
  CategoryCommissionPercentage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
      jsonSchemaExamples: ['[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]'],
    }),
  ),
  DeliveryPolicy: Schema.String.annotate({
    description:
      'Text describing the delivery policy previously agreed between the marketplace and the seller.',
    jsonSchemaExamples: ['Delivery policy text'],
  }),
  Description: Schema.String.annotate({
    description:
      'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
    jsonSchemaExamples: ['Brief description'],
  }),
  Email: Schema.String.annotate({
    description: 'Email of the admin responsible for the seller.',
    jsonSchemaExamples: ['breno@breno.com'],
  }),
  ExchangeReturnPolicy: Schema.String.annotate({
    description:
      'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
    jsonSchemaExamples: ['Exchange return policy text'],
  }),
  FreightCommissionPercentage: Schema.Number.annotate({
    description:
      'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
    jsonSchemaExamples: [0],
  }),
  FulfillmentEndpoint: Schema.String.annotate({
    description:
      "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
    jsonSchemaExamples: [
      'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
    ],
  }),
  FulfillmentSellerId: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
    jsonSchemaExamples: [1],
  }),
  IsActive: Schema.Boolean.annotate({
    description: 'If the selle is active (`true`) or not (`false`).',
    jsonSchemaExamples: [true],
  }),
  IsBetterScope: Schema.Boolean.annotate({
    description:
      'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
    jsonSchemaExamples: [false],
  }),
  MerchantName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-payment--6k5JidhYRUxileNolY2VLx) article to know more.',
      jsonSchemaExamples: ['pedrostore'],
    }),
  ),
  Name: Schema.String.annotate({
    description:
      "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
    jsonSchemaExamples: ['My pedrostore'],
  }),
  Password: Schema.String.annotate({
    description: 'Seller password.',
    jsonSchemaExamples: ['passoword'],
  }),
  ProductCommissionPercentage: Schema.Number.annotate({
    description:
      'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
    jsonSchemaExamples: [0],
  }),
  SecutityPrivacyPolicy: Schema.String.annotate({
    description:
      'Text describing the security policy previously agreed between the marketplace and the seller.',
    jsonSchemaExamples: ['Secutity privacy policy text'],
  }),
  SellerId: Schema.String.annotate({
    description:
      'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
    jsonSchemaExamples: ['pedrostore'],
  }),
  SellerType: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Seller type.',
    jsonSchemaExamples: [1],
  }),
  TrustPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
      jsonSchemaExamples: ['Default'],
    }),
  ),
  UrlLogo: Schema.String.annotate({
    description: 'Seller URL logo.',
    jsonSchemaExamples: ['/myseller'],
  }),
  UseHybridPaymentOptions: Schema.Boolean.annotate({
    description:
      'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
    jsonSchemaExamples: [false],
  }),
  UserName: Schema.String.annotate({
    description: 'Seller username.',
    jsonSchemaExamples: ['myseller'],
  }),
})

export type UpdateSellerRequest = Schema.Schema.Type<typeof UpdateSellerRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiAddonPvtGiftlistGetListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      listId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
      IsPublic: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the gift list is public.',
          jsonSchemaExamples: [true],
        }),
      ),
      address: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Address of the gift list.',
          jsonSchemaExamples: ['Botafogo'],
        }),
      ),
      dateCreated: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Date when the gift list was created.',
          jsonSchemaExamples: ['2013-10-31T19:03:00'],
        }),
      ),
      eventCity: Schema.optionalKey(
        Schema.String.annotate({
          description: 'City of the event associated with the Gift List.',
          jsonSchemaExamples: ['Rio de Janeiro'],
        }),
      ),
      eventDate: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Date of the event associated with the Gift List.',
          jsonSchemaExamples: ['2014-07-20T00:00:00'],
        }),
      ),
      eventLocation: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Location of the event associated with the Gift List.',
          jsonSchemaExamples: ['Botafogo'],
        }),
      ),
      eventState: Schema.optionalKey(
        Schema.String.annotate({
          description: 'State of the event associated with the Gift List.',
          jsonSchemaExamples: ['RJ'],
        }),
      ),
      fileId: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'File ID.',
          jsonSchemaExamples: [155233],
        }),
      ),
      fileUrl: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'File URL.',
          jsonSchemaExamples: ['/arquivos/ids/155233-800-800/gl-0_635266293044683588.jpg'],
        }),
      ),
      giftCardId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Gift Card ID.',
          jsonSchemaExamples: [2],
        }),
      ),
      giftCardRechargeSkuId: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'ID of the SKU that recharges the gift card.',
          jsonSchemaExamples: [1],
        }),
      ),
      giftListId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Gift List ID.',
          jsonSchemaExamples: [1],
        }),
      ),
      giftListMembers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            clientId: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Client ID.' }),
            ),
            giftListId: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Gift List ID.' }),
            ),
            giftListMemberId: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Gift List member ID.' }),
            ),
            isActive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Defines if the Gift List user is active or not.',
              }),
            ),
            isAdmin: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Defines if the Gift List member is an administrator of the Gift List or not.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of the Gift List member.' }),
            ),
            surname: Schema.optionalKey(
              Schema.String.annotate({ description: 'Surname of the Gift List member.' }),
            ),
            text1: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Complementary text.' }),
            ),
            text2: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Complementary text.' }),
            ),
            title: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Title of the Gift List member.',
              }),
            ),
            userId: Schema.optionalKey(Schema.String.annotate({ description: 'User ID.' })),
          }).annotate({
            description: 'Object with information about each gift list member.',
            jsonSchemaExamples: [
              {
                clientId: null,
                giftListId: 2,
                giftListMemberId: 1,
                isActive: true,
                isAdmin: true,
                name: 'Rafael',
                surname: 'Villa-Verde',
                text1: null,
                text2: null,
                title: null,
                userId: '010956A4-A74A-4375-8B7B-3B3B7B89B483',
              },
            ],
          }),
        ).annotate({ description: 'Array of members of the gift list.' }),
      ),
      giftListSkuIds: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ description: 'SKU ID.' })).annotate({
          description: 'Array with the IDs of SKUs that are part of the gift list.',
        }),
      ),
      giftListTypeId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Gift List Type ID.',
          jsonSchemaExamples: [1],
        }),
      ),
      giftListTypeName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Gift List Type name.',
          jsonSchemaExamples: ['Wedding list'],
        }),
      ),
      isActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the gift list is active.',
          jsonSchemaExamples: [true],
        }),
      ),
      isAddressOk: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Validates the address of the gift list.',
          jsonSchemaExamples: [false],
        }),
      ),
      memberNames: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name of the members of the gift list.',
          jsonSchemaExamples: ['Rafael Villa-Verde'],
        }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Gift List message.',
          jsonSchemaExamples: ['This is a gift list for my wedding.'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Gift List name.', jsonSchemaExamples: ['My list'] }),
      ),
      profileSystemUserAddressName: Schema.optionalKey(
        Schema.String.annotate({
          description: "Name of the user's address.",
          jsonSchemaExamples: ['CASA'],
        }),
      ),
      profileSystemUserId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'User ID on Profile System.',
          jsonSchemaExamples: ['a6e7d995-e884-409d-911f-36b25c40169a'],
        }),
      ),
      shipsToOwner: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Defines if items purchased from the gift list will be shipped to the owner of the gift list.',
          jsonSchemaExamples: [false],
        }),
      ),
      telemarketingId: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'Telemarketing ID.',
          jsonSchemaExamples: [1],
        }),
      ),
      telemarketingObservation: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Telemarketing observation.',
          jsonSchemaExamples: [''],
        }),
      ),
      urlFolder: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Slug of the gift list that will be part of its URL.',
          jsonSchemaExamples: ['myweddinglist'],
        }),
      ),
      userId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'User ID.',
          jsonSchemaExamples: ['a6e7d995-e884-409d-911f-36b25c40169a'],
        }),
      ),
      version: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Version of the gift list.',
          jsonSchemaExamples: [1],
        }),
      ),
    }).annotate({
      description: 'Object with information about the Gift List.',
      jsonSchemaExamples: [
        {
          IsPublic: false,
          address: null,
          clientId: 3,
          dateCreated: '2011-05-04T13:23:00',
          eventCity: '',
          eventDate: '2012-12-21T00:00:00',
          eventLocation: '',
          eventState: '',
          fileId: null,
          fileUrl: null,
          giftCardId: 2,
          giftCardRechargeSkuId: null,
          giftListId: 1,
          giftListMembers: [],
          giftListSkuIds: [],
          giftListTypeId: 1,
          giftListTypeName: 'Lista de Casamento',
          isActive: false,
          isAddressOk: true,
          memberNames: 'sei lá',
          message: 'mensageeeem',
          name: 'My list',
          profileSystemUserAddressName: 'CASA',
          profileSystemUserId: '010956A4-A74A-4375-8B7B-3B3B7B89B483',
          shipsToOwner: false,
          telemarketingId: null,
          telemarketingObservation: '',
          urlFolder: 'lili',
          userId: '010956A4-A74A-4375-8B7B-3B3B7B89B483',
          version: 1,
        },
      ],
    }),
  ),
})

export const getApiAddonPvtReviewGetProductRateProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
    Schema.Number.annotate({ description: 'Review rate numeber.', jsonSchemaExamples: [3] }),
  ),
})

export const postApiCatalogPvtAttachmentHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(AttachmentRequestSchema),
  response: Schema.toStandardSchemaV1(AttachmentResponseSchema),
})

export const getApiCatalogPvtAttachmentAttachmentidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ attachmentid: Schema.String.annotate({ jsonSchemaExamples: ['8'] }) }),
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
  response: Schema.toStandardSchemaV1(AttachmentResponseSchema),
})

export const putApiCatalogPvtAttachmentAttachmentidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      attachmentid: Schema.String.annotate({ jsonSchemaExamples: ['vtexcommercestable'] }),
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
  json: Schema.toStandardSchemaV1(AttachmentRequestSchema),
  response: Schema.toStandardSchemaV1(AttachmentResponseSchema),
})

export const deleteApiCatalogPvtAttachmentAttachmentidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      attachmentid: Schema.String.annotate({ jsonSchemaExamples: ['vtexcommercestable'] }),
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

export const getApiCatalogPvtAttachmentsHandler = defineHandler({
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
      Data: Schema.optionalKey(
        Schema.Array(AttachmentResponseSchema).annotate({
          description: 'Array containing attachments data.',
        }),
      ),
      Page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Current page of results.',
          jsonSchemaExamples: [1],
        }),
      ),
      Size: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total number of results in the current page.',
          jsonSchemaExamples: [11],
        }),
      ),
      TotalPage: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total number of pages with results.',
          jsonSchemaExamples: [1],
        }),
      ),
      TotalRows: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total number of rows with results.',
          jsonSchemaExamples: [11],
        }),
      ),
    }),
  ),
})

export const postApiCatalogPvtBrandHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(BrandCreateUpdateSchema),
  response: Schema.toStandardSchemaV1(BrandCreateUpdateSchema),
})

export const getApiCatalogPvtBrandBrandIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ brandId: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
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
  response: Schema.toStandardSchemaV1(BrandCreateUpdateSchema),
})

export const putApiCatalogPvtBrandBrandIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ brandId: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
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
  json: Schema.toStandardSchemaV1(BrandCreateUpdateSchema),
  response: Schema.toStandardSchemaV1(BrandCreateUpdateSchema),
})

export const deleteApiCatalogPvtBrandBrandIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ brandId: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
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

export const postApiCatalogPvtCategoryHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CreateCategoryRequestSchema),
  response: Schema.toStandardSchemaV1(CategorySchema),
})

export const getApiCatalogPvtCategoryCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      categoryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [9289] }),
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
  response: Schema.toStandardSchemaV1(CategorySchema),
})

export const putApiCatalogPvtCategoryCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      categoryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [9289] }),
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
    Schema.Struct({
      ActiveStoreFrontLink: Schema.Boolean.annotate({
        description: 'If true, the Category link becomes active in store.',
        jsonSchemaExamples: [true],
      }),
      AdWordsRemarketingCode: Schema.String.annotate({
        description: 'This is a legacy field. Do not take this information into consideration.',
        jsonSchemaExamples: ['Sale'],
        jsonSchemaDeprecated: true,
      }),
      Description: Schema.String.annotate({
        description: 'Text used in meta description tag for Category page.',
        jsonSchemaExamples: [
          'Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.',
        ],
      }),
      FatherCategoryId: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'ID of the parent category, apply in case of category and subcategory.',
        jsonSchemaExamples: [2],
      }),
      GlobalCategoryId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Google Global Category ID.',
        jsonSchemaExamples: [222],
      }),
      IsActive: Schema.Boolean.annotate({
        description: 'If true, the Category page becomes available in store.',
        jsonSchemaExamples: [true],
      }),
      Keywords: Schema.String.annotate({
        description: 'Substitute words for the Category.',
        jsonSchemaExamples: ['Kitchen, Laundry, Appliances'],
      }),
      LomadeeCampaignCode: Schema.String.annotate({
        description: 'This is a legacy field. Do not take this information into consideration.',
        jsonSchemaExamples: ['Sale'],
        jsonSchemaDeprecated: true,
      }),
      Name: Schema.String.annotate({
        description: 'Category name.',
        jsonSchemaExamples: ['Home Appliances'],
      }),
      Score: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Score for search sorting order.',
        jsonSchemaExamples: [3],
      }),
      ShowBrandFilter: Schema.Boolean.annotate({
        description: 'If true, the Category page displays a Brand filter.',
        jsonSchemaExamples: [true],
      }),
      ShowInStoreFront: Schema.Boolean.annotate({
        description: 'If true, the Category is shown in the top and side menu.',
        jsonSchemaExamples: [true],
      }),
      StockKeepingUnitSelectionMode: Schema.String.annotate({
        description: 'Defines how the SKU will be exhibited',
        jsonSchemaExamples: ['SPECIFICATION'],
      }),
      Title: Schema.String.annotate({
        description: 'Text used in title tag for Category page.',
        jsonSchemaExamples: ['Home Appliances'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CategorySchema),
})

export const postApiCatalogPvtCollectionHandler = defineHandler({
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
    Schema.Struct({
      DateFrom: Schema.String.annotate({
        description: 'Initial value date for the Collection.',
        jsonSchemaExamples: ['2017-09-27T10:47:00'],
      }),
      DateTo: Schema.String.annotate({
        description: 'Final value date for the Collection.',
        jsonSchemaExamples: ['2017-09-27T10:47:00'],
      }),
      Highlight: Schema.Boolean.annotate({
        description: 'Defines if the Collection is highlighted or not.',
        jsonSchemaExamples: [false],
      }),
      Name: Schema.String.annotate({
        description: 'Collection Name.',
        jsonSchemaExamples: ['Test'],
      }),
      Searchable: Schema.Boolean.annotate({
        description: 'Defines if the Collection is searchable or not.',
        jsonSchemaExamples: [true],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      DateFrom: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Initial value date for the Collection.',
          jsonSchemaExamples: ['2017-09-27T10:47:00'],
        }),
      ),
      DateTo: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Final value date for the Collection.',
          jsonSchemaExamples: ['2017-09-27T10:47:00'],
        }),
      ),
      Description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Collection description.',
          jsonSchemaExamples: ['Winter outfits.'],
        }),
      ),
      Highlight: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the Collection is highlighted or not.',
          jsonSchemaExamples: [false],
        }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Collection ID.',
          jsonSchemaExamples: [150],
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Collection Name.', jsonSchemaExamples: ['Test'] }),
      ),
      Searchable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the Collection is searchable or not.',
          jsonSchemaExamples: [true],
        }),
      ),
      TotalProducts: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total quantity of products in the collection.',
          jsonSchemaExamples: [150],
        }),
      ),
      Type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Type of collection.',
          jsonSchemaExamples: ['Manual'],
        }),
      ),
    }),
  ),
})

export const postApiCatalogPvtCollectionIndexHandler = defineHandler({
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
    Schema.StructWithRest(
      Schema.Struct({
        DateFrom: Schema.String.annotate({
          description:
            'Collection start date and time. If a future date and time are set, the collection will have a scheduled status.',
          jsonSchemaExamples: ['2020-11-26T15:23:00'],
        }),
        DateTo: Schema.String.annotate({
          description: 'Collection end date and time.',
          jsonSchemaExamples: ['2069-11-26T15:23:00'],
        }),
        Description: Schema.String.annotate({
          description:
            "Collection's description for internal use, with the collection's details. It will not be used for search engines.",
          jsonSchemaExamples: ['HomeHalloween'],
        }),
        Highlight: Schema.Boolean.annotate({
          description:
            'Option if you want the collection to highlight specific products using a tag.',
          jsonSchemaExamples: [false],
        }),
        Name: Schema.String.annotate({
          description: "Collection's Name.",
          jsonSchemaExamples: ['Halloween costumes'],
        }),
        Searchable: Schema.Boolean.annotate({
          description: 'Option making the collection searchable in the store.',
          jsonSchemaExamples: [false],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(Schema.makeFilter((input) => ['TotalProducts', 'Type'].every((key) => key in input)))
      .annotate({ description: '' }),
  ),
})

export const getApiCatalogPvtCollectionInactiveHandler = defineHandler({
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

export const getApiCatalogPvtCollectionStockkeepingunitImportfileexampleHandler = defineHandler({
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

export const getApiCatalogPvtCollectionCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [151] }),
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
      DateFrom: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Initial value date for the Collection.',
          jsonSchemaExamples: ['2017-09-27T10:47:00'],
        }),
      ),
      DateTo: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Final value date for the Collection.',
          jsonSchemaExamples: ['2017-09-27T10:47:00'],
        }),
      ),
      Description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Collection description.',
          jsonSchemaExamples: ['Winter outfits.'],
        }),
      ),
      Highlight: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the Collection is highlighted or not.',
          jsonSchemaExamples: [false],
        }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Collection ID.',
          jsonSchemaExamples: [150],
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Collection Name.', jsonSchemaExamples: ['Test'] }),
      ),
      Searchable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the Collection is searchable or not.',
          jsonSchemaExamples: [true],
        }),
      ),
      TotalProducts: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total quantity of products in the collection.',
          jsonSchemaExamples: [150],
        }),
      ),
      Type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Type of collection.',
          jsonSchemaExamples: ['Manual'],
        }),
      ),
    }),
  ),
})

export const putApiCatalogPvtCollectionCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [151] }),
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
    Schema.Struct({
      DateFrom: Schema.String.annotate({
        description: 'Initial value date for the Collection.',
        jsonSchemaExamples: ['2017-09-27T10:47:00'],
      }),
      DateTo: Schema.String.annotate({
        description: 'Final value date for the Collection.',
        jsonSchemaExamples: ['2017-09-27T10:47:00'],
      }),
      Highlight: Schema.Boolean.annotate({
        description: 'Defines if the Collection is highlighted or not',
        jsonSchemaExamples: [false],
      }),
      Name: Schema.String.annotate({
        description: 'Collection Name.',
        jsonSchemaExamples: ['Test'],
      }),
      Searchable: Schema.Boolean.annotate({
        description: 'Defines if the Collection is searchable or not.',
        jsonSchemaExamples: [true],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      DateFrom: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Initial value date for the Collection.',
          jsonSchemaExamples: ['2017-09-27T10:47:00'],
        }),
      ),
      DateTo: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Final value date for the Collection.',
          jsonSchemaExamples: ['2017-09-27T10:47:00'],
        }),
      ),
      Description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Collection description.',
          jsonSchemaExamples: ['Winter outfits.'],
        }),
      ),
      Highlight: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the Collection is highlighted or not.',
          jsonSchemaExamples: [false],
        }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Collection ID.',
          jsonSchemaExamples: [150],
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Collection Name.', jsonSchemaExamples: ['Test'] }),
      ),
      Searchable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the Collection is searchable or not.',
          jsonSchemaExamples: [true],
        }),
      ),
      TotalProducts: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total quantity of products in the collection.',
          jsonSchemaExamples: [150],
        }),
      ),
      Type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Type of collection.',
          jsonSchemaExamples: ['Manual'],
        }),
      ),
    }),
  ),
})

export const deleteApiCatalogPvtCollectionCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [151] }),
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

export const postApiCatalogPvtCollectionCollectionIdPositionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [151] }),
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
    Schema.Struct({
      position: Schema.Number.check(Schema.isInt()).annotate({
        description: 'SKU position.',
        jsonSchemaExamples: [1],
      }),
      skuId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'SKU ID.',
        jsonSchemaExamples: [1],
      }),
      subCollectionId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Subcollection ID.',
        jsonSchemaExamples: [17],
      }),
    }),
  ),
})

export const getApiCatalogPvtCollectionCollectionIdProductsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [2] }),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [15] }),
      ),
      Filter: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Pre launch'] })),
      Active: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      Visible: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      CategoryId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [12] }),
      ),
      BrandId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [3] }),
      ),
      SupplierId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      SalesChannelId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      ReleaseFrom: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2069-11-26T15:23:00'] }),
      ),
      ReleaseTo: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2069-11-26T15:23:00'] }),
      ),
      SpecificationProduct: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['M'] }),
      ),
      SpecificationFieldId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [40] }),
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

export const postApiCatalogPvtCollectionCollectionIdStockkeepingunitImportexcludeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        collectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('multipart/form-data')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
    form: Schema.toStandardSchemaV1(
      Schema.Struct({
        file: Schema.optionalKey(
          Schema.Unknown.annotate({
            description:
              'XLS file with information about products to be added to a Collection. The file must be an imported template from [Import Collection file example](https://developers.vtex.com/vtex-developer-docs/reference/get-importfileexample) endpoint.',
          }),
        ),
      }),
    ),
  })

export const postApiCatalogPvtCollectionCollectionIdStockkeepingunitImportinsertHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        collectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('multipart/form-data')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
    form: Schema.toStandardSchemaV1(
      Schema.Struct({
        file: Schema.optionalKey(
          Schema.Unknown.annotate({
            description:
              'XLS file with information about products to be added to a Collection. The file must be an imported template from [Import Collection file example](https://developers.vtex.com/vtex-developer-docs/reference/get-importfileexample) endpoint.',
          }),
        ),
      }),
    ),
  })

export const getApiCatalogPvtCollectionCollectionIdSubcollectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [151] }),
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
        CollectionId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Collection ID.' }),
        ),
        Id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Subcollection ID.' }),
        ),
        Name: Schema.optionalKey(Schema.String.annotate({ description: 'Subcollection Name.' })),
        PreSale: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Defines if the collection is on PreSale.' }),
        ),
        Release: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Defines if the collection is a new released one.',
          }),
        ),
        Type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
          }),
        ),
      }),
    ),
  ),
})

export const postApiCatalogPvtProductHandler = defineHandler({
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
    Schema.Struct({
      AdWordsRemarketingCode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'This is a legacy field. Do not take this information into consideration.',
          jsonSchemaDeprecated: true,
        }),
      ),
      BrandId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'ID of an existing Brand that will be associated with this product. It is mandatory to use either this field or the `BrandName` field.',
          jsonSchemaExamples: [12121219],
        }),
      ),
      BrandName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Name of the brand that will be associated with this product. It is mandatory to use either this field or the `BrandId` field. If you wish to create a new brand, that is, in case the brand does not exist yet, use this field instead of `BrandId`.',
          jsonSchemaExamples: ['Sample Brand'],
        }),
      ),
      CategoryId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'ID of an existing Category that will be associated with this product. It is mandatory to use either this field or the `CategoryPath` field.',
          jsonSchemaExamples: [2000090],
        }),
      ),
      CategoryPath: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Path of categories associated with this product, from the highest level of category to the lowest level, separated by `/`. It is mandatory to use either this field or the `CategoryId` field.',
          jsonSchemaExamples: ['Mens/Clothing/T-Shirts'],
        }),
      ),
      Description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Product description.',
          jsonSchemaExamples: [
            "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
          ],
        }),
      ),
      DescriptionShort: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
          jsonSchemaExamples: ['The Nike Zoom Stefan Janoski is made with a premium leather.'],
        }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Product’s unique numerical identifier. If not informed, it will be automatically generated by VTEX.',
          jsonSchemaExamples: [42],
        }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Activate (`true`) or inactivate (`false`) product.',
          jsonSchemaExamples: [true],
        }),
      ),
      IsVisible: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
          jsonSchemaExamples: [true],
        }),
      ),
      KeyWords: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
          jsonSchemaExamples: ['Zoom,Stefan,Janoski'],
        }),
      ),
      LinkId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
          jsonSchemaExamples: ['stefan-janoski-canvas-varsity-red'],
        }),
      ),
      LomadeeCampaignCode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'This is a legacy field. Do not take this information into consideration.',
          jsonSchemaDeprecated: true,
        }),
      ),
      MetaTagDescription: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
          jsonSchemaExamples: [
            "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
          ],
        }),
      ),
      Name: Schema.String.annotate({
        description: "Product's name. Limited to 150 characters.",
        jsonSchemaExamples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'],
      }),
      RefId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Product Reference Code.',
          jsonSchemaExamples: ['sr_1_90'],
        }),
      ),
      ReleaseDate: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
          jsonSchemaExamples: ['2019-01-01T00:00:00'],
        }),
      ),
      Score: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Value used to set the priority on the search result page.',
          jsonSchemaExamples: [1],
        }),
      ),
      ShowWithoutStock: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
          jsonSchemaExamples: [true],
        }),
      ),
      SupplierId: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ jsonSchemaDeprecated: true }),
      ),
      TaxCode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Product tax code, used for tax calculation.',
          jsonSchemaExamples: ['12345'],
        }),
      ),
      Title: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
          jsonSchemaExamples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      AdWordsRemarketingCode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'This is a legacy field. Do not take this information into consideration.',
          jsonSchemaDeprecated: true,
        }),
      ),
      BrandId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Brand ID associated with this product.',
        }),
      ),
      CategoryId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Category ID associated with this product.',
        }),
      ),
      DepartmentId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: "Department ID according to the product's category.",
        }),
      ),
      Description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Product description.' }),
      ),
      DescriptionShort: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
        }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Product’s unique numerical identifier.',
        }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Activate (`true`) or inactivate (`false`) product.',
        }),
      ),
      IsVisible: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
        }),
      ),
      KeyWords: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Store Framework: Deprecated. \r\nLegacy CMS Portal:  Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
        }),
      ),
      LinkId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
        }),
      ),
      LomadeeCampaignCode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'This is a legacy field. Do not take this information into consideration.',
          jsonSchemaDeprecated: true,
        }),
      ),
      MetaTagDescription: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Brief description of the product for SEO. It's recommended that you don't exceed 150 characters.",
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({ description: "Product's name. Limited to 150 characters." }),
      ),
      RefId: Schema.optionalKey(Schema.String.annotate({ description: 'Product Reference Code.' })),
      ReleaseDate: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
        }),
      ),
      Score: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Value used to set the priority on the search result page.',
        }),
      ),
      ShowWithoutStock: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
        }),
      ),
      SupplierId: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ jsonSchemaDeprecated: true }),
      ),
      TaxCode: Schema.optionalKey(
        Schema.String.annotate({ description: 'Product tax  code, used for tax calculation.' }),
      ),
      Title: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          AdWordsRemarketingCode: '',
          BrandId: 12121219,
          CategoryId: 2000090,
          DepartmentId: 2000089,
          Description:
            "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
          DescriptionShort: 'The Nike Zoom Stefan Janoski is made with a premium leather.',
          Id: 42,
          IsActive: true,
          IsVisible: true,
          KeyWords: 'Zoom,Stefan,Janoski',
          LinkId: 'stefan-janoski-canvas-varsity-red',
          LomadeeCampaignCode: '',
          MetaTagDescription:
            "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
          Name: 'Zoom Stefan Janoski Canvas RM SB Varsity Red',
          RefId: 'sr_1_90',
          ReleaseDate: '2020-01-01T00:00:00',
          Score: 1,
          ShowWithoutStock: true,
          SupplierId: 1,
          TaxCode: '',
          Title: 'Zoom Stefan Janoski Canvas RM SB Varsity Re',
        },
      ],
    }),
  ),
})

export const getApiCatalogPvtProductProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String })),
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
      AdWordsRemarketingCode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'This is a legacy field. Do not take this information into consideration.',
          jsonSchemaDeprecated: true,
        }),
      ),
      BrandId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Brand ID associated with this product.',
        }),
      ),
      CategoryId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Category ID associated with this product.',
        }),
      ),
      DepartmentId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: "Department ID according to the product's category.",
        }),
      ),
      Description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Product description.' }),
      ),
      DescriptionShort: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
        }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Product’s unique numerical identifier.',
        }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Activate (`true`) or inactivate (`false`) product.',
        }),
      ),
      IsVisible: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
        }),
      ),
      KeyWords: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
        }),
      ),
      LinkId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
        }),
      ),
      LomadeeCampaignCode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'This is a legacy field. Do not take this information into consideration.',
          jsonSchemaDeprecated: true,
        }),
      ),
      MetaTagDescription: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({ description: "Product's name. Limited to 150 characters." }),
      ),
      RefId: Schema.optionalKey(Schema.String.annotate({ description: 'Product Reference Code.' })),
      ReleaseDate: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
        }),
      ),
      Score: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Value used to set the priority on the search result page.',
          jsonSchemaExamples: [1],
        }),
      ),
      ShowWithoutStock: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
        }),
      ),
      SupplierId: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ jsonSchemaDeprecated: true }),
      ),
      TaxCode: Schema.optionalKey(
        Schema.String.annotate({ description: 'Product tax code, used for tax calculation.' }),
      ),
      Title: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          AdWordsRemarketingCode: '',
          BrandId: 12121219,
          CategoryId: 2000090,
          DepartmentId: 2000089,
          Description:
            "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
          DescriptionShort: 'The Nike Zoom Stefan Janoski is made with a premium leather.',
          Id: 42,
          IsActive: true,
          IsVisible: true,
          KeyWords: 'Zoom,Stefan,Janoski',
          LinkId: 'stefan-janoski-canvas-varsity-red',
          LomadeeCampaignCode: '',
          MetaTagDescription:
            "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
          Name: 'Zoom Stefan Janoski Canvas RM SB Varsity Red',
          RefId: 'sr_1_90',
          ReleaseDate: '2020-01-01T00:00:00',
          Score: 1,
          ShowWithoutStock: true,
          SupplierId: 1,
          TaxCode: '',
          Title: 'Zoom Stefan Janoski Canvas RM SB Varsity Re',
        },
      ],
    }),
  ),
})

export const putApiCatalogPvtProductProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
    Schema.Struct({
      AdWordsRemarketingCode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'This is a legacy field. Do not take this information into consideration.',
          jsonSchemaDeprecated: true,
        }),
      ),
      BrandId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Brand ID associated with this product.',
        jsonSchemaExamples: [12121219],
      }),
      CategoryId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Category ID associated with this product.',
        jsonSchemaExamples: [2000090],
      }),
      DepartmentId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: "Department ID according to the product's category.",
          jsonSchemaExamples: [2000089],
        }),
      ),
      Description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Product description.',
          jsonSchemaExamples: [
            "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
          ],
        }),
      ),
      DescriptionShort: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
          jsonSchemaExamples: ['The Nike Zoom Stefan Janoski is made with a premium leather.'],
        }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Activate (`true`) or inactivate (`false`) product.',
          jsonSchemaExamples: [true],
        }),
      ),
      IsVisible: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
          jsonSchemaExamples: [true],
        }),
      ),
      KeyWords: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
          jsonSchemaExamples: ['Zoom,Stefan,Janoski'],
        }),
      ),
      LinkId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
          jsonSchemaExamples: ['stefan-janoski-canvas-varsity-red'],
        }),
      ),
      LomadeeCampaignCode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'This is a legacy field. Do not take this information into consideration.',
          jsonSchemaDeprecated: true,
        }),
      ),
      MetaTagDescription: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
          jsonSchemaExamples: [
            "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
          ],
        }),
      ),
      Name: Schema.String.annotate({
        description: "Product's name. Limited to 150 characters.",
        jsonSchemaExamples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'],
      }),
      RefId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Product Reference Code.',
          jsonSchemaExamples: ['sr_1_90'],
        }),
      ),
      ReleaseDate: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
          jsonSchemaExamples: ['2019-01-01T00:00:00'],
        }),
      ),
      Score: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Value used to set the priority on the search result page.',
          jsonSchemaExamples: [1],
        }),
      ),
      ShowWithoutStock: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
          jsonSchemaExamples: [true],
        }),
      ),
      SupplierId: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ jsonSchemaDeprecated: true }),
      ),
      TaxCode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Product tax code, used for tax calculation.',
          jsonSchemaExamples: ['12345'],
        }),
      ),
      Title: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
          jsonSchemaExamples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      AdWordsRemarketingCode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'This is a legacy field. Do not take this information into consideration.',
          jsonSchemaDeprecated: true,
        }),
      ),
      BrandId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Brand ID associated with this product.',
        }),
      ),
      CategoryId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Category ID associated with this product.',
        }),
      ),
      DepartmentId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: "Department ID according to the product's category.",
        }),
      ),
      Description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Product description.' }),
      ),
      DescriptionShort: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
        }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Product’s unique numerical identifier.',
        }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Activate (`true`) or inactivate (`false`) product.',
        }),
      ),
      IsVisible: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
        }),
      ),
      KeyWords: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Store Framework: Deprecated. \r\nLegacy CMS Portal:  Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
        }),
      ),
      LinkId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
        }),
      ),
      LomadeeCampaignCode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'This is a legacy field. Do not take this information into consideration.',
          jsonSchemaDeprecated: true,
        }),
      ),
      MetaTagDescription: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Brief description of the product for SEO. It's recommended that you don't exceed 150 characters.",
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({ description: "Product's name. Limited to 150 characters." }),
      ),
      RefId: Schema.optionalKey(Schema.String.annotate({ description: 'Product Reference Code.' })),
      ReleaseDate: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
        }),
      ),
      Score: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Value used to set the priority on the search result page.',
        }),
      ),
      ShowWithoutStock: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
        }),
      ),
      SupplierId: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ jsonSchemaDeprecated: true }),
      ),
      TaxCode: Schema.optionalKey(
        Schema.String.annotate({ description: 'Product tax  code, used for tax calculation.' }),
      ),
      Title: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          AdWordsRemarketingCode: '',
          BrandId: 12121219,
          CategoryId: 2000090,
          DepartmentId: 2000089,
          Description:
            "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
          DescriptionShort: 'The Nike Zoom Stefan Janoski is made with a premium leather.',
          Id: 42,
          IsActive: true,
          IsVisible: true,
          KeyWords: 'Zoom,Stefan,Janoski',
          LinkId: 'stefan-janoski-canvas-varsity-red',
          LomadeeCampaignCode: '',
          MetaTagDescription:
            "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
          Name: 'Zoom Stefan Janoski Canvas RM SB Varsity Red',
          RefId: 'sr_1_90',
          ReleaseDate: '2020-01-01T00:00:00',
          Score: 1,
          ShowWithoutStock: true,
          SupplierId: 1,
          TaxCode: '',
          Title: 'Zoom Stefan Janoski Canvas RM SB Varsity Re',
        },
      ],
    }),
  ),
})

export const getApiCatalogPvtProductProductIdSalespolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
        ProductId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Product’s unique numerical identifier.',
            jsonSchemaExamples: [1],
          }),
        ),
        StoreId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: "Trade policy's unique numerical identifier.",
            jsonSchemaExamples: [1],
          }),
        ),
      }).annotate({ description: 'Object containing the Product ID and the Trade Policy ID.' }),
    ),
  ),
})

export const postApiCatalogPvtProductProductIdSalespolicyTradepolicyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
      tradepolicyId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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

export const deleteApiCatalogPvtProductProductIdSalespolicyTradepolicyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
      tradepolicyId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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

export const getApiCatalogPvtProductProductIdSimilarcategoryIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
        CategoryId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Similar Category ID.',
            jsonSchemaExamples: [20],
          }),
        ),
        ProductId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Product ID.',
            jsonSchemaExamples: [1],
          }),
        ),
      }).annotate({ description: 'Object containing Product ID and Similar Category ID.' }),
    ).annotate({ description: 'Array of objects with similar category information.' }),
  ),
})

export const postApiCatalogPvtProductProductIdSimilarcategoryCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
      categoryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
      ProductId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Product ID.',
          jsonSchemaExamples: [1],
        }),
      ),
      StoreId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Trade Policy ID.',
          jsonSchemaExamples: [1],
        }),
      ),
    }).annotate({ description: 'Object containing information related to the similar category.' }),
  ),
})

export const deleteApiCatalogPvtProductProductIdSimilarcategoryCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
      categoryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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

export const getApiCatalogPvtProductProductIdSpecificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
        FieldId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Specification ID.' }),
        ),
        FieldValueId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Current specification value ID.',
          }),
        ),
        Id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'ID of the association of the specification and the product. This ID is used to update or delete the specification.',
          }),
        ),
        ProductId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Product ID.' }),
        ),
        Text: Schema.optionalKey(
          Schema.String.annotate({ description: 'Current specification value text.' }),
        ),
      }).annotate({ description: 'Object with the product specification information.' }),
    ).annotate({
      jsonSchemaExamples: [
        [
          { FieldId: 33, FieldValueId: 135, Id: 227, ProductId: 1, Text: 'ValueA' },
          { FieldId: 34, FieldValueId: 1, Id: 228, ProductId: 1, Text: 'Giant' },
        ],
      ],
    }),
  ),
})

export const postApiCatalogPvtProductProductIdSpecificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
    Schema.Struct({
      FieldId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Specification ID.',
        jsonSchemaExamples: [19],
      }),
      FieldValueId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Specification Value ID. Mandatory for `FieldTypeId` `5`, `6` and `7`. Must not be used for any other field types',
          jsonSchemaExamples: [12],
        }),
      ),
      Text: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
          jsonSchemaExamples: ['Metal'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      FieldId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Specification ID.' }),
      ),
      FieldValueId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Specification Value ID. Mandatory for `FieldTypeId` `5`, `6` and `7`. Must not be used for any other field types',
        }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'ID of the association of the specification and the product. This ID is used to update or delete the specification.',
        }),
      ),
      ProductId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Product ID.' }),
      ),
      Text: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ FieldId: 19, FieldValueId: 1, Id: 41, Text: 'test' }] }),
  ),
})

export const deleteApiCatalogPvtProductProductIdSpecificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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

export const deleteApiCatalogPvtProductProductIdSpecificationSpecificationIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
        specificationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [7] }),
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
  },
)

export const putApiCatalogPvtProductProductIdSpecificationvalueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
    Schema.Struct({
      FieldName: Schema.String.annotate({
        description: 'Specification name.',
        jsonSchemaExamples: ['Material'],
      }),
      FieldValues: Schema.Array(
        Schema.String.annotate({
          description: 'Specification value.',
          jsonSchemaExamples: ['Cotton'],
        }),
      ).annotate({
        description: 'Array of specification values.',
        jsonSchemaExamples: [['Cotton', 'Polyester']],
      }),
      GroupName: Schema.String.annotate({
        description: 'Group name.',
        jsonSchemaExamples: ['Composition'],
      }),
      RootLevelSpecification: Schema.Boolean.annotate({
        description: 'Root level specification.',
        jsonSchemaExamples: [true],
      }),
    }).annotate({
      description: '',
      jsonSchemaExamples: [
        {
          FieldName: 'Material',
          FieldValues: ['Cotton', 'Polyester'],
          GroupName: 'Composition',
          RootLevelSpecification: true,
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        FieldId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Specification ID.' }),
        ),
        FieldValueId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Current specification value ID.',
          }),
        ),
        Id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the association of the Product and the specification.',
          }),
        ),
        ProductId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Product ID.' }),
        ),
        Text: Schema.optionalKey(
          Schema.String.annotate({ description: 'Current specification value text.' }),
        ),
      }).annotate({ description: 'Object with information of the specification.' }),
    ).annotate({
      description: 'Array with information of all product specifications.',
      jsonSchemaExamples: [
        [{ FieldId: 85, FieldValueId: 193, Id: 239, ProductId: 1, Text: 'Value123' }],
      ],
    }),
  ),
})

export const postApiCatalogPvtSkuattachmentHandler = defineHandler({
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
    Schema.Struct({
      AttachmentId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Attachment ID.',
        jsonSchemaExamples: [1],
      }),
      SkuId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Unique identifier of an SKU.',
        jsonSchemaExamples: [1],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      AttachmentId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Attachment ID.',
          jsonSchemaExamples: [1],
        }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: "Identifier of the SKU's association to the attachment.",
          jsonSchemaExamples: [31],
        }),
      ),
      SkuId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Unique identifier of the SKU.',
          jsonSchemaExamples: [7],
        }),
      ),
    }).annotate({
      description:
        'Object containing information about the association between the SKU and the attachment.',
    }),
  ),
})

export const deleteApiCatalogPvtSkuattachmentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      attachmentId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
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

export const deleteApiCatalogPvtSkuattachmentSkuAttachmentAssociationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuAttachmentAssociationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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

export const postApiCatalogPvtSkucomplementHandler = defineHandler({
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
    Schema.Struct({
      ComplementTypeId: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
        jsonSchemaExamples: [1],
      }),
      ParentSkuId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'ID of the Parent SKU, where the Complement is inserted.',
        jsonSchemaExamples: [1],
      }),
      SkuId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'ID of the SKU which will be inserted as a Complement in the Parent SKU.',
        jsonSchemaExamples: [1],
      }),
    }).annotate({ jsonSchemaExamples: [{ ComplementTypeId: 2, ParentSkuId: 1, SkuId: 2 }] }),
  ),
  response: Schema.toStandardSchemaV1(SkuComplementSchema),
})

export const getApiCatalogPvtSkucomplementSkuComplementIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuComplementId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
  response: Schema.toStandardSchemaV1(SkuComplementSchema),
})

export const deleteApiCatalogPvtSkucomplementSkuComplementIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuComplementId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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

export const postApiCatalogPvtSkuserviceHandler = defineHandler({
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
    Schema.Struct({
      IsActive: Schema.Boolean.annotate({
        description: 'Defines if the SKU Service is active or not.',
        jsonSchemaExamples: [true],
      }),
      Name: Schema.String.annotate({
        description: 'SKU Service Name. Maximum of 50 characters.',
        jsonSchemaExamples: ['Engraving'],
      }),
      SkuId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'SKU ID.',
        jsonSchemaExamples: [1],
      }),
      SkuServiceTypeId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'SKU Service Type ID.',
        jsonSchemaExamples: [1],
      }),
      SkuServiceValueId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'SKU Service Value ID.',
        jsonSchemaExamples: [1],
      }),
      Text: Schema.String.annotate({
        description: 'Internal description of the SKU Service. Maximum of 100 characters.',
        jsonSchemaExamples: ['Name engraving additional service.'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SKUServiceSchema),
})

export const getApiCatalogPvtSkuserviceSkuServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuServiceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [5] }),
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
  response: Schema.toStandardSchemaV1(SKUServiceSchema),
})

export const putApiCatalogPvtSkuserviceSkuServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuServiceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [5] }),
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
    Schema.Struct({
      IsActive: Schema.Boolean.annotate({
        description: 'Defines if the SKU Service is active or not.',
        jsonSchemaExamples: [true],
      }),
      Name: Schema.String.annotate({
        description: 'SKU Service Name. Maximum of 50 characters.',
        jsonSchemaExamples: ['Test name'],
      }),
      SkuId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'SKU ID.',
        jsonSchemaExamples: [1],
      }),
      SkuServiceTypeId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'SKU Service Type ID.',
        jsonSchemaExamples: [2],
      }),
      SkuServiceValueId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'SKU Service Value ID.',
        jsonSchemaExamples: [1],
      }),
      Text: Schema.String.annotate({
        description: 'Internal description for the SKU Service. Maximum of 100 characters.',
        jsonSchemaExamples: ['Text'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SKUServiceSchema),
})

export const deleteApiCatalogPvtSkuserviceSkuServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuServiceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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

export const postApiCatalogPvtSkuservicetypeHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SKUServiceTypeRequestSchema),
  response: Schema.toStandardSchemaV1(SKUServiceTypeResponseSchema),
})

export const getApiCatalogPvtSkuservicetypeSkuServiceTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuServiceTypeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
  response: Schema.toStandardSchemaV1(SKUServiceTypeResponseSchema),
})

export const putApiCatalogPvtSkuservicetypeSkuServiceTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuServiceTypeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
  json: Schema.toStandardSchemaV1(SKUServiceTypeRequestSchema),
  response: Schema.toStandardSchemaV1(SKUServiceTypeResponseSchema),
})

export const deleteApiCatalogPvtSkuservicetypeSkuServiceTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuServiceTypeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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

export const postApiCatalogPvtSkuservicetypeattachmentHandler = defineHandler({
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
    Schema.Struct({
      AttachmentId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Attachment ID.',
        jsonSchemaExamples: [1],
      }),
      SkuServiceTypeId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'An explanation about the purpose of this instance.',
        jsonSchemaExamples: [1],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      AttachmentId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Attachment ID.',
          jsonSchemaExamples: [1],
        }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'SKU Service Type Attachment association ID.',
          jsonSchemaExamples: [1],
        }),
      ),
      SkuServiceTypeId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'SKU Service Type ID.',
          jsonSchemaExamples: [1],
        }),
      ),
    }),
  ),
})

export const deleteApiCatalogPvtSkuservicetypeattachmentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      attachmentId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      skuServiceTypeId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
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

export const deleteApiCatalogPvtSkuservicetypeattachmentSkuServiceTypeAttachmentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        skuServiceTypeAttachmentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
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

export const postApiCatalogPvtSkuservicevalueHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SKUServiceValueRequestSchema),
  response: Schema.toStandardSchemaV1(SKUServiceValueResponseSchema),
})

export const getApiCatalogPvtSkuservicevalueSkuServiceValueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuServiceValueId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
  response: Schema.toStandardSchemaV1(SKUServiceValueResponseSchema),
})

export const putApiCatalogPvtSkuservicevalueSkuServiceValueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuServiceValueId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
  json: Schema.toStandardSchemaV1(SKUServiceValueRequestSchema),
  response: Schema.toStandardSchemaV1(SKUServiceValueResponseSchema),
})

export const deleteApiCatalogPvtSkuservicevalueSkuServiceValueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuServiceValueId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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

export const postApiCatalogPvtSpecificationHandler = defineHandler({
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
    Schema.Struct({
      CategoryId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Category ID associated with this specification.',
          jsonSchemaExamples: [1],
        }),
      ),
      DefaultValue: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Specification default value.',
          jsonSchemaExamples: ['Cotton'],
        }),
      ),
      Description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['Composition of the product.'],
          jsonSchemaDeprecated: true,
        }),
      ),
      FieldGroupId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'ID of the group of specifications that contains the new specification.',
        jsonSchemaExamples: [22],
      }),
      FieldTypeId: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        jsonSchemaExamples: [1],
      }),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Enable (`true`) or disable (`false`) specification.',
          jsonSchemaExamples: [true],
        }),
      ),
      IsFilter: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
          jsonSchemaExamples: [false],
        }),
      ),
      IsOnProductDetails: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
          jsonSchemaExamples: [true],
        }),
      ),
      IsRequired: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Makes the specification mandatory (`true`) or optional (`false`).',
          jsonSchemaExamples: [false],
        }),
      ),
      IsSideMenuLinkActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
          jsonSchemaExamples: [false],
        }),
      ),
      IsStockKeepingUnit: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
          jsonSchemaExamples: [false],
        }),
      ),
      IsTopMenuLinkActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
          jsonSchemaExamples: [false],
        }),
      ),
      IsWizard: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaDeprecated: true }),
      ),
      Name: Schema.String.annotate({
        description: 'Specification name.',
        jsonSchemaExamples: ['Material'],
      }),
      Position: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
          jsonSchemaExamples: [1],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      CategoryId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Category ID associated with this specification.',
        }),
      ),
      DefaultValue: Schema.optionalKey(
        Schema.String.annotate({ description: 'Specification default value.' }),
      ),
      Description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
      ),
      FieldGroupId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'ID of the group of specifications that contains the new specification.',
        }),
      ),
      FieldTypeId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Specification ID.' }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Enable (`true`) or disable (`false`) specification.',
        }),
      ),
      IsFilter: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
        }),
      ),
      IsOnProductDetails: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
        }),
      ),
      IsRequired: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Makes the specification mandatory (`true`) or optional (`false`).',
        }),
      ),
      IsSideMenuLinkActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
        }),
      ),
      IsStockKeepingUnit: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
        }),
      ),
      IsTopMenuLinkActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
        }),
      ),
      IsWizard: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaDeprecated: true }),
      ),
      Name: Schema.optionalKey(Schema.String.annotate({ description: 'Specification name.' })),
      Position: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
        }),
      ),
    }),
  ),
})

export const getApiCatalogPvtSpecificationNonstructuredHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
        Id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Non Structured Specification’s unique numerical identifier.',
            jsonSchemaExamples: [1010],
          }),
        ),
        SkuId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: "SKU's unique numerical identifier.",
            jsonSchemaExamples: [310119072],
          }),
        ),
        SpecificationName: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Name of the Non Structured Specification.',
            jsonSchemaExamples: ['size'],
          }),
        ),
        SpecificationValue: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Value of the Non Structured Specification.',
            jsonSchemaExamples: ['Small'],
          }),
        ),
      }),
    ),
  ),
})

export const deleteApiCatalogPvtSpecificationNonstructuredHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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

export const getApiCatalogPvtSpecificationNonstructuredIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1010] }),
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
        Id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Non Structured Specification’s unique numerical identifier.',
            jsonSchemaExamples: [1010],
          }),
        ),
        SkuId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: "SKU's unique numerical identifier.",
            jsonSchemaExamples: [310119072],
          }),
        ),
        SpecificationName: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Name of the Non Structured Specification.',
            jsonSchemaExamples: ['size'],
          }),
        ),
        SpecificationValue: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Value of the Non Structured Specification.',
            jsonSchemaExamples: ['Small'],
          }),
        ),
      }),
    ),
  ),
})

export const deleteApiCatalogPvtSpecificationNonstructuredIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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

export const getApiCatalogPvtSpecificationSpecificationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      specificationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
      CategoryId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Specification Category ID.',
        jsonSchemaExamples: [0],
      }),
      DefaultValue: Schema.NullOr(Schema.String).annotate({
        description: 'Specification Default Value.',
        jsonSchemaExamples: [''],
      }),
      Description: Schema.String.annotate({
        description: 'Specification Description.',
        jsonSchemaExamples: [''],
      }),
      FieldGroupId: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Numerical ID of the Group of Specifications that contains the new Specification.',
        jsonSchemaExamples: [0],
      }),
      FieldTypeId: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Field Type can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        jsonSchemaExamples: [1],
      }),
      Id: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Created Specification’s ID.',
        jsonSchemaExamples: [32],
      }),
      IsActive: Schema.Boolean.annotate({
        description: 'Defines if the Specification is active or not.',
        jsonSchemaExamples: [false],
      }),
      IsFilter: Schema.Boolean.annotate({
        description: 'Defines if the Specification can be used as a Filter.',
        jsonSchemaExamples: [false],
      }),
      IsOnProductDetails: Schema.Boolean.annotate({
        description:
          'Defines if the Specification will be shown on the Product screen in the specification area.',
        jsonSchemaExamples: [false],
      }),
      IsRequired: Schema.Boolean.annotate({
        description: 'Defines if the Specification is required or not.',
        jsonSchemaExamples: [false],
      }),
      IsSideMenuLinkActive: Schema.Boolean.annotate({
        description: 'Defines if the Specification is shown in the side menu.',
        jsonSchemaExamples: [false],
      }),
      IsStockKeepingUnit: Schema.Boolean.annotate({
        description: 'Defines if the Specification is applied to a specific SKU.',
        jsonSchemaExamples: [false],
      }),
      IsTopMenuLinkActive: Schema.Boolean.annotate({
        description: 'Defines if the Specification is shown in the main menu of the site.',
        jsonSchemaExamples: [false],
      }),
      IsWizard: Schema.Boolean.annotate({
        description: 'Deprecated',
        jsonSchemaExamples: [false],
        jsonSchemaDeprecated: true,
      }),
      Name: Schema.String.annotate({
        description: 'Specification Name.',
        jsonSchemaExamples: [''],
      }),
      Position: Schema.Number.check(Schema.isInt()).annotate({
        description:
          "The current Specification's position in comparison to the other Specifications.",
        jsonSchemaExamples: [0],
      }),
    }),
  ),
})

export const putApiCatalogPvtSpecificationSpecificationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      specificationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [88] }),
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
    Schema.Struct({
      CategoryId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Specification Category ID.',
        jsonSchemaExamples: [0],
      }),
      DefaultValue: Schema.String.annotate({
        description: 'Specification Default Value.',
        jsonSchemaExamples: ['Leather'],
      }),
      Description: Schema.String.annotate({
        description: 'Specification Description.',
        jsonSchemaExamples: ['Composition of the product.'],
      }),
      FieldGroupId: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Numerical ID of the Group of Specifications that contains the new Specification.',
        jsonSchemaExamples: [0],
      }),
      FieldTypeId: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Field Type can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        jsonSchemaExamples: [1],
      }),
      IsActive: Schema.Boolean.annotate({
        description: 'Defines if the Specification is active or not.',
        jsonSchemaExamples: [false],
      }),
      IsFilter: Schema.Boolean.annotate({
        description: 'Defines if the Specification can be used as a Filter.',
        jsonSchemaExamples: [false],
      }),
      IsOnProductDetails: Schema.Boolean.annotate({
        description:
          'Defines if the Specification will be  shown on the Product screen in the specification area.',
        jsonSchemaExamples: [false],
      }),
      IsRequired: Schema.Boolean.annotate({
        description: 'Defines if the Specification is required or not.',
        jsonSchemaExamples: [false],
      }),
      IsSideMenuLinkActive: Schema.Boolean.annotate({
        description: 'Defines if the Specification is shown in the side menu.',
        jsonSchemaExamples: [false],
      }),
      IsStockKeepingUnit: Schema.Boolean.annotate({
        description: 'Defines if the Specification is applied to a specific SKU.',
        jsonSchemaExamples: [false],
      }),
      IsTopMenuLinkActive: Schema.Boolean.annotate({
        description: 'Defines if the Specification is shown in the main menu of the site.',
        jsonSchemaExamples: [false],
      }),
      IsWizard: Schema.Boolean.annotate({
        description: 'Deprecated',
        jsonSchemaExamples: [false],
        jsonSchemaDeprecated: true,
      }),
      Name: Schema.String.annotate({
        description: 'Specification Name.',
        jsonSchemaExamples: ['Material'],
      }),
      Position: Schema.Number.check(Schema.isInt()).annotate({
        description:
          "The current Specification's position in comparison to the other Specifications.",
        jsonSchemaExamples: [1],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      CategoryId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Category ID associated with this specification.',
        }),
      ),
      DefaultValue: Schema.optionalKey(
        Schema.String.annotate({ description: 'Specification default value.' }),
      ),
      Description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
      ),
      FieldGroupId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'ID of the group of specifications that contains the new specification.',
        }),
      ),
      FieldTypeId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Specification ID.' }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Enable (`true`) or disable (`false`) specification.',
        }),
      ),
      IsFilter: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
        }),
      ),
      IsOnProductDetails: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
        }),
      ),
      IsRequired: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Makes the specification mandatory (`true`) or optional (`false`).',
        }),
      ),
      IsSideMenuLinkActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
        }),
      ),
      IsStockKeepingUnit: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
        }),
      ),
      IsTopMenuLinkActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
        }),
      ),
      IsWizard: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaDeprecated: true }),
      ),
      Name: Schema.optionalKey(Schema.String.annotate({ description: 'Specification name.' })),
      Position: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
        }),
      ),
    }),
  ),
})

export const postApiCatalogPvtSpecificationgroupHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SpecificationGroupInsertRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      CategoryId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ description: 'Category ID.' }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ description: 'Specification Group ID.' }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Specification Group Name.' }),
      ),
      Position: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - Specification Group Position.',
        }),
      ),
    }),
  ),
})

export const putApiCatalogPvtSpecificationgroupGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
    Schema.Struct({
      CategoryId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Category ID where the Specification Group is contained.',
        jsonSchemaExamples: [1],
      }),
      Id: Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Specification Group ID.',
        jsonSchemaExamples: [24],
      }),
      Name: Schema.String.annotate({
        description: 'Specification Group Name.',
        jsonSchemaExamples: ['Sizes'],
      }),
      Position: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Specification Group Position.',
        jsonSchemaExamples: [1],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      CategoryId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Category ID where the Specification Group is contained.',
          jsonSchemaExamples: [1],
        }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Specification Group ID.',
          jsonSchemaExamples: [24],
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Specification Group Name.',
          jsonSchemaExamples: ['Sizes'],
        }),
      ),
      Position: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Specification Group Position.',
          jsonSchemaExamples: [1],
        }),
      ),
    }),
  ),
})

export const postApiCatalogPvtSpecificationvalueHandler = defineHandler({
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
    Schema.Struct({
      FieldId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Specification ID associated with this specification value.',
        jsonSchemaExamples: [193],
      }),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Enable (`true`) or disable (`false`) specification value.',
          jsonSchemaExamples: [true],
        }),
      ),
      Name: Schema.String.annotate({
        description: 'Specification Value name.',
        jsonSchemaExamples: ['Metal'],
      }),
      Position: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
          jsonSchemaExamples: [1],
        }),
      ),
      Text: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Specification Value Text.',
          jsonSchemaDeprecated: true,
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      FieldId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Specification ID associated with this specification value.',
        }),
      ),
      FieldValueId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Specification value ID.' }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Enable (`true`) or disable (`false`) specification value.',
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Specification Value name.' }),
      ),
      Position: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
        }),
      ),
      Text: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Specification Value Text.',
          jsonSchemaDeprecated: true,
        }),
      ),
    }),
  ),
})

export const getApiCatalogPvtSpecificationvalueSpecificationValueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      specificationValueId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [143] }),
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
      FieldId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Specification Field ID.' }),
      ),
      FieldValueId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Specification Field Value ID.',
        }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Specification Field Value Name.' }),
      ),
      Position: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Specification Field Value Position.',
        }),
      ),
      Text: Schema.optionalKey(
        Schema.String.annotate({ description: 'Specification Field Value Description.' }),
      ),
    }),
  ),
})

export const putApiCatalogPvtSpecificationvalueSpecificationValueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      specificationValueId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
    Schema.Struct({
      FieldId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Specification ID associated with this specification value.',
        jsonSchemaExamples: [193],
      }),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Enable (`true`) or disable (`false`) specification value.',
          jsonSchemaExamples: [true],
        }),
      ),
      Name: Schema.String.annotate({
        description: 'Specification Value name.',
        jsonSchemaExamples: ['Metal'],
      }),
      Position: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
          jsonSchemaExamples: [1],
        }),
      ),
      Text: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Specification Value Text.',
          jsonSchemaDeprecated: true,
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      FieldId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Specification ID associated with this specification value.',
        }),
      ),
      FieldValueId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Specification value ID.' }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Enable (`true`) or disable (`false`) specification value.',
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Specification Value name.' }),
      ),
      Position: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
        }),
      ),
      Text: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Specification Value Text.',
          jsonSchemaDeprecated: true,
        }),
      ),
    }),
  ),
})

export const getApiCatalogPvtStockkeepingunitHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ refId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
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
      ActivateIfPossible: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
        }),
      ),
      CommercialConditionId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Commercial Condition ID.' }),
      ),
      CreationDate: Schema.optionalKey(
        Schema.String.annotate({ description: 'SKU Creation Date.' }),
      ),
      CubicWeight: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            '[Cubic Weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
        }),
      ),
      EstimatedDateArrival: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        }),
      ),
      Height: Schema.optionalKey(Schema.Number.annotate({ description: 'SKU Height.' })),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'SKU ID.' }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the SKU is active (`true`) or not (`false`).',
        }),
      ),
      IsKit: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Shows if the SKU is a Kit (`true`) or not (`false`).',
        }),
      ),
      KitItensSellApart: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Defines if Kit components can be sold apart.' }),
      ),
      Length: Schema.optionalKey(Schema.Number.annotate({ description: 'SKU Length.' })),
      ManufacturerCode: Schema.optionalKey(
        Schema.String.annotate({ description: 'Manufacturer Code.' }),
      ),
      MeasurementUnit: Schema.optionalKey(
        Schema.String.annotate({ description: 'Measurement Unit.' }),
      ),
      ModalType: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        }),
      ),
      Name: Schema.optionalKey(Schema.String.annotate({ description: 'SKU Name.' })),
      PackagedHeight: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Packaged Height.' }),
      ),
      PackagedLength: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Packaged Length.' }),
      ),
      PackagedWeightKg: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Packaged Weight, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        }),
      ),
      PackagedWidth: Schema.optionalKey(Schema.Number.annotate({ description: 'Packaged Width.' })),
      ProductId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Product ID.' }),
      ),
      RefId: Schema.optionalKey(Schema.String.annotate({ description: 'SKU RefId.' })),
      RewardValue: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Defines the value of the reward for clients who purchase the SKU.',
        }),
      ),
      UnitMultiplier: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
        }),
      ),
      Videos: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Video URLs.' }),
      ),
      WeightKg: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        }),
      ),
      Width: Schema.optionalKey(Schema.Number.annotate({ description: 'SKU Width.' })),
    }),
  ),
})

export const postApiCatalogPvtStockkeepingunitHandler = defineHandler({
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
    Schema.Struct({
      ActivateIfPossible: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
          jsonSchemaExamples: [true],
        }),
      ),
      CommercialConditionId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
          jsonSchemaExamples: [1],
        }),
      ),
      CreationDate: Schema.optionalKey(
        Schema.String.annotate({
          description: "Date and time of the SKU's creation.",
          jsonSchemaExamples: ['2020-01-25T15:51:29.2614605'],
        }),
      ),
      CubicWeight: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
          jsonSchemaExamples: [0.1667],
        }),
      ),
      Ean: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'EAN code. Required only if `RefId` is not informed, but can be used alongside `RefId` as well.',
          jsonSchemaExamples: ['8949461894984'],
        }),
      ),
      EstimatedDateArrival: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
          jsonSchemaExamples: [null],
        }),
      ),
      Height: Schema.optionalKey(
        Schema.Number.annotate({ description: 'SKU real height.', jsonSchemaExamples: [1] }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'SKU unique identifier. If not informed, it will be automatically generated by VTEX.',
          jsonSchemaExamples: [1],
        }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Shows if the SKU is active (`true`) or not (`false`).',
          jsonSchemaExamples: [false],
        }),
      ),
      IsKit: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
          jsonSchemaExamples: [false],
        }),
      ),
      KitItensSellApart: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if Kit components can be sold apart.',
          jsonSchemaExamples: [false],
        }),
      ),
      Length: Schema.optionalKey(
        Schema.Number.annotate({ description: 'SKU real length.', jsonSchemaExamples: [1] }),
      ),
      ManufacturerCode: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
          jsonSchemaExamples: ['123'],
        }),
      ),
      MeasurementUnit: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
          jsonSchemaExamples: ['un'],
        }),
      ),
      ModalType: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
          jsonSchemaExamples: [null],
        }),
      ),
      Name: Schema.String.annotate({
        description:
          'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
        jsonSchemaExamples: ['Size 10'],
      }),
      PackagedHeight: Schema.Number.annotate({
        description: 'Height used for shipping calculation.',
        jsonSchemaExamples: [10],
      }),
      PackagedLength: Schema.Number.annotate({
        description: 'Length used for shipping calculation.',
        jsonSchemaExamples: [10],
      }),
      PackagedWeightKg: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        jsonSchemaExamples: [10],
      }),
      PackagedWidth: Schema.Number.annotate({
        description: 'Width used for shipping calculation.',
        jsonSchemaExamples: [10],
      }),
      ProductId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'ID of the Product associated with this SKU.',
        jsonSchemaExamples: [42],
      }),
      RefId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Reference code used internally for organizational purposes. Must be unique. Required only if `Ean` is not informed, but can be used alongside `Ean` as well.',
          jsonSchemaExamples: ['B096QW8Y8Z'],
        }),
      ),
      RewardValue: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
          jsonSchemaExamples: [1],
        }),
      ),
      UnitMultiplier: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
          jsonSchemaExamples: [2],
        }),
      ),
      Videos: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'URL',
            jsonSchemaExamples: ['https://www.youtube.com/'],
          }),
        ).annotate({
          description: 'Videos URLs',
          jsonSchemaExamples: [['https://www.youtube.com/']],
        }),
      ),
      WeightKg: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
          jsonSchemaExamples: [1],
        }),
      ),
      Width: Schema.optionalKey(
        Schema.Number.annotate({ description: 'SKU real width.', jsonSchemaExamples: [1] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ActivateIfPossible: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
        }),
      ),
      CommercialConditionId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
        }),
      ),
      CreationDate: Schema.optionalKey(
        Schema.String.annotate({ description: "Date and time of the SKU's creation." }),
      ),
      CubicWeight: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
        }),
      ),
      Ean: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'EAN code. Required only if `RefId` is not informed, but can be used alongside `RefId` as well.',
        }),
      ),
      EstimatedDateArrival: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        }),
      ),
      Height: Schema.optionalKey(Schema.Number.annotate({ description: 'SKU real height.' })),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'SKU unique identifier.' }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Shows if the SKU is active (`true`) or not (`false`).',
        }),
      ),
      IsKit: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
        }),
      ),
      KitItensSellApart: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Defines if Kit components can be sold apart.' }),
      ),
      Length: Schema.optionalKey(Schema.Number.annotate({ description: 'SKU real length.' })),
      ManufacturerCode: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
        }),
      ),
      MeasurementUnit: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
          jsonSchemaExamples: ['un'],
        }),
      ),
      ModalType: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
        }),
      ),
      PackagedHeight: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Height used for shipping calculation.' }),
      ),
      PackagedLength: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Length used for shipping calculation.' }),
      ),
      PackagedWeightKg: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        }),
      ),
      PackagedWidth: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Width used for shipping calculation.' }),
      ),
      ProductId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'ID of the Product associated with this SKU.',
        }),
      ),
      RefId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Reference code used internally for organizational purposes. Must be unique. Required only if `Ean` is not informed, but can be used alongside `Ean` as well.',
        }),
      ),
      RewardValue: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
        }),
      ),
      UnitMultiplier: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
        }),
      ),
      Videos: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ description: 'Video URL.' })).annotate({
          description: 'Videos URLs.',
        }),
      ),
      WeightKg: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        }),
      ),
      Width: Schema.optionalKey(Schema.Number.annotate({ description: 'SKU real width.' })),
    }),
  ),
})

export const putApiCatalogPvtStockkeepingunitCopySkuIdfromSkuIdtoFileIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuIdfrom: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
      skuIdto: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [2] }),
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
        ArchiveId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Unique identifier of the image file.',
            jsonSchemaExamples: [155404],
          }),
        ),
        Id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Unique identifier of the association of the Image to the SKU.',
            jsonSchemaExamples: [1],
          }),
        ),
        IsMain: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Defines if the Image is the Main Image of the SKU.',
            jsonSchemaExamples: [true],
          }),
        ),
        Label: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Image label.',
            jsonSchemaExamples: ['cat'],
          }),
        ),
        SkuId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Unique identifier of the SKU.',
            jsonSchemaExamples: [1],
          }),
        ),
      }).annotate({ description: "Object containing each SKU File's information." }),
    ).annotate({
      description:
        "Array with objects containing information about each of the target SKU's Files.",
      jsonSchemaExamples: [
        [
          { ArchiveId: 155404, Id: 1964, IsMain: true, Label: '', SkuId: 1 },
          { ArchiveId: 155429, Id: 1965, IsMain: false, Label: '', SkuId: 1 },
        ],
      ],
    }),
  ),
})

export const deleteApiCatalogPvtStockkeepingunitDisassociateSkuIdFileSkuFileIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
        skuFileId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [32] }),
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

export const getApiCatalogPvtStockkeepingunitSkuIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
      ActivateIfPossible: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
        }),
      ),
      CommercialConditionId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
        }),
      ),
      CreationDate: Schema.optionalKey(
        Schema.String.annotate({ description: "Date and time of the SKU's creation." }),
      ),
      CubicWeight: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
        }),
      ),
      EstimatedDateArrival: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        }),
      ),
      Height: Schema.optionalKey(Schema.Number.annotate({ description: 'SKU real height.' })),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'SKU unique identifier.' }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Shows if the SKU is active (`true`) or not (`false`).',
        }),
      ),
      IsKit: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
        }),
      ),
      KitItensSellApart: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Defines if Kit components can be sold apart.' }),
      ),
      Length: Schema.optionalKey(Schema.Number.annotate({ description: 'SKU real length.' })),
      ManufacturerCode: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
        }),
      ),
      MeasurementUnit: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
          jsonSchemaExamples: ['un'],
        }),
      ),
      ModalType: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
        }),
      ),
      PackagedHeight: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Height used for shipping calculation.' }),
      ),
      PackagedLength: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Length used for shipping calculation.' }),
      ),
      PackagedWeightKg: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Weight used for shipping calculation.',
        }),
      ),
      PackagedWidth: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Width used for shipping calculation.' }),
      ),
      ProductId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'ID of the Product associated with this SKU.',
        }),
      ),
      RefId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
        }),
      ),
      RewardValue: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
        }),
      ),
      UnitMultiplier: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
        }),
      ),
      Videos: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ description: 'Video URL.' })).annotate({
          description: 'Videos URLs.',
        }),
      ),
      WeightKg: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        }),
      ),
      Width: Schema.optionalKey(Schema.Number.annotate({ description: 'SKU real width.' })),
    }),
  ),
})

export const putApiCatalogPvtStockkeepingunitSkuIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
    Schema.Struct({
      ActivateIfPossible: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
          jsonSchemaExamples: [false],
        }),
      ),
      CommercialConditionId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
          jsonSchemaExamples: [1],
        }),
      ),
      CreationDate: Schema.optionalKey(
        Schema.String.annotate({
          description: "Date and time of the SKU's creation.",
          jsonSchemaExamples: ['2020-01-25T15:51:00'],
        }),
      ),
      CubicWeight: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
          jsonSchemaExamples: [0.1667],
        }),
      ),
      EstimatedDateArrival: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
          jsonSchemaExamples: [null],
        }),
      ),
      Height: Schema.optionalKey(
        Schema.Number.annotate({ description: 'SKU real height.', jsonSchemaExamples: [1] }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Shows if the SKU is active (`true`) or not (`false`).',
          jsonSchemaExamples: [false],
        }),
      ),
      IsKit: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
          jsonSchemaExamples: [false],
        }),
      ),
      KitItensSellApart: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if Kit components can be sold apart.',
          jsonSchemaExamples: [false],
        }),
      ),
      Length: Schema.optionalKey(
        Schema.Number.annotate({ description: 'SKU real length.', jsonSchemaExamples: [1] }),
      ),
      ManufacturerCode: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
          jsonSchemaExamples: ['123'],
        }),
      ),
      MeasurementUnit: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
          jsonSchemaExamples: ['un'],
        }),
      ),
      ModalType: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
          jsonSchemaExamples: [null],
        }),
      ),
      Name: Schema.String.annotate({
        description:
          'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
        jsonSchemaExamples: ['Size 10'],
      }),
      PackagedHeight: Schema.Number.annotate({
        description: 'Height used for shipping calculation.',
        jsonSchemaExamples: [10],
      }),
      PackagedLength: Schema.Number.annotate({
        description: 'Length used for shipping calculation.',
        jsonSchemaExamples: [10],
      }),
      PackagedWeightKg: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        jsonSchemaExamples: [10],
      }),
      PackagedWidth: Schema.Number.annotate({
        description: 'Width used for shipping calculation.',
        jsonSchemaExamples: [10],
      }),
      ProductId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'ID of the Product associated with this SKU.',
        jsonSchemaExamples: [42],
      }),
      RefId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
          jsonSchemaExamples: ['B096QW8Y8Z'],
        }),
      ),
      RewardValue: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
          jsonSchemaExamples: [1],
        }),
      ),
      UnitMultiplier: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
          jsonSchemaExamples: [2],
        }),
      ),
      Videos: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'URL',
            jsonSchemaExamples: ['https://www.youtube.com/'],
          }),
        ).annotate({
          description: 'Videos URLs',
          jsonSchemaExamples: [['https://www.youtube.com/']],
        }),
      ),
      WeightKg: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
          jsonSchemaExamples: [1],
        }),
      ),
      Width: Schema.optionalKey(
        Schema.Number.annotate({ description: 'SKU real width.', jsonSchemaExamples: [1] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ActivateIfPossible: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
        }),
      ),
      CommercialConditionId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
        }),
      ),
      CreationDate: Schema.optionalKey(
        Schema.String.annotate({ description: "Date and time of the SKU's creation." }),
      ),
      CubicWeight: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
        }),
      ),
      EstimatedDateArrival: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        }),
      ),
      Height: Schema.optionalKey(Schema.Number.annotate({ description: 'SKU real height.' })),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'SKU unique identifier.' }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Shows if the SKU is active (`true`) or not (`false`).',
        }),
      ),
      IsKit: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
        }),
      ),
      KitItensSellApart: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Defines if Kit components can be sold apart.' }),
      ),
      Length: Schema.optionalKey(Schema.Number.annotate({ description: 'SKU real length.' })),
      ManufacturerCode: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
        }),
      ),
      MeasurementUnit: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
          jsonSchemaExamples: ['un'],
        }),
      ),
      ModalType: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
        }),
      ),
      PackagedHeight: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Height used for shipping calculation.' }),
      ),
      PackagedLength: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Length used for shipping calculation.' }),
      ),
      PackagedWeightKg: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        }),
      ),
      PackagedWidth: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Width used for shipping calculation.' }),
      ),
      ProductId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'ID of the Product associated with this SKU.',
        }),
      ),
      RefId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
        }),
      ),
      RewardValue: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
        }),
      ),
      UnitMultiplier: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
        }),
      ),
      Videos: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ description: 'Video URL.' })).annotate({
          description: 'Videos URLs.',
        }),
      ),
      WeightKg: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        }),
      ),
      Width: Schema.optionalKey(Schema.Number.annotate({ description: 'SKU real width.' })),
    }),
  ),
})

export const getApiCatalogPvtStockkeepingunitSkuIdAttachmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
        AttachmentId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Attachment ID.',
            jsonSchemaExamples: [1],
          }),
        ),
        Id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: "Identifier of the SKU's association to the attachment.",
            jsonSchemaExamples: [31],
          }),
        ),
        SkuId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Unique identifier of the SKU.',
            jsonSchemaExamples: [7],
          }),
        ),
      }).annotate({
        description:
          'Object containing information about the association between the SKU and the attachment.',
      }),
    ).annotate({
      description:
        'Array of objects with information about the association between the attachments and the SKU.',
    }),
  ),
})

export const getApiCatalogPvtStockkeepingunitSkuIdComplementHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
  response: Schema.toStandardSchemaV1(SkuComplementSchema),
})

export const getApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
        complementTypeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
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
    response: Schema.toStandardSchemaV1(SkuComplementSchema),
  },
)

export const getApiCatalogPvtStockkeepingunitSkuIdEanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
      Schema.String.annotate({ description: 'EAN.', jsonSchemaExamples: ['1234567890123'] }),
    ).annotate({ description: 'Array with EANs associated with the SKU.' }),
  ),
})

export const deleteApiCatalogPvtStockkeepingunitSkuIdEanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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

export const postApiCatalogPvtStockkeepingunitSkuIdEanEanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
      ean: Schema.String.annotate({ jsonSchemaExamples: ['1234567'] }),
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

export const deleteApiCatalogPvtStockkeepingunitSkuIdEanEanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
      ean: Schema.String.annotate({ jsonSchemaExamples: ['ABC123'] }),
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

export const getApiCatalogPvtStockkeepingunitSkuIdFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
        ArchiveId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Unique identifier of the Image.',
            jsonSchemaExamples: [1],
          }),
        ),
        Id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Unique identifier of the association of the Image to the SKU.',
            jsonSchemaExamples: [1],
          }),
        ),
        IsMain: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Defines if the Image is the Main Image of the SKU.',
            jsonSchemaExamples: [true],
          }),
        ),
        Label: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Image label.',
            jsonSchemaExamples: ['cat'],
          }),
        ),
        Name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Image name.',
            jsonSchemaExamples: ['cat-picture'],
          }),
        ),
        SkuId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Unique identifier of the SKU.',
            jsonSchemaExamples: [1],
          }),
        ),
      }).annotate({ description: "Object containing each SKU File's information." }),
    ).annotate({
      description: 'Array with objects containing SKU Files information.',
      jsonSchemaExamples: [
        [
          {
            ArchiveId: 155485,
            Id: 549,
            IsMain: true,
            Label: 'miau',
            Name: 'chimera-cat-quimera-5',
            SkuId: 310118490,
          },
          {
            ArchiveId: 155486,
            Id: 550,
            IsMain: false,
            Label: 'Gato siames',
            Name: 'Gato-siames',
            SkuId: 310118490,
          },
          {
            ArchiveId: 155491,
            Id: 555,
            IsMain: false,
            Label: null,
            Name: 'Cat-Sleeping-Pics',
            SkuId: 310118490,
          },
        ],
      ],
    }),
  ),
})

export const postApiCatalogPvtStockkeepingunitSkuIdFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [123456] }),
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
  json: Schema.toStandardSchemaV1(SKUFileURLSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ArchiveId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Unique identifier of the image file.',
        }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'ID of the association of the SKU and the image (`SkuFileId`). This is the ID that is used to update or delete it.',
        }),
      ),
      IsMain: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Set the image as the main image for the product.',
        }),
      ),
      Label: Schema.optionalKey(Schema.String.annotate({ description: 'Image label.' })),
      SkuId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'SKU ID.' }),
      ),
    }),
  ),
})

export const deleteApiCatalogPvtStockkeepingunitSkuIdFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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

export const putApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [123456] }),
      skuFileId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [517] }),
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
  json: Schema.toStandardSchemaV1(SKUFileURLSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ArchiveId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Unique identifier of the image file.',
        }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'ID of the association of the SKU and the image (`SkuFileId`). This is the ID that is used to update or delete it.',
        }),
      ),
      IsMain: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Set the image as the main image for the product.',
        }),
      ),
      Label: Schema.optionalKey(Schema.String.annotate({ description: 'Image label.' })),
      SkuId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'SKU ID.' }),
      ),
    }),
  ),
})

export const deleteApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
      skuFileId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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

export const getApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
  response: Schema.toStandardSchemaV1(Schema.Array(SKUSpecificationResponseSchema)),
})

export const putApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [21] }),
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
    Schema.Struct({
      FieldId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Specification unique identifier. This field cannot be updated.',
        jsonSchemaExamples: [32],
      }),
      FieldValueId: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Specification value unique identifier. This field can only be updated with other values of the same `FieldId`.',
        jsonSchemaExamples: [131],
      }),
      Id: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Specification and SKU association unique identifier. This field cannot be updated.',
        jsonSchemaExamples: [65],
      }),
      SkuId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'SKU unique identifier. This field cannot be updated.',
          jsonSchemaExamples: [21],
        }),
      ),
      Text: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Specification Value Name. This field is automatically updated if the `FieldValue` is updated. Otherwise, the value cannot be modified.',
          jsonSchemaExamples: ['Red'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SKUSpecificationResponseSchema)),
})

export const postApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1234568387] }),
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
    Schema.Struct({
      FieldId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Specification ID.',
        jsonSchemaExamples: [13],
      }),
      FieldValueId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Specification Value ID. Required only for `FieldTypeId` as `5`, `6` and `7`.',
          jsonSchemaExamples: [101],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SKUSpecificationResponseSchema),
})

export const deleteApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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

export const deleteApiCatalogPvtStockkeepingunitSkuIdSpecificationSpecificationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
        specificationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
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

export const putApiCatalogPvtStockkeepingunitSkuIdSpecificationvalueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
    Schema.Struct({
      FieldName: Schema.String.annotate({
        description: 'Specification name.',
        jsonSchemaExamples: ['Material'],
      }),
      FieldValues: Schema.Array(
        Schema.String.annotate({ description: 'Specification value.', jsonSchemaExamples: ['M'] }),
      ).annotate({
        description:
          'Array of specification values. SKU Specifications must contain only one value.',
        jsonSchemaExamples: [['M']],
      }),
      GroupName: Schema.String.annotate({
        description: 'Group name.',
        jsonSchemaExamples: ['Composition'],
      }),
      RootLevelSpecification: Schema.Boolean.annotate({
        description: 'Root level specification.',
        jsonSchemaExamples: [true],
      }),
    }).annotate({
      description: '',
      jsonSchemaExamples: [
        { FieldName: 'Size', FieldValues: ['M'], GroupName: 'Sizes', RootLevelSpecification: true },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        FieldId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Specification ID.' }),
        ),
        FieldValueId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Current specification value ID.',
          }),
        ),
        Id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the association of the SKU and the specification.',
          }),
        ),
        SkuId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'SKU ID.' }),
        ),
        Text: Schema.optionalKey(
          Schema.String.annotate({ description: 'Current specification value text.' }),
        ),
      }).annotate({ description: 'Object with information of the specification.' }),
    ).annotate({
      description: 'Array with information of all SKU specifications.',
      jsonSchemaExamples: [[{ FieldId: 29, FieldValueId: 76, Id: 418, SkuId: 5, Text: 'M' }]],
    }),
  ),
})

export const getApiCatalogPvtStockkeepingunitkitHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      parentSkuId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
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
  response: Schema.toStandardSchemaV1(SkuKitSchema),
})

export const postApiCatalogPvtStockkeepingunitkitHandler = defineHandler({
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
    Schema.Struct({
      Quantity: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Component quantity.',
        jsonSchemaExamples: [3],
      }),
      StockKeepingUnitId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Component SKU ID.',
        jsonSchemaExamples: [31018374],
      }),
      StockKeepingUnitParent: Schema.Number.check(Schema.isInt()).annotate({
        description: 'SKU ID of the SKU Kit.',
        jsonSchemaExamples: [31018373],
      }),
      UnitPrice: Schema.Number.annotate({
        description: 'Component price per unit.',
        jsonSchemaExamples: [15.5],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SkuKitSchema),
})

export const deleteApiCatalogPvtStockkeepingunitkitHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      parentSkuId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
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

export const getApiCatalogPvtStockkeepingunitkitKitIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      kitId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
  response: Schema.toStandardSchemaV1(SkuKitSchema),
})

export const deleteApiCatalogPvtStockkeepingunitkitKitIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      kitId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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

export const postApiCatalogPvtSubcollectionHandler = defineHandler({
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
    Schema.Struct({
      CollectionId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'SubCollection ID.',
        jsonSchemaExamples: [17],
      }),
      Name: Schema.String.annotate({
        description: 'SubCollection Name.',
        jsonSchemaExamples: ['group 1'],
      }),
      PreSale: Schema.Boolean.annotate({
        description: 'Defines PreSale date.',
        jsonSchemaExamples: [false],
      }),
      Release: Schema.Boolean.annotate({
        description: 'Defines Release date.',
        jsonSchemaExamples: [false],
      }),
      Type: Schema.String.annotate({
        description:
          'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        jsonSchemaExamples: ['Inclusive'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      CollectionId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Collection ID.' }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Subcollection ID.' }),
      ),
      Name: Schema.optionalKey(Schema.String.annotate({ description: 'Subcollection Name.' })),
      PreSale: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Defines if the collection is on PreSale.' }),
      ),
      Release: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the collection is a new released one.',
        }),
      ),
      Type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        }),
      ),
    }),
  ),
})

export const getApiCatalogPvtSubcollectionSubCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subCollectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [17] }),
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
      CollectionId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Collection ID.' }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Subcollection ID.' }),
      ),
      Name: Schema.optionalKey(Schema.String.annotate({ description: 'Subcollection Name.' })),
      PreSale: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Defines if the collection is on PreSale.' }),
      ),
      Release: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the collection is a new released one.',
        }),
      ),
      Type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        }),
      ),
    }),
  ),
})

export const putApiCatalogPvtSubcollectionSubCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subCollectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [17] }),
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
    Schema.Struct({
      CollectionId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Collection ID.',
        jsonSchemaExamples: [17],
      }),
      Name: Schema.String.annotate({
        description: 'Subcollection Name.',
        jsonSchemaExamples: ['group 1'],
      }),
      PreSale: Schema.Boolean.annotate({
        description: 'Defines PreSale date.',
        jsonSchemaExamples: [false],
      }),
      Release: Schema.Boolean.annotate({
        description: 'Defines Release date.',
        jsonSchemaExamples: [false],
      }),
      Type: Schema.String.annotate({
        description:
          'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        jsonSchemaExamples: ['Inclusive'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      CollectionId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Collection ID.' }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Subcollection ID.' }),
      ),
      Name: Schema.optionalKey(Schema.String.annotate({ description: 'Subcollection Name.' })),
      PreSale: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Defines if the collection is on PreSale.' }),
      ),
      Release: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the collection is a new released one.',
        }),
      ),
      Type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        }),
      ),
    }),
  ),
})

export const deleteApiCatalogPvtSubcollectionSubCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subCollectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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

export const postApiCatalogPvtSubcollectionSubCollectionIdBrandHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subCollectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
    Schema.Struct({
      BrandId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Unique identifier of a Brand.',
        jsonSchemaExamples: [2000000],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      BrandId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Unique identifier of the Brand.',
          jsonSchemaExamples: [2000000],
        }),
      ),
      SubCollectionId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Subcollection’s unique numerical identifier.',
          jsonSchemaExamples: [17],
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ BrandId: 2000000, SubCollectionId: 17 }] }),
  ),
})

export const deleteApiCatalogPvtSubcollectionSubCollectionIdBrandBrandIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subCollectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
      brandId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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

export const deleteApiCatalogPvtSubcollectionSubCollectionIdBrandCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subCollectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
      categoryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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

export const postApiCatalogPvtSubcollectionSubCollectionIdCategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subCollectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
    Schema.Struct({
      CategoryId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Unique identifier of a Category.',
        jsonSchemaExamples: [0],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      CategoryId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Unique identifier of the Category.',
          jsonSchemaExamples: [1],
        }),
      ),
      SubCollectionId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Subcollection’s unique numerical identifier.',
          jsonSchemaExamples: [17],
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ CategoryId: 1, SubCollectionId: 17 }] }),
  ),
})

export const postApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subCollectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
    Schema.Struct({
      SkuId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Unique identifier of an SKU.',
        jsonSchemaExamples: [1],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      SkuId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Unique identifier of the SKU.',
          jsonSchemaExamples: [1],
        }),
      ),
      SubCollectionId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Subcollection’s unique numerical identifier.',
          jsonSchemaExamples: [17],
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ SkuId: 1, SubCollectionId: 17 }] }),
  ),
})

export const deleteApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitSkuIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subCollectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
        skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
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

export const postApiCatalogPvtSupplierHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SupplierRequestSchema),
  response: Schema.toStandardSchemaV1(SupplierResponseSchema),
})

export const putApiCatalogPvtSupplierSupplierIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      supplierId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
  json: Schema.toStandardSchemaV1(SupplierRequestSchema),
  response: Schema.toStandardSchemaV1(SupplierResponseSchema),
})

export const deleteApiCatalogPvtSupplierSupplierIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      supplierId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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

export const getApiCatalogSystemPubCategoryTreeCategoryLevelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ categoryLevels: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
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
  response: Schema.toStandardSchemaV1(Schema.Array(GetCategoryTreeSchema)),
})

export const getApiCatalogSystemPubProductsVariationsProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
      available: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the product is available (`true`) or not (`false`).',
        }),
      ),
      dimensions: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ description: 'Name of the SKU specification.' }),
        ).annotate({ description: 'Lists SKU specifications.' }),
      ),
      dimensionsInputType: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            'Lists SKU specifications and their field type, in the following format: `"{specificationName}":"{fieldType}"`.',
        }),
      ),
      dimensionsMap: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.Array(Schema.Unknown)).annotate({
          description: 'Lists SKU specifications and their possible values inside arrays.',
        }),
      ),
      displayMode: Schema.optionalKey(
        Schema.String.annotate({ description: 'Defines the mannner SKUs are displayed.' }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Product name.' })),
      productId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Product’s unique numerical identifier.',
        }),
      ),
      salesChannel: Schema.optionalKey(Schema.String.annotate({ description: 'Trade policy ID.' })),
      skus: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            available: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Defines if the SKU is available (`true`) or not (`false`).',
              }),
            ),
            availablequantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Available quantity of the SKU in stock.',
              }),
            ),
            bestPrice: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Best price.' }),
            ),
            bestPriceFormated: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Best price formatted according to the valid currency.',
              }),
            ),
            cacheVersionUsedToCallCheckout: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Cache version used to call Checkout.',
              }),
            ),
            dimensions: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.String).annotate({
                description: 'Lists SKU specifications and their respective values.',
              }),
            ),
            image: Schema.optionalKey(Schema.String.annotate({ description: 'SKU image URL.' })),
            installments: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of installments.',
              }),
            ),
            installmentsInsterestRate: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Interest rate of installments.',
              }),
            ),
            installmentsValue: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Value of installments.',
              }),
            ),
            listPrice: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'List price.' }),
            ),
            listPriceFormated: Schema.optionalKey(
              Schema.String.annotate({
                description: 'List price formatted according to the valid currency.',
              }),
            ),
            measures: Schema.optionalKey(
              Schema.Struct({
                cubicweight: Schema.optionalKey(
                  Schema.Number.annotate({ description: 'Cubic weight.' }),
                ),
                height: Schema.optionalKey(Schema.Number.annotate({ description: 'Height.' })),
                length: Schema.optionalKey(Schema.Number.annotate({ description: 'Length.' })),
                weight: Schema.optionalKey(Schema.Number.annotate({ description: 'Weight.' })),
                width: Schema.optionalKey(Schema.Number.annotate({ description: 'Width.' })),
              }).annotate({ description: 'SKU measures.' }),
            ),
            rewardValue: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'SKU reward value for rewards program.',
              }),
            ),
            sellerId: Schema.optionalKey(Schema.String.annotate({ description: 'Seller ID.' })),
            sku: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'SKU ID.' }),
            ),
            skuname: Schema.optionalKey(Schema.String.annotate({ description: 'SKU Name.' })),
            spotPrice: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Spot price.' }),
            ),
            taxAsInt: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Tax value.' }),
            ),
            taxFormated: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Tax value formatted according to the valid currency.',
              }),
            ),
            unitMultiplier: Schema.optionalKey(
              Schema.Number.annotate({ description: 'SKU Unit Multiplier.' }),
            ),
          }).annotate({ description: 'Object containing information about a specific SKU.' }),
        ).annotate({ description: "Array containing information about the product's SKUs." }),
      ),
    }).annotate({
      description: 'Response body.',
      jsonSchemaExamples: [
        {
          available: true,
          dimensions: ['Cores', 'Tamanho', 'País de origem', 'Gênero'],
          dimensionsInputType: {
            Cores: 'Combo',
            Gênero: 'Combo',
            'País de origem': 'Combo',
            Tamanho: 'Combo',
          },
          dimensionsMap: {
            Cores: ['Amarelo', 'Azul', 'Vermelho'],
            Gênero: ['Masculino'],
            'País de origem': ['Brasil'],
            Tamanho: ['P', 'M', 'G'],
          },
          displayMode: 'lista',
          name: 'Camisa Masculina',
          productId: 9,
          salesChannel: '2',
          skus: [
            {
              available: false,
              availablequantity: 0,
              bestPrice: 999987600,
              bestPriceFormated: 'R$ 9.999.876,00',
              cacheVersionUsedToCallCheckout: null,
              dimensions: {
                Cores: 'Amarelo',
                Gênero: 'Masculino',
                'País de origem': 'Brasil',
                Tamanho: 'G',
              },
              image:
                'https://lojadobreno.vteximg.com.br/arquivos/ids/155467-292-292/image-5d7ad76ad1954c53adecab4138319034.jpg?v=637321899584500000',
              installments: 0,
              installmentsInsterestRate: null,
              installmentsValue: 0,
              listPrice: 0,
              listPriceFormated: 'R$ 0,00',
              measures: { cubicweight: 1, height: 5, length: 20, weight: 200, width: 20 },
              rewardValue: 0,
              seller: 'lojadobreno',
              sellerId: '1',
              sku: 310118454,
              skuname: 'Amarela - G',
              spotPrice: 999987600,
              taxAsInt: 0,
              taxFormated: 'R$ 0,00',
              unitMultiplier: 1,
            },
            {
              available: true,
              availablequantity: 99999,
              bestPrice: 2000,
              bestPriceFormated: 'R$ 20,00',
              cacheVersionUsedToCallCheckout: '38395F1AEF59DF5CEAEDE472328145CD_',
              dimensions: {
                Cores: 'Vermelho',
                Gênero: 'Masculino',
                'País de origem': 'Brasil',
                Tamanho: 'M',
              },
              image:
                'https://lojadobreno.vteximg.com.br/arquivos/ids/155468-292-292/image-601a6099aace48b89d26fc9f22e8e611.jpg?v=637321906602470000',
              installments: 1,
              installmentsInsterestRate: 0,
              installmentsValue: 2000,
              listPrice: 0,
              listPriceFormated: 'R$ 0,00',
              measures: { cubicweight: 0.4167, height: 5, length: 20, weight: 200, width: 20 },
              rewardValue: 0,
              seller: 'pedrostore',
              sellerId: 'pedrostore',
              sku: 310118455,
              skuname: 'Vermelha - M',
              spotPrice: 2000,
              taxAsInt: 0,
              taxFormated: 'R$ 0,00',
              unitMultiplier: 1,
            },
          ],
        },
      ],
    }),
  ),
})

export const getApiCatalogSystemPubSaleschannelSalesChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ salesChannelId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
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
      ConditionRule: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Defines what is the conditional rule to activate de Sales Channel.',
          jsonSchemaExamples: ['approved=true'],
        }),
      ),
      CountryCode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Country Code in ISO 3166-1 alfa-3 Standard.',
          jsonSchemaExamples: ['BRA'],
        }),
      ),
      CultureInfo: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Language Country code in LCIDstring Standard.',
          jsonSchemaExamples: ['pt-BR'],
        }),
      ),
      CurrencyCode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Currency Code in ISO 4217 standard.',
          jsonSchemaExamples: ['BRL'],
        }),
      ),
      CurrencyDecimalDigits: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Quantity of Currency Decimal Digits.',
          jsonSchemaExamples: [1],
        }),
      ),
      CurrencyFormatInfo: Schema.optionalKey(
        Schema.Struct({
          CurrencyDecimalDigits: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Quantity of Currency Decimal Digits.',
              jsonSchemaExamples: [1],
            }),
          ),
          CurrencyDecimalSeparator: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Defines which Currency Decimal Separator will be applied.',
              jsonSchemaExamples: [','],
            }),
          ),
          CurrencyGroupSeparator: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Defines which Currency Group Separator will be applied.',
              jsonSchemaExamples: ['.'],
            }),
          ),
          CurrencyGroupSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Define how many characters will be grouped.',
              jsonSchemaExamples: [3],
            }),
          ),
          StartsWithCurrencySymbol: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Defines if all prices will be initiated with Currency Symbol (`true`) or not (`false`).',
              jsonSchemaExamples: [true],
            }),
          ),
        }).annotate({ description: 'Object with currency format.' }),
      ),
      CurrencyLocale: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Currency Locale Code in LCID standard.',
          jsonSchemaExamples: [1046],
        }),
      ),
      CurrencySymbol: Schema.optionalKey(
        Schema.String.annotate({ description: 'Currency symbol.', jsonSchemaExamples: ['R$'] }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Sales Channel unique identifier.',
          jsonSchemaExamples: [1],
        }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the Sales Channel is active (`true`) or not (`false`).',
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Sales Channel name.',
          jsonSchemaExamples: ['Loja Principal'],
        }),
      ),
      Origin: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Origin of products in the Sales Channel.',
          jsonSchemaExamples: [null],
        }),
      ),
      Position: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'Defines the position on index.',
          jsonSchemaExamples: [1],
        }),
      ),
      ProductClusterId: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'Product Cluster ID, if the Sales Channel has releated Product Cluster.',
          jsonSchemaExamples: [null],
        }),
      ),
      TimeZone: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name of Time Zone.',
          jsonSchemaExamples: ['E. South America Standard Time'],
        }),
      ),
    }),
  ),
})

export const postApiCatalogSystemPubSkuStockkeepingunitidsbyrefidsHandler = defineHandler({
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
    Schema.Array(
      Schema.String.annotate({ description: 'SKU Reference ID.', jsonSchemaExamples: ['799'] }),
    ).annotate({
      description:
        "Array with SKU reference IDs from which you need to retrieve the related SKU IDs. Don't repeat values in the array, or the API will return an error 500.",
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.String.annotate({ description: 'Reference ID.' })).annotate(
      {
        description:
          'Object composed by a list of SKU IDs related to each Reference ID list searched. Structure: "{RefId}": "{SkuId}".',
      },
    ),
  ),
})

export const getApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        categoryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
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
    response: Schema.toStandardSchemaV1(CategorySpecificationSchema),
  })

export const getApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        categoryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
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
    response: Schema.toStandardSchemaV1(CategorySpecificationSchema),
  })

export const getApiCatalogSystemPubSpecificationFieldGetFieldIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      fieldId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [88] }),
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
      DefaultValue: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Specification default value.' }),
      ),
      Description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
      ),
      FieldGroupId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'ID of the group of specifications that contains the new specification.',
        }),
      ),
      FieldGroupName: Schema.optionalKey(
        Schema.String.annotate({ description: 'Specification Field Group Name.' }),
      ),
      FieldId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Specification field ID.' }),
      ),
      FieldTypeId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        }),
      ),
      FieldTypeName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Field Type name, which can be `Text`, `Multi-Line Text`, `Number`, `Combo`, `Radio`, `Checkbox`, `Indexed Text` or `Indexed Multi-Line Text`.',
        }),
      ),
      FieldValueId: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'Specification value ID.',
        }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Enable (`true`) or disable (`false`) specification.',
        }),
      ),
      IsFilter: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
        }),
      ),
      IsOnProductDetails: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
        }),
      ),
      IsRequired: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Makes the specification mandatory (`true`) or optional (`false`).',
        }),
      ),
      IsSideMenuLinkActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
        }),
      ),
      IsStockKeepingUnit: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
        }),
      ),
      IsTopMenuLinkActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
        }),
      ),
      IsWizard: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaDeprecated: true }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Specification field name.' }),
      ),
      Position: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
        }),
      ),
    }),
  ),
})

export const getApiCatalogSystemPubSpecificationFieldvalueFieldIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      fieldId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [34] }),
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
  response: Schema.toStandardSchemaV1(Schema.Array(GetSpecFieldValueSchema)),
})

export const getApiCatalogSystemPubSpecificationGroupGetGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['6'] }) }),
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
  response: Schema.toStandardSchemaV1(SpecificationsGroupSchema),
})

export const getApiCatalogSystemPvtBrandListHandler = defineHandler({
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
    Schema.Array(BrandGetSchema).annotate({
      description: 'An array with all brands registered in the store.',
    }),
  ),
})

export const getApiCatalogSystemPvtBrandPagedlistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [5] }),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
      items: Schema.Array(BrandGetSchema).annotate({
        description: "Array of objects with information of the store's brands.",
      }),
      paging: Schema.Struct({
        page: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Page number of the brand list.',
          jsonSchemaExamples: [1],
        }),
        pages: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total number of pages.',
          jsonSchemaExamples: [2],
        }),
        perPage: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Quantity of brands per page.',
          jsonSchemaExamples: [3],
        }),
        total: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total of brands in the store.',
          jsonSchemaExamples: [6],
        }),
      }).annotate({
        description: 'Object with pagination information.',
        jsonSchemaExamples: [{ page: 1, pages: 2, perPage: 3, total: 6 }],
      }),
    }),
  ),
})

export const getApiCatalogSystemPvtBrandBrandIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ brandId: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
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
  response: Schema.toStandardSchemaV1(BrandGetSchema),
})

export const getApiCatalogSystemPvtCollectionSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [2] }),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [15] }),
      orderByAsc: Schema.String.check(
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
        .annotate({ jsonSchemaExamples: [true] }),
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

export const getApiCatalogSystemPvtCollectionSearchSearchTermsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ searchTerms: Schema.String.annotate({ jsonSchemaExamples: ['costume'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [2] }),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [15] }),
      ),
      orderByAsc: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [true] }),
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

export const getApiCatalogSystemPvtCommercialconditionListHandler = defineHandler({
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
        Id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Commercial condition ID.',
            jsonSchemaExamples: [1],
          }),
        ),
        IsDefault: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Defines if the commercial condition is default (`true`) or not (`false`).',
            jsonSchemaExamples: [true],
          }),
        ),
        Name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Commercial condition name.',
            jsonSchemaExamples: ['Padrão'],
          }),
        ),
      }).annotate({
        description: 'Object with information of the commercial condition.',
        jsonSchemaExamples: [{ Id: 1, IsDefault: true, Name: 'Padrão' }],
      }),
    ).annotate({
      jsonSchemaExamples: [
        [
          { Id: 1, IsDefault: true, Name: 'Padrão' },
          { Id: 2, IsDefault: false, Name: 'Secundária' },
          { Id: 3, IsDefault: false, Name: 'Parcelamento 18x' },
        ],
      ],
    }),
  ),
})

export const getApiCatalogSystemPvtCommercialconditionCommercialConditionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      commercialConditionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Commercial condition ID.',
          jsonSchemaExamples: [1],
        }),
      ),
      IsDefault: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If the commercial condition is default (`true`) or not (`false`).',
          jsonSchemaExamples: [true],
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Commercial condition name.',
          jsonSchemaExamples: ['Padrão'],
        }),
      ),
    }).annotate({
      description: 'Object with information of the commercial condition.',
      jsonSchemaExamples: [{ Id: 1, IsDefault: true, Name: 'Padrão' }],
    }),
  ),
})

export const getApiCatalogSystemPvtProductsGetIndexedInfoProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ productId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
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

export const getApiCatalogSystemPvtProductsGetProductAndSkuIdsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      categoryId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      _from: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      _to: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [10] }),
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
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          'Product ID': Schema.optionalKey(
            Schema.Struct({
              'SKU ID.': Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'Product SKU ID.' }),
              ),
            }).annotate({ description: 'Array with SKU IDs of a certain product.' }),
          ),
        }).annotate({
          description:
            'Object composed by Product IDs and SKU IDs, where the parent ID is from Products and the SKU IDs are the Child IDs.',
        }),
      ),
      range: Schema.optionalKey(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Initial product ID.' }),
          ),
          to: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Final product ID.' }),
          ),
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total quantity of SKUs.',
            }),
          ),
        }).annotate({ description: 'Object with information about the product and SKUs list.' }),
      ),
    }),
  ),
})

export const getApiCatalogSystemPvtProductsProductgetProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
      AdWordsRemarketingCode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'This is a legacy field. Do not take this information into consideration.',
          jsonSchemaDeprecated: true,
        }),
      ),
      BrandId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Product brand ID.',
          jsonSchemaExamples: [2000000],
        }),
      ),
      CategoryId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Product category ID.',
          jsonSchemaExamples: [10],
        }),
      ),
      DepartmentId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Product department ID.',
          jsonSchemaExamples: [1],
        }),
      ),
      Description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Product description.',
          jsonSchemaExamples: ['Description'],
        }),
      ),
      DescriptionShort: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Product complement name.',
          jsonSchemaExamples: [''],
        }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Product ID.',
          jsonSchemaExamples: [1],
        }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If the product is active (`true`) or not (`false`) at the store.',
          jsonSchemaExamples: [true],
        }),
      ),
      IsVisible: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If the Product is visible on the store.',
          jsonSchemaExamples: [true],
        }),
      ),
      KeyWords: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Substitutes words for the product.',
          jsonSchemaExamples: ['ração, racao, animal'],
        }),
      ),
      LinkId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Product text link.',
          jsonSchemaExamples: ['racao-royal-canin-feline-urinary'],
        }),
      ),
      ListStoreId: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'List with the Trade Policies IDs that the product is included.',
          jsonSchemaExamples: [[1, 2]],
        }),
      ),
      LomadeeCampaignCode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'This is a legacy field. Do not take this information into consideration.',
          jsonSchemaDeprecated: true,
        }),
      ),
      MetaTagDescription: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Product meta tag description.',
          jsonSchemaExamples: ['Description'],
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({
          description: "Product's name. Limited to 150 characters.",
          jsonSchemaExamples: ['Ração Royal Canin Feline Urinary'],
        }),
      ),
      RefId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Product referecial code.',
          jsonSchemaExamples: [''],
        }),
      ),
      ReleaseDate: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Product release date.',
          jsonSchemaExamples: ['2020-01-06T00:00:00'],
        }),
      ),
      ShowWithoutStock: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Defines if the Product will remain being shown in the store even if it’s out of stock.',
          jsonSchemaExamples: [true],
        }),
      ),
      SupplierId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Product supplier ID.',
          jsonSchemaExamples: [1],
        }),
      ),
      TaxCode: Schema.optionalKey(
        Schema.String.annotate({ description: 'Product fiscal code.', jsonSchemaExamples: [''] }),
      ),
      Title: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
          jsonSchemaExamples: ['Ração Royal Canin Feline Urinary'],
        }),
      ),
    }),
  ),
})

export const getApiCatalogSystemPvtProductsProductgetbyrefidRefIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ refId: Schema.String })),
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
      AdWordsRemarketingCode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'This is a legacy field. Do not take this information into consideration.',
          jsonSchemaDeprecated: true,
        }),
      ),
      BrandId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the product Brand.' }),
      ),
      CategoryId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of product Category.' }),
      ),
      DepartmentId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of product department.' }),
      ),
      Description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Product Description, HTML is allowed.' }),
      ),
      DescriptionShort: Schema.optionalKey(
        Schema.String.annotate({ description: 'Product Short Description.' }),
      ),
      Id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the Product.' }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'If the product is Active.' }),
      ),
      IsVisible: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If the product are visible in search and list pages.',
        }),
      ),
      KeyWords: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Alternatives Keywords to improve the product findability.',
        }),
      ),
      LinkId: Schema.optionalKey(Schema.String.annotate({ description: 'Category URL.' })),
      ListStoreId: Schema.optionalKey(
        Schema.Array(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Trade policy ID.' }),
        ).annotate({
          description:
            'Array with the ID of all the trade policies that are related to the product.',
        }),
      ),
      LomadeeCampaignCode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'This is a legacy field. Do not take this information into consideration.',
          jsonSchemaDeprecated: true,
        }),
      ),
      MetaTagDescription: Schema.optionalKey(
        Schema.String.annotate({ description: 'Meta Description for the Product page.' }),
      ),
      Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the Product.' })),
      RefId: Schema.optionalKey(Schema.String.annotate({ description: 'Product Reference ID.' })),
      ReleaseDate: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Product Release Date, for list ordering and product cluster highlight.',
        }),
      ),
      ShowWithoutStock: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'If the product can be visible without stock.' }),
      ),
      SupplierId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Product Supplier ID.' }),
      ),
      TaxCode: Schema.optionalKey(Schema.String.annotate({ description: 'SKU Tax Code.' })),
      Title: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        }),
      ),
    }),
  ),
})

export const getApiCatalogSystemPvtProductsProductIdSpecificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
    Schema.Array(GetorUpdateProductSpecificationSchema).annotate({
      jsonSchemaExamples: [[{ Id: 30, Name: 'Material', Value: ['Iron', 'Plastic'] }]],
    }),
  ),
})

export const postApiCatalogSystemPvtProductsProductIdSpecificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
  json: Schema.toStandardSchemaV1(Schema.Array(GetorUpdateProductSpecificationSchema)),
})

export const getApiCatalogSystemPvtSaleschannelListHandler = defineHandler({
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
        ConditionRule: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Defines what is the conditional rule to activate de Sales Channel.',
            jsonSchemaExamples: ['approved=true'],
          }),
        ),
        CountryCode: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Country Code in ISO 3166-1 alfa-3 Standard.',
            jsonSchemaExamples: ['BRA'],
          }),
        ),
        CultureInfo: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Language Country code in LCIDstring Standard.',
            jsonSchemaExamples: ['pt-BR'],
          }),
        ),
        CurrencyCode: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Currency Code in ISO 4217 standard.',
            jsonSchemaExamples: ['BRL'],
          }),
        ),
        CurrencyDecimalDigits: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Quantity of Currency Decimal Digits.',
            jsonSchemaExamples: [1],
          }),
        ),
        CurrencyFormatInfo: Schema.optionalKey(
          Schema.Struct({
            CurrencyDecimalDigits: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Quantity of Currency Decimal Digits.',
                jsonSchemaExamples: [1],
              }),
            ),
            CurrencyDecimalSeparator: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Defines which Currency Decimal Separator will be applied.',
                jsonSchemaExamples: [','],
              }),
            ),
            CurrencyGroupSeparator: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Defines which Currency Group Separator will be applied.',
                jsonSchemaExamples: ['.'],
              }),
            ),
            CurrencyGroupSize: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Define how many characters will be grouped.',
                jsonSchemaExamples: [3],
              }),
            ),
            StartsWithCurrencySymbol: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Defines if all prices will be initiated with Currency Symbol (`true`) or not (`false`).',
                jsonSchemaExamples: [true],
              }),
            ),
          }).annotate({ description: 'Object with currency format.' }),
        ),
        CurrencyLocale: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Currency Locale Code in LCID standard.',
            jsonSchemaExamples: [1046],
          }),
        ),
        CurrencySymbol: Schema.optionalKey(
          Schema.String.annotate({ description: 'Currency symbol.', jsonSchemaExamples: ['R$'] }),
        ),
        Id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Sales Channel unique identifier.',
            jsonSchemaExamples: [1],
          }),
        ),
        IsActive: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Defines if the Sales Channel is active (`true`) or not (`false`).',
          }),
        ),
        Name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Sales Channel name.',
            jsonSchemaExamples: ['Loja Principal'],
          }),
        ),
        Origin: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Origin of products in the Sales Channel.',
            jsonSchemaExamples: [null],
          }),
        ),
        Position: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Defines the position on index.',
            jsonSchemaExamples: [1],
          }),
        ),
        ProductClusterId: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Product Cluster ID, if the Sales Channel has releated Product Cluster.',
            jsonSchemaExamples: [null],
          }),
        ),
        TimeZone: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Name of Time Zone.',
            jsonSchemaExamples: ['E. South America Standard Time'],
          }),
        ),
      }),
    ),
  ),
})

export const putApiCatalogSystemPvtSellerHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(UpdateSellerRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ArchiveId: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'Seller archive ID.',
        }),
      ),
      CNPJ: Schema.optionalKey(
        Schema.String.annotate({ description: 'Company registration number.' }),
      ),
      CSCIdentification: Schema.optionalKey(
        Schema.String.annotate({ description: 'CSC identification.' }),
      ),
      CatalogSystemEndpoint: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
        }),
      ),
      CategoryCommissionPercentage: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      DeliveryPolicy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text describing the delivery policy previously agreed between the marketplace and the seller.',
        }),
      ),
      Description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
        }),
      ),
      Email: Schema.optionalKey(
        Schema.String.annotate({ description: 'Email of the admin responsible for the seller.' }),
      ),
      ExchangeReturnPolicy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
        }),
      ),
      FreightCommissionPercentage: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      FulfillmentEndpoint: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
        }),
      ),
      FulfillmentSellerId: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
        }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If the selle is active (`true`) or not (`false`).',
        }),
      ),
      IsBetterScope: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
        }),
      ),
      MerchantName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
        }),
      ),
      Password: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Seller password.' }),
      ),
      ProductCommissionPercentage: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      SecutityPrivacyPolicy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text describing the security policy previously agreed between the marketplace and the seller.',
        }),
      ),
      SellerId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
        }),
      ),
      SellerType: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Seller type.' }),
      ),
      TrustPolicy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
        }),
      ),
      UrlLogo: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Seller URL logo.' }),
      ),
      UseHybridPaymentOptions: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
        }),
      ),
      UserName: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Seller username.' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          ArchiveId: null,
          CNPJ: '12035072751',
          CSCIdentification: 'pedrostore',
          CatalogSystemEndpoint: 'http://pedrostore.vtexcommercestable.com.br/api/catalog_system/',
          CategoryCommissionPercentage:
            '[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]',
          DeliveryPolicy: '',
          Description: '',
          Email: 'breno@breno.com',
          ExchangeReturnPolicy: '',
          FreightCommissionPercentage: 0,
          FulfillmentEndpoint:
            'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
          FulfillmentSellerId: null,
          IsActive: true,
          IsBetterScope: false,
          MerchantName: '',
          Name: 'pedrostore',
          Password: null,
          ProductCommissionPercentage: 0,
          SecutityPrivacyPolicy: '',
          SellerId: 'pedrostore',
          SellerType: 1,
          TrustPolicy: 'Default',
          UrlLogo: null,
          UseHybridPaymentOptions: false,
          UserName: null,
        },
      ],
    }),
  ),
})

export const postApiCatalogSystemPvtSellerHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CreateSellerRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ArchiveId: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'Seller archive ID.',
        }),
      ),
      CNPJ: Schema.optionalKey(
        Schema.String.annotate({ description: 'Company registration number.' }),
      ),
      CSCIdentification: Schema.optionalKey(
        Schema.String.annotate({ description: 'CSC identification.' }),
      ),
      CatalogSystemEndpoint: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
        }),
      ),
      CategoryCommissionPercentage: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      DeliveryPolicy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text describing the delivery policy previously agreed between the marketplace and the seller.',
        }),
      ),
      Description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
        }),
      ),
      Email: Schema.optionalKey(
        Schema.String.annotate({ description: 'Email of the admin responsible for the seller. ' }),
      ),
      ExchangeReturnPolicy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
        }),
      ),
      FreightCommissionPercentage: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      FulfillmentEndpoint: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
        }),
      ),
      FulfillmentSellerId: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
        }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If the selle is active (`true`) or not (`false`).',
        }),
      ),
      IsBetterScope: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
        }),
      ),
      MerchantName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
        }),
      ),
      Password: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Seller password.' }),
      ),
      ProductCommissionPercentage: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      SecutityPrivacyPolicy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text describing the security policy previously agreed between the marketplace and the seller.',
        }),
      ),
      SellerId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
        }),
      ),
      SellerType: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Seller type.' }),
      ),
      TrustPolicy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
        }),
      ),
      UrlLogo: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Seller URL logo.' }),
      ),
      UseHybridPaymentOptions: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
        }),
      ),
      UserName: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Seller username.' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          ArchiveId: null,
          CNPJ: '12035072751',
          CSCIdentification: 'pedrostore',
          CatalogSystemEndpoint: 'http://pedrostore.vtexcommercestable.com.br/api/catalog_system/',
          CategoryCommissionPercentage:
            '[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]',
          DeliveryPolicy: '',
          Description: '',
          Email: 'breno@breno.com',
          ExchangeReturnPolicy: '',
          FreightCommissionPercentage: 0,
          FulfillmentEndpoint:
            'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
          FulfillmentSellerId: null,
          IsActive: true,
          IsBetterScope: false,
          MerchantName: '',
          Name: 'pedrostore',
          Password: null,
          ProductCommissionPercentage: 0,
          SecutityPrivacyPolicy: '',
          SellerId: 'pedrostore',
          SellerType: 1,
          TrustPolicy: 'Default',
          UrlLogo: null,
          UseHybridPaymentOptions: false,
          UserName: null,
        },
      ],
    }),
  ),
})

export const getApiCatalogSystemPvtSellerListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sc: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      sellerType: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      isBetterScope: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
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
    Schema.Struct({
      ArchiveId: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'Seller archive ID.',
        }),
      ),
      CNPJ: Schema.optionalKey(
        Schema.String.annotate({ description: 'Company registration number.' }),
      ),
      CSCIdentification: Schema.optionalKey(
        Schema.String.annotate({ description: 'CSC identification.' }),
      ),
      CatalogSystemEndpoint: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
        }),
      ),
      CategoryCommissionPercentage: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      DeliveryPolicy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text describing the delivery policy previously agreed between the marketplace and the seller.',
        }),
      ),
      Description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
        }),
      ),
      Email: Schema.optionalKey(
        Schema.String.annotate({ description: 'Email of the admin responsible for the seller.' }),
      ),
      ExchangeReturnPolicy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
        }),
      ),
      FreightCommissionPercentage: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      FulfillmentEndpoint: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
        }),
      ),
      FulfillmentSellerId: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
        }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If the selle is active (`true`) or not (`false`).',
        }),
      ),
      IsBetterScope: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
        }),
      ),
      MerchantName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
        }),
      ),
      Password: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Seller password.' }),
      ),
      ProductCommissionPercentage: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      SecutityPrivacyPolicy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text describing the security policy previously agreed between the marketplace and the seller.',
        }),
      ),
      SellerId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
        }),
      ),
      SellerType: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Seller type.' }),
      ),
      TrustPolicy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
        }),
      ),
      UrlLogo: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Seller URL logo.' }),
      ),
      UseHybridPaymentOptions: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
        }),
      ),
      UserName: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Seller username.' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          ArchiveId: null,
          CNPJ: '12035072751',
          CSCIdentification: 'pedrostore',
          CatalogSystemEndpoint: 'http://pedrostore.vtexcommercestable.com.br/api/catalog_system/',
          CategoryCommissionPercentage:
            '[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]',
          DeliveryPolicy: '',
          Description: '',
          Email: 'breno@breno.com',
          ExchangeReturnPolicy: '',
          FreightCommissionPercentage: 0,
          FulfillmentEndpoint:
            'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
          FulfillmentSellerId: null,
          IsActive: true,
          IsBetterScope: false,
          MerchantName: '',
          Name: 'pedrostore',
          Password: null,
          ProductCommissionPercentage: 0,
          SecutityPrivacyPolicy: '',
          SellerId: 'pedrostore',
          SellerType: 1,
          TrustPolicy: 'Default',
          UrlLogo: null,
          UseHybridPaymentOptions: false,
          UserName: null,
        },
      ],
    }),
  ),
})

export const getApiCatalogSystemPvtSellerSellerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sellerId: Schema.String.annotate({ jsonSchemaExamples: ['pedrostore'] }) }),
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
      ArchiveId: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'Seller archive ID.',
        }),
      ),
      CNPJ: Schema.optionalKey(
        Schema.String.annotate({ description: 'Company registration number.' }),
      ),
      CSCIdentification: Schema.optionalKey(
        Schema.String.annotate({ description: 'CSC identification.' }),
      ),
      CatalogSystemEndpoint: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
        }),
      ),
      CategoryCommissionPercentage: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      DeliveryPolicy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text describing the delivery policy previously agreed between the marketplace and the seller.',
        }),
      ),
      Description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
        }),
      ),
      Email: Schema.optionalKey(
        Schema.String.annotate({ description: 'Email of the admin responsible for the seller.' }),
      ),
      ExchangeReturnPolicy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
        }),
      ),
      FreightCommissionPercentage: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      FulfillmentEndpoint: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
        }),
      ),
      FulfillmentSellerId: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
        }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If the selle is active (`true`) or not (`false`).',
        }),
      ),
      IsBetterScope: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
        }),
      ),
      MerchantName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
        }),
      ),
      Password: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Seller password.' }),
      ),
      ProductCommissionPercentage: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      SecutityPrivacyPolicy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text describing the security policy previously agreed between the marketplace and the seller.',
        }),
      ),
      SellerId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
        }),
      ),
      SellerType: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Seller type.' }),
      ),
      TrustPolicy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
        }),
      ),
      UrlLogo: Schema.optionalKey(Schema.String.annotate({ description: 'Seller URL logo.' })),
      UseHybridPaymentOptions: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
        }),
      ),
      UserName: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Seller username.' }),
      ),
    }).annotate({
      description: 'Object with information of all sellers in the store.',
      jsonSchemaExamples: [
        {
          ArchiveId: null,
          CNPJ: '12035072751',
          CSCIdentification: 'pedrostore',
          CatalogSystemEndpoint: 'http://pedrostore.vtexcommercestable.com.br/api/catalog_system/',
          CategoryCommissionPercentage:
            '[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]',
          DeliveryPolicy: '',
          Description: '',
          Email: 'breno@breno.com',
          ExchangeReturnPolicy: '',
          FreightCommissionPercentage: 0,
          FulfillmentEndpoint:
            'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
          FulfillmentSellerId: null,
          IsActive: true,
          IsBetterScope: false,
          MerchantName: '',
          Name: 'pedrostore',
          Password: null,
          ProductCommissionPercentage: 0,
          SecutityPrivacyPolicy: '',
          SellerId: 'pedrostore',
          SellerType: 1,
          TrustPolicy: 'Default',
          UrlLogo: '',
          UseHybridPaymentOptions: false,
          UserName: null,
        },
      ],
    }),
  ),
})

export const getApiCatalogSystemPvtSellersSellerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sellerId: Schema.String.annotate({ jsonSchemaExamples: ['pedrostore'] }) }),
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
      ArchiveId: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'Seller archive ID.',
        }),
      ),
      CNPJ: Schema.optionalKey(
        Schema.String.annotate({ description: 'Company registration number.' }),
      ),
      CSCIdentification: Schema.optionalKey(
        Schema.String.annotate({ description: 'CSC identification.' }),
      ),
      CatalogSystemEndpoint: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
        }),
      ),
      CategoryCommissionPercentage: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      DeliveryPolicy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text describing the delivery policy previously agreed between the marketplace and the seller.',
        }),
      ),
      Description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
        }),
      ),
      Email: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Email of the admin responsible for the seller. ',
        }),
      ),
      ExchangeReturnPolicy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
        }),
      ),
      FreightCommissionPercentage: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      FulfillmentEndpoint: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
        }),
      ),
      FulfillmentSellerId: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
        }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If the selle is active (`true`) or not (`false`).',
        }),
      ),
      IsBetterScope: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
        }),
      ),
      MerchantName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
        }),
      ),
      Name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
        }),
      ),
      Password: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Seller password.' }),
      ),
      ProductCommissionPercentage: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      SecutityPrivacyPolicy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text describing the security policy previously agreed between the marketplace and the seller.',
        }),
      ),
      SellerId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
        }),
      ),
      SellerType: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Seller type.' }),
      ),
      TrustPolicy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
        }),
      ),
      UrlLogo: Schema.optionalKey(Schema.String.annotate({ description: 'Seller URL logo.' })),
      UseHybridPaymentOptions: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
        }),
      ),
      UserName: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Seller username.' }),
      ),
    }).annotate({
      description: 'Object with information of all sellers in the store.',
      jsonSchemaExamples: [
        {
          ArchiveId: null,
          CNPJ: '12035072751',
          CSCIdentification: 'pedrostore',
          CatalogSystemEndpoint: 'http://pedrostore.vtexcommercestable.com.br/api/catalog_system/',
          CategoryCommissionPercentage:
            '[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]',
          DeliveryPolicy: '',
          Description: '',
          Email: 'breno@breno.com',
          ExchangeReturnPolicy: '',
          FreightCommissionPercentage: 0,
          FulfillmentEndpoint:
            'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
          FulfillmentSellerId: null,
          IsActive: true,
          IsBetterScope: false,
          MerchantName: '',
          Name: 'pedrostore',
          Password: null,
          ProductCommissionPercentage: 0,
          SecutityPrivacyPolicy: '',
          SellerId: 'pedrostore',
          SellerType: 1,
          TrustPolicy: 'Default',
          UrlLogo: '',
          UseHybridPaymentOptions: false,
          UserName: null,
        },
      ],
    }),
  ),
})

export const postApiCatalogSystemPvtSkuAssociateattachmentsHandler = defineHandler({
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
    Schema.Struct({
      AttachmentNames: Schema.Array(
        Schema.String.annotate({
          description: 'Attachment Name.',
          jsonSchemaExamples: ['T-Shirt Customization'],
        }),
      ).annotate({
        description:
          'Array with all the names of the attachments that you need to associate to the SKU.',
      }),
      SkuId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Unique identifier of the SKU.',
        jsonSchemaExamples: [1],
      }),
    }),
  ),
})

export const getApiCatalogSystemPvtSkuComplementsParentSkuIdTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      parentSkuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
      type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
      ComplementSkuIds: Schema.Array(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'SKU Complement ID.',
          jsonSchemaExamples: [7],
        }),
      ).annotate({ description: 'Array with SKU complements IDs.', jsonSchemaExamples: [[7]] }),
      ParentSkuId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'ID of the Parent SKU, where the Complement is inserted.',
        jsonSchemaExamples: [1],
      }),
      Type: Schema.String.annotate({
        description:
          'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
        jsonSchemaExamples: ['1'],
      }),
    }).annotate({ jsonSchemaExamples: [{ ComplementSkuIds: [7], ParentSkuId: 1, Type: '1' }] }),
  ),
})

export const getApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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
    Schema.Array(SkulistbyProductIdSchema).annotate({
      jsonSchemaExamples: [
        [
          {
            ActivateIfPossible: true,
            ApprovedAdminId: 123,
            CommercialConditionId: 1,
            CubicWeight: 0.2,
            DateUpdated: '2015-11-06T19:10:00',
            EditionAdminId: 123,
            EditionSkuId: null,
            EstimatedDateArrival: null,
            FlagKitItensSellApart: false,
            Height: 8,
            Id: 2000035,
            InternalNote: null,
            IsActive: true,
            IsDynamicKit: null,
            IsGiftCardRecharge: null,
            IsInventoried: null,
            IsKit: false,
            IsPersisted: true,
            IsRemoved: false,
            IsTransported: null,
            Length: 8,
            ManufacturerCode: '',
            MeasurementUnit: 'un',
            ModalId: 1,
            ModalType: null,
            Name: '33 - Preto',
            Position: 0,
            ProductId: 2000024,
            RealHeight: null,
            RealLength: null,
            RealWeightKg: null,
            RealWidth: null,
            RefId: '',
            ReferenceStockKeepingUnitId: null,
            RewardValue: 0.01,
            SupplierCode: null,
            UnitMultiplier: 2,
            WeightKg: 340,
            Width: 15,
          },
        ],
      ],
    }),
  ),
})

export const getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        alternateId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [10] }),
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
    response: Schema.toStandardSchemaV1(GetSKUAltIDSchema),
  })

export const getApiCatalogSystemPvtSkuStockkeepingunitbyeanEanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ean: Schema.String })),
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
  response: Schema.toStandardSchemaV1(GetSKUAltIDSchema),
})

export const getApiCatalogSystemPvtSkuStockkeepingunitbyidSkuIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [2001773] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sc: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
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
  response: Schema.toStandardSchemaV1(GetSKUandContextSchema),
})

export const getApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ refId: Schema.String.annotate({ jsonSchemaExamples: ['0001'] }) }),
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
    Schema.String.annotate({ description: 'SKU ID.', jsonSchemaExamples: ['1'] }),
  ),
})

export const getApiCatalogSystemPvtSkuStockkeepingunitidsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
      pagesize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [25] }),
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
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'SKU ID.',
        jsonSchemaExamples: [1],
      }),
    ).annotate({
      description: 'Array composed by SKU IDs, in the search context.',
      jsonSchemaExamples: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]],
    }),
  ),
})

export const getApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannelHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sc: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      onlyAssigned: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [true] }),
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
      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
    ).annotate({ description: 'List of SKU IDs of the Trade Policy.' }),
  ),
})

export const postApiCatalogSystemPvtSkusellerChangenotificationSellerIdSellerSkuIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        sellerId: Schema.String.annotate({ jsonSchemaExamples: ['101'] }),
        sellerSkuId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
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

export const postApiCatalogSystemPvtSkusellerChangenotificationSkuIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ skuId: Schema.String.annotate({ jsonSchemaExamples: ['10'] }) }),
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

export const postApiCatalogSystemPvtSkusellerRemoveSellerIdSellerSkuIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.annotate({ jsonSchemaExamples: ['101'] }),
      sellerSkuId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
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

export const getApiCatalogSystemPvtSkusellerSellerIdSellerSkuIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.annotate({ jsonSchemaExamples: ['101'] }),
      sellerSkuId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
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
      IsActive: Schema.Boolean.annotate({ description: 'Defines if the SKU binding is active.' }),
      IsPersisted: Schema.Boolean.annotate({ description: 'Defines if the seller is persisted.' }),
      IsRemoved: Schema.Boolean.annotate({ description: 'Defines if the seller is removed.' }),
      RequestedUpdateDate: Schema.NullOr(Schema.String).annotate({
        description:
          'Date when an SKU binding update was requested for the last time, in UTC format.',
      }),
      SellerId: Schema.String.annotate({
        description:
          'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
      }),
      SellerStockKeepingUnitId: Schema.String.annotate({ description: 'SKU seller ID.' }),
      SkuSellerId: Schema.Number.check(Schema.isInt32()).annotate({
        description: "SKU ID in the seller's store.",
      }),
      StockKeepingUnitId: Schema.Number.check(Schema.isInt32()).annotate({
        description: 'SKU ID in the VTEX marketplace.',
      }),
      UpdateDate: Schema.String.annotate({
        description: 'Date when the SKU binding was updated for the last time, in UTC format.',
      }),
    }).annotate({
      jsonSchemaExamples: [
        {
          IsActive: true,
          IsPersisted: true,
          IsRemoved: false,
          RequestedUpdateDate: null,
          SellerId: 'myseller',
          SellerStockKeepingUnitId: '502',
          SkuSellerId: 799,
          StockKeepingUnitId: 50,
          UpdateDate: '2018-10-11T04:52:42.1',
        },
      ],
    }),
  ),
})

export const putApiCatalogSystemPvtSpecificationFieldHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SpecificationsInsertFieldUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Specification field ID.' }),
  ),
})

export const postApiCatalogSystemPvtSpecificationFieldHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SpecificationsInsertFieldRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Specification field ID.' }),
  ),
})

export const putApiCatalogSystemPvtSpecificationFieldValueHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SpecificationsUpdateFieldValueRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.String.annotate({ description: 'Status of the request.' }),
  ),
})

export const postApiCatalogSystemPvtSpecificationFieldValueHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SpecificationsInsertFieldValueRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      FieldId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Specification Field ID.' }),
      ),
      FieldValueId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Specification Field Value ID.',
        }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Specification Field Value Name.' }),
      ),
      Position: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Specification Field Value Position.',
        }),
      ),
      Text: Schema.optionalKey(
        Schema.String.annotate({ description: 'Specification Field Value Description.' }),
      ),
    }),
  ),
})

export const getApiCatalogSystemPvtSpecificationFieldValueFieldValueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fieldValueId: Schema.String.annotate({ jsonSchemaExamples: ['143'] }) }),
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
      FieldId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Specification Field ID.' }),
      ),
      FieldValueId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Specification Field Value ID.',
        }),
      ),
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Specification Field Value Name.' }),
      ),
      Position: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Specification Field Value Position.',
        }),
      ),
      Text: Schema.optionalKey(
        Schema.String.annotate({ description: 'Specification Field Value Description.' }),
      ),
    }),
  ),
})

export const getApiCatalogSystemPvtSpecificationGroupbycategoryCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ categoryId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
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
  response: Schema.toStandardSchemaV1(Schema.Array(SpecificationsGroupSchema)),
})
