import { Effect, Schema } from 'effect'

export const AlternateIdsSchema = Schema.Struct({
  Ean: Schema.optionalKey(Schema.String.annotate({ description: 'SKU EAN.' })),
  RefId: Schema.optionalKey(Schema.String.annotate({ description: 'SKU Reference ID.' })),
})
  .annotate({
    description: 'Array with alternate SKU IDs, such as EAN and RefId.',
    jsonSchemaExamples: [{ Ean: '8781', RefId: '878181' }],
  })
  .annotate({ identifier: 'AlternateIds' })

export type AlternateIds = Schema.Schema.Type<typeof AlternateIdsSchema>

export const FieldSchema = Schema.Struct({
  DomainValues: Schema.NullOr(Schema.String).annotate({ description: 'Allowed key values.' }),
  FieldName: Schema.String.annotate({ description: 'Attachment field name.' }),
  MaxCaracters: Schema.String.annotate({
    description: 'Maximum number of characters accepted in the attachment field.',
  }),
})
  .annotate({
    jsonSchemaExamples: [
      { DomainValues: 'Adalberto,Pedro,João', FieldName: 'nome', MaxCaracters: '20' },
    ],
  })
  .annotate({ identifier: 'Field' })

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
})
  .annotate({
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
  .annotate({ identifier: 'Attachment' })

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
})
  .annotate({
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
  .annotate({ identifier: 'AttachmentRequest' })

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
})
  .annotate({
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
  .annotate({ identifier: 'AttachmentResponse' })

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
})
  .annotate({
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
  .annotate({ identifier: 'BrandCreateUpdate' })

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
})
  .annotate({ description: 'Object containing Brand information.' })
  .annotate({ identifier: 'BrandGet' })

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
})
  .annotate({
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
  .annotate({ identifier: 'Category' })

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
)
  .annotate({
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
  .annotate({ identifier: 'CategorySpecification' })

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
})
  .annotate({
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
  .annotate({ identifier: 'CreateCategoryRequest' })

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
}).annotate({ identifier: 'CreateSellerRequest' })

export type CreateSellerRequest = Schema.Schema.Type<typeof CreateSellerRequestSchema>

export const DimensionSchema = Schema.Struct({
  cubicweight: Schema.Number.annotate({ description: 'SKU Cubic Weight.' }),
  height: Schema.Number.annotate({ description: 'SKU Height.' }),
  length: Schema.Number.annotate({ description: 'SKU Length.' }),
  weight: Schema.Number.annotate({ description: 'SKU Weight.' }),
  width: Schema.Number.annotate({ description: 'SKU Width.' }),
})
  .annotate({
    description: 'Object containing the SKU dimensions to be used on the shipping calculation.',
    jsonSchemaExamples: [
      { cubicweight: 81.6833, height: 65, length: 58, weight: 10000, width: 130 },
    ],
  })
  .annotate({ identifier: 'Dimension' })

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
})
  .annotate({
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
  .annotate({ identifier: 'GetCategoryTreeChild' })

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
})
  .annotate({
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
  .annotate({ identifier: 'GetCategoryTree' })

export type GetCategoryTree = Schema.Schema.Type<typeof GetCategoryTreeSchema>

export const ImageSchema = Schema.Struct({
  FileId: Schema.Number.check(Schema.isInt32()).annotate({ description: 'SKU image ID.' }),
  ImageName: Schema.NullOr(Schema.String).annotate({ description: 'Image label.' }),
  ImageUrl: Schema.String.annotate({ description: 'Image URL.' }),
})
  .annotate({
    description: 'Object containing SKU images details.',
    jsonSchemaExamples: [
      {
        FileId: 168952,
        ImageName: '',
        ImageUrl: 'http://ambienteqa.vteximg.com.br/arquivos/ids/168952/7508800GG.jpg',
      },
    ],
  })
  .annotate({ identifier: 'Image' })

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
})
  .annotate({
    jsonSchemaExamples: [
      {
        FieldId: 7,
        FieldName: 'Faixa Etária',
        FieldValueIds: [58, 56, 55, 52],
        FieldValues: ['5 a 6 anos', '7 a 8 anos', '9 a 10 anos', 'Acima de 10 anos'],
      },
    ],
  })
  .annotate({ identifier: 'ProductSpecification' })

export type ProductSpecification = Schema.Schema.Type<typeof ProductSpecificationSchema>

