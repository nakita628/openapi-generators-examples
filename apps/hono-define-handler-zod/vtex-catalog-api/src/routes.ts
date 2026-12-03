import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AlternateIdsSchema = z
  .object({
    Ean: z.string().meta({ description: 'SKU EAN.' }).exactOptional(),
    RefId: z.string().meta({ description: 'SKU Reference ID.' }).exactOptional(),
  })
  .meta({
    description: 'Array with alternate SKU IDs, such as EAN and RefId.',
    examples: [{ Ean: '8781', RefId: '878181' }],
  })

export type AlternateIds = z.infer<typeof AlternateIdsSchema>

export const FieldSchema = z
  .object({
    DomainValues: z.string().nullable().meta({ description: 'Allowed key values.' }),
    FieldName: z.string().meta({ description: 'Attachment field name.' }),
    MaxCaracters: z
      .string()
      .meta({ description: 'Maximum number of characters accepted in the attachment field.' }),
  })
  .meta({
    examples: [{ DomainValues: 'Adalberto,Pedro,João', FieldName: 'nome', MaxCaracters: '20' }],
  })

export type Field = z.infer<typeof FieldSchema>

export const AttachmentSchema = z
  .object({
    Fields: z.array(FieldSchema).meta({ description: 'Array containing Attachment fields.' }),
    Id: z.int32().meta({ description: 'Attachment ID.' }),
    IsActive: z.boolean().meta({ description: 'Defines if the Attachment is active or not.' }),
    IsRequired: z.boolean().meta({ description: 'Defines if the Attachment is required or not.' }),
    Keys: z.array(z.string()).meta({ description: 'Attachment Keys.' }),
    Name: z.string().meta({ description: 'Attachment Name.' }),
  })
  .meta({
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
  })

export type Attachment = z.infer<typeof AttachmentSchema>

