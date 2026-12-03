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
  .meta({ ref: 'AlternateIds' })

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
  .meta({ ref: 'Field' })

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
  .meta({ ref: 'Attachment' })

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
  .meta({ ref: 'AttachmentRequest' })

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
  .meta({ ref: 'AttachmentResponse' })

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
  .meta({ ref: 'BrandCreateUpdate' })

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
  .meta({ ref: 'BrandGet' })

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
  .meta({ ref: 'Category' })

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
  .meta({ ref: 'CategorySpecification' })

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
  .meta({ ref: 'CreateCategoryRequest' })

export type CreateCategoryRequest = z.infer<typeof CreateCategoryRequestSchema>

export const CreateSellerRequestSchema = z
  .object({
    ArchiveId: z.int().meta({ description: 'Seller archive ID.', examples: [1] }),
    CNPJ: z
      .string()
      .meta({ description: 'Company registration number.', examples: ['12035072751'] }),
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
  .meta({ ref: 'CreateSellerRequest' })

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
  .meta({ ref: 'Dimension' })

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
  .meta({ ref: 'GetCategoryTreeChild' })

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
  .meta({ ref: 'GetCategoryTree' })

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
  .meta({ ref: 'Image' })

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
  .meta({ ref: 'ProductSpecification' })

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
  .meta({ ref: 'RealDimension' })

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
  .meta({ ref: 'SkuSeller' })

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
  .meta({ ref: 'SkuSpecification' })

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
  .meta({ ref: 'GetSKUAltID' })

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
  .meta({ ref: 'GetSKUandContext' })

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
  .meta({ ref: 'GetSpecFieldValue' })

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
  .meta({ ref: 'GetorUpdateProductSpecification' })

export type GetorUpdateProductSpecification = z.infer<typeof GetorUpdateProductSpecificationSchema>

export const SKUFileSchema = z
  .file()
  .meta({ description: 'The image file has a size limit of 3200 x 3200 pixels.' })
  .meta({ ref: 'SKUFile' })

export type SKUFile = z.infer<typeof SKUFileSchema>

export const SKUFileURLSchema = z
  .object({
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
  .meta({ ref: 'SKUFileURL' })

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
  .meta({ ref: 'SKUService' })

export type SKUService = z.infer<typeof SKUServiceSchema>

export const SKUServiceTypeRequestSchema = z
  .object({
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
      .meta({
        description: 'Defines if the SKU Service Type has an attachment.',
        examples: [false],
      }),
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
  .meta({ ref: 'SKUServiceTypeRequest' })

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
  .meta({ ref: 'SKUServiceTypeResponse' })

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
  .meta({ ref: 'SKUServiceValueRequest' })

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
  .meta({ ref: 'SKUServiceValueResponse' })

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
  .meta({ ref: 'SKUSpecificationResponse' })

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
  .meta({ ref: 'SkuComplement' })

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
  .meta({ ref: 'SkuKit' })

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
  .meta({ ref: 'SkulistbyProductId' })

export type SkulistbyProductId = z.infer<typeof SkulistbyProductIdSchema>

export const SpecificationGroupInsertRequestSchema = z
  .object({
    CategoryId: z.int32().meta({ description: 'Category ID.' }),
    Name: z.string().meta({ description: 'Specification Group Name.' }),
  })
  .meta({ examples: [{ CategoryId: 1, Name: 'GroupName1' }] })
  .meta({ ref: 'SpecificationGroupInsertRequest' })

export type SpecificationGroupInsertRequest = z.infer<typeof SpecificationGroupInsertRequestSchema>

export const SpecificationsGroupSchema = z
  .object({
    CategoryId: z.int().nullable().meta({ description: 'Category ID.' }),
    Id: z.int32().meta({ description: 'Specification Group ID.' }),
    Name: z.string().meta({ description: 'Specification Group Name.' }),
    Position: z.int32().nullable().meta({ description: 'Specification Group Position.' }),
  })
  .meta({ examples: [{ CategoryId: 1, Id: 4, Name: 'Sizes', Position: 1 }] })
  .meta({ ref: 'SpecificationsGroup' })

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
  .meta({ ref: 'SpecificationsInsertFieldRequest' })

export type SpecificationsInsertFieldRequest = z.infer<
  typeof SpecificationsInsertFieldRequestSchema
>

export const SpecificationsInsertFieldUpdateRequestSchema = z
  .object({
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
  .meta({ ref: 'SpecificationsInsertFieldUpdateRequest' })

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
  .meta({ ref: 'SpecificationsInsertFieldValueRequest' })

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
  .meta({ ref: 'SpecificationsUpdateFieldValueRequest' })

export type SpecificationsUpdateFieldValueRequest = z.infer<
  typeof SpecificationsUpdateFieldValueRequestSchema
>

export const SupplierRequestSchema = z
  .object({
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
  .meta({ ref: 'SupplierRequest' })

export type SupplierRequest = z.infer<typeof SupplierRequestSchema>

export const SupplierResponseSchema = z
  .object({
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
  .meta({ ref: 'SupplierResponse' })

export type SupplierResponse = z.infer<typeof SupplierResponseSchema>

export const UpdateSellerRequestSchema = z
  .object({
    ArchiveId: z.int().meta({ description: 'Seller archive ID.', examples: [1] }),
    CNPJ: z
      .string()
      .meta({ description: 'Company registration number.', examples: ['12035072751'] }),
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
  .meta({ ref: 'UpdateSellerRequest' })

export type UpdateSellerRequest = z.infer<typeof UpdateSellerRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