export const RealDimensionSchema = Schema.Struct({
  realCubicWeight: Schema.Number.annotate({ description: 'Real SKU Cubic Weight.' }),
  realHeight: Schema.Number.annotate({ description: 'Real SKU Height.' }),
  realLength: Schema.Number.annotate({ description: 'Real SKU Length.' }),
  realWeight: Schema.Number.annotate({ description: 'Real SKU Weight.' }),
  realWidth: Schema.Number.annotate({ description: 'Real SKU Width.' }),
})
  .annotate({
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
  .annotate({ identifier: 'RealDimension' })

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
})
  .annotate({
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
  .annotate({ identifier: 'SkuSeller' })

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
})
  .annotate({
    description: 'Object containing related SKU Specifications.',
    jsonSchemaExamples: [
      { FieldId: 102, FieldName: 'Cor', FieldValueIds: [266], FieldValues: ['Padrão'] },
    ],
  })
  .annotate({ identifier: 'SkuSpecification' })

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
})
  .annotate({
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
  .annotate({ identifier: 'GetSKUAltID' })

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
})
  .annotate({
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
  .annotate({ identifier: 'GetSKUandContext' })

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
})
  .annotate({
    jsonSchemaExamples: [{ FieldValueId: 52, IsActive: true, Position: 1, Value: '0 a 6 meses' }],
  })
  .annotate({ identifier: 'GetSpecFieldValue' })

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
})
  .annotate({ jsonSchemaExamples: [{ Id: 30, Name: 'Material', Value: ['Iron', 'Plastic'] }] })
  .annotate({ identifier: 'GetorUpdateProductSpecification' })

export type GetorUpdateProductSpecification = Schema.Schema.Type<
  typeof GetorUpdateProductSpecificationSchema
>

export const SKUFileSchema = Schema.instanceOf(File)
  .annotate({ description: 'The image file has a size limit of 3200 x 3200 pixels.' })
  .annotate({ identifier: 'SKUFile' })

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
}).annotate({ identifier: 'SKUFileURL' })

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
})
  .annotate({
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
  .annotate({ identifier: 'SKUService' })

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
}).annotate({ identifier: 'SKUServiceTypeRequest' })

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
})
  .annotate({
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
  .annotate({ identifier: 'SKUServiceTypeResponse' })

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
})
  .annotate({
    jsonSchemaExamples: [
      { Cost: 10.5, Name: 'Test ServiceValue API', SkuServiceTypeId: 2, Value: 10.5 },
    ],
  })
  .annotate({ identifier: 'SKUServiceValueRequest' })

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
})
  .annotate({
    jsonSchemaExamples: [
      { Cost: 10.5, Id: 2, Name: 'Test ServiceValue API', SkuServiceTypeId: 2, Value: 10.5 },
    ],
  })
  .annotate({ identifier: 'SKUServiceValueResponse' })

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
})
  .annotate({
    jsonSchemaExamples: [
      { FieldId: 193, FieldValueId: 360, Id: 1505, SkuId: 1234568387, Text: 'Size 10' },
    ],
  })
  .annotate({ identifier: 'SKUSpecificationResponse' })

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
)
  .annotate({ jsonSchemaExamples: [[{ ComplementTypeId: 1, Id: 61, ParentSkuId: 1, SkuId: 7 }]] })
  .annotate({ identifier: 'SkuComplement' })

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
})
  .annotate({
    jsonSchemaExamples: [
      { Id: 7, Quantity: 1, StockKeepingUnitId: 1, StockKeepingUnitParent: 7, UnitPrice: 50 },
    ],
  })
  .annotate({ identifier: 'SkuKit' })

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
})
  .annotate({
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
  .annotate({ identifier: 'SkulistbyProductId' })

export type SkulistbyProductId = Schema.Schema.Type<typeof SkulistbyProductIdSchema>

export const SpecificationGroupInsertRequestSchema = Schema.Struct({
  CategoryId: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Category ID.' }),
  Name: Schema.String.annotate({ description: 'Specification Group Name.' }),
})
  .annotate({ jsonSchemaExamples: [{ CategoryId: 1, Name: 'GroupName1' }] })
  .annotate({ identifier: 'SpecificationGroupInsertRequest' })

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
})
  .annotate({ jsonSchemaExamples: [{ CategoryId: 1, Id: 4, Name: 'Sizes', Position: 1 }] })
  .annotate({ identifier: 'SpecificationsGroup' })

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
})
  .annotate({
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
  .annotate({ identifier: 'SpecificationsInsertFieldRequest' })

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
}).annotate({ identifier: 'SpecificationsInsertFieldUpdateRequest' })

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
})
  .annotate({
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
  .annotate({ identifier: 'SpecificationsInsertFieldValueRequest' })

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
})
  .annotate({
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
  .annotate({ identifier: 'SpecificationsUpdateFieldValueRequest' })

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
}).annotate({ identifier: 'SupplierRequest' })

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
}).annotate({ identifier: 'SupplierResponse' })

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
}).annotate({ identifier: 'UpdateSellerRequest' })

export type UpdateSellerRequest = Schema.Schema.Type<typeof UpdateSellerRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