export const AttachmentRequestSchema = z
  .object({
    Domains: z
      .array(
        z.object({
          DomainValues: z
            .string()
            .meta({ description: 'Allowed key values.', examples: ['7,9,10'] })
            .exactOptional(),
          FieldName: z
            .string()
            .meta({ description: 'Attachment key name.', examples: ['Number'] })
            .exactOptional(),
          MaxCaracters: z
            .string()
            .meta({
              description: 'Maximum number of characters in the attachment key.',
              examples: ['1'],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of characteristics related to the attachment.' }),
    IsActive: z
      .boolean()
      .meta({ description: 'Defines if the attachment is active or not.', examples: [false] }),
    IsRequired: z
      .boolean()
      .meta({ description: 'Defines if the attachment is required or not.', examples: [false] }),
    Name: z.string().meta({ description: 'Attachment Name.', examples: ['Shirt customization'] }),
  })
  .meta({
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
  })

export type AttachmentRequest = z.infer<typeof AttachmentRequestSchema>

export const AttachmentResponseSchema = z
  .object({
    Domains: z
      .array(
        z.object({
          DomainValues: z
            .string()
            .meta({ description: 'Allowed key values.', examples: ['7,9,10'] })
            .exactOptional(),
          FieldName: z
            .string()
            .meta({ description: 'Attachment key name.', examples: ['Number'] })
            .exactOptional(),
          MaxCaracters: z
            .string()
            .meta({
              description: 'Maximum number of characters in the attachment key.',
              examples: ['1'],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of characteristics related to the attachment.' }),
    Id: z.int().meta({ description: 'Attachment ID.', examples: [8] }),
    IsActive: z
      .boolean()
      .meta({ description: 'Defines if the attachment is active or not.', examples: [false] }),
    IsRequired: z
      .boolean()
      .meta({ description: 'Defines if the attachment is required or not.', examples: [false] }),
    Name: z.string().meta({ description: 'Attachment Name.', examples: ['Shirt customization'] }),
  })
  .meta({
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
  })

export type AttachmentResponse = z.infer<typeof AttachmentResponseSchema>

export const BrandCreateUpdateSchema = z
  .object({
    Active: z
      .boolean()
      .meta({
        description: 'Defines if the brand is active (`true`) or not (`false`).',
        examples: [true],
      })
      .exactOptional(),
    AdWordsRemarketingCode: z
      .string()
      .meta({
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      })
      .exactOptional(),
    Id: z.int().meta({ description: "Brand's unique numerical identifier.", examples: [2000003] }),
    Keywords: z
      .string()
      .meta({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - Alternative search terms that will lead to the specific brand. The user can find the desired brand even when misspelling it. Used especially when words are of foreign origin and have a distinct spelling that is transcribed into a generic one, or when small spelling mistakes occur.\r\n',
        examples: ['adidas'],
      })
      .exactOptional(),
    LinkId: z
      .string()
      .nullable()
      .meta({
        description: 'Brand page slug. Only lowercase letters and hyphens (`-`) are allowed.',
        examples: ['adidas-sports'],
      })
      .exactOptional(),
    LomadeeCampaignCode: z
      .string()
      .meta({
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      })
      .exactOptional(),
    MenuHome: z
      .boolean()
      .meta({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - Defines if the Brand appears in the Department Menu control (`<vtex.cmc:departmentNavigator/>`).\r\n',
        examples: [true],
      })
      .exactOptional(),
    Name: z.string().meta({ description: 'Brand name.', examples: ['Adidas'] }),
    Score: z
      .int()
      .nullable()
      .meta({
        description:
          'Store Framework - Deprecated\r\nLegacy CMS Portal - Value used to set the priority on the search result page.\r\n',
        examples: [10],
      })
      .exactOptional(),
    SiteTitle: z
      .string()
      .meta({ description: 'Meta Title for the Brand page.', examples: ['Adidas'] })
      .exactOptional(),
    Text: z
      .string()
      .meta({
        description:
          'Meta Description for the Brand page. A brief description of the brand, displayed by search engines. Since search engines can only display less than 150 characters, we recommend not exceeding this character limit when creating the description.',
        examples: ['Adidas'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type BrandCreateUpdate = z.infer<typeof BrandCreateUpdateSchema>

export const BrandGetSchema = z
  .object({
    id: z.int().meta({ description: "Brand's unique numerical identifier." }),
    imageUrl: z.string().nullable().meta({ description: "URL of the brand's image." }),
    isActive: z
      .boolean()
      .meta({ description: 'Defines if the brand is active (`true`) or not (`false`).' }),
    metaTagDescription: z
      .string()
      .meta({
        description:
          'Meta Description for the Brand page. A brief description of the brand, displayed by search engines. Since search engines can only display less than 150 characters, we recommend not exceeding this character limit when creating the description.',
      }),
    name: z.string().meta({ description: 'Brand name.' }),
    title: z.string().meta({ description: 'Meta Title for the Brand page.' }),
  })
  .meta({ description: 'Object containing Brand information.' })

export type BrandGet = z.infer<typeof BrandGetSchema>

export const CategorySchema = z
  .object({
    ActiveStoreFrontLink: z
      .boolean()
      .meta({
        description:
          'Defines if the Category has an active link on the website (`true`) or not (`false`).',
      }),
    AdWordsRemarketingCode: z
      .string()
      .meta({
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      }),
    Description: z.string().meta({ description: 'Describes details about the category.' }),
    FatherCategoryId: z
      .int()
      .nullable()
      .meta({
        description: 'ID of the father category, apply in case of category and subcategory.',
      }),
    GlobalCategoryId: z.int().meta({ description: 'Google Global Category ID.' }),
    HasChildren: z
      .boolean()
      .meta({
        description: 'Defines if the category has child categories (`true`) or not (`false`).',
      }),
    Id: z.int().meta({ description: 'Category ID.' }),
    IsActive: z
      .boolean()
      .meta({ description: 'Shows if the category is active (`true`) or not (`false`).' }),
    Keywords: z.string().meta({ description: 'Substitutes words for the category.' }),
    LinkId: z.string().nullable().meta({ description: 'Text Link.' }),
    LomadeeCampaignCode: z
      .string()
      .meta({
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      }),
    Name: z.string().meta({ description: 'Category name.' }),
    Score: z.int().nullable().meta({ description: 'Score for search ordination.' }),
    ShowBrandFilter: z
      .boolean()
      .meta({ description: 'Defines if the category has brand filter (`true`) or not (`false`).' }),
    ShowInStoreFront: z
      .boolean()
      .meta({
        description:
          'Defines if the category is shown on side and upper menu (`true`) or not (`false`).',
      }),
    StockKeepingUnitSelectionMode: z
      .string()
      .meta({ description: 'Defines how the SKU will be exhibited.' }),
    Title: z.string().meta({ description: 'Category page title.' }),
  })
  .meta({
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
  })

export type Category = z.infer<typeof CategorySchema>

export const CategorySpecificationSchema = z
  .array(
    z
      .object({
        CategoryId: z
          .int()
          .meta({ description: 'Category ID.', examples: [1] })
          .exactOptional(),
        FieldId: z
          .int()
          .meta({ description: 'Specification ID.', examples: [1] })
          .exactOptional(),
        IsActive: z
          .boolean()
          .meta({ description: 'Defines if the specification is active.', examples: [true] })
          .exactOptional(),
        IsStockKeepingUnit: z
          .boolean()
          .meta({ description: 'Defines if it is an SKU specification.', examples: [true] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ description: 'Specification name.', examples: ['Composition'] })
          .exactOptional(),
      })
      .meta({ description: 'Object containing Specification information.' }),
  )
  .meta({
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
  })

export type CategorySpecification = z.infer<typeof CategorySpecificationSchema>

export const CreateCategoryRequestSchema = z
  .object({
    ActiveStoreFrontLink: z
      .boolean()
      .meta({
        description: 'If true, the Category link becomes active in store.',
        examples: [true],
      }),
    AdWordsRemarketingCode: z
      .string()
      .nullable()
      .meta({
        description: 'This is a legacy field. Do not take this information into consideration.',
        examples: ['Sale'],
        deprecated: true,
      }),
    Description: z
      .string()
      .meta({
        description: 'Text used in meta description tag for Category page.',
        examples: [
          'Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.',
        ],
      }),
    FatherCategoryId: z
      .int()
      .nullable()
      .meta({
        description: 'ID of the parent category, apply in case of category and subcategory.',
        examples: [2],
      }),
    GlobalCategoryId: z.int().meta({ description: 'Google Global Category ID.', examples: [222] }),
    Id: z
      .int()
      .meta({
        description:
          'Category unique identifier. If not informed, it will be automatically generated by VTEX.',
        examples: [1],
      })
      .exactOptional(),
    IsActive: z
      .boolean()
      .meta({
        description: 'If true, the Category page becomes available in store.',
        examples: [true],
      }),
    Keywords: z
      .string()
      .meta({
        description: 'Substitute words for the Category.',
        examples: ['Kitchen, Laundry, Appliances'],
      }),
    LomadeeCampaignCode: z
      .string()
      .nullable()
      .meta({
        description: 'This is a legacy field. Do not take this information into consideration.',
        examples: ['Sale'],
        deprecated: true,
      }),
    Name: z.string().meta({ description: 'Category name.', examples: ['Home Appliances'] }),
    Score: z
      .int()
      .nullable()
      .meta({ description: 'Score for search sorting order.', examples: [3] }),
    ShowBrandFilter: z
      .boolean()
      .meta({
        description: 'If true, the Category page displays a Brand filter.',
        examples: [true],
      }),
    ShowInStoreFront: z
      .boolean()
      .meta({
        description: 'If true, the Category is shown in the top and side menu.',
        examples: [true],
      }),
    StockKeepingUnitSelectionMode: z
      .string()
      .meta({ description: 'Defines how the SKU will be exhibited', examples: ['SPECIFICATION'] }),
    Title: z
      .string()
      .meta({
        description: 'Text used in title tag for Category page.',
        examples: ['Home Appliances'],
      }),
  })
  .meta({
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
  })

export type CreateCategoryRequest = z.infer<typeof CreateCategoryRequestSchema>

export const CreateSellerRequestSchema = z.object({
  ArchiveId: z.int().meta({ description: 'Seller archive ID.', examples: [1] }),
  CNPJ: z.string().meta({ description: 'Company registration number.', examples: ['12035072751'] }),
  CSCIdentification: z
    .string()
    .meta({ description: 'CSC identification.', examples: ['pedrostore'] }),
  CatalogSystemEndpoint: z
    .string()
    .meta({
      description:
        "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
      examples: ['http://pedrostore.vtexcommercestable.com.br/api/catalog_system/'],
    }),
  CategoryCommissionPercentage: z
    .string()
    .meta({
      description:
        'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
      examples: ['[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]'],
    })
    .exactOptional(),
  DeliveryPolicy: z
    .string()
    .meta({
      description:
        'Text describing the delivery policy previously agreed between the marketplace and the seller.',
      examples: ['Delivery policy text'],
    }),
  Description: z
    .string()
    .meta({
      description:
        'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
      examples: ['Brief description'],
    }),
  Email: z
    .string()
    .meta({
      description: 'Email of the admin responsible for the seller.',
      examples: ['breno@breno.com'],
    }),
  ExchangeReturnPolicy: z
    .string()
    .meta({
      description:
        'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
      examples: ['Exchange return policy text'],
    }),
  FreightCommissionPercentage: z
    .number()
    .meta({
      description:
        'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
      examples: [0],
    }),
  FulfillmentEndpoint: z
    .string()
    .meta({
      description:
        "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
      examples: [
        'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
      ],
    }),
  FulfillmentSellerId: z
    .int()
    .meta({
      description:
        'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
      examples: [1],
    }),
  IsActive: z
    .boolean()
    .meta({ description: 'If the selle is active (`true`) or not (`false`).', examples: [true] }),
  IsBetterScope: z
    .boolean()
    .meta({
      description:
        'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
      examples: [false],
    }),
  MerchantName: z
    .string()
    .meta({
      description:
        'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-payment--6k5JidhYRUxileNolY2VLx) article to know more.',
      examples: ['pedrostore'],
    })
    .exactOptional(),
  Name: z
    .string()
    .meta({
      description:
        "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
      examples: ['My pedrostore'],
    }),
  Password: z.string().meta({ description: 'Seller password.', examples: ['passoword'] }),
  ProductCommissionPercentage: z
    .number()
    .meta({
      description:
        'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
      examples: [0],
    }),
  SecutityPrivacyPolicy: z
    .string()
    .meta({
      description:
        'Text describing the security policy previously agreed between the marketplace and the seller.',
      examples: ['Secutity privacy policy text'],
    }),
  SellerId: z
    .string()
    .meta({
      description:
        "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
      examples: ['pedrostore'],
    }),
  SellerType: z.int().meta({ description: 'Seller type.', examples: [1] }),
  TrustPolicy: z
    .string()
    .meta({
      description:
        "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
      examples: ['Default'],
    })
    .exactOptional(),
  UrlLogo: z.string().meta({ description: 'Seller URL logo.', examples: ['/myseller'] }),
  UseHybridPaymentOptions: z
    .boolean()
    .meta({
      description:
        'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
      examples: [false],
    }),
  UserName: z.string().meta({ description: 'Seller username.', examples: ['myseller'] }),
})

export type CreateSellerRequest = z.infer<typeof CreateSellerRequestSchema>

export const DimensionSchema = z
  .object({
    cubicweight: z.number().meta({ description: 'SKU Cubic Weight.' }),
    height: z.number().meta({ description: 'SKU Height.' }),
    length: z.number().meta({ description: 'SKU Length.' }),
    weight: z.number().meta({ description: 'SKU Weight.' }),
    width: z.number().meta({ description: 'SKU Width.' }),
  })
  .meta({
    description: 'Object containing the SKU dimensions to be used on the shipping calculation.',
    examples: [{ cubicweight: 81.6833, height: 65, length: 58, weight: 10000, width: 130 }],
  })

export type Dimension = z.infer<typeof DimensionSchema>

export const GetCategoryTreeChildSchema = z
  .object({
    MetaTagDescription: z
      .string()
      .meta({
        description: 'Category page Meta tag description.',
        examples: ['New and used dolls for sale.'],
      }),
    Title: z.string().meta({ description: 'Category page title.', examples: ['Dolls'] }),
    children: z
      .array(z.any())
      .meta({ description: "Array with information about the category's children." }),
    hasChildren: z
      .boolean()
      .meta({
        description: 'If the category has a category child (`true`) or not (`false`).',
        examples: [true],
      }),
    id: z.int32().meta({ description: 'Category ID.', examples: [1] }),
    name: z.string().meta({ description: 'Category name.', examples: ['Dolls'] }),
    url: z
      .string()
      .meta({
        description: 'Category URL.',
        examples: ['https://lojadobreno.vtexcommercestable.com.br/dolls'],
      }),
  })
  .meta({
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
  })

export type GetCategoryTreeChild = z.infer<typeof GetCategoryTreeChildSchema>

export const GetCategoryTreeSchema = z
  .object({
    MetaTagDescription: z
      .string()
      .meta({
        description: 'Category page Meta tag description.',
        examples: ['New and used toys for sale.'],
      }),
    Title: z.string().meta({ description: 'Category page title.', examples: ['Toys'] }),
    children: z
      .array(GetCategoryTreeChildSchema)
      .meta({ description: "Array with information about the category's children." }),
    hasChildren: z
      .boolean()
      .meta({
        description: 'If the category has a category child (`true`) or not (`false`).',
        examples: [true],
      }),
    id: z.int32().meta({ description: 'Category ID.', examples: [1] }),
    name: z.string().meta({ description: 'Category name.', examples: ['Toys'] }),
    url: z
      .string()
      .meta({
        description: 'Category URL.',
        examples: ['https://lojadobreno.vtexcommercestable.com.br/toys'],
      }),
  })
  .meta({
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
  })

export type GetCategoryTree = z.infer<typeof GetCategoryTreeSchema>

export const ImageSchema = z
  .object({
    FileId: z.int32().meta({ description: 'SKU image ID.' }),
    ImageName: z.string().nullable().meta({ description: 'Image label.' }),
    ImageUrl: z.string().meta({ description: 'Image URL.' }),
  })
  .meta({
    description: 'Object containing SKU images details.',
    examples: [
      {
        FileId: 168952,
        ImageName: '',
        ImageUrl: 'http://ambienteqa.vteximg.com.br/arquivos/ids/168952/7508800GG.jpg',
      },
    ],
  })

export type Image = z.infer<typeof ImageSchema>

export const ProductSpecificationSchema = z
  .object({
    FieldId: z.int32().meta({ description: 'Specification ID.' }),
    FieldName: z.string().meta({ description: 'Specification Name.' }),
    FieldValueIds: z
      .array(z.int32().meta({ description: 'Specification Value ID.' }))
      .meta({ description: 'Array with related Specification Values IDs.' }),
    FieldValues: z
      .array(z.string())
      .meta({ description: 'Array with related Specification Values.' }),
  })
  .meta({
    examples: [
      {
        FieldId: 7,
        FieldName: 'Faixa Etária',
        FieldValueIds: [58, 56, 55, 52],
        FieldValues: ['5 a 6 anos', '7 a 8 anos', '9 a 10 anos', 'Acima de 10 anos'],
      },
    ],
  })

export type ProductSpecification = z.infer<typeof ProductSpecificationSchema>

export const RealDimensionSchema = z
  .object({
    realCubicWeight: z.number().meta({ description: 'Real SKU Cubic Weight.' }),
    realHeight: z.number().meta({ description: 'Real SKU Height.' }),
    realLength: z.number().meta({ description: 'Real SKU Length.' }),
    realWeight: z.number().meta({ description: 'Real SKU Weight.' }),
    realWidth: z.number().meta({ description: 'Real SKU Width.' }),
  })
  .meta({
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
  })

export type RealDimension = z.infer<typeof RealDimensionSchema>

export const SkuSellerSchema = z
  .object({
    FreightCommissionPercentage: z
      .number()
      .meta({ description: 'Registered value for Seller Freight Commission.' }),
    IsActive: z.boolean().meta({ description: 'Defines if the SKU is active.' }),
    ProductCommissionPercentage: z
      .number()
      .meta({ description: 'Registered value for Seller Product Commission.' }),
    SellerId: z
      .string()
      .meta({
        description:
          'SKU Seller ID. This is the ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
      }),
    SellerStockKeepingUnitId: z.string().meta({ description: 'SKU ID for the SKU Seller.' }),
    StockKeepingUnitId: z.int32().meta({ description: 'SKU ID.' }),
  })
  .meta({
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
  })

export type SkuSeller = z.infer<typeof SkuSellerSchema>

export const SkuSpecificationSchema = z
  .object({
    FieldId: z.int32().meta({ description: 'Specification ID.' }),
    FieldName: z.string().meta({ description: 'Specification Name.' }),
    FieldValueIds: z
      .array(z.int32().meta({ description: 'Specification Value ID.' }))
      .meta({ description: 'Array with related Specification Values IDs.' }),
    FieldValues: z
      .array(z.string())
      .meta({ description: 'Array with related Specification Values.' }),
  })
  .meta({
    description: 'Object containing related SKU Specifications.',
    examples: [{ FieldId: 102, FieldName: 'Cor', FieldValueIds: [266], FieldValues: ['Padrão'] }],
  })

export type SkuSpecification = z.infer<typeof SkuSpecificationSchema>

export const GetSKUAltIDSchema = z
  .object({
    AlternateIdValues: z
      .array(z.string().meta({ description: 'Alternative SKU ID.' }))
      .meta({ description: 'Array with values of alternative SKU IDs.' }),
    AlternateIds: AlternateIdsSchema,
    Attachments: z
      .array(AttachmentSchema)
      .meta({ description: 'Array with Attachments ID that are related to the SKU.' }),
    BrandId: z.string().meta({ description: 'Brand ID.' }),
    BrandName: z.string().meta({ description: 'Brand Name.' }),
    CSCIdentification: z.string().nullable().meta({ description: 'SKU Seller Identification.' }),
    Categories: z
      .array(z.string().meta({ description: 'Category ID.' }))
      .meta({ description: 'Categories of the related product.' }),
    CategoriesFullPath: z
      .array(z.string().meta({ description: 'Path composed by Category IDs separated by `/`.' }))
      .meta({ description: 'Path of Categories of the related product.' })
      .exactOptional(),
    Collections: z
      .array(z.string().meta({ description: 'Collection ID.' }))
      .meta({ description: 'Array with Collections IDs that are related to the Product.' }),
    CommercialConditionId: z.int32().meta({ description: 'SKU Commercial Condition ID.' }),
    ComplementName: z.string().meta({ description: 'Product Complement Name.' }).exactOptional(),
    DetailUrl: z.string().meta({ description: 'Product slug.' }),
    Dimension: DimensionSchema,
    EstimatedDateArrival: z
      .string()
      .nullable()
      .meta({
        description:
          'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
      }),
    Id: z.int32().meta({ description: 'SKU ID.' }),
    ImageUrl: z.string().meta({ description: 'SKU image URL.' }),
    Images: z.array(ImageSchema).meta({ description: 'Array of objects with SKU image details.' }),
    InformationSource: z.string().nullable().meta({ description: 'Information Source.' }),
    IsActive: z.boolean().meta({ description: 'Defines if the SKU is active or not.' }),
    IsDirectCategoryActive: z
      .boolean()
      .meta({ description: 'Indicates if the direct Product Category is active or not.' })
      .exactOptional(),
    IsGiftCardRecharge: z
      .boolean()
      .meta({
        description:
          'Defines if the purchase of the SKU will generate reward value for the customer.',
      }),
    IsInventoried: z.boolean().meta({ deprecated: true }),
    IsKit: z.boolean().meta({ description: 'Defines if the SKU is part of a bundle.' }),
    IsProductActive: z
      .boolean()
      .meta({ description: 'Defines if the product is active or not.' })
      .exactOptional(),
    IsTransported: z.boolean().meta({ deprecated: true }),
    KeyWords: z
      .string()
      .nullable()
      .meta({ description: 'Keywords related to the product.' })
      .exactOptional(),
    KitItems: z
      .array(z.string().meta({ description: 'SKU ID of each bundle component.' }))
      .meta({ description: 'Array with SKU IDs of bundle components.' }),
    ManufacturerCode: z.string().meta({ description: 'Product Supplier ID.' }),
    MeasurementUnit: z.string().meta({ description: 'Measurement unit.' }),
    ModalType: z
      .string()
      .nullable()
      .meta({
        description:
          'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
      }),
    NameComplete: z.string().meta({ description: 'Product Name and SKU Name combined.' }),
    PositionsInClusters: z
      .record(z.string(), z.int().meta({ description: 'Product Cluster ID.' }))
      .meta({
        description:
          'Product Clusters position in each Cluster. Structure: "{Product Cluster ID}": {Position}.\n\n`{Product Cluster ID}` is a string, while `{Position}` is an integer.',
      })
      .exactOptional(),
    ProductCategories: z
      .record(z.string(), z.string().meta({ description: 'Category ID.' }))
      .meta({
        description:
          'Object containing product categories. Structure: "{CategoryID}": "{CategoryName}". Both the key and the value are strings.',
      }),
    ProductCategoryIds: z
      .string()
      .meta({ description: 'Category path composed by category IDs separated by `/`.' }),
    ProductClusterHighlights: z
      .record(z.string(), z.string().meta({ description: 'Product Cluster ID.' }))
      .meta({
        description:
          'Product Clusters Highlights. Structure: "{Product Cluster ID}": "{Product Cluster Name}". Both the key and the value are strings.',
      })
      .exactOptional(),
    ProductClusterNames: z
      .record(z.string(), z.string().meta({ description: 'Product Cluster ID.' }))
      .meta({
        description:
          'Product Clusters Names. Structure: "{Product Cluster ID}": "{Product Cluster Name}". Both the key and the value are strings.',
      })
      .exactOptional(),
    ProductClustersIds: z
      .string()
      .meta({ description: 'Product Cluster IDs separated by comma (`,`).' }),
    ProductDescription: z.string().meta({ description: 'Product Description. HTML is allowed.' }),
    ProductFinalScore: z.int().meta({ description: 'Product Final Score.' }).exactOptional(),
    ProductGlobalCategoryId: z
      .int()
      .nullable()
      .meta({ description: 'Product Global Category ID.' }),
    ProductId: z.int32().meta({ description: 'Product ID.' }),
    ProductIsVisible: z
      .boolean()
      .meta({ description: 'Defines if the product is visible or not.' })
      .exactOptional(),
    ProductName: z.string().meta({ description: 'Product Name.' }),
    ProductRefId: z.string().meta({ description: 'Product Reference ID.' }).exactOptional(),
    ProductSpecifications: z
      .array(ProductSpecificationSchema)
      .meta({ description: 'Array with related Product Specifications.' }),
    RealDimension: RealDimensionSchema,
    ReleaseDate: z
      .string()
      .nullable()
      .meta({ description: 'Release date of the product.' })
      .exactOptional(),
    RewardValue: z.number().meta({ description: 'Reward value related to the SKU.' }),
    SalesChannels: z
      .array(z.int32().meta({ description: 'Trade policy ID.' }))
      .meta({ description: 'Array of trade policy IDs.' }),
    Services: z
      .array(z.string().meta({ description: 'Service IDs of each service related to the SKU.' }))
      .meta({ description: 'Array with Service IDs that are related to the SKU.' }),
    ShowIfNotAvailable: z
      .boolean()
      .meta({ description: 'Defines if the product will be shown if it is not available.' })
      .exactOptional(),
    SkuName: z.string().meta({ description: 'SKU Name.' }),
    SkuSellers: z.array(SkuSellerSchema).meta({ description: 'Array with related Sellers data.' }),
    SkuSpecifications: z
      .array(SkuSpecificationSchema)
      .meta({ description: 'Array with related SKU Specifications.' }),
    TaxCode: z.string().meta({ description: 'SKU Tax Code.' }).exactOptional(),
    UnitMultiplier: z
      .number()
      .meta({
        description:
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
      }),
  })
  .meta({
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
  })

export type GetSKUAltID = z.infer<typeof GetSKUAltIDSchema>

export const GetSKUandContextSchema = z
  .object({
    AlternateIdValues: z
      .array(z.string())
      .meta({ description: 'Array with values of alternative SKU IDs.' }),
    AlternateIds: AlternateIdsSchema,
    Attachments: z
      .array(AttachmentSchema)
      .meta({ description: 'Array with Attachments ID that are related to the SKU.' }),
    BrandId: z.string().meta({ description: 'Product Brand ID.' }),
    BrandName: z.string().meta({ description: 'Product Brand Name.' }),
    CSCIdentification: z.string().nullable().meta({ description: 'SKU Seller identification.' }),
    Categories: z
      .array(z.string().meta({ description: 'Category ID.' }))
      .meta({ description: 'Array with Categories from the related Product.' }),
    Collections: z
      .array(z.string().meta({ description: 'Collection ID.' }))
      .meta({ description: 'Array with Collections ID that are related to the Product.' }),
    CommercialConditionId: z.int32().meta({ description: 'SKU Commercial Condition ID.' }),
    ComplementName: z.string().meta({ description: 'Product Complement Name.' }).exactOptional(),
    DetailUrl: z.string().meta({ description: 'Product URL.' }),
    Dimension: DimensionSchema,
    EstimatedDateArrival: z
      .string()
      .nullable()
      .meta({
        description:
          'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
      }),
    Id: z.int32().meta({ description: 'SKU ID.' }),
    ImageUrl: z.string().meta({ description: 'SKU image URL.' }),
    Images: z.array(ImageSchema).meta({ description: 'Array with SKU images.' }),
    InformationSource: z.string().nullable().meta({ description: 'Information Source.' }),
    IsActive: z.boolean().meta({ description: 'Defines if the SKU is active or not.' }),
    IsGiftCardRecharge: z
      .boolean()
      .meta({ description: 'Defines if the purchase will generate a reward.' }),
    IsInventoried: z.boolean().nullable().meta({ deprecated: true }),
    IsKit: z.boolean().meta({ description: 'Defines if the SKU is part of a bundle.' }),
    IsProductActive: z
      .boolean()
      .meta({ description: 'Defines if the product is active or not.' })
      .exactOptional(),
    IsTransported: z.boolean().nullable().meta({ deprecated: true }),
    KeyWords: z
      .string()
      .nullable()
      .meta({ description: 'Keywords related to the product.' })
      .exactOptional(),
    KitItems: z
      .array(z.string().meta({ description: 'SKU ID.' }))
      .meta({ description: 'Array with SKU IDs of bundle components.' }),
    ManufacturerCode: z.string().meta({ description: 'Product Supplier ID.' }),
    MeasurementUnit: z.string().meta({ description: 'SKU Measurement Unit.' }),
    ModalType: z.string().nullable().meta({ description: 'Modal Type.' }),
    NameComplete: z.string().meta({ description: 'Product Name and SKU Name concatenated.' }),
    ProductCategories: z
      .record(z.string(), z.string().meta({ description: 'Category ID.' }))
      .meta({
        description:
          'Object containing product categories. Structure: "{CategoryID}": "{CategoryName}".',
      }),
    ProductCategoryIds: z.string().meta({ description: 'Category Hierarchy with Category IDs.' }),
    ProductClustersIds: z.string().meta({ description: 'Product Clusters IDs.' }),
    ProductDescription: z.string().meta({ description: 'Product Description. HTML is allowed.' }),
    ProductFinalScore: z.int().meta({ description: 'Product Final Score.' }).exactOptional(),
    ProductGlobalCategoryId: z.int().nullable().meta({ description: 'Global Category ID.' }),
    ProductId: z.int32().meta({ description: 'ID of the related Product.' }),
    ProductIsVisible: z
      .boolean()
      .meta({ description: 'Defines if the product is visible or not.' })
      .exactOptional(),
    ProductName: z.string().meta({ description: 'Product Name.' }),
    ProductRefId: z
      .string()
      .meta({ description: 'Reference ID of the related Product.' })
      .exactOptional(),
    ProductSpecifications: z
      .array(ProductSpecificationSchema)
      .meta({ description: 'Array with related Product Specifications.' }),
    RealDimension: RealDimensionSchema,
    ReleaseDate: z
      .string()
      .nullable()
      .meta({ description: 'Release date of the product.' })
      .exactOptional(),
    RewardValue: z.number().meta({ description: 'Reward value related to the SKU.' }),
    SalesChannels: z
      .array(z.int32())
      .meta({
        description: 'Array with the ID of all the Sales Channels that are related to the product.',
      }),
    Services: z
      .array(z.string().meta({ description: 'Service ID.' }))
      .meta({ description: 'Array with Service IDs that are related to the SKU.' }),
    ShowIfNotAvailable: z
      .boolean()
      .meta({ description: 'Defines if the product will be shown if it is not available.' })
      .exactOptional(),
    SkuName: z.string().meta({ description: 'SKU Name.' }),
    SkuSellers: z.array(SkuSellerSchema).meta({ description: 'Array with SKU Sellers data.' }),
    SkuSpecifications: z
      .array(SkuSpecificationSchema)
      .meta({ description: 'Array with related SKU Specifications.' }),
    TaxCode: z.string().meta({ description: 'SKU Tax Code.' }).exactOptional(),
    UnitMultiplier: z
      .number()
      .meta({
        description:
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
      }),
  })
  .meta({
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
  })

export type GetSKUandContext = z.infer<typeof GetSKUandContextSchema>

export const GetSpecFieldValueSchema = z
  .object({
    FieldValueId: z.int32().meta({ description: 'Specification Field Value ID.' }),
    IsActive: z
      .boolean()
      .meta({
        description: 'Defines if the Specification Field is active (`true`) or inactive (`false`).',
      }),
    Position: z.int32().meta({ description: 'Specification Field Value Position.' }),
    Value: z.string().meta({ description: 'Specification Field Value.' }),
  })
  .meta({ examples: [{ FieldValueId: 52, IsActive: true, Position: 1, Value: '0 a 6 meses' }] })

export type GetSpecFieldValue = z.infer<typeof GetSpecFieldValueSchema>

export const GetorUpdateProductSpecificationSchema = z
  .object({
    Id: z
      .int32()
      .meta({ description: 'ID of the Specification.', examples: [7] })
      .exactOptional(),
    Name: z
      .string()
      .meta({ description: 'Name of the Specification.', examples: ['Fabric'] })
      .exactOptional(),
    Value: z
      .array(z.string().meta({ description: 'Specification value.', examples: ['Cotton'] }))
      .meta({ description: 'Array with Specification values.' }),
  })
  .meta({ examples: [{ Id: 30, Name: 'Material', Value: ['Iron', 'Plastic'] }] })

export type GetorUpdateProductSpecification = z.infer<typeof GetorUpdateProductSpecificationSchema>

export const SKUFileSchema = z
  .file()
  .meta({ description: 'The image file has a size limit of 3200 x 3200 pixels.' })

export type SKUFile = z.infer<typeof SKUFileSchema>

export const SKUFileURLSchema = z.object({
  IsMain: z
    .boolean()
    .meta({ description: 'Defines if the Image is the main image of the SKU.', examples: [true] })
    .exactOptional(),
  Label: z
    .string()
    .meta({ description: 'SKU image label.', examples: ['Main'] })
    .exactOptional(),
  Name: z.string().meta({ description: 'SKU image name.', examples: ['Nike-Red-Janoski-1'] }),
  Text: z
    .string()
    .nullable()
    .meta({ description: 'General text of the image.', examples: ['Nike-Red-Janoski'] })
    .exactOptional(),
  Url: z
    .string()
    .meta({
      description:
        "External Image's URL.  The URL must start with the protocol identifier (`http://` or `https://`) and end with the file extension (`.jpg`, `.png` or `.gif`).",
      examples: ['https://m.media-amazon.com/images/I/610G2-sJx5L._AC_UX695_.jpg'],
    }),
})

export type SKUFileURL = z.infer<typeof SKUFileURLSchema>

export const SKUServiceSchema = z
  .object({
    Id: z
      .int()
      .meta({ description: 'SKU Service ID.', examples: [1] })
      .exactOptional(),
    IsActive: z
      .boolean()
      .meta({ description: 'Defines if the SKU Service is active or not.', examples: [true] })
      .exactOptional(),
    Name: z
      .string()
      .meta({ description: 'SKU Service Name. Maximum of 50 characters.', examples: ['Engraving'] })
      .exactOptional(),
    SkuId: z
      .int()
      .meta({ description: 'SKU ID.', examples: [1] })
      .exactOptional(),
    SkuServiceTypeId: z
      .int()
      .meta({ description: 'SKU Service Type ID.', examples: [1] })
      .exactOptional(),
    SkuServiceValueId: z
      .int()
      .meta({ description: 'SKU Service Value ID.', examples: [1] })
      .exactOptional(),
    Text: z
      .string()
      .meta({
        description: 'Internal description of the SKU Service. Maximum of 100 characters.',
        examples: ['Name engraving additional service.'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type SKUService = z.infer<typeof SKUServiceSchema>

export const SKUServiceTypeRequestSchema = z.object({
  IsActive: z
    .boolean()
    .default(true)
    .meta({ description: 'Defines if the SKU Service Type is active or not.' }),
  IsGiftCard: z
    .boolean()
    .meta({
      description: 'Defines if the SKU Service Type is displayed as a Gift Card.',
      examples: [false],
    }),
  IsRequired: z
    .boolean()
    .meta({ description: 'Defines if the SKU Service type is mandatory.', examples: [false] }),
  Name: z
    .string()
    .default('Test API Sku Services')
    .meta({ description: 'SKU Service Type Name. Maximum of 100 characters.' }),
  ShowOnAttachmentFront: z
    .boolean()
    .meta({ description: 'Defines if the SKU Service Type has an attachment.', examples: [false] }),
  ShowOnCartFront: z
    .boolean()
    .meta({
      description: 'Defines if the SKU Service Type is displayed on the cart screen.',
      examples: [false],
    }),
  ShowOnFileUpload: z
    .boolean()
    .meta({
      description: 'Defines if the SKU Service Type can be associated with an attachment or not.',
      examples: [false],
    }),
  ShowOnProductFront: z
    .boolean()
    .meta({ description: 'Deprecated', examples: [false], deprecated: true }),
})

export type SKUServiceTypeRequest = z.infer<typeof SKUServiceTypeRequestSchema>

export const SKUServiceTypeResponseSchema = z
  .object({
    Id: z
      .int()
      .meta({ description: 'SKU Service Type ID.', examples: [2] })
      .exactOptional(),
    IsActive: z
      .boolean()
      .meta({ description: 'Defines if the SKU Service Type is active or not.', examples: [true] })
      .exactOptional(),
    IsGiftCard: z
      .boolean()
      .default(false)
      .meta({ description: 'Defines if the SKU Service Type is displayed as a Gift Card.' })
      .exactOptional(),
    IsRequired: z
      .boolean()
      .default(false)
      .meta({ description: 'Defines if the SKU Service type is mandatory.' })
      .exactOptional(),
    Name: z
      .string()
      .meta({
        description: 'SKU Service Type Name. Maximum of 100 characters.',
        examples: ['Test API Sku Services'],
      })
      .exactOptional(),
    ShowOnAttachmentFront: z
      .boolean()
      .default(false)
      .meta({ description: 'Defines if the SKU Service Type has an attachment.' })
      .exactOptional(),
    ShowOnCartFront: z
      .boolean()
      .meta({
        description: 'Defines if the SKU Service Type is displayed on the cart screen.',
        examples: [false],
      })
      .exactOptional(),
    ShowOnFileUpload: z
      .boolean()
      .default(false)
      .meta({
        description: 'Defines if the SKU Service Type can be associated with an attachment or not.',
      })
      .exactOptional(),
    ShowOnProductFront: z
      .boolean()
      .meta({ description: 'Deprecated.', examples: [false], deprecated: true })
      .exactOptional(),
  })
  .meta({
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
  })

export type SKUServiceTypeResponse = z.infer<typeof SKUServiceTypeResponseSchema>

export const SKUServiceValueRequestSchema = z
  .object({
    Cost: z.number().meta({ description: 'SKU Service Value cost.', examples: [10.5] }),
    Name: z
      .string()
      .meta({
        description: 'SKU Service Value name. Maximum of 100 characters.',
        examples: ['Test ServiceValue API'],
      }),
    SkuServiceTypeId: z.int().meta({ description: 'SKU Service Type ID.', examples: [2] }),
    Value: z.number().meta({ description: 'SKU Service Value value.', examples: [10.5] }),
  })
  .meta({
    examples: [{ Cost: 10.5, Name: 'Test ServiceValue API', SkuServiceTypeId: 2, Value: 10.5 }],
  })

export type SKUServiceValueRequest = z.infer<typeof SKUServiceValueRequestSchema>

export const SKUServiceValueResponseSchema = z
  .object({
    Cost: z.number().meta({ description: 'SKU Service Value cost.', examples: [10.5] }),
    Id: z
      .int()
      .meta({ description: 'SKU Service Value ID.', examples: [2] })
      .exactOptional(),
    Name: z
      .string()
      .meta({
        description: 'SKU Service Value name. Maximum of 100 characters.',
        examples: ['Test ServiceValue API'],
      }),
    SkuServiceTypeId: z.int().meta({ description: 'SKU Service Type ID.', examples: [2] }),
    Value: z.number().meta({ description: 'SKU Service Value value.', examples: [10.5] }),
  })
  .meta({
    examples: [
      { Cost: 10.5, Id: 2, Name: 'Test ServiceValue API', SkuServiceTypeId: 2, Value: 10.5 },
    ],
  })

export type SKUServiceValueResponse = z.infer<typeof SKUServiceValueResponseSchema>

export const SKUSpecificationResponseSchema = z
  .object({
    FieldId: z.int().meta({ description: 'Specification ID.' }).exactOptional(),
    FieldValueId: z
      .int()
      .meta({
        description: 'Specification Value ID. Required only for `FieldTypeId` as `5`, `6` and `7`.',
      })
      .exactOptional(),
    Id: z
      .int()
      .meta({
        description:
          'ID of the association of the specification and the SKU. This ID is used to update or delete the specification.',
      })
      .exactOptional(),
    SkuId: z.int().meta({ description: 'SKU ID.' }).exactOptional(),
    Text: z
      .string()
      .meta({
        description:
          'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [{ FieldId: 193, FieldValueId: 360, Id: 1505, SkuId: 1234568387, Text: 'Size 10' }],
  })

export type SKUSpecificationResponse = z.infer<typeof SKUSpecificationResponseSchema>

export const SkuComplementSchema = z
  .array(
    z.object({
      ComplementTypeId: z
        .int()
        .meta({
          description:
            'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
        })
        .exactOptional(),
      Id: z
        .int()
        .meta({ description: 'SKU Complement’s unique numerical identifier.' })
        .exactOptional(),
      ParentSkuId: z
        .int()
        .meta({ description: 'ID of the Parent SKU, where the Complement will be inserted.' })
        .exactOptional(),
      SkuId: z
        .int()
        .meta({
          description: 'ID of the SKU which will be inserted as a Complement in the Parent SKU.',
        })
        .exactOptional(),
    }),
  )
  .meta({ examples: [[{ ComplementTypeId: 1, Id: 61, ParentSkuId: 1, SkuId: 7 }]] })

export type SkuComplement = z.infer<typeof SkuComplementSchema>

export const SkuKitSchema = z
  .object({
    Id: z
      .int()
      .meta({ description: 'SKU Kit ID, same as `StockKeepingUnitParent`.' })
      .exactOptional(),
    Quantity: z.int().meta({ description: 'Component quantity.' }).exactOptional(),
    StockKeepingUnitId: z
      .int()
      .meta({ description: 'SKU ID of the kit component.' })
      .exactOptional(),
    StockKeepingUnitParent: z.int().meta({ description: 'Parent SKU ID.' }).exactOptional(),
    UnitPrice: z.int().meta({ description: 'Component price per unit.' }).exactOptional(),
  })
  .meta({
    examples: [
      { Id: 7, Quantity: 1, StockKeepingUnitId: 1, StockKeepingUnitParent: 7, UnitPrice: 50 },
    ],
  })

export type SkuKit = z.infer<typeof SkuKitSchema>

export const SkulistbyProductIdSchema = z
  .object({
    ActivateIfPossible: z
      .boolean()
      .meta({
        description:
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
      })
      .exactOptional(),
    CommercialConditionId: z
      .int32()
      .meta({ description: 'SKU Commercial Condition ID.' })
      .exactOptional(),
    CubicWeight: z
      .number()
      .meta({
        description:
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
      })
      .exactOptional(),
    DateUpdated: z
      .string()
      .meta({ description: 'Date when the product was updated for the most recent time.' })
      .exactOptional(),
    EstimatedDateArrival: z
      .string()
      .nullable()
      .meta({
        description:
          'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
      })
      .exactOptional(),
    FlagKitItensSellApart: z
      .boolean()
      .meta({ description: 'Defines if the SKU bundle items can be sold separately.' })
      .exactOptional(),
    Height: z.number().meta({ description: 'SKU Height.' }).exactOptional(),
    Id: z.int32().meta({ description: 'SKU ID.' }).exactOptional(),
    InternalNote: z.string().nullable().meta({ description: 'Internal note.' }).exactOptional(),
    IsActive: z
      .boolean()
      .meta({ description: 'Defines if the SKU is active or not.' })
      .exactOptional(),
    IsDynamicKit: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    IsGiftCardRecharge: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Defines if the purchase of the SKU will generate reward value for the customer.',
      })
      .exactOptional(),
    IsInventoried: z.boolean().nullable().meta({ deprecated: true }).exactOptional(),
    IsKit: z
      .boolean()
      .meta({
        description:
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
      })
      .exactOptional(),
    IsPersisted: z
      .boolean()
      .meta({ description: 'Defines if the SKU is persisted.' })
      .exactOptional(),
    IsRemoved: z
      .boolean()
      .meta({ description: 'Defines if the SKU is removed.', deprecated: true })
      .exactOptional(),
    IsTransported: z.boolean().nullable().meta({ deprecated: true }).exactOptional(),
    Length: z.number().meta({ description: 'SKU Length.' }).exactOptional(),
    ManufacturerCode: z.string().meta({ description: 'Product Supplier ID.' }).exactOptional(),
    MeasurementUnit: z.string().meta({ description: 'Measurement unit.' }).exactOptional(),
    ModalId: z.int32().meta({ description: 'Delivery Method (Modal Type) ID.' }).exactOptional(),
    ModalType: z
      .string()
      .nullable()
      .meta({
        description:
          'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
      })
      .exactOptional(),
    Name: z.string().meta({ description: 'SKU Name.' }).exactOptional(),
    Position: z.int32().meta({ description: 'SKU Position.' }).exactOptional(),
    ProductId: z.int32().meta({ description: 'Product ID.' }).exactOptional(),
    RealHeight: z.number().nullable().meta({ description: 'Real SKU Height.' }).exactOptional(),
    RealLength: z.number().nullable().meta({ description: 'Real SKU Length.' }).exactOptional(),
    RealWeightKg: z
      .number()
      .nullable()
      .meta({
        description:
          'Real Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
      })
      .exactOptional(),
    RealWidth: z.number().nullable().meta({ description: 'Real SKU Width.' }).exactOptional(),
    RefId: z.string().meta({ description: 'Product Reference ID.' }).exactOptional(),
    ReferenceStockKeepingUnitId: z
      .string()
      .nullable()
      .meta({ description: 'SKU Reference ID.' })
      .exactOptional(),
    RewardValue: z
      .number()
      .nullable()
      .meta({ description: 'Reward value related to the SKU.' })
      .exactOptional(),
    UnitMultiplier: z
      .number()
      .meta({
        description:
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
      })
      .exactOptional(),
    WeightKg: z
      .number()
      .nullable()
      .meta({
        description:
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
      })
      .exactOptional(),
    Width: z.number().meta({ description: 'SKU Width.' }).exactOptional(),
    isKitOptimized: z
      .boolean()
      .meta({ description: 'Defines if the SKU is a Optimized bundle.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type SkulistbyProductId = z.infer<typeof SkulistbyProductIdSchema>

export const SpecificationGroupInsertRequestSchema = z
  .object({
    CategoryId: z.int32().meta({ description: 'Category ID.' }),
    Name: z.string().meta({ description: 'Specification Group Name.' }),
  })
  .meta({ examples: [{ CategoryId: 1, Name: 'GroupName1' }] })

export type SpecificationGroupInsertRequest = z.infer<typeof SpecificationGroupInsertRequestSchema>

export const SpecificationsGroupSchema = z
  .object({
    CategoryId: z.int().nullable().meta({ description: 'Category ID.' }),
    Id: z.int32().meta({ description: 'Specification Group ID.' }),
    Name: z.string().meta({ description: 'Specification Group Name.' }),
    Position: z.int32().nullable().meta({ description: 'Specification Group Position.' }),
  })
  .meta({ examples: [{ CategoryId: 1, Id: 4, Name: 'Sizes', Position: 1 }] })

export type SpecificationsGroup = z.infer<typeof SpecificationsGroupSchema>

export const SpecificationsInsertFieldRequestSchema = z
  .object({
    CategoryId: z.int().nullable().meta({ description: 'Category ID.' }),
    DefaultValue: z.string().nullable().meta({ description: 'Specification Field default Value.' }),
    Description: z.string().nullable().meta({ description: 'Specification Field Description.' }),
    FieldGroupId: z.int32().meta({ description: 'Specification Field Group ID.' }),
    FieldGroupName: z.string().meta({ description: 'Specification Field Group Name.' }),
    FieldId: z.int().nullable().meta({ description: 'Specification Field ID.' }),
    FieldTypeId: z.int32().meta({ description: 'Specification Field Type ID.' }),
    FieldValueId: z.int().nullable().meta({ description: 'Specification Field Value ID.' }),
    IsActive: z
      .boolean()
      .meta({
        description: 'Defines if the Specification Field is active. The default value is `true`.',
      }),
    IsFilter: z
      .boolean()
      .meta({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
      }),
    IsOnProductDetails: z
      .boolean()
      .meta({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
      }),
    IsRequired: z
      .boolean()
      .meta({
        description: 'Makes the Specification Field mandatory (`true`) or optional (`false`).',
      }),
    IsSideMenuLinkActive: z
      .boolean()
      .meta({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
      }),
    IsStockKeepingUnit: z
      .boolean()
      .meta({
        description:
          'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
      }),
    IsTopMenuLinkActive: z
      .boolean()
      .meta({
        description:
          "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
      }),
    IsWizard: z.boolean().meta({ description: 'Deprecated field.', deprecated: true }),
    Name: z.string().meta({ description: 'Specification Field ID.' }),
    Position: z.int32().meta({ description: 'Specification Field Position.' }),
  })
  .meta({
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
  })

export type SpecificationsInsertFieldRequest = z.infer<
  typeof SpecificationsInsertFieldRequestSchema
>

export const SpecificationsInsertFieldUpdateRequestSchema = z.object({
  CategoryId: z.int().nullable().meta({ description: 'Category ID.' }),
  DefaultValue: z.string().nullable().meta({ description: 'Specification Field default Value.' }),
  Description: z.string().nullable().meta({ description: 'Specification Field Description.' }),
  FieldGroupId: z.int32().meta({ description: 'Specification Field Group ID.' }),
  FieldGroupName: z.string().meta({ description: 'Specification Field Group Name.' }),
  FieldId: z.int().nullable().meta({ description: 'Specification Field ID.' }),
  FieldTypeId: z.int32().meta({ description: 'Specification Field Type ID.' }),
  FieldValueId: z
    .int()
    .nullable()
    .meta({ description: 'Specification Field Value ID.' })
    .exactOptional(),
  IsActive: z
    .boolean()
    .meta({
      description: 'Enables(`true`) or disables (`false`) the Specification Field.',
      examples: [true],
    }),
  IsFilter: z
    .boolean()
    .meta({
      description:
        'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
    }),
  IsOnProductDetails: z
    .boolean()
    .meta({
      description:
        'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
    }),
  IsRequired: z
    .boolean()
    .meta({
      description: 'Makes the Specification Field mandatory (`true`) or optional (`false`).',
    }),
  IsSideMenuLinkActive: z
    .boolean()
    .meta({
      description:
        'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
      examples: [false],
    }),
  IsStockKeepingUnit: z
    .boolean()
    .meta({
      description:
        'If `true`, it will be added as a SKU specification field. If `false`, it will be added as a product specification field.',
    }),
  IsTopMenuLinkActive: z
    .boolean()
    .meta({
      description:
        "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
    }),
  IsWizard: z.boolean().meta({ description: 'Deprecated field.', deprecated: true }),
  Name: z.string().meta({ description: 'Specification Field ID.' }),
  Position: z.int32().meta({ description: 'Specification Field Position.' }),
})

export type SpecificationsInsertFieldUpdateRequest = z.infer<
  typeof SpecificationsInsertFieldUpdateRequestSchema
>

export const SpecificationsInsertFieldValueRequestSchema = z
  .object({
    FieldId: z.int32().meta({ description: 'Specification Field ID.' }),
    IsActive: z
      .boolean()
      .meta({
        description:
          'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
      }),
    Name: z.string().meta({ description: 'Specification Field Value Name.' }),
    Position: z.int32().meta({ description: 'Specification Field Value Position.' }),
    Text: z.string().meta({ description: 'Specification Field Value Description.' }),
  })
  .meta({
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
  })

export type SpecificationsInsertFieldValueRequest = z.infer<
  typeof SpecificationsInsertFieldValueRequestSchema
>

export const SpecificationsUpdateFieldValueRequestSchema = z
  .object({
    FieldId: z.int().nullable().meta({ description: 'Specification Field ID.' }),
    IsActive: z
      .boolean()
      .meta({
        description:
          'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
      }),
    Name: z.string().meta({ description: 'Specification Field Value Name.' }),
    Position: z.int32().meta({ description: 'Specification Field Position.' }),
    Text: z.string().nullable().meta({ description: 'Specification Field Value Description.' }),
  })
  .meta({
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
  })

export type SpecificationsUpdateFieldValueRequest = z.infer<
  typeof SpecificationsUpdateFieldValueRequestSchema
>

export const SupplierRequestSchema = z.object({
  CellPhone: z.string().meta({ description: 'Supplier Cellphone.', examples: ['4444444444'] }),
  Cnpj: z.string().meta({ description: 'Corporate legal ID.', examples: ['33304981001272'] }),
  CorporateName: z
    .string()
    .meta({ description: 'Supplier Corporate Name.', examples: ['TopStore'] }),
  CorportePhone: z
    .string()
    .meta({ description: 'Supplier Corporate Phone.', examples: ['5555555555'] }),
  Email: z.string().meta({ description: 'Supplier email.', examples: ['email@email.com'] }),
  IsActive: z
    .boolean()
    .meta({
      description: 'Defines if the Supplier is active (`true`) or not (`false`).',
      examples: [false],
    }),
  Name: z.string().meta({ description: 'Supplier Name.', examples: ['Supplier'] }),
  Phone: z.string().meta({ description: 'Supplier Phone.', examples: ['3333333333'] }),
  StateInscription: z.string().meta({ description: 'State Inscription.', examples: ['123456'] }),
})

export type SupplierRequest = z.infer<typeof SupplierRequestSchema>

export const SupplierResponseSchema = z.object({
  CellPhone: z
    .string()
    .meta({ description: 'Supplier Cellphone.', examples: ['4444444444'] })
    .exactOptional(),
  Cnpj: z
    .string()
    .meta({ description: 'Corporate legal ID.', examples: ['33304981001272'] })
    .exactOptional(),
  CorporateName: z
    .string()
    .meta({ description: 'Supplier Corporate Name.', examples: ['TopStore'] })
    .exactOptional(),
  CorportePhone: z
    .string()
    .meta({ description: 'Supplier Corporate Phone.', examples: ['5555555555'] })
    .exactOptional(),
  Email: z
    .string()
    .meta({ description: 'Supplier email.', examples: ['email@email.com'] })
    .exactOptional(),
  Id: z
    .int()
    .meta({ description: 'Supplier unique identifier code.', examples: [123] })
    .exactOptional(),
  IsActive: z
    .boolean()
    .meta({
      description: 'Defines if the Supplier is active (`true`) or not (`false`).',
      examples: [false],
    })
    .exactOptional(),
  Name: z
    .string()
    .meta({ description: 'Supplier Name.', examples: ['Supplier'] })
    .exactOptional(),
  Phone: z
    .string()
    .meta({ description: 'Supplier Phone.', examples: ['3333333333'] })
    .exactOptional(),
  StateInscription: z
    .string()
    .meta({ description: 'State Inscription.', examples: ['123456'] })
    .exactOptional(),
})

export type SupplierResponse = z.infer<typeof SupplierResponseSchema>

export const UpdateSellerRequestSchema = z.object({
  ArchiveId: z.int().meta({ description: 'Seller archive ID.', examples: [1] }),
  CNPJ: z.string().meta({ description: 'Company registration number.', examples: ['12035072751'] }),
  CSCIdentification: z
    .string()
    .meta({ description: 'CSC identification.', examples: ['pedrostore'] }),
  CatalogSystemEndpoint: z
    .string()
    .meta({
      description:
        "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
      examples: ['http://pedrostore.vtexcommercestable.com.br/api/catalog_system/'],
    }),
  CategoryCommissionPercentage: z
    .string()
    .meta({
      description:
        'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
      examples: ['[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]'],
    })
    .exactOptional(),
  DeliveryPolicy: z
    .string()
    .meta({
      description:
        'Text describing the delivery policy previously agreed between the marketplace and the seller.',
      examples: ['Delivery policy text'],
    }),
  Description: z
    .string()
    .meta({
      description:
        'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
      examples: ['Brief description'],
    }),
  Email: z
    .string()
    .meta({
      description: 'Email of the admin responsible for the seller.',
      examples: ['breno@breno.com'],
    }),
  ExchangeReturnPolicy: z
    .string()
    .meta({
      description:
        'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
      examples: ['Exchange return policy text'],
    }),
  FreightCommissionPercentage: z
    .number()
    .meta({
      description:
        'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
      examples: [0],
    }),
  FulfillmentEndpoint: z
    .string()
    .meta({
      description:
        "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
      examples: [
        'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
      ],
    }),
  FulfillmentSellerId: z
    .int()
    .meta({
      description:
        'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
      examples: [1],
    }),
  IsActive: z
    .boolean()
    .meta({ description: 'If the selle is active (`true`) or not (`false`).', examples: [true] }),
  IsBetterScope: z
    .boolean()
    .meta({
      description:
        'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
      examples: [false],
    }),
  MerchantName: z
    .string()
    .meta({
      description:
        'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-payment--6k5JidhYRUxileNolY2VLx) article to know more.',
      examples: ['pedrostore'],
    })
    .exactOptional(),
  Name: z
    .string()
    .meta({
      description:
        "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
      examples: ['My pedrostore'],
    }),
  Password: z.string().meta({ description: 'Seller password.', examples: ['passoword'] }),
  ProductCommissionPercentage: z
    .number()
    .meta({
      description:
        'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
      examples: [0],
    }),
  SecutityPrivacyPolicy: z
    .string()
    .meta({
      description:
        'Text describing the security policy previously agreed between the marketplace and the seller.',
      examples: ['Secutity privacy policy text'],
    }),
  SellerId: z
    .string()
    .meta({
      description:
        'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
      examples: ['pedrostore'],
    }),
  SellerType: z.int().meta({ description: 'Seller type.', examples: [1] }),
  TrustPolicy: z
    .string()
    .meta({
      description:
        "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
      examples: ['Default'],
    })
    .exactOptional(),
  UrlLogo: z.string().meta({ description: 'Seller URL logo.', examples: ['/myseller'] }),
  UseHybridPaymentOptions: z
    .boolean()
    .meta({
      description:
        'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
      examples: [false],
    }),
  UserName: z.string().meta({ description: 'Seller username.', examples: ['myseller'] }),
})

export type UpdateSellerRequest = z.infer<typeof UpdateSellerRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiAddonPvtGiftlistGetListIdHandler = defineHandler({
  param: z.object({
    listId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .object({
      IsPublic: z
        .boolean()
        .meta({ description: 'Defines if the gift list is public.', examples: [true] })
        .exactOptional(),
      address: z
        .string()
        .nullable()
        .meta({ description: 'Address of the gift list.', examples: ['Botafogo'] })
        .exactOptional(),
      dateCreated: z
        .string()
        .meta({
          description: 'Date when the gift list was created.',
          examples: ['2013-10-31T19:03:00'],
        })
        .exactOptional(),
      eventCity: z
        .string()
        .meta({
          description: 'City of the event associated with the Gift List.',
          examples: ['Rio de Janeiro'],
        })
        .exactOptional(),
      eventDate: z
        .string()
        .meta({
          description: 'Date of the event associated with the Gift List.',
          examples: ['2014-07-20T00:00:00'],
        })
        .exactOptional(),
      eventLocation: z
        .string()
        .meta({
          description: 'Location of the event associated with the Gift List.',
          examples: ['Botafogo'],
        })
        .exactOptional(),
      eventState: z
        .string()
        .meta({
          description: 'State of the event associated with the Gift List.',
          examples: ['RJ'],
        })
        .exactOptional(),
      fileId: z
        .int()
        .nullable()
        .meta({ description: 'File ID.', examples: [155233] })
        .exactOptional(),
      fileUrl: z
        .string()
        .nullable()
        .meta({
          description: 'File URL.',
          examples: ['/arquivos/ids/155233-800-800/gl-0_635266293044683588.jpg'],
        })
        .exactOptional(),
      giftCardId: z
        .int()
        .meta({ description: 'Gift Card ID.', examples: [2] })
        .exactOptional(),
      giftCardRechargeSkuId: z
        .int()
        .nullable()
        .meta({ description: 'ID of the SKU that recharges the gift card.', examples: [1] })
        .exactOptional(),
      giftListId: z
        .int()
        .meta({ description: 'Gift List ID.', examples: [1] })
        .exactOptional(),
      giftListMembers: z
        .array(
          z
            .object({
              clientId: z.string().nullable().meta({ description: 'Client ID.' }).exactOptional(),
              giftListId: z.int().meta({ description: 'Gift List ID.' }).exactOptional(),
              giftListMemberId: z
                .int()
                .meta({ description: 'Gift List member ID.' })
                .exactOptional(),
              isActive: z
                .boolean()
                .meta({ description: 'Defines if the Gift List user is active or not.' })
                .exactOptional(),
              isAdmin: z
                .boolean()
                .meta({
                  description:
                    'Defines if the Gift List member is an administrator of the Gift List or not.',
                })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'Name of the Gift List member.' })
                .exactOptional(),
              surname: z
                .string()
                .meta({ description: 'Surname of the Gift List member.' })
                .exactOptional(),
              text1: z
                .string()
                .nullable()
                .meta({ description: 'Complementary text.' })
                .exactOptional(),
              text2: z
                .string()
                .nullable()
                .meta({ description: 'Complementary text.' })
                .exactOptional(),
              title: z
                .string()
                .nullable()
                .meta({ description: 'Title of the Gift List member.' })
                .exactOptional(),
              userId: z.string().meta({ description: 'User ID.' }).exactOptional(),
            })
            .meta({
              description: 'Object with information about each gift list member.',
              examples: [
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
        )
        .meta({ description: 'Array of members of the gift list.' })
        .exactOptional(),
      giftListSkuIds: z
        .array(z.string().meta({ description: 'SKU ID.' }))
        .meta({ description: 'Array with the IDs of SKUs that are part of the gift list.' })
        .exactOptional(),
      giftListTypeId: z
        .int()
        .meta({ description: 'Gift List Type ID.', examples: [1] })
        .exactOptional(),
      giftListTypeName: z
        .string()
        .meta({ description: 'Gift List Type name.', examples: ['Wedding list'] })
        .exactOptional(),
      isActive: z
        .boolean()
        .meta({ description: 'Defines if the gift list is active.', examples: [true] })
        .exactOptional(),
      isAddressOk: z
        .boolean()
        .meta({ description: 'Validates the address of the gift list.', examples: [false] })
        .exactOptional(),
      memberNames: z
        .string()
        .meta({
          description: 'Name of the members of the gift list.',
          examples: ['Rafael Villa-Verde'],
        })
        .exactOptional(),
      message: z
        .string()
        .meta({
          description: 'Gift List message.',
          examples: ['This is a gift list for my wedding.'],
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Gift List name.', examples: ['My list'] })
        .exactOptional(),
      profileSystemUserAddressName: z
        .string()
        .meta({ description: "Name of the user's address.", examples: ['CASA'] })
        .exactOptional(),
      profileSystemUserId: z
        .string()
        .meta({
          description: 'User ID on Profile System.',
          examples: ['a6e7d995-e884-409d-911f-36b25c40169a'],
        })
        .exactOptional(),
      shipsToOwner: z
        .boolean()
        .meta({
          description:
            'Defines if items purchased from the gift list will be shipped to the owner of the gift list.',
          examples: [false],
        })
        .exactOptional(),
      telemarketingId: z
        .int()
        .nullable()
        .meta({ description: 'Telemarketing ID.', examples: [1] })
        .exactOptional(),
      telemarketingObservation: z
        .string()
        .meta({ description: 'Telemarketing observation.', examples: [''] })
        .exactOptional(),
      urlFolder: z
        .string()
        .meta({
          description: 'Slug of the gift list that will be part of its URL.',
          examples: ['myweddinglist'],
        })
        .exactOptional(),
      userId: z
        .string()
        .meta({ description: 'User ID.', examples: ['a6e7d995-e884-409d-911f-36b25c40169a'] })
        .exactOptional(),
      version: z
        .int()
        .meta({ description: 'Version of the gift list.', examples: [1] })
        .exactOptional(),
    })
    .meta({
      description: 'Object with information about the Gift List.',
      examples: [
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
})

export const getApiAddonPvtReviewGetProductRateProductIdHandler = defineHandler({
  param: z.object({
    productId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.number().meta({ description: 'Review rate numeber.', examples: [3] }),
})

export const postApiCatalogPvtAttachmentHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: AttachmentRequestSchema,
  response: AttachmentResponseSchema,
})

export const getApiCatalogPvtAttachmentAttachmentidHandler = defineHandler({
  param: z.object({ attachmentid: z.string().meta({ examples: ['8'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: AttachmentResponseSchema,
})

export const putApiCatalogPvtAttachmentAttachmentidHandler = defineHandler({
  param: z.object({ attachmentid: z.string().meta({ examples: ['vtexcommercestable'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: AttachmentRequestSchema,
  response: AttachmentResponseSchema,
})

export const deleteApiCatalogPvtAttachmentAttachmentidHandler = defineHandler({
  param: z.object({ attachmentid: z.string().meta({ examples: ['vtexcommercestable'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getApiCatalogPvtAttachmentsHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.object({
    Data: z
      .array(AttachmentResponseSchema)
      .meta({ description: 'Array containing attachments data.' })
      .exactOptional(),
    Page: z
      .int()
      .meta({ description: 'Current page of results.', examples: [1] })
      .exactOptional(),
    Size: z
      .int()
      .meta({ description: 'Total number of results in the current page.', examples: [11] })
      .exactOptional(),
    TotalPage: z
      .int()
      .meta({ description: 'Total number of pages with results.', examples: [1] })
      .exactOptional(),
    TotalRows: z
      .int()
      .meta({ description: 'Total number of rows with results.', examples: [11] })
      .exactOptional(),
  }),
})

export const postApiCatalogPvtBrandHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: BrandCreateUpdateSchema,
  response: BrandCreateUpdateSchema,
})

export const getApiCatalogPvtBrandBrandIdHandler = defineHandler({
  param: z.object({ brandId: z.string().meta({ examples: ['123'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: BrandCreateUpdateSchema,
})

export const putApiCatalogPvtBrandBrandIdHandler = defineHandler({
  param: z.object({ brandId: z.string().meta({ examples: ['123'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: BrandCreateUpdateSchema,
  response: BrandCreateUpdateSchema,
})

export const deleteApiCatalogPvtBrandBrandIdHandler = defineHandler({
  param: z.object({ brandId: z.string().meta({ examples: ['123'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const postApiCatalogPvtCategoryHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: CreateCategoryRequestSchema,
  response: CategorySchema,
})

export const getApiCatalogPvtCategoryCategoryIdHandler = defineHandler({
  param: z.object({
    categoryId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [9289] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: CategorySchema,
})

export const putApiCatalogPvtCategoryCategoryIdHandler = defineHandler({
  param: z.object({
    categoryId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [9289] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    ActiveStoreFrontLink: z
      .boolean()
      .meta({
        description: 'If true, the Category link becomes active in store.',
        examples: [true],
      }),
    AdWordsRemarketingCode: z
      .string()
      .meta({
        description: 'This is a legacy field. Do not take this information into consideration.',
        examples: ['Sale'],
        deprecated: true,
      }),
    Description: z
      .string()
      .meta({
        description: 'Text used in meta description tag for Category page.',
        examples: [
          'Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.',
        ],
      }),
    FatherCategoryId: z
      .int()
      .nullable()
      .meta({
        description: 'ID of the parent category, apply in case of category and subcategory.',
        examples: [2],
      }),
    GlobalCategoryId: z.int().meta({ description: 'Google Global Category ID.', examples: [222] }),
    IsActive: z
      .boolean()
      .meta({
        description: 'If true, the Category page becomes available in store.',
        examples: [true],
      }),
    Keywords: z
      .string()
      .meta({
        description: 'Substitute words for the Category.',
        examples: ['Kitchen, Laundry, Appliances'],
      }),
    LomadeeCampaignCode: z
      .string()
      .meta({
        description: 'This is a legacy field. Do not take this information into consideration.',
        examples: ['Sale'],
        deprecated: true,
      }),
    Name: z.string().meta({ description: 'Category name.', examples: ['Home Appliances'] }),
    Score: z.int().meta({ description: 'Score for search sorting order.', examples: [3] }),
    ShowBrandFilter: z
      .boolean()
      .meta({
        description: 'If true, the Category page displays a Brand filter.',
        examples: [true],
      }),
    ShowInStoreFront: z
      .boolean()
      .meta({
        description: 'If true, the Category is shown in the top and side menu.',
        examples: [true],
      }),
    StockKeepingUnitSelectionMode: z
      .string()
      .meta({ description: 'Defines how the SKU will be exhibited', examples: ['SPECIFICATION'] }),
    Title: z
      .string()
      .meta({
        description: 'Text used in title tag for Category page.',
        examples: ['Home Appliances'],
      }),
  }),
  response: CategorySchema,
})

export const postApiCatalogPvtCollectionHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    DateFrom: z
      .string()
      .meta({
        description: 'Initial value date for the Collection.',
        examples: ['2017-09-27T10:47:00'],
      }),
    DateTo: z
      .string()
      .meta({
        description: 'Final value date for the Collection.',
        examples: ['2017-09-27T10:47:00'],
      }),
    Highlight: z
      .boolean()
      .meta({ description: 'Defines if the Collection is highlighted or not.', examples: [false] }),
    Name: z.string().meta({ description: 'Collection Name.', examples: ['Test'] }),
    Searchable: z
      .boolean()
      .meta({ description: 'Defines if the Collection is searchable or not.', examples: [true] }),
  }),
  response: z.object({
    DateFrom: z
      .string()
      .meta({
        description: 'Initial value date for the Collection.',
        examples: ['2017-09-27T10:47:00'],
      })
      .exactOptional(),
    DateTo: z
      .string()
      .meta({
        description: 'Final value date for the Collection.',
        examples: ['2017-09-27T10:47:00'],
      })
      .exactOptional(),
    Description: z
      .string()
      .nullable()
      .meta({ description: 'Collection description.', examples: ['Winter outfits.'] })
      .exactOptional(),
    Highlight: z
      .boolean()
      .meta({ description: 'Defines if the Collection is highlighted or not.', examples: [false] })
      .exactOptional(),
    Id: z
      .int()
      .meta({ description: 'Collection ID.', examples: [150] })
      .exactOptional(),
    Name: z
      .string()
      .meta({ description: 'Collection Name.', examples: ['Test'] })
      .exactOptional(),
    Searchable: z
      .boolean()
      .meta({ description: 'Defines if the Collection is searchable or not.', examples: [true] })
      .exactOptional(),
    TotalProducts: z
      .int()
      .meta({ description: 'Total quantity of products in the collection.', examples: [150] })
      .exactOptional(),
    Type: z
      .string()
      .meta({ description: 'Type of collection.', examples: ['Manual'] })
      .exactOptional(),
  }),
})

export const postApiCatalogPvtCollectionIndexHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z
    .looseObject({
      DateFrom: z
        .string()
        .meta({
          description:
            'Collection start date and time. If a future date and time are set, the collection will have a scheduled status.',
          examples: ['2020-11-26T15:23:00'],
        }),
      DateTo: z
        .string()
        .meta({ description: 'Collection end date and time.', examples: ['2069-11-26T15:23:00'] }),
      Description: z
        .string()
        .meta({
          description:
            "Collection's description for internal use, with the collection's details. It will not be used for search engines.",
          examples: ['HomeHalloween'],
        }),
      Highlight: z
        .boolean()
        .meta({
          description:
            'Option if you want the collection to highlight specific products using a tag.',
          examples: [false],
        }),
      Name: z
        .string()
        .meta({ description: "Collection's Name.", examples: ['Halloween costumes'] }),
      Searchable: z
        .boolean()
        .meta({
          description: 'Option making the collection searchable in the store.',
          examples: [false],
        }),
    })
    .refine((val) => ['TotalProducts', 'Type'].every((key) => key in val))
    .meta({ description: '' }),
})

export const getApiCatalogPvtCollectionInactiveHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getApiCatalogPvtCollectionStockkeepingunitImportfileexampleHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getApiCatalogPvtCollectionCollectionIdHandler = defineHandler({
  param: z.object({
    collectionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [151] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.object({
    DateFrom: z
      .string()
      .meta({
        description: 'Initial value date for the Collection.',
        examples: ['2017-09-27T10:47:00'],
      })
      .exactOptional(),
    DateTo: z
      .string()
      .meta({
        description: 'Final value date for the Collection.',
        examples: ['2017-09-27T10:47:00'],
      })
      .exactOptional(),
    Description: z
      .string()
      .nullable()
      .meta({ description: 'Collection description.', examples: ['Winter outfits.'] })
      .exactOptional(),
    Highlight: z
      .boolean()
      .meta({ description: 'Defines if the Collection is highlighted or not.', examples: [false] })
      .exactOptional(),
    Id: z
      .int()
      .meta({ description: 'Collection ID.', examples: [150] })
      .exactOptional(),
    Name: z
      .string()
      .meta({ description: 'Collection Name.', examples: ['Test'] })
      .exactOptional(),
    Searchable: z
      .boolean()
      .meta({ description: 'Defines if the Collection is searchable or not.', examples: [true] })
      .exactOptional(),
    TotalProducts: z
      .int()
      .meta({ description: 'Total quantity of products in the collection.', examples: [150] })
      .exactOptional(),
    Type: z
      .string()
      .meta({ description: 'Type of collection.', examples: ['Manual'] })
      .exactOptional(),
  }),
})

export const putApiCatalogPvtCollectionCollectionIdHandler = defineHandler({
  param: z.object({
    collectionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [151] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    DateFrom: z
      .string()
      .meta({
        description: 'Initial value date for the Collection.',
        examples: ['2017-09-27T10:47:00'],
      }),
    DateTo: z
      .string()
      .meta({
        description: 'Final value date for the Collection.',
        examples: ['2017-09-27T10:47:00'],
      }),
    Highlight: z
      .boolean()
      .meta({ description: 'Defines if the Collection is highlighted or not', examples: [false] }),
    Name: z.string().meta({ description: 'Collection Name.', examples: ['Test'] }),
    Searchable: z
      .boolean()
      .meta({ description: 'Defines if the Collection is searchable or not.', examples: [true] }),
  }),
  response: z.object({
    DateFrom: z
      .string()
      .meta({
        description: 'Initial value date for the Collection.',
        examples: ['2017-09-27T10:47:00'],
      })
      .exactOptional(),
    DateTo: z
      .string()
      .meta({
        description: 'Final value date for the Collection.',
        examples: ['2017-09-27T10:47:00'],
      })
      .exactOptional(),
    Description: z
      .string()
      .nullable()
      .meta({ description: 'Collection description.', examples: ['Winter outfits.'] })
      .exactOptional(),
    Highlight: z
      .boolean()
      .meta({ description: 'Defines if the Collection is highlighted or not.', examples: [false] })
      .exactOptional(),
    Id: z
      .int()
      .meta({ description: 'Collection ID.', examples: [150] })
      .exactOptional(),
    Name: z
      .string()
      .meta({ description: 'Collection Name.', examples: ['Test'] })
      .exactOptional(),
    Searchable: z
      .boolean()
      .meta({ description: 'Defines if the Collection is searchable or not.', examples: [true] })
      .exactOptional(),
    TotalProducts: z
      .int()
      .meta({ description: 'Total quantity of products in the collection.', examples: [150] })
      .exactOptional(),
    Type: z
      .string()
      .meta({ description: 'Type of collection.', examples: ['Manual'] })
      .exactOptional(),
  }),
})

export const deleteApiCatalogPvtCollectionCollectionIdHandler = defineHandler({
  param: z.object({
    collectionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [151] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const postApiCatalogPvtCollectionCollectionIdPositionHandler = defineHandler({
  param: z.object({
    collectionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [151] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    position: z.int().meta({ description: 'SKU position.', examples: [1] }),
    skuId: z.int().meta({ description: 'SKU ID.', examples: [1] }),
    subCollectionId: z.int().meta({ description: 'Subcollection ID.', examples: [17] }),
  }),
})

export const getApiCatalogPvtCollectionCollectionIdProductsHandler = defineHandler({
  param: z.object({
    collectionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [15] })
      .exactOptional(),
    Filter: z
      .string()
      .meta({ examples: ['Pre launch'] })
      .exactOptional(),
    Active: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    Visible: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    CategoryId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [12] })
      .exactOptional(),
    BrandId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [3] })
      .exactOptional(),
    SupplierId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    SalesChannelId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    ReleaseFrom: z
      .string()
      .meta({ examples: ['2069-11-26T15:23:00'] })
      .exactOptional(),
    ReleaseTo: z
      .string()
      .meta({ examples: ['2069-11-26T15:23:00'] })
      .exactOptional(),
    SpecificationProduct: z
      .string()
      .meta({ examples: ['M'] })
      .exactOptional(),
    SpecificationFieldId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [40] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const postApiCatalogPvtCollectionCollectionIdStockkeepingunitImportexcludeHandler =
  defineHandler({
    param: z.object({
      collectionId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] }),
    }),
    header: z.object({
      'content-type': z.string().default('multipart/form-data'),
      accept: z.string().default('application/json'),
    }),
    form: z.object({
      file: z
        .any()
        .meta({
          description:
            'XLS file with information about products to be added to a Collection. The file must be an imported template from [Import Collection file example](https://developers.vtex.com/vtex-developer-docs/reference/get-importfileexample) endpoint.',
        })
        .exactOptional(),
    }),
  })

export const postApiCatalogPvtCollectionCollectionIdStockkeepingunitImportinsertHandler =
  defineHandler({
    param: z.object({
      collectionId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] }),
    }),
    header: z.object({
      'content-type': z.string().default('multipart/form-data'),
      accept: z.string().default('application/json'),
    }),
    form: z.object({
      file: z
        .any()
        .meta({
          description:
            'XLS file with information about products to be added to a Collection. The file must be an imported template from [Import Collection file example](https://developers.vtex.com/vtex-developer-docs/reference/get-importfileexample) endpoint.',
        })
        .exactOptional(),
    }),
  })

export const getApiCatalogPvtCollectionCollectionIdSubcollectionHandler = defineHandler({
  param: z.object({
    collectionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [151] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.array(
    z.object({
      CollectionId: z.int().meta({ description: 'Collection ID.' }).exactOptional(),
      Id: z.int().meta({ description: 'Subcollection ID.' }).exactOptional(),
      Name: z.string().meta({ description: 'Subcollection Name.' }).exactOptional(),
      PreSale: z
        .boolean()
        .meta({ description: 'Defines if the collection is on PreSale.' })
        .exactOptional(),
      Release: z
        .boolean()
        .meta({ description: 'Defines if the collection is a new released one.' })
        .exactOptional(),
      Type: z
        .string()
        .meta({
          description:
            'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        })
        .exactOptional(),
    }),
  ),
})

export const postApiCatalogPvtProductHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    AdWordsRemarketingCode: z
      .string()
      .meta({
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      })
      .exactOptional(),
    BrandId: z
      .int()
      .meta({
        description:
          'ID of an existing Brand that will be associated with this product. It is mandatory to use either this field or the `BrandName` field.',
        examples: [12121219],
      })
      .exactOptional(),
    BrandName: z
      .string()
      .meta({
        description:
          'Name of the brand that will be associated with this product. It is mandatory to use either this field or the `BrandId` field. If you wish to create a new brand, that is, in case the brand does not exist yet, use this field instead of `BrandId`.',
        examples: ['Sample Brand'],
      })
      .exactOptional(),
    CategoryId: z
      .int()
      .meta({
        description:
          'ID of an existing Category that will be associated with this product. It is mandatory to use either this field or the `CategoryPath` field.',
        examples: [2000090],
      })
      .exactOptional(),
    CategoryPath: z
      .string()
      .meta({
        description:
          'Path of categories associated with this product, from the highest level of category to the lowest level, separated by `/`. It is mandatory to use either this field or the `CategoryId` field.',
        examples: ['Mens/Clothing/T-Shirts'],
      })
      .exactOptional(),
    Description: z
      .string()
      .meta({
        description: 'Product description.',
        examples: [
          "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
        ],
      })
      .exactOptional(),
    DescriptionShort: z
      .string()
      .meta({
        description:
          'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
        examples: ['The Nike Zoom Stefan Janoski is made with a premium leather.'],
      })
      .exactOptional(),
    Id: z
      .int()
      .meta({
        description:
          'Product’s unique numerical identifier. If not informed, it will be automatically generated by VTEX.',
        examples: [42],
      })
      .exactOptional(),
    IsActive: z
      .boolean()
      .meta({ description: 'Activate (`true`) or inactivate (`false`) product.', examples: [true] })
      .exactOptional(),
    IsVisible: z
      .boolean()
      .meta({
        description:
          'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
        examples: [true],
      })
      .exactOptional(),
    KeyWords: z
      .string()
      .meta({
        description:
          'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
        examples: ['Zoom,Stefan,Janoski'],
      })
      .exactOptional(),
    LinkId: z
      .string()
      .meta({
        description:
          "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
        examples: ['stefan-janoski-canvas-varsity-red'],
      })
      .exactOptional(),
    LomadeeCampaignCode: z
      .string()
      .meta({
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      })
      .exactOptional(),
    MetaTagDescription: z
      .string()
      .meta({
        description:
          'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
        examples: [
          "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
        ],
      })
      .exactOptional(),
    Name: z
      .string()
      .meta({
        description: "Product's name. Limited to 150 characters.",
        examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'],
      }),
    RefId: z
      .string()
      .meta({ description: 'Product Reference Code.', examples: ['sr_1_90'] })
      .exactOptional(),
    ReleaseDate: z
      .string()
      .meta({
        description:
          'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
        examples: ['2019-01-01T00:00:00'],
      })
      .exactOptional(),
    Score: z
      .int()
      .meta({
        description: 'Value used to set the priority on the search result page.',
        examples: [1],
      })
      .exactOptional(),
    ShowWithoutStock: z
      .boolean()
      .meta({
        description:
          'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
        examples: [true],
      })
      .exactOptional(),
    SupplierId: z.int().nullable().meta({ deprecated: true }).exactOptional(),
    TaxCode: z
      .string()
      .meta({ description: 'Product tax code, used for tax calculation.', examples: ['12345'] })
      .exactOptional(),
    Title: z
      .string()
      .meta({
        description:
          "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'],
      })
      .exactOptional(),
  }),
  response: z
    .object({
      AdWordsRemarketingCode: z
        .string()
        .meta({
          description: 'This is a legacy field. Do not take this information into consideration.',
          deprecated: true,
        })
        .exactOptional(),
      BrandId: z
        .int()
        .meta({ description: 'Brand ID associated with this product.' })
        .exactOptional(),
      CategoryId: z
        .int()
        .meta({ description: 'Category ID associated with this product.' })
        .exactOptional(),
      DepartmentId: z
        .int()
        .meta({ description: "Department ID according to the product's category." })
        .exactOptional(),
      Description: z.string().meta({ description: 'Product description.' }).exactOptional(),
      DescriptionShort: z
        .string()
        .meta({
          description:
            'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
        })
        .exactOptional(),
      Id: z.int().meta({ description: 'Product’s unique numerical identifier.' }).exactOptional(),
      IsActive: z
        .boolean()
        .meta({ description: 'Activate (`true`) or inactivate (`false`) product.' })
        .exactOptional(),
      IsVisible: z
        .boolean()
        .meta({
          description:
            'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
        })
        .exactOptional(),
      KeyWords: z
        .string()
        .meta({
          description:
            'Store Framework: Deprecated. \r\nLegacy CMS Portal:  Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
        })
        .exactOptional(),
      LinkId: z
        .string()
        .meta({
          description:
            "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
        })
        .exactOptional(),
      LomadeeCampaignCode: z
        .string()
        .meta({
          description: 'This is a legacy field. Do not take this information into consideration.',
          deprecated: true,
        })
        .exactOptional(),
      MetaTagDescription: z
        .string()
        .meta({
          description:
            "Brief description of the product for SEO. It's recommended that you don't exceed 150 characters.",
        })
        .exactOptional(),
      Name: z
        .string()
        .meta({ description: "Product's name. Limited to 150 characters." })
        .exactOptional(),
      RefId: z.string().meta({ description: 'Product Reference Code.' }).exactOptional(),
      ReleaseDate: z
        .string()
        .meta({
          description:
            'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
        })
        .exactOptional(),
      Score: z
        .int()
        .meta({ description: 'Value used to set the priority on the search result page.' })
        .exactOptional(),
      ShowWithoutStock: z
        .boolean()
        .meta({
          description:
            'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
        })
        .exactOptional(),
      SupplierId: z.int().nullable().meta({ deprecated: true }).exactOptional(),
      TaxCode: z
        .string()
        .meta({ description: 'Product tax  code, used for tax calculation.' })
        .exactOptional(),
      Title: z
        .string()
        .meta({
          description:
            "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        })
        .exactOptional(),
    })
    .meta({
      examples: [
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
})

export const getApiCatalogPvtProductProductIdHandler = defineHandler({
  param: z.object({ productId: z.string() }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .object({
      AdWordsRemarketingCode: z
        .string()
        .meta({
          description: 'This is a legacy field. Do not take this information into consideration.',
          deprecated: true,
        })
        .exactOptional(),
      BrandId: z
        .int()
        .meta({ description: 'Brand ID associated with this product.' })
        .exactOptional(),
      CategoryId: z
        .int()
        .meta({ description: 'Category ID associated with this product.' })
        .exactOptional(),
      DepartmentId: z
        .int()
        .meta({ description: "Department ID according to the product's category." })
        .exactOptional(),
      Description: z.string().meta({ description: 'Product description.' }).exactOptional(),
      DescriptionShort: z
        .string()
        .meta({
          description:
            'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
        })
        .exactOptional(),
      Id: z.int().meta({ description: 'Product’s unique numerical identifier.' }).exactOptional(),
      IsActive: z
        .boolean()
        .meta({ description: 'Activate (`true`) or inactivate (`false`) product.' })
        .exactOptional(),
      IsVisible: z
        .boolean()
        .meta({
          description:
            'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
        })
        .exactOptional(),
      KeyWords: z
        .string()
        .meta({
          description:
            'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
        })
        .exactOptional(),
      LinkId: z
        .string()
        .meta({
          description:
            "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
        })
        .exactOptional(),
      LomadeeCampaignCode: z
        .string()
        .meta({
          description: 'This is a legacy field. Do not take this information into consideration.',
          deprecated: true,
        })
        .exactOptional(),
      MetaTagDescription: z
        .string()
        .meta({
          description:
            'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
        })
        .exactOptional(),
      Name: z
        .string()
        .meta({ description: "Product's name. Limited to 150 characters." })
        .exactOptional(),
      RefId: z.string().meta({ description: 'Product Reference Code.' }).exactOptional(),
      ReleaseDate: z
        .string()
        .meta({
          description:
            'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
        })
        .exactOptional(),
      Score: z
        .int()
        .meta({
          description: 'Value used to set the priority on the search result page.',
          examples: [1],
        })
        .exactOptional(),
      ShowWithoutStock: z
        .boolean()
        .meta({
          description:
            'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
        })
        .exactOptional(),
      SupplierId: z.int().nullable().meta({ deprecated: true }).exactOptional(),
      TaxCode: z
        .string()
        .meta({ description: 'Product tax code, used for tax calculation.' })
        .exactOptional(),
      Title: z
        .string()
        .meta({
          description:
            "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        })
        .exactOptional(),
    })
    .meta({
      examples: [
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
})

export const putApiCatalogPvtProductProductIdHandler = defineHandler({
  param: z.object({
    productId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    AdWordsRemarketingCode: z
      .string()
      .meta({
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      })
      .exactOptional(),
    BrandId: z
      .int()
      .meta({ description: 'Brand ID associated with this product.', examples: [12121219] }),
    CategoryId: z
      .int()
      .meta({ description: 'Category ID associated with this product.', examples: [2000090] }),
    DepartmentId: z
      .int()
      .meta({
        description: "Department ID according to the product's category.",
        examples: [2000089],
      })
      .exactOptional(),
    Description: z
      .string()
      .meta({
        description: 'Product description.',
        examples: [
          "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
        ],
      })
      .exactOptional(),
    DescriptionShort: z
      .string()
      .meta({
        description:
          'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
        examples: ['The Nike Zoom Stefan Janoski is made with a premium leather.'],
      })
      .exactOptional(),
    IsActive: z
      .boolean()
      .meta({ description: 'Activate (`true`) or inactivate (`false`) product.', examples: [true] })
      .exactOptional(),
    IsVisible: z
      .boolean()
      .meta({
        description:
          'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
        examples: [true],
      })
      .exactOptional(),
    KeyWords: z
      .string()
      .meta({
        description:
          'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
        examples: ['Zoom,Stefan,Janoski'],
      })
      .exactOptional(),
    LinkId: z
      .string()
      .meta({
        description:
          "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
        examples: ['stefan-janoski-canvas-varsity-red'],
      })
      .exactOptional(),
    LomadeeCampaignCode: z
      .string()
      .meta({
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      })
      .exactOptional(),
    MetaTagDescription: z
      .string()
      .meta({
        description:
          'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
        examples: [
          "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
        ],
      })
      .exactOptional(),
    Name: z
      .string()
      .meta({
        description: "Product's name. Limited to 150 characters.",
        examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'],
      }),
    RefId: z
      .string()
      .meta({ description: 'Product Reference Code.', examples: ['sr_1_90'] })
      .exactOptional(),
    ReleaseDate: z
      .string()
      .meta({
        description:
          'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
        examples: ['2019-01-01T00:00:00'],
      })
      .exactOptional(),
    Score: z
      .int()
      .meta({
        description: 'Value used to set the priority on the search result page.',
        examples: [1],
      })
      .exactOptional(),
    ShowWithoutStock: z
      .boolean()
      .meta({
        description:
          'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
        examples: [true],
      })
      .exactOptional(),
    SupplierId: z.int().nullable().meta({ deprecated: true }).exactOptional(),
    TaxCode: z
      .string()
      .meta({ description: 'Product tax code, used for tax calculation.', examples: ['12345'] })
      .exactOptional(),
    Title: z
      .string()
      .meta({
        description:
          "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'],
      })
      .exactOptional(),
  }),
  response: z
    .object({
      AdWordsRemarketingCode: z
        .string()
        .meta({
          description: 'This is a legacy field. Do not take this information into consideration.',
          deprecated: true,
        })
        .exactOptional(),
      BrandId: z
        .int()
        .meta({ description: 'Brand ID associated with this product.' })
        .exactOptional(),
      CategoryId: z
        .int()
        .meta({ description: 'Category ID associated with this product.' })
        .exactOptional(),
      DepartmentId: z
        .int()
        .meta({ description: "Department ID according to the product's category." })
        .exactOptional(),
      Description: z.string().meta({ description: 'Product description.' }).exactOptional(),
      DescriptionShort: z
        .string()
        .meta({
          description:
            'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
        })
        .exactOptional(),
      Id: z.int().meta({ description: 'Product’s unique numerical identifier.' }).exactOptional(),
      IsActive: z
        .boolean()
        .meta({ description: 'Activate (`true`) or inactivate (`false`) product.' })
        .exactOptional(),
      IsVisible: z
        .boolean()
        .meta({
          description:
            'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
        })
        .exactOptional(),
      KeyWords: z
        .string()
        .meta({
          description:
            'Store Framework: Deprecated. \r\nLegacy CMS Portal:  Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
        })
        .exactOptional(),
      LinkId: z
        .string()
        .meta({
          description:
            "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
        })
        .exactOptional(),
      LomadeeCampaignCode: z
        .string()
        .meta({
          description: 'This is a legacy field. Do not take this information into consideration.',
          deprecated: true,
        })
        .exactOptional(),
      MetaTagDescription: z
        .string()
        .meta({
          description:
            "Brief description of the product for SEO. It's recommended that you don't exceed 150 characters.",
        })
        .exactOptional(),
      Name: z
        .string()
        .meta({ description: "Product's name. Limited to 150 characters." })
        .exactOptional(),
      RefId: z.string().meta({ description: 'Product Reference Code.' }).exactOptional(),
      ReleaseDate: z
        .string()
        .meta({
          description:
            'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
        })
        .exactOptional(),
      Score: z
        .int()
        .meta({ description: 'Value used to set the priority on the search result page.' })
        .exactOptional(),
      ShowWithoutStock: z
        .boolean()
        .meta({
          description:
            'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
        })
        .exactOptional(),
      SupplierId: z.int().nullable().meta({ deprecated: true }).exactOptional(),
      TaxCode: z
        .string()
        .meta({ description: 'Product tax  code, used for tax calculation.' })
        .exactOptional(),
      Title: z
        .string()
        .meta({
          description:
            "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        })
        .exactOptional(),
    })
    .meta({
      examples: [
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
})

export const getApiCatalogPvtProductProductIdSalespolicyHandler = defineHandler({
  param: z.object({
    productId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.array(
    z
      .object({
        ProductId: z
          .int()
          .meta({ description: 'Product’s unique numerical identifier.', examples: [1] })
          .exactOptional(),
        StoreId: z
          .int()
          .meta({ description: "Trade policy's unique numerical identifier.", examples: [1] })
          .exactOptional(),
      })
      .meta({ description: 'Object containing the Product ID and the Trade Policy ID.' }),
  ),
})

export const postApiCatalogPvtProductProductIdSalespolicyTradepolicyIdHandler = defineHandler({
  param: z.object({
    productId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
    tradepolicyId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const deleteApiCatalogPvtProductProductIdSalespolicyTradepolicyIdHandler = defineHandler({
  param: z.object({
    productId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
    tradepolicyId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getApiCatalogPvtProductProductIdSimilarcategoryIndexHandler = defineHandler({
  param: z.object({
    productId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .array(
      z
        .object({
          CategoryId: z
            .int()
            .meta({ description: 'Similar Category ID.', examples: [20] })
            .exactOptional(),
          ProductId: z
            .int()
            .meta({ description: 'Product ID.', examples: [1] })
            .exactOptional(),
        })
        .meta({ description: 'Object containing Product ID and Similar Category ID.' }),
    )
    .meta({ description: 'Array of objects with similar category information.' }),
})

export const postApiCatalogPvtProductProductIdSimilarcategoryCategoryIdHandler = defineHandler({
  param: z.object({
    productId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
    categoryId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .object({
      ProductId: z
        .int()
        .meta({ description: 'Product ID.', examples: [1] })
        .exactOptional(),
      StoreId: z
        .int()
        .meta({ description: 'Trade Policy ID.', examples: [1] })
        .exactOptional(),
    })
    .meta({ description: 'Object containing information related to the similar category.' }),
})

export const deleteApiCatalogPvtProductProductIdSimilarcategoryCategoryIdHandler = defineHandler({
  param: z.object({
    productId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
    categoryId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getApiCatalogPvtProductProductIdSpecificationHandler = defineHandler({
  param: z.object({
    productId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .array(
      z
        .object({
          FieldId: z.int().meta({ description: 'Specification ID.' }).exactOptional(),
          FieldValueId: z
            .int()
            .meta({ description: 'Current specification value ID.' })
            .exactOptional(),
          Id: z
            .int()
            .meta({
              description:
                'ID of the association of the specification and the product. This ID is used to update or delete the specification.',
            })
            .exactOptional(),
          ProductId: z.int().meta({ description: 'Product ID.' }).exactOptional(),
          Text: z
            .string()
            .meta({ description: 'Current specification value text.' })
            .exactOptional(),
        })
        .meta({ description: 'Object with the product specification information.' }),
    )
    .meta({
      examples: [
        [
          { FieldId: 33, FieldValueId: 135, Id: 227, ProductId: 1, Text: 'ValueA' },
          { FieldId: 34, FieldValueId: 1, Id: 228, ProductId: 1, Text: 'Giant' },
        ],
      ],
    }),
})

export const postApiCatalogPvtProductProductIdSpecificationHandler = defineHandler({
  param: z.object({
    productId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    FieldId: z.int().meta({ description: 'Specification ID.', examples: [19] }),
    FieldValueId: z
      .int()
      .meta({
        description:
          'Specification Value ID. Mandatory for `FieldTypeId` `5`, `6` and `7`. Must not be used for any other field types',
        examples: [12],
      })
      .exactOptional(),
    Text: z
      .string()
      .meta({
        description:
          'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
        examples: ['Metal'],
      })
      .exactOptional(),
  }),
  response: z
    .object({
      FieldId: z.int().meta({ description: 'Specification ID.' }).exactOptional(),
      FieldValueId: z
        .int()
        .meta({
          description:
            'Specification Value ID. Mandatory for `FieldTypeId` `5`, `6` and `7`. Must not be used for any other field types',
        })
        .exactOptional(),
      Id: z
        .int()
        .meta({
          description:
            'ID of the association of the specification and the product. This ID is used to update or delete the specification.',
        })
        .exactOptional(),
      ProductId: z.int().meta({ description: 'Product ID.' }).exactOptional(),
      Text: z
        .string()
        .meta({
          description:
            'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
        })
        .exactOptional(),
    })
    .meta({ examples: [{ FieldId: 19, FieldValueId: 1, Id: 41, Text: 'test' }] }),
})

export const deleteApiCatalogPvtProductProductIdSpecificationHandler = defineHandler({
  param: z.object({
    productId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const deleteApiCatalogPvtProductProductIdSpecificationSpecificationIdHandler = defineHandler(
  {
    param: z.object({
      productId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] }),
      specificationId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [7] }),
    }),
    header: z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
  },
)

export const putApiCatalogPvtProductProductIdSpecificationvalueHandler = defineHandler({
  param: z.object({
    productId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z
    .object({
      FieldName: z.string().meta({ description: 'Specification name.', examples: ['Material'] }),
      FieldValues: z
        .array(z.string().meta({ description: 'Specification value.', examples: ['Cotton'] }))
        .meta({
          description: 'Array of specification values.',
          examples: [['Cotton', 'Polyester']],
        }),
      GroupName: z.string().meta({ description: 'Group name.', examples: ['Composition'] }),
      RootLevelSpecification: z
        .boolean()
        .meta({ description: 'Root level specification.', examples: [true] }),
    })
    .meta({
      description: '',
      examples: [
        {
          FieldName: 'Material',
          FieldValues: ['Cotton', 'Polyester'],
          GroupName: 'Composition',
          RootLevelSpecification: true,
        },
      ],
    }),
  response: z
    .array(
      z
        .object({
          FieldId: z.int().meta({ description: 'Specification ID.' }).exactOptional(),
          FieldValueId: z
            .int()
            .meta({ description: 'Current specification value ID.' })
            .exactOptional(),
          Id: z
            .int()
            .meta({ description: 'ID of the association of the Product and the specification.' })
            .exactOptional(),
          ProductId: z.int().meta({ description: 'Product ID.' }).exactOptional(),
          Text: z
            .string()
            .meta({ description: 'Current specification value text.' })
            .exactOptional(),
        })
        .meta({ description: 'Object with information of the specification.' }),
    )
    .meta({
      description: 'Array with information of all product specifications.',
      examples: [[{ FieldId: 85, FieldValueId: 193, Id: 239, ProductId: 1, Text: 'Value123' }]],
    }),
})

export const postApiCatalogPvtSkuattachmentHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    AttachmentId: z.int().meta({ description: 'Attachment ID.', examples: [1] }),
    SkuId: z.int().meta({ description: 'Unique identifier of an SKU.', examples: [1] }),
  }),
  response: z
    .object({
      AttachmentId: z
        .int()
        .meta({ description: 'Attachment ID.', examples: [1] })
        .exactOptional(),
      Id: z
        .int()
        .meta({
          description: "Identifier of the SKU's association to the attachment.",
          examples: [31],
        })
        .exactOptional(),
      SkuId: z
        .int()
        .meta({ description: 'Unique identifier of the SKU.', examples: [7] })
        .exactOptional(),
    })
    .meta({
      description:
        'Object containing information about the association between the SKU and the attachment.',
    }),
})

export const deleteApiCatalogPvtSkuattachmentHandler = defineHandler({
  query: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    attachmentId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const deleteApiCatalogPvtSkuattachmentSkuAttachmentAssociationIdHandler = defineHandler({
  param: z.object({
    skuAttachmentAssociationId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const postApiCatalogPvtSkucomplementHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z
    .object({
      ComplementTypeId: z
        .int()
        .meta({
          description:
            'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
          examples: [1],
        }),
      ParentSkuId: z
        .int()
        .meta({
          description: 'ID of the Parent SKU, where the Complement is inserted.',
          examples: [1],
        }),
      SkuId: z
        .int()
        .meta({
          description: 'ID of the SKU which will be inserted as a Complement in the Parent SKU.',
          examples: [1],
        }),
    })
    .meta({ examples: [{ ComplementTypeId: 2, ParentSkuId: 1, SkuId: 2 }] }),
  response: SkuComplementSchema,
})

export const getApiCatalogPvtSkucomplementSkuComplementIdHandler = defineHandler({
  param: z.object({
    skuComplementId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: SkuComplementSchema,
})

export const deleteApiCatalogPvtSkucomplementSkuComplementIdHandler = defineHandler({
  param: z.object({
    skuComplementId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const postApiCatalogPvtSkuserviceHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    IsActive: z
      .boolean()
      .meta({ description: 'Defines if the SKU Service is active or not.', examples: [true] }),
    Name: z
      .string()
      .meta({
        description: 'SKU Service Name. Maximum of 50 characters.',
        examples: ['Engraving'],
      }),
    SkuId: z.int().meta({ description: 'SKU ID.', examples: [1] }),
    SkuServiceTypeId: z.int().meta({ description: 'SKU Service Type ID.', examples: [1] }),
    SkuServiceValueId: z.int().meta({ description: 'SKU Service Value ID.', examples: [1] }),
    Text: z
      .string()
      .meta({
        description: 'Internal description of the SKU Service. Maximum of 100 characters.',
        examples: ['Name engraving additional service.'],
      }),
  }),
  response: SKUServiceSchema,
})

export const getApiCatalogPvtSkuserviceSkuServiceIdHandler = defineHandler({
  param: z.object({
    skuServiceId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [5] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: SKUServiceSchema,
})

export const putApiCatalogPvtSkuserviceSkuServiceIdHandler = defineHandler({
  param: z.object({
    skuServiceId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [5] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    IsActive: z
      .boolean()
      .meta({ description: 'Defines if the SKU Service is active or not.', examples: [true] }),
    Name: z
      .string()
      .meta({
        description: 'SKU Service Name. Maximum of 50 characters.',
        examples: ['Test name'],
      }),
    SkuId: z.int().meta({ description: 'SKU ID.', examples: [1] }),
    SkuServiceTypeId: z.int().meta({ description: 'SKU Service Type ID.', examples: [2] }),
    SkuServiceValueId: z.int().meta({ description: 'SKU Service Value ID.', examples: [1] }),
    Text: z
      .string()
      .meta({
        description: 'Internal description for the SKU Service. Maximum of 100 characters.',
        examples: ['Text'],
      }),
  }),
  response: SKUServiceSchema,
})

export const deleteApiCatalogPvtSkuserviceSkuServiceIdHandler = defineHandler({
  param: z.object({
    skuServiceId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const postApiCatalogPvtSkuservicetypeHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: SKUServiceTypeRequestSchema,
  response: SKUServiceTypeResponseSchema,
})

export const getApiCatalogPvtSkuservicetypeSkuServiceTypeIdHandler = defineHandler({
  param: z.object({
    skuServiceTypeId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: SKUServiceTypeResponseSchema,
})

export const putApiCatalogPvtSkuservicetypeSkuServiceTypeIdHandler = defineHandler({
  param: z.object({
    skuServiceTypeId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: SKUServiceTypeRequestSchema,
  response: SKUServiceTypeResponseSchema,
})

export const deleteApiCatalogPvtSkuservicetypeSkuServiceTypeIdHandler = defineHandler({
  param: z.object({
    skuServiceTypeId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const postApiCatalogPvtSkuservicetypeattachmentHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    AttachmentId: z.int().meta({ description: 'Attachment ID.', examples: [1] }),
    SkuServiceTypeId: z
      .int()
      .meta({ description: 'An explanation about the purpose of this instance.', examples: [1] }),
  }),
  response: z.object({
    AttachmentId: z
      .int()
      .meta({ description: 'Attachment ID.', examples: [1] })
      .exactOptional(),
    Id: z
      .int()
      .meta({ description: 'SKU Service Type Attachment association ID.', examples: [1] })
      .exactOptional(),
    SkuServiceTypeId: z
      .int()
      .meta({ description: 'SKU Service Type ID.', examples: [1] })
      .exactOptional(),
  }),
})

export const deleteApiCatalogPvtSkuservicetypeattachmentHandler = defineHandler({
  query: z.object({
    attachmentId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    skuServiceTypeId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const deleteApiCatalogPvtSkuservicetypeattachmentSkuServiceTypeAttachmentIdHandler =
  defineHandler({
    param: z.object({
      skuServiceTypeAttachmentId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] }),
    }),
    header: z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
  })

export const postApiCatalogPvtSkuservicevalueHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: SKUServiceValueRequestSchema,
  response: SKUServiceValueResponseSchema,
})

export const getApiCatalogPvtSkuservicevalueSkuServiceValueIdHandler = defineHandler({
  param: z.object({
    skuServiceValueId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: SKUServiceValueResponseSchema,
})

export const putApiCatalogPvtSkuservicevalueSkuServiceValueIdHandler = defineHandler({
  param: z.object({
    skuServiceValueId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: SKUServiceValueRequestSchema,
  response: SKUServiceValueResponseSchema,
})

export const deleteApiCatalogPvtSkuservicevalueSkuServiceValueIdHandler = defineHandler({
  param: z.object({
    skuServiceValueId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const postApiCatalogPvtSpecificationHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    CategoryId: z
      .int()
      .meta({ description: 'Category ID associated with this specification.', examples: [1] })
      .exactOptional(),
    DefaultValue: z
      .string()
      .meta({ description: 'Specification default value.', examples: ['Cotton'] })
      .exactOptional(),
    Description: z
      .string()
      .nullable()
      .meta({ examples: ['Composition of the product.'], deprecated: true })
      .exactOptional(),
    FieldGroupId: z
      .int()
      .meta({
        description: 'ID of the group of specifications that contains the new specification.',
        examples: [22],
      }),
    FieldTypeId: z
      .int()
      .meta({
        description:
          'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        examples: [1],
      }),
    IsActive: z
      .boolean()
      .meta({
        description: 'Enable (`true`) or disable (`false`) specification.',
        examples: [true],
      })
      .exactOptional(),
    IsFilter: z
      .boolean()
      .meta({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
        examples: [false],
      })
      .exactOptional(),
    IsOnProductDetails: z
      .boolean()
      .meta({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
        examples: [true],
      })
      .exactOptional(),
    IsRequired: z
      .boolean()
      .meta({
        description: 'Makes the specification mandatory (`true`) or optional (`false`).',
        examples: [false],
      })
      .exactOptional(),
    IsSideMenuLinkActive: z
      .boolean()
      .meta({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
        examples: [false],
      })
      .exactOptional(),
    IsStockKeepingUnit: z
      .boolean()
      .meta({
        description:
          'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
        examples: [false],
      })
      .exactOptional(),
    IsTopMenuLinkActive: z
      .boolean()
      .meta({
        description:
          "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
        examples: [false],
      })
      .exactOptional(),
    IsWizard: z.boolean().nullable().meta({ deprecated: true }).exactOptional(),
    Name: z.string().meta({ description: 'Specification name.', examples: ['Material'] }),
    Position: z
      .int()
      .meta({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
        examples: [1],
      })
      .exactOptional(),
  }),
  response: z.object({
    CategoryId: z
      .int()
      .meta({ description: 'Category ID associated with this specification.' })
      .exactOptional(),
    DefaultValue: z.string().meta({ description: 'Specification default value.' }).exactOptional(),
    Description: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    FieldGroupId: z
      .int()
      .meta({
        description: 'ID of the group of specifications that contains the new specification.',
      })
      .exactOptional(),
    FieldTypeId: z
      .int()
      .meta({
        description:
          'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
      })
      .exactOptional(),
    Id: z.int().meta({ description: 'Specification ID.' }).exactOptional(),
    IsActive: z
      .boolean()
      .meta({ description: 'Enable (`true`) or disable (`false`) specification.' })
      .exactOptional(),
    IsFilter: z
      .boolean()
      .meta({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
      })
      .exactOptional(),
    IsOnProductDetails: z
      .boolean()
      .meta({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
      })
      .exactOptional(),
    IsRequired: z
      .boolean()
      .meta({ description: 'Makes the specification mandatory (`true`) or optional (`false`).' })
      .exactOptional(),
    IsSideMenuLinkActive: z
      .boolean()
      .meta({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
      })
      .exactOptional(),
    IsStockKeepingUnit: z
      .boolean()
      .meta({
        description:
          'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
      })
      .exactOptional(),
    IsTopMenuLinkActive: z
      .boolean()
      .meta({
        description:
          "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
      })
      .exactOptional(),
    IsWizard: z.boolean().nullable().meta({ deprecated: true }).exactOptional(),
    Name: z.string().meta({ description: 'Specification name.' }).exactOptional(),
    Position: z
      .int()
      .meta({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
      })
      .exactOptional(),
  }),
})

export const getApiCatalogPvtSpecificationNonstructuredHandler = defineHandler({
  query: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.array(
    z.object({
      Id: z
        .int()
        .meta({
          description: 'Non Structured Specification’s unique numerical identifier.',
          examples: [1010],
        })
        .exactOptional(),
      SkuId: z
        .int()
        .meta({ description: "SKU's unique numerical identifier.", examples: [310119072] })
        .exactOptional(),
      SpecificationName: z
        .string()
        .meta({ description: 'Name of the Non Structured Specification.', examples: ['size'] })
        .exactOptional(),
      SpecificationValue: z
        .string()
        .meta({ description: 'Value of the Non Structured Specification.', examples: ['Small'] })
        .exactOptional(),
    }),
  ),
})

export const deleteApiCatalogPvtSpecificationNonstructuredHandler = defineHandler({
  query: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getApiCatalogPvtSpecificationNonstructuredIdHandler = defineHandler({
  param: z.object({
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1010] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.array(
    z.object({
      Id: z
        .int()
        .meta({
          description: 'Non Structured Specification’s unique numerical identifier.',
          examples: [1010],
        })
        .exactOptional(),
      SkuId: z
        .int()
        .meta({ description: "SKU's unique numerical identifier.", examples: [310119072] })
        .exactOptional(),
      SpecificationName: z
        .string()
        .meta({ description: 'Name of the Non Structured Specification.', examples: ['size'] })
        .exactOptional(),
      SpecificationValue: z
        .string()
        .meta({ description: 'Value of the Non Structured Specification.', examples: ['Small'] })
        .exactOptional(),
    }),
  ),
})

export const deleteApiCatalogPvtSpecificationNonstructuredIdHandler = defineHandler({
  param: z.object({
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getApiCatalogPvtSpecificationSpecificationIdHandler = defineHandler({
  param: z.object({
    specificationId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.object({
    CategoryId: z.int().meta({ description: 'Specification Category ID.', examples: [0] }),
    DefaultValue: z
      .string()
      .nullable()
      .meta({ description: 'Specification Default Value.', examples: [''] }),
    Description: z.string().meta({ description: 'Specification Description.', examples: [''] }),
    FieldGroupId: z
      .int()
      .meta({
        description:
          'Numerical ID of the Group of Specifications that contains the new Specification.',
        examples: [0],
      }),
    FieldTypeId: z
      .int()
      .meta({
        description:
          'Field Type can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        examples: [1],
      }),
    Id: z.int().meta({ description: 'Created Specification’s ID.', examples: [32] }),
    IsActive: z
      .boolean()
      .meta({ description: 'Defines if the Specification is active or not.', examples: [false] }),
    IsFilter: z
      .boolean()
      .meta({
        description: 'Defines if the Specification can be used as a Filter.',
        examples: [false],
      }),
    IsOnProductDetails: z
      .boolean()
      .meta({
        description:
          'Defines if the Specification will be shown on the Product screen in the specification area.',
        examples: [false],
      }),
    IsRequired: z
      .boolean()
      .meta({ description: 'Defines if the Specification is required or not.', examples: [false] }),
    IsSideMenuLinkActive: z
      .boolean()
      .meta({
        description: 'Defines if the Specification is shown in the side menu.',
        examples: [false],
      }),
    IsStockKeepingUnit: z
      .boolean()
      .meta({
        description: 'Defines if the Specification is applied to a specific SKU.',
        examples: [false],
      }),
    IsTopMenuLinkActive: z
      .boolean()
      .meta({
        description: 'Defines if the Specification is shown in the main menu of the site.',
        examples: [false],
      }),
    IsWizard: z.boolean().meta({ description: 'Deprecated', examples: [false], deprecated: true }),
    Name: z.string().meta({ description: 'Specification Name.', examples: [''] }),
    Position: z
      .int()
      .meta({
        description:
          "The current Specification's position in comparison to the other Specifications.",
        examples: [0],
      }),
  }),
})

export const putApiCatalogPvtSpecificationSpecificationIdHandler = defineHandler({
  param: z.object({
    specificationId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [88] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    CategoryId: z.int().meta({ description: 'Specification Category ID.', examples: [0] }),
    DefaultValue: z
      .string()
      .meta({ description: 'Specification Default Value.', examples: ['Leather'] }),
    Description: z
      .string()
      .meta({
        description: 'Specification Description.',
        examples: ['Composition of the product.'],
      }),
    FieldGroupId: z
      .int()
      .meta({
        description:
          'Numerical ID of the Group of Specifications that contains the new Specification.',
        examples: [0],
      }),
    FieldTypeId: z
      .int()
      .meta({
        description:
          'Field Type can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        examples: [1],
      }),
    IsActive: z
      .boolean()
      .meta({ description: 'Defines if the Specification is active or not.', examples: [false] }),
    IsFilter: z
      .boolean()
      .meta({
        description: 'Defines if the Specification can be used as a Filter.',
        examples: [false],
      }),
    IsOnProductDetails: z
      .boolean()
      .meta({
        description:
          'Defines if the Specification will be  shown on the Product screen in the specification area.',
        examples: [false],
      }),
    IsRequired: z
      .boolean()
      .meta({ description: 'Defines if the Specification is required or not.', examples: [false] }),
    IsSideMenuLinkActive: z
      .boolean()
      .meta({
        description: 'Defines if the Specification is shown in the side menu.',
        examples: [false],
      }),
    IsStockKeepingUnit: z
      .boolean()
      .meta({
        description: 'Defines if the Specification is applied to a specific SKU.',
        examples: [false],
      }),
    IsTopMenuLinkActive: z
      .boolean()
      .meta({
        description: 'Defines if the Specification is shown in the main menu of the site.',
        examples: [false],
      }),
    IsWizard: z.boolean().meta({ description: 'Deprecated', examples: [false], deprecated: true }),
    Name: z.string().meta({ description: 'Specification Name.', examples: ['Material'] }),
    Position: z
      .int()
      .meta({
        description:
          "The current Specification's position in comparison to the other Specifications.",
        examples: [1],
      }),
  }),
  response: z.object({
    CategoryId: z
      .int()
      .meta({ description: 'Category ID associated with this specification.' })
      .exactOptional(),
    DefaultValue: z.string().meta({ description: 'Specification default value.' }).exactOptional(),
    Description: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    FieldGroupId: z
      .int()
      .meta({
        description: 'ID of the group of specifications that contains the new specification.',
      })
      .exactOptional(),
    FieldTypeId: z
      .int()
      .meta({
        description:
          'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
      })
      .exactOptional(),
    Id: z.int().meta({ description: 'Specification ID.' }).exactOptional(),
    IsActive: z
      .boolean()
      .meta({ description: 'Enable (`true`) or disable (`false`) specification.' })
      .exactOptional(),
    IsFilter: z
      .boolean()
      .meta({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
      })
      .exactOptional(),
    IsOnProductDetails: z
      .boolean()
      .meta({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
      })
      .exactOptional(),
    IsRequired: z
      .boolean()
      .meta({ description: 'Makes the specification mandatory (`true`) or optional (`false`).' })
      .exactOptional(),
    IsSideMenuLinkActive: z
      .boolean()
      .meta({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
      })
      .exactOptional(),
    IsStockKeepingUnit: z
      .boolean()
      .meta({
        description:
          'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
      })
      .exactOptional(),
    IsTopMenuLinkActive: z
      .boolean()
      .meta({
        description:
          "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
      })
      .exactOptional(),
    IsWizard: z.boolean().nullable().meta({ deprecated: true }).exactOptional(),
    Name: z.string().meta({ description: 'Specification name.' }).exactOptional(),
    Position: z
      .int()
      .meta({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
      })
      .exactOptional(),
  }),
})

export const postApiCatalogPvtSpecificationgroupHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: SpecificationGroupInsertRequestSchema,
  response: z.object({
    CategoryId: z.int32().meta({ description: 'Category ID.' }).exactOptional(),
    Id: z.int32().meta({ description: 'Specification Group ID.' }).exactOptional(),
    Name: z.string().meta({ description: 'Specification Group Name.' }).exactOptional(),
    Position: z
      .int32()
      .meta({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - Specification Group Position.',
      })
      .exactOptional(),
  }),
})

export const putApiCatalogPvtSpecificationgroupGroupIdHandler = defineHandler({
  param: z.object({
    groupId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    CategoryId: z
      .int()
      .meta({
        description: 'Category ID where the Specification Group is contained.',
        examples: [1],
      }),
    Id: z.int32().meta({ description: 'Specification Group ID.', examples: [24] }),
    Name: z.string().meta({ description: 'Specification Group Name.', examples: ['Sizes'] }),
    Position: z.int().meta({ description: 'Specification Group Position.', examples: [1] }),
  }),
  response: z.object({
    CategoryId: z
      .int()
      .meta({
        description: 'Category ID where the Specification Group is contained.',
        examples: [1],
      })
      .exactOptional(),
    Id: z
      .int32()
      .meta({ description: 'Specification Group ID.', examples: [24] })
      .exactOptional(),
    Name: z
      .string()
      .meta({ description: 'Specification Group Name.', examples: ['Sizes'] })
      .exactOptional(),
    Position: z
      .int()
      .meta({ description: 'Specification Group Position.', examples: [1] })
      .exactOptional(),
  }),
})

export const postApiCatalogPvtSpecificationvalueHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    FieldId: z
      .int()
      .meta({
        description: 'Specification ID associated with this specification value.',
        examples: [193],
      }),
    IsActive: z
      .boolean()
      .meta({
        description: 'Enable (`true`) or disable (`false`) specification value.',
        examples: [true],
      })
      .exactOptional(),
    Name: z.string().meta({ description: 'Specification Value name.', examples: ['Metal'] }),
    Position: z
      .int()
      .meta({
        description:
          'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
        examples: [1],
      })
      .exactOptional(),
    Text: z
      .string()
      .nullable()
      .meta({ description: 'Specification Value Text.', deprecated: true })
      .exactOptional(),
  }),
  response: z.object({
    FieldId: z
      .int()
      .meta({ description: 'Specification ID associated with this specification value.' })
      .exactOptional(),
    FieldValueId: z.int().meta({ description: 'Specification value ID.' }).exactOptional(),
    IsActive: z
      .boolean()
      .meta({ description: 'Enable (`true`) or disable (`false`) specification value.' })
      .exactOptional(),
    Name: z.string().meta({ description: 'Specification Value name.' }).exactOptional(),
    Position: z
      .int()
      .meta({
        description:
          'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
      })
      .exactOptional(),
    Text: z
      .string()
      .nullable()
      .meta({ description: 'Specification Value Text.', deprecated: true })
      .exactOptional(),
  }),
})

export const getApiCatalogPvtSpecificationvalueSpecificationValueIdHandler = defineHandler({
  param: z.object({
    specificationValueId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [143] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.object({
    FieldId: z.int().meta({ description: 'Specification Field ID.' }).exactOptional(),
    FieldValueId: z.int32().meta({ description: 'Specification Field Value ID.' }).exactOptional(),
    IsActive: z
      .boolean()
      .meta({
        description:
          'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
      })
      .exactOptional(),
    Name: z.string().meta({ description: 'Specification Field Value Name.' }).exactOptional(),
    Position: z
      .int32()
      .meta({ description: 'Specification Field Value Position.' })
      .exactOptional(),
    Text: z
      .string()
      .meta({ description: 'Specification Field Value Description.' })
      .exactOptional(),
  }),
})

export const putApiCatalogPvtSpecificationvalueSpecificationValueIdHandler = defineHandler({
  param: z.object({
    specificationValueId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    FieldId: z
      .int()
      .meta({
        description: 'Specification ID associated with this specification value.',
        examples: [193],
      }),
    IsActive: z
      .boolean()
      .meta({
        description: 'Enable (`true`) or disable (`false`) specification value.',
        examples: [true],
      })
      .exactOptional(),
    Name: z.string().meta({ description: 'Specification Value name.', examples: ['Metal'] }),
    Position: z
      .int()
      .meta({
        description:
          'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
        examples: [1],
      })
      .exactOptional(),
    Text: z
      .string()
      .nullable()
      .meta({ description: 'Specification Value Text.', deprecated: true })
      .exactOptional(),
  }),
  response: z.object({
    FieldId: z
      .int()
      .meta({ description: 'Specification ID associated with this specification value.' })
      .exactOptional(),
    FieldValueId: z.int().meta({ description: 'Specification value ID.' }).exactOptional(),
    IsActive: z
      .boolean()
      .meta({ description: 'Enable (`true`) or disable (`false`) specification value.' })
      .exactOptional(),
    Name: z.string().meta({ description: 'Specification Value name.' }).exactOptional(),
    Position: z
      .int()
      .meta({
        description:
          'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
      })
      .exactOptional(),
    Text: z
      .string()
      .nullable()
      .meta({ description: 'Specification Value Text.', deprecated: true })
      .exactOptional(),
  }),
})

export const getApiCatalogPvtStockkeepingunitHandler = defineHandler({
  query: z.object({ refId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.object({
    ActivateIfPossible: z
      .boolean()
      .meta({
        description:
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
      })
      .exactOptional(),
    CommercialConditionId: z
      .int()
      .meta({ description: 'Commercial Condition ID.' })
      .exactOptional(),
    CreationDate: z.string().meta({ description: 'SKU Creation Date.' }).exactOptional(),
    CubicWeight: z
      .number()
      .meta({
        description:
          '[Cubic Weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
      })
      .exactOptional(),
    EstimatedDateArrival: z
      .string()
      .nullable()
      .meta({
        description:
          'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
      })
      .exactOptional(),
    Height: z.number().meta({ description: 'SKU Height.' }).exactOptional(),
    Id: z.int().meta({ description: 'SKU ID.' }).exactOptional(),
    IsActive: z
      .boolean()
      .meta({ description: 'Defines if the SKU is active (`true`) or not (`false`).' })
      .exactOptional(),
    IsKit: z
      .boolean()
      .meta({ description: 'Shows if the SKU is a Kit (`true`) or not (`false`).' })
      .exactOptional(),
    KitItensSellApart: z
      .boolean()
      .meta({ description: 'Defines if Kit components can be sold apart.' })
      .exactOptional(),
    Length: z.number().meta({ description: 'SKU Length.' }).exactOptional(),
    ManufacturerCode: z.string().meta({ description: 'Manufacturer Code.' }).exactOptional(),
    MeasurementUnit: z.string().meta({ description: 'Measurement Unit.' }).exactOptional(),
    ModalType: z
      .string()
      .nullable()
      .meta({
        description:
          'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
      })
      .exactOptional(),
    Name: z.string().meta({ description: 'SKU Name.' }).exactOptional(),
    PackagedHeight: z.number().meta({ description: 'Packaged Height.' }).exactOptional(),
    PackagedLength: z.number().meta({ description: 'Packaged Length.' }).exactOptional(),
    PackagedWeightKg: z
      .number()
      .meta({
        description:
          'Packaged Weight, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
      })
      .exactOptional(),
    PackagedWidth: z.number().meta({ description: 'Packaged Width.' }).exactOptional(),
    ProductId: z.int().meta({ description: 'Product ID.' }).exactOptional(),
    RefId: z.string().meta({ description: 'SKU RefId.' }).exactOptional(),
    RewardValue: z
      .number()
      .meta({ description: 'Defines the value of the reward for clients who purchase the SKU.' })
      .exactOptional(),
    UnitMultiplier: z
      .number()
      .meta({
        description:
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
      })
      .exactOptional(),
    Videos: z.string().nullable().meta({ description: 'Video URLs.' }).exactOptional(),
    WeightKg: z
      .number()
      .meta({
        description:
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
      })
      .exactOptional(),
    Width: z.number().meta({ description: 'SKU Width.' }).exactOptional(),
  }),
})

export const postApiCatalogPvtStockkeepingunitHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    ActivateIfPossible: z
      .boolean()
      .meta({
        description:
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
        examples: [true],
      })
      .exactOptional(),
    CommercialConditionId: z
      .int()
      .meta({
        description:
          'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
        examples: [1],
      })
      .exactOptional(),
    CreationDate: z
      .string()
      .meta({
        description: "Date and time of the SKU's creation.",
        examples: ['2020-01-25T15:51:29.2614605'],
      })
      .exactOptional(),
    CubicWeight: z
      .number()
      .meta({
        description:
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
        examples: [0.1667],
      })
      .exactOptional(),
    Ean: z
      .string()
      .meta({
        description:
          'EAN code. Required only if `RefId` is not informed, but can be used alongside `RefId` as well.',
        examples: ['8949461894984'],
      })
      .exactOptional(),
    EstimatedDateArrival: z
      .string()
      .nullable()
      .meta({
        description:
          'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        examples: [null],
      })
      .exactOptional(),
    Height: z
      .number()
      .meta({ description: 'SKU real height.', examples: [1] })
      .exactOptional(),
    Id: z
      .int()
      .meta({
        description:
          'SKU unique identifier. If not informed, it will be automatically generated by VTEX.',
        examples: [1],
      })
      .exactOptional(),
    IsActive: z
      .boolean()
      .meta({
        description: 'Shows if the SKU is active (`true`) or not (`false`).',
        examples: [false],
      })
      .exactOptional(),
    IsKit: z
      .boolean()
      .meta({
        description:
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
        examples: [false],
      })
      .exactOptional(),
    KitItensSellApart: z
      .boolean()
      .meta({ description: 'Defines if Kit components can be sold apart.', examples: [false] })
      .exactOptional(),
    Length: z
      .number()
      .meta({ description: 'SKU real length.', examples: [1] })
      .exactOptional(),
    ManufacturerCode: z
      .string()
      .meta({
        description:
          'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
        examples: ['123'],
      })
      .exactOptional(),
    MeasurementUnit: z
      .string()
      .meta({
        description:
          "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
        examples: ['un'],
      })
      .exactOptional(),
    ModalType: z
      .string()
      .nullable()
      .meta({
        description:
          'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        examples: [null],
      })
      .exactOptional(),
    Name: z
      .string()
      .meta({
        description:
          'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
        examples: ['Size 10'],
      }),
    PackagedHeight: z
      .number()
      .meta({ description: 'Height used for shipping calculation.', examples: [10] }),
    PackagedLength: z
      .number()
      .meta({ description: 'Length used for shipping calculation.', examples: [10] }),
    PackagedWeightKg: z
      .int()
      .meta({
        description:
          'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        examples: [10],
      }),
    PackagedWidth: z
      .number()
      .meta({ description: 'Width used for shipping calculation.', examples: [10] }),
    ProductId: z
      .int()
      .meta({ description: 'ID of the Product associated with this SKU.', examples: [42] }),
    RefId: z
      .string()
      .meta({
        description:
          'Reference code used internally for organizational purposes. Must be unique. Required only if `Ean` is not informed, but can be used alongside `Ean` as well.',
        examples: ['B096QW8Y8Z'],
      })
      .exactOptional(),
    RewardValue: z
      .number()
      .meta({
        description:
          'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
        examples: [1],
      })
      .exactOptional(),
    UnitMultiplier: z
      .number()
      .meta({
        description:
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
        examples: [2],
      })
      .exactOptional(),
    Videos: z
      .array(z.string().meta({ description: 'URL', examples: ['https://www.youtube.com/'] }))
      .meta({ description: 'Videos URLs', examples: [['https://www.youtube.com/']] })
      .exactOptional(),
    WeightKg: z
      .number()
      .meta({
        description:
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        examples: [1],
      })
      .exactOptional(),
    Width: z
      .number()
      .meta({ description: 'SKU real width.', examples: [1] })
      .exactOptional(),
  }),
  response: z.object({
    ActivateIfPossible: z
      .boolean()
      .meta({
        description:
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
      })
      .exactOptional(),
    CommercialConditionId: z
      .int()
      .meta({
        description:
          'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
      })
      .exactOptional(),
    CreationDate: z
      .string()
      .meta({ description: "Date and time of the SKU's creation." })
      .exactOptional(),
    CubicWeight: z
      .number()
      .meta({
        description:
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
      })
      .exactOptional(),
    Ean: z
      .string()
      .meta({
        description:
          'EAN code. Required only if `RefId` is not informed, but can be used alongside `RefId` as well.',
      })
      .exactOptional(),
    EstimatedDateArrival: z
      .string()
      .nullable()
      .meta({
        description:
          'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
      })
      .exactOptional(),
    Height: z.number().meta({ description: 'SKU real height.' }).exactOptional(),
    Id: z.int().meta({ description: 'SKU unique identifier.' }).exactOptional(),
    IsActive: z
      .boolean()
      .meta({ description: 'Shows if the SKU is active (`true`) or not (`false`).' })
      .exactOptional(),
    IsKit: z
      .boolean()
      .meta({
        description:
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
      })
      .exactOptional(),
    KitItensSellApart: z
      .boolean()
      .meta({ description: 'Defines if Kit components can be sold apart.' })
      .exactOptional(),
    Length: z.number().meta({ description: 'SKU real length.' }).exactOptional(),
    ManufacturerCode: z
      .string()
      .meta({
        description:
          'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
      })
      .exactOptional(),
    MeasurementUnit: z
      .string()
      .meta({
        description:
          "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
        examples: ['un'],
      })
      .exactOptional(),
    ModalType: z
      .string()
      .nullable()
      .meta({
        description:
          'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
      })
      .exactOptional(),
    Name: z
      .string()
      .meta({
        description:
          'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
      })
      .exactOptional(),
    PackagedHeight: z
      .number()
      .meta({ description: 'Height used for shipping calculation.' })
      .exactOptional(),
    PackagedLength: z
      .number()
      .meta({ description: 'Length used for shipping calculation.' })
      .exactOptional(),
    PackagedWeightKg: z
      .int()
      .meta({
        description:
          'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
      })
      .exactOptional(),
    PackagedWidth: z
      .number()
      .meta({ description: 'Width used for shipping calculation.' })
      .exactOptional(),
    ProductId: z
      .int()
      .meta({ description: 'ID of the Product associated with this SKU.' })
      .exactOptional(),
    RefId: z
      .string()
      .meta({
        description:
          'Reference code used internally for organizational purposes. Must be unique. Required only if `Ean` is not informed, but can be used alongside `Ean` as well.',
      })
      .exactOptional(),
    RewardValue: z
      .number()
      .meta({
        description:
          'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
      })
      .exactOptional(),
    UnitMultiplier: z
      .number()
      .meta({
        description:
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
      })
      .exactOptional(),
    Videos: z
      .array(z.string().meta({ description: 'Video URL.' }))
      .meta({ description: 'Videos URLs.' })
      .exactOptional(),
    WeightKg: z
      .number()
      .meta({
        description:
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
      })
      .exactOptional(),
    Width: z.number().meta({ description: 'SKU real width.' }).exactOptional(),
  }),
})

export const putApiCatalogPvtStockkeepingunitCopySkuIdfromSkuIdtoFileIndexHandler = defineHandler({
  param: z.object({
    skuIdfrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
    skuIdto: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [2] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .array(
      z
        .object({
          ArchiveId: z
            .int()
            .meta({ description: 'Unique identifier of the image file.', examples: [155404] })
            .exactOptional(),
          Id: z
            .int()
            .meta({
              description: 'Unique identifier of the association of the Image to the SKU.',
              examples: [1],
            })
            .exactOptional(),
          IsMain: z
            .boolean()
            .meta({
              description: 'Defines if the Image is the Main Image of the SKU.',
              examples: [true],
            })
            .exactOptional(),
          Label: z
            .string()
            .nullable()
            .meta({ description: 'Image label.', examples: ['cat'] })
            .exactOptional(),
          SkuId: z
            .int()
            .meta({ description: 'Unique identifier of the SKU.', examples: [1] })
            .exactOptional(),
        })
        .meta({ description: "Object containing each SKU File's information." }),
    )
    .meta({
      description:
        "Array with objects containing information about each of the target SKU's Files.",
      examples: [
        [
          { ArchiveId: 155404, Id: 1964, IsMain: true, Label: '', SkuId: 1 },
          { ArchiveId: 155429, Id: 1965, IsMain: false, Label: '', SkuId: 1 },
        ],
      ],
    }),
})

export const deleteApiCatalogPvtStockkeepingunitDisassociateSkuIdFileSkuFileIdHandler =
  defineHandler({
    param: z.object({
      skuId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] }),
      skuFileId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [32] }),
    }),
    header: z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
  })

export const getApiCatalogPvtStockkeepingunitSkuIdHandler = defineHandler({
  param: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.object({
    ActivateIfPossible: z
      .boolean()
      .meta({
        description:
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
      })
      .exactOptional(),
    CommercialConditionId: z
      .int()
      .meta({
        description:
          'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
      })
      .exactOptional(),
    CreationDate: z
      .string()
      .meta({ description: "Date and time of the SKU's creation." })
      .exactOptional(),
    CubicWeight: z
      .number()
      .meta({
        description:
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
      })
      .exactOptional(),
    EstimatedDateArrival: z
      .string()
      .nullable()
      .meta({
        description:
          'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
      })
      .exactOptional(),
    Height: z.number().meta({ description: 'SKU real height.' }).exactOptional(),
    Id: z.int().meta({ description: 'SKU unique identifier.' }).exactOptional(),
    IsActive: z
      .boolean()
      .meta({ description: 'Shows if the SKU is active (`true`) or not (`false`).' })
      .exactOptional(),
    IsKit: z
      .boolean()
      .meta({
        description:
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
      })
      .exactOptional(),
    KitItensSellApart: z
      .boolean()
      .meta({ description: 'Defines if Kit components can be sold apart.' })
      .exactOptional(),
    Length: z.number().meta({ description: 'SKU real length.' }).exactOptional(),
    ManufacturerCode: z
      .string()
      .meta({
        description:
          'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
      })
      .exactOptional(),
    MeasurementUnit: z
      .string()
      .meta({
        description:
          "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
        examples: ['un'],
      })
      .exactOptional(),
    ModalType: z
      .string()
      .nullable()
      .meta({
        description:
          'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
      })
      .exactOptional(),
    Name: z
      .string()
      .meta({
        description:
          'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
      })
      .exactOptional(),
    PackagedHeight: z
      .number()
      .meta({ description: 'Height used for shipping calculation.' })
      .exactOptional(),
    PackagedLength: z
      .number()
      .meta({ description: 'Length used for shipping calculation.' })
      .exactOptional(),
    PackagedWeightKg: z
      .int()
      .meta({ description: 'Weight used for shipping calculation.' })
      .exactOptional(),
    PackagedWidth: z
      .number()
      .meta({ description: 'Width used for shipping calculation.' })
      .exactOptional(),
    ProductId: z
      .int()
      .meta({ description: 'ID of the Product associated with this SKU.' })
      .exactOptional(),
    RefId: z
      .string()
      .meta({
        description:
          'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
      })
      .exactOptional(),
    RewardValue: z
      .number()
      .meta({
        description:
          'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
      })
      .exactOptional(),
    UnitMultiplier: z
      .number()
      .meta({
        description:
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
      })
      .exactOptional(),
    Videos: z
      .array(z.string().meta({ description: 'Video URL.' }))
      .meta({ description: 'Videos URLs.' })
      .exactOptional(),
    WeightKg: z
      .number()
      .meta({
        description:
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
      })
      .exactOptional(),
    Width: z.number().meta({ description: 'SKU real width.' }).exactOptional(),
  }),
})

export const putApiCatalogPvtStockkeepingunitSkuIdHandler = defineHandler({
  param: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    ActivateIfPossible: z
      .boolean()
      .meta({
        description:
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
        examples: [false],
      })
      .exactOptional(),
    CommercialConditionId: z
      .int()
      .meta({
        description:
          'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
        examples: [1],
      })
      .exactOptional(),
    CreationDate: z
      .string()
      .meta({
        description: "Date and time of the SKU's creation.",
        examples: ['2020-01-25T15:51:00'],
      })
      .exactOptional(),
    CubicWeight: z
      .number()
      .meta({
        description:
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
        examples: [0.1667],
      })
      .exactOptional(),
    EstimatedDateArrival: z
      .string()
      .nullable()
      .meta({
        description:
          'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        examples: [null],
      })
      .exactOptional(),
    Height: z
      .number()
      .meta({ description: 'SKU real height.', examples: [1] })
      .exactOptional(),
    IsActive: z
      .boolean()
      .meta({
        description: 'Shows if the SKU is active (`true`) or not (`false`).',
        examples: [false],
      })
      .exactOptional(),
    IsKit: z
      .boolean()
      .meta({
        description:
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
        examples: [false],
      })
      .exactOptional(),
    KitItensSellApart: z
      .boolean()
      .meta({ description: 'Defines if Kit components can be sold apart.', examples: [false] })
      .exactOptional(),
    Length: z
      .number()
      .meta({ description: 'SKU real length.', examples: [1] })
      .exactOptional(),
    ManufacturerCode: z
      .string()
      .meta({
        description:
          'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
        examples: ['123'],
      })
      .exactOptional(),
    MeasurementUnit: z
      .string()
      .meta({
        description:
          "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
        examples: ['un'],
      })
      .exactOptional(),
    ModalType: z
      .string()
      .nullable()
      .meta({
        description:
          'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        examples: [null],
      })
      .exactOptional(),
    Name: z
      .string()
      .meta({
        description:
          'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
        examples: ['Size 10'],
      }),
    PackagedHeight: z
      .number()
      .meta({ description: 'Height used for shipping calculation.', examples: [10] }),
    PackagedLength: z
      .number()
      .meta({ description: 'Length used for shipping calculation.', examples: [10] }),
    PackagedWeightKg: z
      .int()
      .meta({
        description:
          'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        examples: [10],
      }),
    PackagedWidth: z
      .number()
      .meta({ description: 'Width used for shipping calculation.', examples: [10] }),
    ProductId: z
      .int()
      .meta({ description: 'ID of the Product associated with this SKU.', examples: [42] }),
    RefId: z
      .string()
      .meta({
        description:
          'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
        examples: ['B096QW8Y8Z'],
      })
      .exactOptional(),
    RewardValue: z
      .number()
      .meta({
        description:
          'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
        examples: [1],
      })
      .exactOptional(),
    UnitMultiplier: z
      .number()
      .meta({
        description:
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
        examples: [2],
      })
      .exactOptional(),
    Videos: z
      .array(z.string().meta({ description: 'URL', examples: ['https://www.youtube.com/'] }))
      .meta({ description: 'Videos URLs', examples: [['https://www.youtube.com/']] })
      .exactOptional(),
    WeightKg: z
      .number()
      .meta({
        description:
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        examples: [1],
      })
      .exactOptional(),
    Width: z
      .number()
      .meta({ description: 'SKU real width.', examples: [1] })
      .exactOptional(),
  }),
  response: z.object({
    ActivateIfPossible: z
      .boolean()
      .meta({
        description:
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
      })
      .exactOptional(),
    CommercialConditionId: z
      .int()
      .meta({
        description:
          'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
      })
      .exactOptional(),
    CreationDate: z
      .string()
      .meta({ description: "Date and time of the SKU's creation." })
      .exactOptional(),
    CubicWeight: z
      .number()
      .meta({
        description:
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
      })
      .exactOptional(),
    EstimatedDateArrival: z
      .string()
      .nullable()
      .meta({
        description:
          'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
      })
      .exactOptional(),
    Height: z.number().meta({ description: 'SKU real height.' }).exactOptional(),
    Id: z.int().meta({ description: 'SKU unique identifier.' }).exactOptional(),
    IsActive: z
      .boolean()
      .meta({ description: 'Shows if the SKU is active (`true`) or not (`false`).' })
      .exactOptional(),
    IsKit: z
      .boolean()
      .meta({
        description:
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
      })
      .exactOptional(),
    KitItensSellApart: z
      .boolean()
      .meta({ description: 'Defines if Kit components can be sold apart.' })
      .exactOptional(),
    Length: z.number().meta({ description: 'SKU real length.' }).exactOptional(),
    ManufacturerCode: z
      .string()
      .meta({
        description:
          'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
      })
      .exactOptional(),
    MeasurementUnit: z
      .string()
      .meta({
        description:
          "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
        examples: ['un'],
      })
      .exactOptional(),
    ModalType: z
      .string()
      .nullable()
      .meta({
        description:
          'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
      })
      .exactOptional(),
    Name: z
      .string()
      .meta({
        description:
          'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
      })
      .exactOptional(),
    PackagedHeight: z
      .number()
      .meta({ description: 'Height used for shipping calculation.' })
      .exactOptional(),
    PackagedLength: z
      .number()
      .meta({ description: 'Length used for shipping calculation.' })
      .exactOptional(),
    PackagedWeightKg: z
      .int()
      .meta({
        description:
          'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
      })
      .exactOptional(),
    PackagedWidth: z
      .number()
      .meta({ description: 'Width used for shipping calculation.' })
      .exactOptional(),
    ProductId: z
      .int()
      .meta({ description: 'ID of the Product associated with this SKU.' })
      .exactOptional(),
    RefId: z
      .string()
      .meta({
        description:
          'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
      })
      .exactOptional(),
    RewardValue: z
      .number()
      .meta({
        description:
          'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
      })
      .exactOptional(),
    UnitMultiplier: z
      .number()
      .meta({
        description:
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
      })
      .exactOptional(),
    Videos: z
      .array(z.string().meta({ description: 'Video URL.' }))
      .meta({ description: 'Videos URLs.' })
      .exactOptional(),
    WeightKg: z
      .number()
      .meta({
        description:
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
      })
      .exactOptional(),
    Width: z.number().meta({ description: 'SKU real width.' }).exactOptional(),
  }),
})

export const getApiCatalogPvtStockkeepingunitSkuIdAttachmentHandler = defineHandler({
  param: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .array(
      z
        .object({
          AttachmentId: z
            .int()
            .meta({ description: 'Attachment ID.', examples: [1] })
            .exactOptional(),
          Id: z
            .int()
            .meta({
              description: "Identifier of the SKU's association to the attachment.",
              examples: [31],
            })
            .exactOptional(),
          SkuId: z
            .int()
            .meta({ description: 'Unique identifier of the SKU.', examples: [7] })
            .exactOptional(),
        })
        .meta({
          description:
            'Object containing information about the association between the SKU and the attachment.',
        }),
    )
    .meta({
      description:
        'Array of objects with information about the association between the attachments and the SKU.',
    }),
})

export const getApiCatalogPvtStockkeepingunitSkuIdComplementHandler = defineHandler({
  param: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: SkuComplementSchema,
})

export const getApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeIdHandler = defineHandler(
  {
    param: z.object({
      skuId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] }),
      complementTypeId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] }),
    }),
    header: z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
    response: SkuComplementSchema,
  },
)

export const getApiCatalogPvtStockkeepingunitSkuIdEanHandler = defineHandler({
  param: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .array(z.string().meta({ description: 'EAN.', examples: ['1234567890123'] }))
    .meta({ description: 'Array with EANs associated with the SKU.' }),
})

export const deleteApiCatalogPvtStockkeepingunitSkuIdEanHandler = defineHandler({
  param: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const postApiCatalogPvtStockkeepingunitSkuIdEanEanHandler = defineHandler({
  param: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
    ean: z.string().meta({ examples: ['1234567'] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const deleteApiCatalogPvtStockkeepingunitSkuIdEanEanHandler = defineHandler({
  param: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
    ean: z.string().meta({ examples: ['ABC123'] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getApiCatalogPvtStockkeepingunitSkuIdFileHandler = defineHandler({
  param: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .array(
      z
        .object({
          ArchiveId: z
            .int()
            .meta({ description: 'Unique identifier of the Image.', examples: [1] })
            .exactOptional(),
          Id: z
            .int()
            .meta({
              description: 'Unique identifier of the association of the Image to the SKU.',
              examples: [1],
            })
            .exactOptional(),
          IsMain: z
            .boolean()
            .meta({
              description: 'Defines if the Image is the Main Image of the SKU.',
              examples: [true],
            })
            .exactOptional(),
          Label: z
            .string()
            .nullable()
            .meta({ description: 'Image label.', examples: ['cat'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ description: 'Image name.', examples: ['cat-picture'] })
            .exactOptional(),
          SkuId: z
            .int()
            .meta({ description: 'Unique identifier of the SKU.', examples: [1] })
            .exactOptional(),
        })
        .meta({ description: "Object containing each SKU File's information." }),
    )
    .meta({
      description: 'Array with objects containing SKU Files information.',
      examples: [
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
})

export const postApiCatalogPvtStockkeepingunitSkuIdFileHandler = defineHandler({
  param: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [123456] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: SKUFileURLSchema,
  response: z.object({
    ArchiveId: z
      .int()
      .meta({ description: 'Unique identifier of the image file.' })
      .exactOptional(),
    Id: z
      .int()
      .meta({
        description:
          'ID of the association of the SKU and the image (`SkuFileId`). This is the ID that is used to update or delete it.',
      })
      .exactOptional(),
    IsMain: z
      .boolean()
      .meta({ description: 'Set the image as the main image for the product.' })
      .exactOptional(),
    Label: z.string().meta({ description: 'Image label.' }).exactOptional(),
    SkuId: z.int().meta({ description: 'SKU ID.' }).exactOptional(),
  }),
})

export const deleteApiCatalogPvtStockkeepingunitSkuIdFileHandler = defineHandler({
  param: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const putApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdHandler = defineHandler({
  param: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [123456] }),
    skuFileId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [517] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: SKUFileURLSchema,
  response: z.object({
    ArchiveId: z
      .int()
      .meta({ description: 'Unique identifier of the image file.' })
      .exactOptional(),
    Id: z
      .int()
      .meta({
        description:
          'ID of the association of the SKU and the image (`SkuFileId`). This is the ID that is used to update or delete it.',
      })
      .exactOptional(),
    IsMain: z
      .boolean()
      .meta({ description: 'Set the image as the main image for the product.' })
      .exactOptional(),
    Label: z.string().meta({ description: 'Image label.' }).exactOptional(),
    SkuId: z.int().meta({ description: 'SKU ID.' }).exactOptional(),
  }),
})

export const deleteApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdHandler = defineHandler({
  param: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
    skuFileId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler = defineHandler({
  param: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.array(SKUSpecificationResponseSchema),
})

export const putApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler = defineHandler({
  param: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [21] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    FieldId: z
      .int()
      .meta({
        description: 'Specification unique identifier. This field cannot be updated.',
        examples: [32],
      }),
    FieldValueId: z
      .int()
      .meta({
        description:
          'Specification value unique identifier. This field can only be updated with other values of the same `FieldId`.',
        examples: [131],
      }),
    Id: z
      .int()
      .meta({
        description:
          'Specification and SKU association unique identifier. This field cannot be updated.',
        examples: [65],
      }),
    SkuId: z
      .int()
      .meta({ description: 'SKU unique identifier. This field cannot be updated.', examples: [21] })
      .exactOptional(),
    Text: z
      .string()
      .meta({
        description:
          'Specification Value Name. This field is automatically updated if the `FieldValue` is updated. Otherwise, the value cannot be modified.',
        examples: ['Red'],
      })
      .exactOptional(),
  }),
  response: z.array(SKUSpecificationResponseSchema),
})

export const postApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler = defineHandler({
  param: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1234568387] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    FieldId: z.int().meta({ description: 'Specification ID.', examples: [13] }),
    FieldValueId: z
      .int()
      .meta({
        description: 'Specification Value ID. Required only for `FieldTypeId` as `5`, `6` and `7`.',
        examples: [101],
      })
      .exactOptional(),
  }),
  response: SKUSpecificationResponseSchema,
})

export const deleteApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler = defineHandler({
  param: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const deleteApiCatalogPvtStockkeepingunitSkuIdSpecificationSpecificationIdHandler =
  defineHandler({
    param: z.object({
      skuId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] }),
      specificationId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] }),
    }),
    header: z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
  })

export const putApiCatalogPvtStockkeepingunitSkuIdSpecificationvalueHandler = defineHandler({
  param: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z
    .object({
      FieldName: z.string().meta({ description: 'Specification name.', examples: ['Material'] }),
      FieldValues: z
        .array(z.string().meta({ description: 'Specification value.', examples: ['M'] }))
        .meta({
          description:
            'Array of specification values. SKU Specifications must contain only one value.',
          examples: [['M']],
        }),
      GroupName: z.string().meta({ description: 'Group name.', examples: ['Composition'] }),
      RootLevelSpecification: z
        .boolean()
        .meta({ description: 'Root level specification.', examples: [true] }),
    })
    .meta({
      description: '',
      examples: [
        { FieldName: 'Size', FieldValues: ['M'], GroupName: 'Sizes', RootLevelSpecification: true },
      ],
    }),
  response: z
    .array(
      z
        .object({
          FieldId: z.int().meta({ description: 'Specification ID.' }).exactOptional(),
          FieldValueId: z
            .int()
            .meta({ description: 'Current specification value ID.' })
            .exactOptional(),
          Id: z
            .int()
            .meta({ description: 'ID of the association of the SKU and the specification.' })
            .exactOptional(),
          SkuId: z.int().meta({ description: 'SKU ID.' }).exactOptional(),
          Text: z
            .string()
            .meta({ description: 'Current specification value text.' })
            .exactOptional(),
        })
        .meta({ description: 'Object with information of the specification.' }),
    )
    .meta({
      description: 'Array with information of all SKU specifications.',
      examples: [[{ FieldId: 29, FieldValueId: 76, Id: 418, SkuId: 5, Text: 'M' }]],
    }),
})

export const getApiCatalogPvtStockkeepingunitkitHandler = defineHandler({
  query: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    parentSkuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: SkuKitSchema,
})

export const postApiCatalogPvtStockkeepingunitkitHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    Quantity: z.int().meta({ description: 'Component quantity.', examples: [3] }),
    StockKeepingUnitId: z.int().meta({ description: 'Component SKU ID.', examples: [31018374] }),
    StockKeepingUnitParent: z
      .int()
      .meta({ description: 'SKU ID of the SKU Kit.', examples: [31018373] }),
    UnitPrice: z.number().meta({ description: 'Component price per unit.', examples: [15.5] }),
  }),
  response: SkuKitSchema,
})

export const deleteApiCatalogPvtStockkeepingunitkitHandler = defineHandler({
  query: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    parentSkuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getApiCatalogPvtStockkeepingunitkitKitIdHandler = defineHandler({
  param: z.object({
    kitId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: SkuKitSchema,
})

export const deleteApiCatalogPvtStockkeepingunitkitKitIdHandler = defineHandler({
  param: z.object({
    kitId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const postApiCatalogPvtSubcollectionHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    CollectionId: z.int().meta({ description: 'SubCollection ID.', examples: [17] }),
    Name: z.string().meta({ description: 'SubCollection Name.', examples: ['group 1'] }),
    PreSale: z.boolean().meta({ description: 'Defines PreSale date.', examples: [false] }),
    Release: z.boolean().meta({ description: 'Defines Release date.', examples: [false] }),
    Type: z
      .string()
      .meta({
        description:
          'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        examples: ['Inclusive'],
      }),
  }),
  response: z.object({
    CollectionId: z.int().meta({ description: 'Collection ID.' }).exactOptional(),
    Id: z.int().meta({ description: 'Subcollection ID.' }).exactOptional(),
    Name: z.string().meta({ description: 'Subcollection Name.' }).exactOptional(),
    PreSale: z
      .boolean()
      .meta({ description: 'Defines if the collection is on PreSale.' })
      .exactOptional(),
    Release: z
      .boolean()
      .meta({ description: 'Defines if the collection is a new released one.' })
      .exactOptional(),
    Type: z
      .string()
      .meta({
        description:
          'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
      })
      .exactOptional(),
  }),
})

export const getApiCatalogPvtSubcollectionSubCollectionIdHandler = defineHandler({
  param: z.object({
    subCollectionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [17] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.object({
    CollectionId: z.int().meta({ description: 'Collection ID.' }).exactOptional(),
    Id: z.int().meta({ description: 'Subcollection ID.' }).exactOptional(),
    Name: z.string().meta({ description: 'Subcollection Name.' }).exactOptional(),
    PreSale: z
      .boolean()
      .meta({ description: 'Defines if the collection is on PreSale.' })
      .exactOptional(),
    Release: z
      .boolean()
      .meta({ description: 'Defines if the collection is a new released one.' })
      .exactOptional(),
    Type: z
      .string()
      .meta({
        description:
          'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
      })
      .exactOptional(),
  }),
})

export const putApiCatalogPvtSubcollectionSubCollectionIdHandler = defineHandler({
  param: z.object({
    subCollectionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [17] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    CollectionId: z.int().meta({ description: 'Collection ID.', examples: [17] }),
    Name: z.string().meta({ description: 'Subcollection Name.', examples: ['group 1'] }),
    PreSale: z.boolean().meta({ description: 'Defines PreSale date.', examples: [false] }),
    Release: z.boolean().meta({ description: 'Defines Release date.', examples: [false] }),
    Type: z
      .string()
      .meta({
        description:
          'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        examples: ['Inclusive'],
      }),
  }),
  response: z.object({
    CollectionId: z.int().meta({ description: 'Collection ID.' }).exactOptional(),
    Id: z.int().meta({ description: 'Subcollection ID.' }).exactOptional(),
    Name: z.string().meta({ description: 'Subcollection Name.' }).exactOptional(),
    PreSale: z
      .boolean()
      .meta({ description: 'Defines if the collection is on PreSale.' })
      .exactOptional(),
    Release: z
      .boolean()
      .meta({ description: 'Defines if the collection is a new released one.' })
      .exactOptional(),
    Type: z
      .string()
      .meta({
        description:
          'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
      })
      .exactOptional(),
  }),
})

export const deleteApiCatalogPvtSubcollectionSubCollectionIdHandler = defineHandler({
  param: z.object({
    subCollectionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const postApiCatalogPvtSubcollectionSubCollectionIdBrandHandler = defineHandler({
  param: z.object({
    subCollectionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    BrandId: z.int().meta({ description: 'Unique identifier of a Brand.', examples: [2000000] }),
  }),
  response: z
    .object({
      BrandId: z
        .int()
        .meta({ description: 'Unique identifier of the Brand.', examples: [2000000] })
        .exactOptional(),
      SubCollectionId: z
        .int()
        .meta({ description: 'Subcollection’s unique numerical identifier.', examples: [17] })
        .exactOptional(),
    })
    .meta({ examples: [{ BrandId: 2000000, SubCollectionId: 17 }] }),
})

export const deleteApiCatalogPvtSubcollectionSubCollectionIdBrandBrandIdHandler = defineHandler({
  param: z.object({
    subCollectionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
    brandId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const deleteApiCatalogPvtSubcollectionSubCollectionIdBrandCategoryIdHandler = defineHandler({
  param: z.object({
    subCollectionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
    categoryId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const postApiCatalogPvtSubcollectionSubCollectionIdCategoryHandler = defineHandler({
  param: z.object({
    subCollectionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    CategoryId: z.int().meta({ description: 'Unique identifier of a Category.', examples: [0] }),
  }),
  response: z
    .object({
      CategoryId: z
        .int()
        .meta({ description: 'Unique identifier of the Category.', examples: [1] })
        .exactOptional(),
      SubCollectionId: z
        .int()
        .meta({ description: 'Subcollection’s unique numerical identifier.', examples: [17] })
        .exactOptional(),
    })
    .meta({ examples: [{ CategoryId: 1, SubCollectionId: 17 }] }),
})

export const postApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitHandler = defineHandler({
  param: z.object({
    subCollectionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    SkuId: z.int().meta({ description: 'Unique identifier of an SKU.', examples: [1] }),
  }),
  response: z
    .object({
      SkuId: z
        .int()
        .meta({ description: 'Unique identifier of the SKU.', examples: [1] })
        .exactOptional(),
      SubCollectionId: z
        .int()
        .meta({ description: 'Subcollection’s unique numerical identifier.', examples: [17] })
        .exactOptional(),
    })
    .meta({ examples: [{ SkuId: 1, SubCollectionId: 17 }] }),
})

export const deleteApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitSkuIdHandler =
  defineHandler({
    param: z.object({
      subCollectionId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] }),
      skuId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] }),
    }),
    header: z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
  })

export const postApiCatalogPvtSupplierHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: SupplierRequestSchema,
  response: SupplierResponseSchema,
})

export const putApiCatalogPvtSupplierSupplierIdHandler = defineHandler({
  param: z.object({
    supplierId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: SupplierRequestSchema,
  response: SupplierResponseSchema,
})

export const deleteApiCatalogPvtSupplierSupplierIdHandler = defineHandler({
  param: z.object({
    supplierId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getApiCatalogSystemPubCategoryTreeCategoryLevelsHandler = defineHandler({
  param: z.object({ categoryLevels: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.array(GetCategoryTreeSchema),
})

export const getApiCatalogSystemPubProductsVariationsProductIdHandler = defineHandler({
  param: z.object({
    productId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .object({
      available: z
        .boolean()
        .meta({ description: 'Defines if the product is available (`true`) or not (`false`).' })
        .exactOptional(),
      dimensions: z
        .array(z.string().meta({ description: 'Name of the SKU specification.' }))
        .meta({ description: 'Lists SKU specifications.' })
        .exactOptional(),
      dimensionsInputType: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Lists SKU specifications and their field type, in the following format: `"{specificationName}":"{fieldType}"`.',
        })
        .exactOptional(),
      dimensionsMap: z
        .record(z.string(), z.array(z.any()))
        .meta({ description: 'Lists SKU specifications and their possible values inside arrays.' })
        .exactOptional(),
      displayMode: z
        .string()
        .meta({ description: 'Defines the mannner SKUs are displayed.' })
        .exactOptional(),
      name: z.string().meta({ description: 'Product name.' }).exactOptional(),
      productId: z
        .int()
        .meta({ description: 'Product’s unique numerical identifier.' })
        .exactOptional(),
      salesChannel: z.string().meta({ description: 'Trade policy ID.' }).exactOptional(),
      skus: z
        .array(
          z
            .object({
              available: z
                .boolean()
                .meta({ description: 'Defines if the SKU is available (`true`) or not (`false`).' })
                .exactOptional(),
              availablequantity: z
                .int()
                .meta({ description: 'Available quantity of the SKU in stock.' })
                .exactOptional(),
              bestPrice: z.int().meta({ description: 'Best price.' }).exactOptional(),
              bestPriceFormated: z
                .string()
                .meta({ description: 'Best price formatted according to the valid currency.' })
                .exactOptional(),
              cacheVersionUsedToCallCheckout: z
                .string()
                .nullable()
                .meta({ description: 'Cache version used to call Checkout.' })
                .exactOptional(),
              dimensions: z
                .record(z.string(), z.string())
                .meta({ description: 'Lists SKU specifications and their respective values.' })
                .exactOptional(),
              image: z.string().meta({ description: 'SKU image URL.' }).exactOptional(),
              installments: z
                .int()
                .meta({ description: 'Number of installments.' })
                .exactOptional(),
              installmentsInsterestRate: z
                .int()
                .nullable()
                .meta({ description: 'Interest rate of installments.' })
                .exactOptional(),
              installmentsValue: z
                .int()
                .meta({ description: 'Value of installments.' })
                .exactOptional(),
              listPrice: z.int().meta({ description: 'List price.' }).exactOptional(),
              listPriceFormated: z
                .string()
                .meta({ description: 'List price formatted according to the valid currency.' })
                .exactOptional(),
              measures: z
                .object({
                  cubicweight: z.number().meta({ description: 'Cubic weight.' }).exactOptional(),
                  height: z.number().meta({ description: 'Height.' }).exactOptional(),
                  length: z.number().meta({ description: 'Length.' }).exactOptional(),
                  weight: z.number().meta({ description: 'Weight.' }).exactOptional(),
                  width: z.number().meta({ description: 'Width.' }).exactOptional(),
                })
                .meta({ description: 'SKU measures.' })
                .exactOptional(),
              rewardValue: z
                .int()
                .meta({ description: 'SKU reward value for rewards program.' })
                .exactOptional(),
              sellerId: z.string().meta({ description: 'Seller ID.' }).exactOptional(),
              sku: z.int().meta({ description: 'SKU ID.' }).exactOptional(),
              skuname: z.string().meta({ description: 'SKU Name.' }).exactOptional(),
              spotPrice: z.int().meta({ description: 'Spot price.' }).exactOptional(),
              taxAsInt: z.int().meta({ description: 'Tax value.' }).exactOptional(),
              taxFormated: z
                .string()
                .meta({ description: 'Tax value formatted according to the valid currency.' })
                .exactOptional(),
              unitMultiplier: z
                .number()
                .meta({ description: 'SKU Unit Multiplier.' })
                .exactOptional(),
            })
            .meta({ description: 'Object containing information about a specific SKU.' }),
        )
        .meta({ description: "Array containing information about the product's SKUs." })
        .exactOptional(),
    })
    .meta({
      description: 'Response body.',
      examples: [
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
})

export const getApiCatalogSystemPubSaleschannelSalesChannelIdHandler = defineHandler({
  param: z.object({ salesChannelId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.object({
    ConditionRule: z
      .string()
      .nullable()
      .meta({
        description: 'Defines what is the conditional rule to activate de Sales Channel.',
        examples: ['approved=true'],
      })
      .exactOptional(),
    CountryCode: z
      .string()
      .meta({ description: 'Country Code in ISO 3166-1 alfa-3 Standard.', examples: ['BRA'] })
      .exactOptional(),
    CultureInfo: z
      .string()
      .meta({ description: 'Language Country code in LCIDstring Standard.', examples: ['pt-BR'] })
      .exactOptional(),
    CurrencyCode: z
      .string()
      .meta({ description: 'Currency Code in ISO 4217 standard.', examples: ['BRL'] })
      .exactOptional(),
    CurrencyDecimalDigits: z
      .int()
      .meta({ description: 'Quantity of Currency Decimal Digits.', examples: [1] })
      .exactOptional(),
    CurrencyFormatInfo: z
      .object({
        CurrencyDecimalDigits: z
          .int()
          .meta({ description: 'Quantity of Currency Decimal Digits.', examples: [1] })
          .exactOptional(),
        CurrencyDecimalSeparator: z
          .string()
          .meta({
            description: 'Defines which Currency Decimal Separator will be applied.',
            examples: [','],
          })
          .exactOptional(),
        CurrencyGroupSeparator: z
          .string()
          .meta({
            description: 'Defines which Currency Group Separator will be applied.',
            examples: ['.'],
          })
          .exactOptional(),
        CurrencyGroupSize: z
          .int()
          .meta({ description: 'Define how many characters will be grouped.', examples: [3] })
          .exactOptional(),
        StartsWithCurrencySymbol: z
          .boolean()
          .meta({
            description:
              'Defines if all prices will be initiated with Currency Symbol (`true`) or not (`false`).',
            examples: [true],
          })
          .exactOptional(),
      })
      .meta({ description: 'Object with currency format.' })
      .exactOptional(),
    CurrencyLocale: z
      .int()
      .meta({ description: 'Currency Locale Code in LCID standard.', examples: [1046] })
      .exactOptional(),
    CurrencySymbol: z
      .string()
      .meta({ description: 'Currency symbol.', examples: ['R$'] })
      .exactOptional(),
    Id: z
      .int()
      .meta({ description: 'Sales Channel unique identifier.', examples: [1] })
      .exactOptional(),
    IsActive: z
      .boolean()
      .meta({ description: 'Defines if the Sales Channel is active (`true`) or not (`false`).' })
      .exactOptional(),
    Name: z
      .string()
      .meta({ description: 'Sales Channel name.', examples: ['Loja Principal'] })
      .exactOptional(),
    Origin: z
      .string()
      .nullable()
      .meta({ description: 'Origin of products in the Sales Channel.', examples: [null] })
      .exactOptional(),
    Position: z
      .int()
      .nullable()
      .meta({ description: 'Defines the position on index.', examples: [1] })
      .exactOptional(),
    ProductClusterId: z
      .int()
      .nullable()
      .meta({
        description: 'Product Cluster ID, if the Sales Channel has releated Product Cluster.',
        examples: [null],
      })
      .exactOptional(),
    TimeZone: z
      .string()
      .meta({ description: 'Name of Time Zone.', examples: ['E. South America Standard Time'] })
      .exactOptional(),
  }),
})

export const postApiCatalogSystemPubSkuStockkeepingunitidsbyrefidsHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z
    .array(z.string().meta({ description: 'SKU Reference ID.', examples: ['799'] }))
    .meta({
      description:
        "Array with SKU reference IDs from which you need to retrieve the related SKU IDs. Don't repeat values in the array, or the API will return an error 500.",
    }),
  response: z
    .record(z.string(), z.string().meta({ description: 'Reference ID.' }))
    .meta({
      description:
        'Object composed by a list of SKU IDs related to each Reference ID list searched. Structure: "{RefId}": "{SkuId}".',
    }),
})

export const getApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryIdHandler =
  defineHandler({
    param: z.object({
      categoryId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] }),
    }),
    header: z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
    response: CategorySpecificationSchema,
  })

export const getApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryIdHandler =
  defineHandler({
    param: z.object({
      categoryId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] }),
    }),
    header: z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
    response: CategorySpecificationSchema,
  })

export const getApiCatalogSystemPubSpecificationFieldGetFieldIdHandler = defineHandler({
  param: z.object({
    fieldId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [88] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.object({
    DefaultValue: z
      .string()
      .nullable()
      .meta({ description: 'Specification default value.' })
      .exactOptional(),
    Description: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    FieldGroupId: z
      .int()
      .meta({
        description: 'ID of the group of specifications that contains the new specification.',
      })
      .exactOptional(),
    FieldGroupName: z
      .string()
      .meta({ description: 'Specification Field Group Name.' })
      .exactOptional(),
    FieldId: z.int().meta({ description: 'Specification field ID.' }).exactOptional(),
    FieldTypeId: z
      .int()
      .meta({
        description:
          'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
      })
      .exactOptional(),
    FieldTypeName: z
      .string()
      .meta({
        description:
          'Field Type name, which can be `Text`, `Multi-Line Text`, `Number`, `Combo`, `Radio`, `Checkbox`, `Indexed Text` or `Indexed Multi-Line Text`.',
      })
      .exactOptional(),
    FieldValueId: z
      .int()
      .nullable()
      .meta({ description: 'Specification value ID.' })
      .exactOptional(),
    IsActive: z
      .boolean()
      .meta({ description: 'Enable (`true`) or disable (`false`) specification.' })
      .exactOptional(),
    IsFilter: z
      .boolean()
      .meta({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
      })
      .exactOptional(),
    IsOnProductDetails: z
      .boolean()
      .meta({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
      })
      .exactOptional(),
    IsRequired: z
      .boolean()
      .meta({ description: 'Makes the specification mandatory (`true`) or optional (`false`).' })
      .exactOptional(),
    IsSideMenuLinkActive: z
      .boolean()
      .meta({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
      })
      .exactOptional(),
    IsStockKeepingUnit: z
      .boolean()
      .meta({
        description:
          'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
      })
      .exactOptional(),
    IsTopMenuLinkActive: z
      .boolean()
      .meta({
        description:
          "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
      })
      .exactOptional(),
    IsWizard: z.boolean().nullable().meta({ deprecated: true }).exactOptional(),
    Name: z.string().meta({ description: 'Specification field name.' }).exactOptional(),
    Position: z
      .int()
      .meta({
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
      })
      .exactOptional(),
  }),
})

export const getApiCatalogSystemPubSpecificationFieldvalueFieldIdHandler = defineHandler({
  param: z.object({
    fieldId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [34] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.array(GetSpecFieldValueSchema),
})

export const getApiCatalogSystemPubSpecificationGroupGetGroupIdHandler = defineHandler({
  param: z.object({ groupId: z.string().meta({ examples: ['6'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: SpecificationsGroupSchema,
})

export const getApiCatalogSystemPvtBrandListHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .array(BrandGetSchema)
    .meta({ description: 'An array with all brands registered in the store.' }),
})

export const getApiCatalogSystemPvtBrandPagedlistHandler = defineHandler({
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [5] }),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.object({
    items: z
      .array(BrandGetSchema)
      .meta({ description: "Array of objects with information of the store's brands." }),
    paging: z
      .object({
        page: z.int().meta({ description: 'Page number of the brand list.', examples: [1] }),
        pages: z.int().meta({ description: 'Total number of pages.', examples: [2] }),
        perPage: z.int().meta({ description: 'Quantity of brands per page.', examples: [3] }),
        total: z.int().meta({ description: 'Total of brands in the store.', examples: [6] }),
      })
      .meta({
        description: 'Object with pagination information.',
        examples: [{ page: 1, pages: 2, perPage: 3, total: 6 }],
      }),
  }),
})

export const getApiCatalogSystemPvtBrandBrandIdHandler = defineHandler({
  param: z.object({ brandId: z.string().meta({ examples: ['123'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: BrandGetSchema,
})

export const getApiCatalogSystemPvtCollectionSearchHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [2] }),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [15] }),
    orderByAsc: z.stringbool().meta({ examples: [true] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getApiCatalogSystemPvtCollectionSearchSearchTermsHandler = defineHandler({
  param: z.object({ searchTerms: z.string().meta({ examples: ['costume'] }) }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [15] })
      .exactOptional(),
    orderByAsc: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getApiCatalogSystemPvtCommercialconditionListHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .array(
      z
        .object({
          Id: z
            .int()
            .meta({ description: 'Commercial condition ID.', examples: [1] })
            .exactOptional(),
          IsDefault: z
            .boolean()
            .meta({
              description:
                'Defines if the commercial condition is default (`true`) or not (`false`).',
              examples: [true],
            })
            .exactOptional(),
          Name: z
            .string()
            .meta({ description: 'Commercial condition name.', examples: ['Padrão'] })
            .exactOptional(),
        })
        .meta({
          description: 'Object with information of the commercial condition.',
          examples: [{ Id: 1, IsDefault: true, Name: 'Padrão' }],
        }),
    )
    .meta({
      examples: [
        [
          { Id: 1, IsDefault: true, Name: 'Padrão' },
          { Id: 2, IsDefault: false, Name: 'Secundária' },
          { Id: 3, IsDefault: false, Name: 'Parcelamento 18x' },
        ],
      ],
    }),
})

export const getApiCatalogSystemPvtCommercialconditionCommercialConditionIdHandler = defineHandler({
  param: z.object({
    commercialConditionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .object({
      Id: z
        .int()
        .meta({ description: 'Commercial condition ID.', examples: [1] })
        .exactOptional(),
      IsDefault: z
        .boolean()
        .meta({
          description: 'If the commercial condition is default (`true`) or not (`false`).',
          examples: [true],
        })
        .exactOptional(),
      Name: z
        .string()
        .meta({ description: 'Commercial condition name.', examples: ['Padrão'] })
        .exactOptional(),
    })
    .meta({
      description: 'Object with information of the commercial condition.',
      examples: [{ Id: 1, IsDefault: true, Name: 'Padrão' }],
    }),
})

export const getApiCatalogSystemPvtProductsGetIndexedInfoProductIdHandler = defineHandler({
  param: z.object({ productId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getApiCatalogSystemPvtProductsGetProductAndSkuIdsHandler = defineHandler({
  query: z.object({
    categoryId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    _from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    _to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.object({
    data: z
      .object({
        'Product ID': z
          .object({ 'SKU ID.': z.int().meta({ description: 'Product SKU ID.' }).exactOptional() })
          .meta({ description: 'Array with SKU IDs of a certain product.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Object composed by Product IDs and SKU IDs, where the parent ID is from Products and the SKU IDs are the Child IDs.',
      })
      .exactOptional(),
    range: z
      .object({
        from: z.int().meta({ description: 'Initial product ID.' }).exactOptional(),
        to: z.int().meta({ description: 'Final product ID.' }).exactOptional(),
        total: z.int().meta({ description: 'Total quantity of SKUs.' }).exactOptional(),
      })
      .meta({ description: 'Object with information about the product and SKUs list.' })
      .exactOptional(),
  }),
})

export const getApiCatalogSystemPvtProductsProductgetProductIdHandler = defineHandler({
  param: z.object({
    productId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.object({
    AdWordsRemarketingCode: z
      .string()
      .meta({
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      })
      .exactOptional(),
    BrandId: z
      .int()
      .meta({ description: 'Product brand ID.', examples: [2000000] })
      .exactOptional(),
    CategoryId: z
      .int()
      .meta({ description: 'Product category ID.', examples: [10] })
      .exactOptional(),
    DepartmentId: z
      .int()
      .meta({ description: 'Product department ID.', examples: [1] })
      .exactOptional(),
    Description: z
      .string()
      .meta({ description: 'Product description.', examples: ['Description'] })
      .exactOptional(),
    DescriptionShort: z
      .string()
      .meta({ description: 'Product complement name.', examples: [''] })
      .exactOptional(),
    Id: z
      .int()
      .meta({ description: 'Product ID.', examples: [1] })
      .exactOptional(),
    IsActive: z
      .boolean()
      .meta({
        description: 'If the product is active (`true`) or not (`false`) at the store.',
        examples: [true],
      })
      .exactOptional(),
    IsVisible: z
      .boolean()
      .meta({ description: 'If the Product is visible on the store.', examples: [true] })
      .exactOptional(),
    KeyWords: z
      .string()
      .meta({
        description: 'Substitutes words for the product.',
        examples: ['ração, racao, animal'],
      })
      .exactOptional(),
    LinkId: z
      .string()
      .meta({ description: 'Product text link.', examples: ['racao-royal-canin-feline-urinary'] })
      .exactOptional(),
    ListStoreId: z
      .array(z.any())
      .meta({
        description: 'List with the Trade Policies IDs that the product is included.',
        examples: [[1, 2]],
      })
      .exactOptional(),
    LomadeeCampaignCode: z
      .string()
      .meta({
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      })
      .exactOptional(),
    MetaTagDescription: z
      .string()
      .meta({ description: 'Product meta tag description.', examples: ['Description'] })
      .exactOptional(),
    Name: z
      .string()
      .meta({
        description: "Product's name. Limited to 150 characters.",
        examples: ['Ração Royal Canin Feline Urinary'],
      })
      .exactOptional(),
    RefId: z
      .string()
      .meta({ description: 'Product referecial code.', examples: [''] })
      .exactOptional(),
    ReleaseDate: z
      .string()
      .meta({ description: 'Product release date.', examples: ['2020-01-06T00:00:00'] })
      .exactOptional(),
    ShowWithoutStock: z
      .boolean()
      .meta({
        description:
          'Defines if the Product will remain being shown in the store even if it’s out of stock.',
        examples: [true],
      })
      .exactOptional(),
    SupplierId: z
      .int()
      .meta({ description: 'Product supplier ID.', examples: [1] })
      .exactOptional(),
    TaxCode: z
      .string()
      .meta({ description: 'Product fiscal code.', examples: [''] })
      .exactOptional(),
    Title: z
      .string()
      .meta({
        description:
          "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        examples: ['Ração Royal Canin Feline Urinary'],
      })
      .exactOptional(),
  }),
})

export const getApiCatalogSystemPvtProductsProductgetbyrefidRefIdHandler = defineHandler({
  param: z.object({ refId: z.string() }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.object({
    AdWordsRemarketingCode: z
      .string()
      .meta({
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      })
      .exactOptional(),
    BrandId: z.int().meta({ description: 'ID of the product Brand.' }).exactOptional(),
    CategoryId: z.int().meta({ description: 'ID of product Category.' }).exactOptional(),
    DepartmentId: z.int().meta({ description: 'ID of product department.' }).exactOptional(),
    Description: z
      .string()
      .meta({ description: 'Product Description, HTML is allowed.' })
      .exactOptional(),
    DescriptionShort: z
      .string()
      .meta({ description: 'Product Short Description.' })
      .exactOptional(),
    Id: z.int().meta({ description: 'ID of the Product.' }).exactOptional(),
    IsActive: z.boolean().meta({ description: 'If the product is Active.' }).exactOptional(),
    IsVisible: z
      .boolean()
      .meta({ description: 'If the product are visible in search and list pages.' })
      .exactOptional(),
    KeyWords: z
      .string()
      .meta({ description: 'Alternatives Keywords to improve the product findability.' })
      .exactOptional(),
    LinkId: z.string().meta({ description: 'Category URL.' }).exactOptional(),
    ListStoreId: z
      .array(z.int().meta({ description: 'Trade policy ID.' }))
      .meta({
        description: 'Array with the ID of all the trade policies that are related to the product.',
      })
      .exactOptional(),
    LomadeeCampaignCode: z
      .string()
      .meta({
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      })
      .exactOptional(),
    MetaTagDescription: z
      .string()
      .meta({ description: 'Meta Description for the Product page.' })
      .exactOptional(),
    Name: z.string().meta({ description: 'Name of the Product.' }).exactOptional(),
    RefId: z.string().meta({ description: 'Product Reference ID.' }).exactOptional(),
    ReleaseDate: z
      .string()
      .meta({
        description: 'Product Release Date, for list ordering and product cluster highlight.',
      })
      .exactOptional(),
    ShowWithoutStock: z
      .boolean()
      .meta({ description: 'If the product can be visible without stock.' })
      .exactOptional(),
    SupplierId: z.int().meta({ description: 'Product Supplier ID.' }).exactOptional(),
    TaxCode: z.string().meta({ description: 'SKU Tax Code.' }).exactOptional(),
    Title: z
      .string()
      .meta({
        description:
          "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
      })
      .exactOptional(),
  }),
})

export const getApiCatalogSystemPvtProductsProductIdSpecificationHandler = defineHandler({
  param: z.object({
    productId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .array(GetorUpdateProductSpecificationSchema)
    .meta({ examples: [[{ Id: 30, Name: 'Material', Value: ['Iron', 'Plastic'] }]] }),
})

export const postApiCatalogSystemPvtProductsProductIdSpecificationHandler = defineHandler({
  param: z.object({
    productId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.array(GetorUpdateProductSpecificationSchema),
})

export const getApiCatalogSystemPvtSaleschannelListHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.array(
    z.object({
      ConditionRule: z
        .string()
        .nullable()
        .meta({
          description: 'Defines what is the conditional rule to activate de Sales Channel.',
          examples: ['approved=true'],
        })
        .exactOptional(),
      CountryCode: z
        .string()
        .meta({ description: 'Country Code in ISO 3166-1 alfa-3 Standard.', examples: ['BRA'] })
        .exactOptional(),
      CultureInfo: z
        .string()
        .meta({ description: 'Language Country code in LCIDstring Standard.', examples: ['pt-BR'] })
        .exactOptional(),
      CurrencyCode: z
        .string()
        .meta({ description: 'Currency Code in ISO 4217 standard.', examples: ['BRL'] })
        .exactOptional(),
      CurrencyDecimalDigits: z
        .int()
        .meta({ description: 'Quantity of Currency Decimal Digits.', examples: [1] })
        .exactOptional(),
      CurrencyFormatInfo: z
        .object({
          CurrencyDecimalDigits: z
            .int()
            .meta({ description: 'Quantity of Currency Decimal Digits.', examples: [1] })
            .exactOptional(),
          CurrencyDecimalSeparator: z
            .string()
            .meta({
              description: 'Defines which Currency Decimal Separator will be applied.',
              examples: [','],
            })
            .exactOptional(),
          CurrencyGroupSeparator: z
            .string()
            .meta({
              description: 'Defines which Currency Group Separator will be applied.',
              examples: ['.'],
            })
            .exactOptional(),
          CurrencyGroupSize: z
            .int()
            .meta({ description: 'Define how many characters will be grouped.', examples: [3] })
            .exactOptional(),
          StartsWithCurrencySymbol: z
            .boolean()
            .meta({
              description:
                'Defines if all prices will be initiated with Currency Symbol (`true`) or not (`false`).',
              examples: [true],
            })
            .exactOptional(),
        })
        .meta({ description: 'Object with currency format.' })
        .exactOptional(),
      CurrencyLocale: z
        .int()
        .meta({ description: 'Currency Locale Code in LCID standard.', examples: [1046] })
        .exactOptional(),
      CurrencySymbol: z
        .string()
        .meta({ description: 'Currency symbol.', examples: ['R$'] })
        .exactOptional(),
      Id: z
        .int()
        .meta({ description: 'Sales Channel unique identifier.', examples: [1] })
        .exactOptional(),
      IsActive: z
        .boolean()
        .meta({ description: 'Defines if the Sales Channel is active (`true`) or not (`false`).' })
        .exactOptional(),
      Name: z
        .string()
        .meta({ description: 'Sales Channel name.', examples: ['Loja Principal'] })
        .exactOptional(),
      Origin: z
        .string()
        .nullable()
        .meta({ description: 'Origin of products in the Sales Channel.', examples: [null] })
        .exactOptional(),
      Position: z
        .int()
        .nullable()
        .meta({ description: 'Defines the position on index.', examples: [1] })
        .exactOptional(),
      ProductClusterId: z
        .int()
        .nullable()
        .meta({
          description: 'Product Cluster ID, if the Sales Channel has releated Product Cluster.',
          examples: [null],
        })
        .exactOptional(),
      TimeZone: z
        .string()
        .meta({ description: 'Name of Time Zone.', examples: ['E. South America Standard Time'] })
        .exactOptional(),
    }),
  ),
})

export const putApiCatalogSystemPvtSellerHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: UpdateSellerRequestSchema,
  response: z
    .object({
      ArchiveId: z.int().nullable().meta({ description: 'Seller archive ID.' }).exactOptional(),
      CNPJ: z.string().meta({ description: 'Company registration number.' }).exactOptional(),
      CSCIdentification: z.string().meta({ description: 'CSC identification.' }).exactOptional(),
      CatalogSystemEndpoint: z
        .string()
        .meta({
          description:
            "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
        })
        .exactOptional(),
      CategoryCommissionPercentage: z
        .string()
        .meta({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        })
        .exactOptional(),
      DeliveryPolicy: z
        .string()
        .meta({
          description:
            'Text describing the delivery policy previously agreed between the marketplace and the seller.',
        })
        .exactOptional(),
      Description: z
        .string()
        .meta({
          description:
            'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
        })
        .exactOptional(),
      Email: z
        .string()
        .meta({ description: 'Email of the admin responsible for the seller.' })
        .exactOptional(),
      ExchangeReturnPolicy: z
        .string()
        .meta({
          description:
            'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
        })
        .exactOptional(),
      FreightCommissionPercentage: z
        .number()
        .meta({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        })
        .exactOptional(),
      FulfillmentEndpoint: z
        .string()
        .nullable()
        .meta({
          description:
            "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
        })
        .exactOptional(),
      FulfillmentSellerId: z
        .int()
        .nullable()
        .meta({
          description:
            'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
        })
        .exactOptional(),
      IsActive: z
        .boolean()
        .meta({ description: 'If the selle is active (`true`) or not (`false`).' })
        .exactOptional(),
      IsBetterScope: z
        .boolean()
        .meta({
          description:
            'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
        })
        .exactOptional(),
      MerchantName: z
        .string()
        .meta({
          description:
            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
        })
        .exactOptional(),
      Name: z
        .string()
        .meta({
          description:
            "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
        })
        .exactOptional(),
      Password: z.string().nullable().meta({ description: 'Seller password.' }).exactOptional(),
      ProductCommissionPercentage: z
        .number()
        .meta({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        })
        .exactOptional(),
      SecutityPrivacyPolicy: z
        .string()
        .meta({
          description:
            'Text describing the security policy previously agreed between the marketplace and the seller.',
        })
        .exactOptional(),
      SellerId: z
        .string()
        .meta({
          description:
            "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
        })
        .exactOptional(),
      SellerType: z.int().meta({ description: 'Seller type.' }).exactOptional(),
      TrustPolicy: z
        .string()
        .meta({
          description:
            "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
        })
        .exactOptional(),
      UrlLogo: z.string().nullable().meta({ description: 'Seller URL logo.' }).exactOptional(),
      UseHybridPaymentOptions: z
        .boolean()
        .meta({
          description:
            'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
        })
        .exactOptional(),
      UserName: z.string().nullable().meta({ description: 'Seller username.' }).exactOptional(),
    })
    .meta({
      examples: [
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
})

export const postApiCatalogSystemPvtSellerHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: CreateSellerRequestSchema,
  response: z
    .object({
      ArchiveId: z.int().nullable().meta({ description: 'Seller archive ID.' }).exactOptional(),
      CNPJ: z.string().meta({ description: 'Company registration number.' }).exactOptional(),
      CSCIdentification: z.string().meta({ description: 'CSC identification.' }).exactOptional(),
      CatalogSystemEndpoint: z
        .string()
        .meta({
          description:
            "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
        })
        .exactOptional(),
      CategoryCommissionPercentage: z
        .string()
        .meta({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        })
        .exactOptional(),
      DeliveryPolicy: z
        .string()
        .meta({
          description:
            'Text describing the delivery policy previously agreed between the marketplace and the seller.',
        })
        .exactOptional(),
      Description: z
        .string()
        .meta({
          description:
            'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
        })
        .exactOptional(),
      Email: z
        .string()
        .meta({ description: 'Email of the admin responsible for the seller. ' })
        .exactOptional(),
      ExchangeReturnPolicy: z
        .string()
        .meta({
          description:
            'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
        })
        .exactOptional(),
      FreightCommissionPercentage: z
        .number()
        .meta({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        })
        .exactOptional(),
      FulfillmentEndpoint: z
        .string()
        .nullable()
        .meta({
          description:
            "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
        })
        .exactOptional(),
      FulfillmentSellerId: z
        .int()
        .nullable()
        .meta({
          description:
            'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
        })
        .exactOptional(),
      IsActive: z
        .boolean()
        .meta({ description: 'If the selle is active (`true`) or not (`false`).' })
        .exactOptional(),
      IsBetterScope: z
        .boolean()
        .meta({
          description:
            'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
        })
        .exactOptional(),
      MerchantName: z
        .string()
        .meta({
          description:
            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
        })
        .exactOptional(),
      Name: z
        .string()
        .meta({
          description:
            "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
        })
        .exactOptional(),
      Password: z.string().nullable().meta({ description: 'Seller password.' }).exactOptional(),
      ProductCommissionPercentage: z
        .number()
        .meta({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        })
        .exactOptional(),
      SecutityPrivacyPolicy: z
        .string()
        .meta({
          description:
            'Text describing the security policy previously agreed between the marketplace and the seller.',
        })
        .exactOptional(),
      SellerId: z
        .string()
        .meta({
          description:
            "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
        })
        .exactOptional(),
      SellerType: z.int().meta({ description: 'Seller type.' }).exactOptional(),
      TrustPolicy: z
        .string()
        .meta({
          description:
            "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
        })
        .exactOptional(),
      UrlLogo: z.string().nullable().meta({ description: 'Seller URL logo.' }).exactOptional(),
      UseHybridPaymentOptions: z
        .boolean()
        .meta({
          description:
            'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
        })
        .exactOptional(),
      UserName: z.string().nullable().meta({ description: 'Seller username.' }).exactOptional(),
    })
    .meta({
      examples: [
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
})

export const getApiCatalogSystemPvtSellerListHandler = defineHandler({
  query: z.object({
    sc: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sellerType: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    isBetterScope: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .object({
      ArchiveId: z.int().nullable().meta({ description: 'Seller archive ID.' }).exactOptional(),
      CNPJ: z.string().meta({ description: 'Company registration number.' }).exactOptional(),
      CSCIdentification: z.string().meta({ description: 'CSC identification.' }).exactOptional(),
      CatalogSystemEndpoint: z
        .string()
        .meta({
          description:
            "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
        })
        .exactOptional(),
      CategoryCommissionPercentage: z
        .string()
        .meta({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        })
        .exactOptional(),
      DeliveryPolicy: z
        .string()
        .meta({
          description:
            'Text describing the delivery policy previously agreed between the marketplace and the seller.',
        })
        .exactOptional(),
      Description: z
        .string()
        .meta({
          description:
            'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
        })
        .exactOptional(),
      Email: z
        .string()
        .meta({ description: 'Email of the admin responsible for the seller.' })
        .exactOptional(),
      ExchangeReturnPolicy: z
        .string()
        .meta({
          description:
            'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
        })
        .exactOptional(),
      FreightCommissionPercentage: z
        .number()
        .meta({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        })
        .exactOptional(),
      FulfillmentEndpoint: z
        .string()
        .nullable()
        .meta({
          description:
            "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
        })
        .exactOptional(),
      FulfillmentSellerId: z
        .int()
        .nullable()
        .meta({
          description:
            'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
        })
        .exactOptional(),
      IsActive: z
        .boolean()
        .meta({ description: 'If the selle is active (`true`) or not (`false`).' })
        .exactOptional(),
      IsBetterScope: z
        .boolean()
        .meta({
          description:
            'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
        })
        .exactOptional(),
      MerchantName: z
        .string()
        .meta({
          description:
            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
        })
        .exactOptional(),
      Name: z
        .string()
        .meta({
          description:
            "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
        })
        .exactOptional(),
      Password: z.string().nullable().meta({ description: 'Seller password.' }).exactOptional(),
      ProductCommissionPercentage: z
        .number()
        .meta({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        })
        .exactOptional(),
      SecutityPrivacyPolicy: z
        .string()
        .meta({
          description:
            'Text describing the security policy previously agreed between the marketplace and the seller.',
        })
        .exactOptional(),
      SellerId: z
        .string()
        .meta({
          description:
            "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
        })
        .exactOptional(),
      SellerType: z.int().meta({ description: 'Seller type.' }).exactOptional(),
      TrustPolicy: z
        .string()
        .meta({
          description:
            "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
        })
        .exactOptional(),
      UrlLogo: z.string().nullable().meta({ description: 'Seller URL logo.' }).exactOptional(),
      UseHybridPaymentOptions: z
        .boolean()
        .meta({
          description:
            'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
        })
        .exactOptional(),
      UserName: z.string().nullable().meta({ description: 'Seller username.' }).exactOptional(),
    })
    .meta({
      examples: [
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
})

export const getApiCatalogSystemPvtSellerSellerIdHandler = defineHandler({
  param: z.object({ sellerId: z.string().meta({ examples: ['pedrostore'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .object({
      ArchiveId: z.int().nullable().meta({ description: 'Seller archive ID.' }).exactOptional(),
      CNPJ: z.string().meta({ description: 'Company registration number.' }).exactOptional(),
      CSCIdentification: z.string().meta({ description: 'CSC identification.' }).exactOptional(),
      CatalogSystemEndpoint: z
        .string()
        .meta({
          description:
            "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
        })
        .exactOptional(),
      CategoryCommissionPercentage: z
        .string()
        .meta({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        })
        .exactOptional(),
      DeliveryPolicy: z
        .string()
        .meta({
          description:
            'Text describing the delivery policy previously agreed between the marketplace and the seller.',
        })
        .exactOptional(),
      Description: z
        .string()
        .meta({
          description:
            'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
        })
        .exactOptional(),
      Email: z
        .string()
        .meta({ description: 'Email of the admin responsible for the seller.' })
        .exactOptional(),
      ExchangeReturnPolicy: z
        .string()
        .meta({
          description:
            'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
        })
        .exactOptional(),
      FreightCommissionPercentage: z
        .number()
        .meta({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        })
        .exactOptional(),
      FulfillmentEndpoint: z
        .string()
        .nullable()
        .meta({
          description:
            "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
        })
        .exactOptional(),
      FulfillmentSellerId: z
        .int()
        .nullable()
        .meta({
          description:
            'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
        })
        .exactOptional(),
      IsActive: z
        .boolean()
        .meta({ description: 'If the selle is active (`true`) or not (`false`).' })
        .exactOptional(),
      IsBetterScope: z
        .boolean()
        .meta({
          description:
            'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
        })
        .exactOptional(),
      MerchantName: z
        .string()
        .meta({
          description:
            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
        })
        .exactOptional(),
      Name: z
        .string()
        .meta({
          description:
            "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
        })
        .exactOptional(),
      Password: z.string().nullable().meta({ description: 'Seller password.' }).exactOptional(),
      ProductCommissionPercentage: z
        .number()
        .meta({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        })
        .exactOptional(),
      SecutityPrivacyPolicy: z
        .string()
        .meta({
          description:
            'Text describing the security policy previously agreed between the marketplace and the seller.',
        })
        .exactOptional(),
      SellerId: z
        .string()
        .meta({
          description:
            "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
        })
        .exactOptional(),
      SellerType: z.int().meta({ description: 'Seller type.' }).exactOptional(),
      TrustPolicy: z
        .string()
        .meta({
          description:
            "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
        })
        .exactOptional(),
      UrlLogo: z.string().meta({ description: 'Seller URL logo.' }).exactOptional(),
      UseHybridPaymentOptions: z
        .boolean()
        .meta({
          description:
            'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
        })
        .exactOptional(),
      UserName: z.string().nullable().meta({ description: 'Seller username.' }).exactOptional(),
    })
    .meta({
      description: 'Object with information of all sellers in the store.',
      examples: [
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
})

export const getApiCatalogSystemPvtSellersSellerIdHandler = defineHandler({
  param: z.object({ sellerId: z.string().meta({ examples: ['pedrostore'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .object({
      ArchiveId: z.int().nullable().meta({ description: 'Seller archive ID.' }).exactOptional(),
      CNPJ: z.string().meta({ description: 'Company registration number.' }).exactOptional(),
      CSCIdentification: z.string().meta({ description: 'CSC identification.' }).exactOptional(),
      CatalogSystemEndpoint: z
        .string()
        .meta({
          description:
            "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
        })
        .exactOptional(),
      CategoryCommissionPercentage: z
        .string()
        .meta({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        })
        .exactOptional(),
      DeliveryPolicy: z
        .string()
        .meta({
          description:
            'Text describing the delivery policy previously agreed between the marketplace and the seller.',
        })
        .exactOptional(),
      Description: z
        .string()
        .meta({
          description:
            'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
        })
        .exactOptional(),
      Email: z
        .string()
        .nullable()
        .meta({ description: 'Email of the admin responsible for the seller. ' })
        .exactOptional(),
      ExchangeReturnPolicy: z
        .string()
        .meta({
          description:
            'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
        })
        .exactOptional(),
      FreightCommissionPercentage: z
        .number()
        .meta({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        })
        .exactOptional(),
      FulfillmentEndpoint: z
        .string()
        .nullable()
        .meta({
          description:
            "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
        })
        .exactOptional(),
      FulfillmentSellerId: z
        .int()
        .nullable()
        .meta({
          description:
            'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
        })
        .exactOptional(),
      IsActive: z
        .boolean()
        .meta({ description: 'If the selle is active (`true`) or not (`false`).' })
        .exactOptional(),
      IsBetterScope: z
        .boolean()
        .meta({
          description:
            'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
        })
        .exactOptional(),
      MerchantName: z
        .string()
        .meta({
          description:
            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
        })
        .exactOptional(),
      Name: z
        .string()
        .nullable()
        .meta({
          description:
            "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
        })
        .exactOptional(),
      Password: z.string().nullable().meta({ description: 'Seller password.' }).exactOptional(),
      ProductCommissionPercentage: z
        .number()
        .meta({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        })
        .exactOptional(),
      SecutityPrivacyPolicy: z
        .string()
        .meta({
          description:
            'Text describing the security policy previously agreed between the marketplace and the seller.',
        })
        .exactOptional(),
      SellerId: z
        .string()
        .meta({
          description:
            "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
        })
        .exactOptional(),
      SellerType: z.int().meta({ description: 'Seller type.' }).exactOptional(),
      TrustPolicy: z
        .string()
        .meta({
          description:
            "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
        })
        .exactOptional(),
      UrlLogo: z.string().meta({ description: 'Seller URL logo.' }).exactOptional(),
      UseHybridPaymentOptions: z
        .boolean()
        .meta({
          description:
            'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
        })
        .exactOptional(),
      UserName: z.string().nullable().meta({ description: 'Seller username.' }).exactOptional(),
    })
    .meta({
      description: 'Object with information of all sellers in the store.',
      examples: [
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
})

export const postApiCatalogSystemPvtSkuAssociateattachmentsHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    AttachmentNames: z
      .array(
        z.string().meta({ description: 'Attachment Name.', examples: ['T-Shirt Customization'] }),
      )
      .meta({
        description:
          'Array with all the names of the attachments that you need to associate to the SKU.',
      }),
    SkuId: z.int().meta({ description: 'Unique identifier of the SKU.', examples: [1] }),
  }),
})

export const getApiCatalogSystemPvtSkuComplementsParentSkuIdTypeHandler = defineHandler({
  param: z.object({
    parentSkuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
    type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .object({
      ComplementSkuIds: z
        .array(z.int().meta({ description: 'SKU Complement ID.', examples: [7] }))
        .meta({ description: 'Array with SKU complements IDs.', examples: [[7]] }),
      ParentSkuId: z
        .int()
        .meta({
          description: 'ID of the Parent SKU, where the Complement is inserted.',
          examples: [1],
        }),
      Type: z
        .string()
        .meta({
          description:
            'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
          examples: ['1'],
        }),
    })
    .meta({ examples: [{ ComplementSkuIds: [7], ParentSkuId: 1, Type: '1' }] }),
})

export const getApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductIdHandler = defineHandler({
  param: z.object({
    productId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .array(SkulistbyProductIdSchema)
    .meta({
      examples: [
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
})

export const getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdHandler =
  defineHandler({
    param: z.object({
      alternateId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [10] }),
    }),
    header: z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
    response: GetSKUAltIDSchema,
  })

export const getApiCatalogSystemPvtSkuStockkeepingunitbyeanEanHandler = defineHandler({
  param: z.object({ ean: z.string() }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: GetSKUAltIDSchema,
})

export const getApiCatalogSystemPvtSkuStockkeepingunitbyidSkuIdHandler = defineHandler({
  param: z.object({
    skuId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [2001773] }),
  }),
  query: z.object({
    sc: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: GetSKUandContextSchema,
})

export const getApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefIdHandler = defineHandler({
  param: z.object({ refId: z.string().meta({ examples: ['0001'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.string().meta({ description: 'SKU ID.', examples: ['1'] }),
})

export const getApiCatalogSystemPvtSkuStockkeepingunitidsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [25] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .array(z.int32().meta({ description: 'SKU ID.', examples: [1] }))
    .meta({
      description: 'Array composed by SKU IDs, in the search context.',
      examples: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]],
    }),
})

export const getApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannelHandler = defineHandler({
  query: z.object({
    sc: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    onlyAssigned: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .array(z.int().meta({ examples: [1] }))
    .meta({ description: 'List of SKU IDs of the Trade Policy.' }),
})

export const postApiCatalogSystemPvtSkusellerChangenotificationSellerIdSellerSkuIdHandler =
  defineHandler({
    param: z.object({
      sellerId: z.string().meta({ examples: ['101'] }),
      sellerSkuId: z.string().meta({ examples: ['1'] }),
    }),
    header: z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
  })

export const postApiCatalogSystemPvtSkusellerChangenotificationSkuIdHandler = defineHandler({
  param: z.object({ skuId: z.string().meta({ examples: ['10'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const postApiCatalogSystemPvtSkusellerRemoveSellerIdSellerSkuIdHandler = defineHandler({
  param: z.object({
    sellerId: z.string().meta({ examples: ['101'] }),
    sellerSkuId: z.string().meta({ examples: ['1'] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getApiCatalogSystemPvtSkusellerSellerIdSellerSkuIdHandler = defineHandler({
  param: z.object({
    sellerId: z.string().meta({ examples: ['101'] }),
    sellerSkuId: z.string().meta({ examples: ['1'] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .object({
      IsActive: z.boolean().meta({ description: 'Defines if the SKU binding is active.' }),
      IsPersisted: z.boolean().meta({ description: 'Defines if the seller is persisted.' }),
      IsRemoved: z.boolean().meta({ description: 'Defines if the seller is removed.' }),
      RequestedUpdateDate: z
        .string()
        .nullable()
        .meta({
          description:
            'Date when an SKU binding update was requested for the last time, in UTC format.',
        }),
      SellerId: z
        .string()
        .meta({
          description:
            'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
        }),
      SellerStockKeepingUnitId: z.string().meta({ description: 'SKU seller ID.' }),
      SkuSellerId: z.int32().meta({ description: "SKU ID in the seller's store." }),
      StockKeepingUnitId: z.int32().meta({ description: 'SKU ID in the VTEX marketplace.' }),
      UpdateDate: z
        .string()
        .meta({
          description: 'Date when the SKU binding was updated for the last time, in UTC format.',
        }),
    })
    .meta({
      examples: [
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
})

export const putApiCatalogSystemPvtSpecificationFieldHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: SpecificationsInsertFieldUpdateRequestSchema,
  response: z.int().meta({ description: 'Specification field ID.' }),
})

export const postApiCatalogSystemPvtSpecificationFieldHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: SpecificationsInsertFieldRequestSchema,
  response: z.int().meta({ description: 'Specification field ID.' }),
})

export const putApiCatalogSystemPvtSpecificationFieldValueHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: SpecificationsUpdateFieldValueRequestSchema,
  response: z.string().meta({ description: 'Status of the request.' }),
})

export const postApiCatalogSystemPvtSpecificationFieldValueHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: SpecificationsInsertFieldValueRequestSchema,
  response: z.object({
    FieldId: z.int().meta({ description: 'Specification Field ID.' }).exactOptional(),
    FieldValueId: z.int32().meta({ description: 'Specification Field Value ID.' }).exactOptional(),
    IsActive: z
      .boolean()
      .meta({
        description:
          'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
      })
      .exactOptional(),
    Name: z.string().meta({ description: 'Specification Field Value Name.' }).exactOptional(),
    Position: z
      .int32()
      .meta({ description: 'Specification Field Value Position.' })
      .exactOptional(),
    Text: z
      .string()
      .meta({ description: 'Specification Field Value Description.' })
      .exactOptional(),
  }),
})

export const getApiCatalogSystemPvtSpecificationFieldValueFieldValueIdHandler = defineHandler({
  param: z.object({ fieldValueId: z.string().meta({ examples: ['143'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.object({
    FieldId: z.int().meta({ description: 'Specification Field ID.' }).exactOptional(),
    FieldValueId: z.int32().meta({ description: 'Specification Field Value ID.' }).exactOptional(),
    IsActive: z
      .boolean()
      .meta({
        description:
          'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
      })
      .exactOptional(),
    Name: z.string().meta({ description: 'Specification Field Value Name.' }).exactOptional(),
    Position: z
      .int32()
      .meta({ description: 'Specification Field Value Position.' })
      .exactOptional(),
    Text: z
      .string()
      .meta({ description: 'Specification Field Value Description.' })
      .exactOptional(),
  }),
})

export const getApiCatalogSystemPvtSpecificationGroupbycategoryCategoryIdHandler = defineHandler({
  param: z.object({ categoryId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.array(SpecificationsGroupSchema),
})
