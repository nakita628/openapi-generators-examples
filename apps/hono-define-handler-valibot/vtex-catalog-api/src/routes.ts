import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AlternateIdsSchema = v.pipe(
  v.partial(
    v.object({
      Ean: v.pipe(v.string(), v.description('SKU EAN.')),
      RefId: v.pipe(v.string(), v.description('SKU Reference ID.')),
    }),
  ),
  v.description('Array with alternate SKU IDs, such as EAN and RefId.'),
  v.metadata({ examples: [{ Ean: '8781', RefId: '878181' }] }),
)

export type AlternateIds = v.InferOutput<typeof AlternateIdsSchema>

export const FieldSchema = v.pipe(
  v.object({
    DomainValues: v.pipe(v.nullable(v.string()), v.description('Allowed key values.')),
    FieldName: v.pipe(v.string(), v.description('Attachment field name.')),
    MaxCaracters: v.pipe(
      v.string(),
      v.description('Maximum number of characters accepted in the attachment field.'),
    ),
  }),
  v.metadata({
    examples: [{ DomainValues: 'Adalberto,Pedro,João', FieldName: 'nome', MaxCaracters: '20' }],
  }),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const AttachmentSchema = v.pipe(
  v.object({
    Fields: v.pipe(v.array(FieldSchema), v.description('Array containing Attachment fields.')),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Attachment ID.'),
    ),
    IsActive: v.pipe(v.boolean(), v.description('Defines if the Attachment is active or not.')),
    IsRequired: v.pipe(v.boolean(), v.description('Defines if the Attachment is required or not.')),
    Keys: v.pipe(v.array(v.string()), v.description('Attachment Keys.')),
    Name: v.pipe(v.string(), v.description('Attachment Name.')),
  }),
  v.description('Object containing information about SKU attachments.'),
  v.metadata({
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
  }),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const AttachmentRequestSchema = v.pipe(
  v.object({
    Domains: v.pipe(
      v.array(
        v.partial(
          v.object({
            DomainValues: v.pipe(
              v.string(),
              v.description('Allowed key values.'),
              v.metadata({ examples: ['7,9,10'] }),
            ),
            FieldName: v.pipe(
              v.string(),
              v.description('Attachment key name.'),
              v.metadata({ examples: ['Number'] }),
            ),
            MaxCaracters: v.pipe(
              v.string(),
              v.description('Maximum number of characters in the attachment key.'),
              v.metadata({ examples: ['1'] }),
            ),
          }),
        ),
      ),
      v.description('List of characteristics related to the attachment.'),
    ),
    IsActive: v.pipe(
      v.boolean(),
      v.description('Defines if the attachment is active or not.'),
      v.metadata({ examples: [false] }),
    ),
    IsRequired: v.pipe(
      v.boolean(),
      v.description('Defines if the attachment is required or not.'),
      v.metadata({ examples: [false] }),
    ),
    Name: v.pipe(
      v.string(),
      v.description('Attachment Name.'),
      v.metadata({ examples: ['Shirt customization'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type AttachmentRequest = v.InferOutput<typeof AttachmentRequestSchema>

export const AttachmentResponseSchema = v.pipe(
  v.object({
    Domains: v.pipe(
      v.array(
        v.partial(
          v.object({
            DomainValues: v.pipe(
              v.string(),
              v.description('Allowed key values.'),
              v.metadata({ examples: ['7,9,10'] }),
            ),
            FieldName: v.pipe(
              v.string(),
              v.description('Attachment key name.'),
              v.metadata({ examples: ['Number'] }),
            ),
            MaxCaracters: v.pipe(
              v.string(),
              v.description('Maximum number of characters in the attachment key.'),
              v.metadata({ examples: ['1'] }),
            ),
          }),
        ),
      ),
      v.description('List of characteristics related to the attachment.'),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Attachment ID.'),
      v.metadata({ examples: [8] }),
    ),
    IsActive: v.pipe(
      v.boolean(),
      v.description('Defines if the attachment is active or not.'),
      v.metadata({ examples: [false] }),
    ),
    IsRequired: v.pipe(
      v.boolean(),
      v.description('Defines if the attachment is required or not.'),
      v.metadata({ examples: [false] }),
    ),
    Name: v.pipe(
      v.string(),
      v.description('Attachment Name.'),
      v.metadata({ examples: ['Shirt customization'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type AttachmentResponse = v.InferOutput<typeof AttachmentResponseSchema>

export const BrandCreateUpdateSchema = v.pipe(
  v.object({
    Active: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Defines if the brand is active (`true`) or not (`false`).'),
        v.metadata({ examples: [true] }),
      ),
    ),
    AdWordsRemarketingCode: v.optional(
      v.pipe(
        v.string(),
        v.description('This is a legacy field. Do not take this information into consideration.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("Brand's unique numerical identifier."),
      v.metadata({ examples: [2000003] }),
    ),
    Keywords: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - Alternative search terms that will lead to the specific brand. The user can find the desired brand even when misspelling it. Used especially when words are of foreign origin and have a distinct spelling that is transcribed into a generic one, or when small spelling mistakes occur.\r\n',
        ),
        v.metadata({ examples: ['adidas'] }),
      ),
    ),
    LinkId: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Brand page slug. Only lowercase letters and hyphens (`-`) are allowed.'),
        v.metadata({ examples: ['adidas-sports'] }),
      ),
    ),
    LomadeeCampaignCode: v.optional(
      v.pipe(
        v.string(),
        v.description('This is a legacy field. Do not take this information into consideration.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    MenuHome: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - Defines if the Brand appears in the Department Menu control (`<vtex.cmc:departmentNavigator/>`).\r\n',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    Name: v.pipe(v.string(), v.description('Brand name.'), v.metadata({ examples: ['Adidas'] })),
    Score: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Store Framework - Deprecated\r\nLegacy CMS Portal - Value used to set the priority on the search result page.\r\n',
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    SiteTitle: v.optional(
      v.pipe(
        v.string(),
        v.description('Meta Title for the Brand page.'),
        v.metadata({ examples: ['Adidas'] }),
      ),
    ),
    Text: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Meta Description for the Brand page. A brief description of the brand, displayed by search engines. Since search engines can only display less than 150 characters, we recommend not exceeding this character limit when creating the description.',
        ),
        v.metadata({ examples: ['Adidas'] }),
      ),
    ),
  }),
  v.description('Object containing Brand information.'),
  v.metadata({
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
  }),
)

export type BrandCreateUpdate = v.InferOutput<typeof BrandCreateUpdateSchema>

export const BrandGetSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("Brand's unique numerical identifier."),
    ),
    imageUrl: v.pipe(v.nullable(v.string()), v.description("URL of the brand's image.")),
    isActive: v.pipe(
      v.boolean(),
      v.description('Defines if the brand is active (`true`) or not (`false`).'),
    ),
    metaTagDescription: v.pipe(
      v.string(),
      v.description(
        'Meta Description for the Brand page. A brief description of the brand, displayed by search engines. Since search engines can only display less than 150 characters, we recommend not exceeding this character limit when creating the description.',
      ),
    ),
    name: v.pipe(v.string(), v.description('Brand name.')),
    title: v.pipe(v.string(), v.description('Meta Title for the Brand page.')),
  }),
  v.description('Object containing Brand information.'),
)

export type BrandGet = v.InferOutput<typeof BrandGetSchema>

export const CategorySchema = v.pipe(
  v.object({
    ActiveStoreFrontLink: v.pipe(
      v.boolean(),
      v.description(
        'Defines if the Category has an active link on the website (`true`) or not (`false`).',
      ),
    ),
    AdWordsRemarketingCode: v.pipe(
      v.string(),
      v.description('This is a legacy field. Do not take this information into consideration.'),
      v.metadata({ deprecated: true }),
    ),
    Description: v.pipe(v.string(), v.description('Describes details about the category.')),
    FatherCategoryId: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('ID of the father category, apply in case of category and subcategory.'),
    ),
    GlobalCategoryId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Google Global Category ID.'),
    ),
    HasChildren: v.pipe(
      v.boolean(),
      v.description('Defines if the category has child categories (`true`) or not (`false`).'),
    ),
    Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Category ID.')),
    IsActive: v.pipe(
      v.boolean(),
      v.description('Shows if the category is active (`true`) or not (`false`).'),
    ),
    Keywords: v.pipe(v.string(), v.description('Substitutes words for the category.')),
    LinkId: v.pipe(v.nullable(v.string()), v.description('Text Link.')),
    LomadeeCampaignCode: v.pipe(
      v.string(),
      v.description('This is a legacy field. Do not take this information into consideration.'),
      v.metadata({ deprecated: true }),
    ),
    Name: v.pipe(v.string(), v.description('Category name.')),
    Score: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Score for search ordination.'),
    ),
    ShowBrandFilter: v.pipe(
      v.boolean(),
      v.description('Defines if the category has brand filter (`true`) or not (`false`).'),
    ),
    ShowInStoreFront: v.pipe(
      v.boolean(),
      v.description(
        'Defines if the category is shown on side and upper menu (`true`) or not (`false`).',
      ),
    ),
    StockKeepingUnitSelectionMode: v.pipe(
      v.string(),
      v.description('Defines how the SKU will be exhibited.'),
    ),
    Title: v.pipe(v.string(), v.description('Category page title.')),
  }),
  v.metadata({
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
  }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const CategorySpecificationSchema = v.pipe(
  v.array(
    v.pipe(
      v.partial(
        v.object({
          CategoryId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Category ID.'),
            v.metadata({ examples: [1] }),
          ),
          FieldId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Specification ID.'),
            v.metadata({ examples: [1] }),
          ),
          IsActive: v.pipe(
            v.boolean(),
            v.description('Defines if the specification is active.'),
            v.metadata({ examples: [true] }),
          ),
          IsStockKeepingUnit: v.pipe(
            v.boolean(),
            v.description('Defines if it is an SKU specification.'),
            v.metadata({ examples: [true] }),
          ),
          Name: v.pipe(
            v.string(),
            v.description('Specification name.'),
            v.metadata({ examples: ['Composition'] }),
          ),
        }),
      ),
      v.description('Object containing Specification information.'),
    ),
  ),
  v.description('Array of objects.'),
  v.metadata({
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
  }),
)

export type CategorySpecification = v.InferOutput<typeof CategorySpecificationSchema>

export const CreateCategoryRequestSchema = v.pipe(
  v.object({
    ActiveStoreFrontLink: v.pipe(
      v.boolean(),
      v.description('If true, the Category link becomes active in store.'),
      v.metadata({ examples: [true] }),
    ),
    AdWordsRemarketingCode: v.pipe(
      v.nullable(v.string()),
      v.description('This is a legacy field. Do not take this information into consideration.'),
      v.metadata({ examples: ['Sale'], deprecated: true }),
    ),
    Description: v.pipe(
      v.string(),
      v.description('Text used in meta description tag for Category page.'),
      v.metadata({
        examples: [
          'Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.',
        ],
      }),
    ),
    FatherCategoryId: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('ID of the parent category, apply in case of category and subcategory.'),
      v.metadata({ examples: [2] }),
    ),
    GlobalCategoryId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Google Global Category ID.'),
      v.metadata({ examples: [222] }),
    ),
    Id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Category unique identifier. If not informed, it will be automatically generated by VTEX.',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    IsActive: v.pipe(
      v.boolean(),
      v.description('If true, the Category page becomes available in store.'),
      v.metadata({ examples: [true] }),
    ),
    Keywords: v.pipe(
      v.string(),
      v.description('Substitute words for the Category.'),
      v.metadata({ examples: ['Kitchen, Laundry, Appliances'] }),
    ),
    LomadeeCampaignCode: v.pipe(
      v.nullable(v.string()),
      v.description('This is a legacy field. Do not take this information into consideration.'),
      v.metadata({ examples: ['Sale'], deprecated: true }),
    ),
    Name: v.pipe(
      v.string(),
      v.description('Category name.'),
      v.metadata({ examples: ['Home Appliances'] }),
    ),
    Score: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Score for search sorting order.'),
      v.metadata({ examples: [3] }),
    ),
    ShowBrandFilter: v.pipe(
      v.boolean(),
      v.description('If true, the Category page displays a Brand filter.'),
      v.metadata({ examples: [true] }),
    ),
    ShowInStoreFront: v.pipe(
      v.boolean(),
      v.description('If true, the Category is shown in the top and side menu.'),
      v.metadata({ examples: [true] }),
    ),
    StockKeepingUnitSelectionMode: v.pipe(
      v.string(),
      v.description('Defines how the SKU will be exhibited'),
      v.metadata({ examples: ['SPECIFICATION'] }),
    ),
    Title: v.pipe(
      v.string(),
      v.description('Text used in title tag for Category page.'),
      v.metadata({ examples: ['Home Appliances'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreateCategoryRequest = v.InferOutput<typeof CreateCategoryRequestSchema>

export const CreateSellerRequestSchema = v.object({
  ArchiveId: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Seller archive ID.'),
    v.metadata({ examples: [1] }),
  ),
  CNPJ: v.pipe(
    v.string(),
    v.description('Company registration number.'),
    v.metadata({ examples: ['12035072751'] }),
  ),
  CSCIdentification: v.pipe(
    v.string(),
    v.description('CSC identification.'),
    v.metadata({ examples: ['pedrostore'] }),
  ),
  CatalogSystemEndpoint: v.pipe(
    v.string(),
    v.description(
      "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
    ),
    v.metadata({ examples: ['http://pedrostore.vtexcommercestable.com.br/api/catalog_system/'] }),
  ),
  CategoryCommissionPercentage: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
      ),
      v.metadata({
        examples: ['[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]'],
      }),
    ),
  ),
  DeliveryPolicy: v.pipe(
    v.string(),
    v.description(
      'Text describing the delivery policy previously agreed between the marketplace and the seller.',
    ),
    v.metadata({ examples: ['Delivery policy text'] }),
  ),
  Description: v.pipe(
    v.string(),
    v.description(
      'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
    ),
    v.metadata({ examples: ['Brief description'] }),
  ),
  Email: v.pipe(
    v.string(),
    v.description('Email of the admin responsible for the seller.'),
    v.metadata({ examples: ['breno@breno.com'] }),
  ),
  ExchangeReturnPolicy: v.pipe(
    v.string(),
    v.description(
      'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
    ),
    v.metadata({ examples: ['Exchange return policy text'] }),
  ),
  FreightCommissionPercentage: v.pipe(
    v.number(),
    v.description(
      'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
    ),
    v.metadata({ examples: [0] }),
  ),
  FulfillmentEndpoint: v.pipe(
    v.string(),
    v.description(
      "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
    ),
    v.metadata({
      examples: [
        'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
      ],
    }),
  ),
  FulfillmentSellerId: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
    ),
    v.metadata({ examples: [1] }),
  ),
  IsActive: v.pipe(
    v.boolean(),
    v.description('If the selle is active (`true`) or not (`false`).'),
    v.metadata({ examples: [true] }),
  ),
  IsBetterScope: v.pipe(
    v.boolean(),
    v.description(
      'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
    ),
    v.metadata({ examples: [false] }),
  ),
  MerchantName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-payment--6k5JidhYRUxileNolY2VLx) article to know more.',
      ),
      v.metadata({ examples: ['pedrostore'] }),
    ),
  ),
  Name: v.pipe(
    v.string(),
    v.description(
      "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
    ),
    v.metadata({ examples: ['My pedrostore'] }),
  ),
  Password: v.pipe(
    v.string(),
    v.description('Seller password.'),
    v.metadata({ examples: ['passoword'] }),
  ),
  ProductCommissionPercentage: v.pipe(
    v.number(),
    v.description(
      'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
    ),
    v.metadata({ examples: [0] }),
  ),
  SecutityPrivacyPolicy: v.pipe(
    v.string(),
    v.description(
      'Text describing the security policy previously agreed between the marketplace and the seller.',
    ),
    v.metadata({ examples: ['Secutity privacy policy text'] }),
  ),
  SellerId: v.pipe(
    v.string(),
    v.description(
      "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
    ),
    v.metadata({ examples: ['pedrostore'] }),
  ),
  SellerType: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Seller type.'),
    v.metadata({ examples: [1] }),
  ),
  TrustPolicy: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
      ),
      v.metadata({ examples: ['Default'] }),
    ),
  ),
  UrlLogo: v.pipe(
    v.string(),
    v.description('Seller URL logo.'),
    v.metadata({ examples: ['/myseller'] }),
  ),
  UseHybridPaymentOptions: v.pipe(
    v.boolean(),
    v.description(
      'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
    ),
    v.metadata({ examples: [false] }),
  ),
  UserName: v.pipe(
    v.string(),
    v.description('Seller username.'),
    v.metadata({ examples: ['myseller'] }),
  ),
})

export type CreateSellerRequest = v.InferOutput<typeof CreateSellerRequestSchema>

export const DimensionSchema = v.pipe(
  v.object({
    cubicweight: v.pipe(v.number(), v.description('SKU Cubic Weight.')),
    height: v.pipe(v.number(), v.description('SKU Height.')),
    length: v.pipe(v.number(), v.description('SKU Length.')),
    weight: v.pipe(v.number(), v.description('SKU Weight.')),
    width: v.pipe(v.number(), v.description('SKU Width.')),
  }),
  v.description('Object containing the SKU dimensions to be used on the shipping calculation.'),
  v.metadata({
    examples: [{ cubicweight: 81.6833, height: 65, length: 58, weight: 10000, width: 130 }],
  }),
)

export type Dimension = v.InferOutput<typeof DimensionSchema>

export const GetCategoryTreeChildSchema = v.pipe(
  v.object({
    MetaTagDescription: v.pipe(
      v.string(),
      v.description('Category page Meta tag description.'),
      v.metadata({ examples: ['New and used dolls for sale.'] }),
    ),
    Title: v.pipe(
      v.string(),
      v.description('Category page title.'),
      v.metadata({ examples: ['Dolls'] }),
    ),
    children: v.pipe(
      v.array(v.any()),
      v.description("Array with information about the category's children."),
    ),
    hasChildren: v.pipe(
      v.boolean(),
      v.description('If the category has a category child (`true`) or not (`false`).'),
      v.metadata({ examples: [true] }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Category ID.'),
      v.metadata({ examples: [1] }),
    ),
    name: v.pipe(v.string(), v.description('Category name.'), v.metadata({ examples: ['Dolls'] })),
    url: v.pipe(
      v.string(),
      v.description('Category URL.'),
      v.metadata({ examples: ['https://lojadobreno.vtexcommercestable.com.br/dolls'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type GetCategoryTreeChild = v.InferOutput<typeof GetCategoryTreeChildSchema>

export const GetCategoryTreeSchema = v.pipe(
  v.object({
    MetaTagDescription: v.pipe(
      v.string(),
      v.description('Category page Meta tag description.'),
      v.metadata({ examples: ['New and used toys for sale.'] }),
    ),
    Title: v.pipe(
      v.string(),
      v.description('Category page title.'),
      v.metadata({ examples: ['Toys'] }),
    ),
    children: v.pipe(
      v.array(GetCategoryTreeChildSchema),
      v.description("Array with information about the category's children."),
    ),
    hasChildren: v.pipe(
      v.boolean(),
      v.description('If the category has a category child (`true`) or not (`false`).'),
      v.metadata({ examples: [true] }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Category ID.'),
      v.metadata({ examples: [1] }),
    ),
    name: v.pipe(v.string(), v.description('Category name.'), v.metadata({ examples: ['Toys'] })),
    url: v.pipe(
      v.string(),
      v.description('Category URL.'),
      v.metadata({ examples: ['https://lojadobreno.vtexcommercestable.com.br/toys'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type GetCategoryTree = v.InferOutput<typeof GetCategoryTreeSchema>

export const ImageSchema = v.pipe(
  v.object({
    FileId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('SKU image ID.'),
    ),
    ImageName: v.pipe(v.nullable(v.string()), v.description('Image label.')),
    ImageUrl: v.pipe(v.string(), v.description('Image URL.')),
  }),
  v.description('Object containing SKU images details.'),
  v.metadata({
    examples: [
      {
        FileId: 168952,
        ImageName: '',
        ImageUrl: 'http://ambienteqa.vteximg.com.br/arquivos/ids/168952/7508800GG.jpg',
      },
    ],
  }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const ProductSpecificationSchema = v.pipe(
  v.object({
    FieldId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Specification ID.'),
    ),
    FieldName: v.pipe(v.string(), v.description('Specification Name.')),
    FieldValueIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Specification Value ID.'),
        ),
      ),
      v.description('Array with related Specification Values IDs.'),
    ),
    FieldValues: v.pipe(
      v.array(v.string()),
      v.description('Array with related Specification Values.'),
    ),
  }),
  v.metadata({
    examples: [
      {
        FieldId: 7,
        FieldName: 'Faixa Etária',
        FieldValueIds: [58, 56, 55, 52],
        FieldValues: ['5 a 6 anos', '7 a 8 anos', '9 a 10 anos', 'Acima de 10 anos'],
      },
    ],
  }),
)

export type ProductSpecification = v.InferOutput<typeof ProductSpecificationSchema>

export const RealDimensionSchema = v.pipe(
  v.object({
    realCubicWeight: v.pipe(v.number(), v.description('Real SKU Cubic Weight.')),
    realHeight: v.pipe(v.number(), v.description('Real SKU Height.')),
    realLength: v.pipe(v.number(), v.description('Real SKU Length.')),
    realWeight: v.pipe(v.number(), v.description('Real SKU Weight.')),
    realWidth: v.pipe(v.number(), v.description('Real SKU Width.')),
  }),
  v.description('Object containing the real SKU dimensions, which appear in the product page.'),
  v.metadata({
    examples: [
      {
        realCubicWeight: 274.1375,
        realHeight: 241,
        realLength: 65,
        realWeight: 9800,
        realWidth: 105,
      },
    ],
  }),
)

export type RealDimension = v.InferOutput<typeof RealDimensionSchema>

export const SkuSellerSchema = v.pipe(
  v.object({
    FreightCommissionPercentage: v.pipe(
      v.number(),
      v.description('Registered value for Seller Freight Commission.'),
    ),
    IsActive: v.pipe(v.boolean(), v.description('Defines if the SKU is active.')),
    ProductCommissionPercentage: v.pipe(
      v.number(),
      v.description('Registered value for Seller Product Commission.'),
    ),
    SellerId: v.pipe(
      v.string(),
      v.description(
        'SKU Seller ID. This is the ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
      ),
    ),
    SellerStockKeepingUnitId: v.pipe(v.string(), v.description('SKU ID for the SKU Seller.')),
    StockKeepingUnitId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('SKU ID.'),
    ),
  }),
  v.description('Object containing related SKU Sellers data.'),
  v.metadata({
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
  }),
)

export type SkuSeller = v.InferOutput<typeof SkuSellerSchema>

export const SkuSpecificationSchema = v.pipe(
  v.object({
    FieldId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Specification ID.'),
    ),
    FieldName: v.pipe(v.string(), v.description('Specification Name.')),
    FieldValueIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Specification Value ID.'),
        ),
      ),
      v.description('Array with related Specification Values IDs.'),
    ),
    FieldValues: v.pipe(
      v.array(v.string()),
      v.description('Array with related Specification Values.'),
    ),
  }),
  v.description('Object containing related SKU Specifications.'),
  v.metadata({
    examples: [{ FieldId: 102, FieldName: 'Cor', FieldValueIds: [266], FieldValues: ['Padrão'] }],
  }),
)

export type SkuSpecification = v.InferOutput<typeof SkuSpecificationSchema>

export const GetSKUAltIDSchema = v.pipe(
  v.object({
    AlternateIdValues: v.pipe(
      v.array(v.pipe(v.string(), v.description('Alternative SKU ID.'))),
      v.description('Array with values of alternative SKU IDs.'),
    ),
    AlternateIds: AlternateIdsSchema,
    Attachments: v.pipe(
      v.array(AttachmentSchema),
      v.description('Array with Attachments ID that are related to the SKU.'),
    ),
    BrandId: v.pipe(v.string(), v.description('Brand ID.')),
    BrandName: v.pipe(v.string(), v.description('Brand Name.')),
    CSCIdentification: v.pipe(v.nullable(v.string()), v.description('SKU Seller Identification.')),
    Categories: v.pipe(
      v.array(v.pipe(v.string(), v.description('Category ID.'))),
      v.description('Categories of the related product.'),
    ),
    CategoriesFullPath: v.optional(
      v.pipe(
        v.array(
          v.pipe(v.string(), v.description('Path composed by Category IDs separated by `/`.')),
        ),
        v.description('Path of Categories of the related product.'),
      ),
    ),
    Collections: v.pipe(
      v.array(v.pipe(v.string(), v.description('Collection ID.'))),
      v.description('Array with Collections IDs that are related to the Product.'),
    ),
    CommercialConditionId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('SKU Commercial Condition ID.'),
    ),
    ComplementName: v.optional(v.pipe(v.string(), v.description('Product Complement Name.'))),
    DetailUrl: v.pipe(v.string(), v.description('Product slug.')),
    Dimension: DimensionSchema,
    EstimatedDateArrival: v.pipe(
      v.nullable(v.string()),
      v.description(
        'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
      ),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('SKU ID.'),
    ),
    ImageUrl: v.pipe(v.string(), v.description('SKU image URL.')),
    Images: v.pipe(v.array(ImageSchema), v.description('Array of objects with SKU image details.')),
    InformationSource: v.pipe(v.nullable(v.string()), v.description('Information Source.')),
    IsActive: v.pipe(v.boolean(), v.description('Defines if the SKU is active or not.')),
    IsDirectCategoryActive: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates if the direct Product Category is active or not.'),
      ),
    ),
    IsGiftCardRecharge: v.pipe(
      v.boolean(),
      v.description(
        'Defines if the purchase of the SKU will generate reward value for the customer.',
      ),
    ),
    IsInventoried: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    IsKit: v.pipe(v.boolean(), v.description('Defines if the SKU is part of a bundle.')),
    IsProductActive: v.optional(
      v.pipe(v.boolean(), v.description('Defines if the product is active or not.')),
    ),
    IsTransported: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    KeyWords: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Keywords related to the product.')),
    ),
    KitItems: v.pipe(
      v.array(v.pipe(v.string(), v.description('SKU ID of each bundle component.'))),
      v.description('Array with SKU IDs of bundle components.'),
    ),
    ManufacturerCode: v.pipe(v.string(), v.description('Product Supplier ID.')),
    MeasurementUnit: v.pipe(v.string(), v.description('Measurement unit.')),
    ModalType: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
      ),
    ),
    NameComplete: v.pipe(v.string(), v.description('Product Name and SKU Name combined.')),
    PositionsInClusters: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Product Cluster ID.')),
        ),
        v.description(
          'Product Clusters position in each Cluster. Structure: "{Product Cluster ID}": {Position}.\n\n`{Product Cluster ID}` is a string, while `{Position}` is an integer.',
        ),
      ),
    ),
    ProductCategories: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.description('Category ID.'))),
      v.description(
        'Object containing product categories. Structure: "{CategoryID}": "{CategoryName}". Both the key and the value are strings.',
      ),
    ),
    ProductCategoryIds: v.pipe(
      v.string(),
      v.description('Category path composed by category IDs separated by `/`.'),
    ),
    ProductClusterHighlights: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.description('Product Cluster ID.'))),
        v.description(
          'Product Clusters Highlights. Structure: "{Product Cluster ID}": "{Product Cluster Name}". Both the key and the value are strings.',
        ),
      ),
    ),
    ProductClusterNames: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.description('Product Cluster ID.'))),
        v.description(
          'Product Clusters Names. Structure: "{Product Cluster ID}": "{Product Cluster Name}". Both the key and the value are strings.',
        ),
      ),
    ),
    ProductClustersIds: v.pipe(
      v.string(),
      v.description('Product Cluster IDs separated by comma (`,`).'),
    ),
    ProductDescription: v.pipe(v.string(), v.description('Product Description. HTML is allowed.')),
    ProductFinalScore: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Product Final Score.')),
    ),
    ProductGlobalCategoryId: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Product Global Category ID.'),
    ),
    ProductId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Product ID.'),
    ),
    ProductIsVisible: v.optional(
      v.pipe(v.boolean(), v.description('Defines if the product is visible or not.')),
    ),
    ProductName: v.pipe(v.string(), v.description('Product Name.')),
    ProductRefId: v.optional(v.pipe(v.string(), v.description('Product Reference ID.'))),
    ProductSpecifications: v.pipe(
      v.array(ProductSpecificationSchema),
      v.description('Array with related Product Specifications.'),
    ),
    RealDimension: RealDimensionSchema,
    ReleaseDate: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Release date of the product.')),
    ),
    RewardValue: v.pipe(v.number(), v.description('Reward value related to the SKU.')),
    SalesChannels: v.pipe(
      v.array(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Trade policy ID.'),
        ),
      ),
      v.description('Array of trade policy IDs.'),
    ),
    Services: v.pipe(
      v.array(v.pipe(v.string(), v.description('Service IDs of each service related to the SKU.'))),
      v.description('Array with Service IDs that are related to the SKU.'),
    ),
    ShowIfNotAvailable: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Defines if the product will be shown if it is not available.'),
      ),
    ),
    SkuName: v.pipe(v.string(), v.description('SKU Name.')),
    SkuSellers: v.pipe(v.array(SkuSellerSchema), v.description('Array with related Sellers data.')),
    SkuSpecifications: v.pipe(
      v.array(SkuSpecificationSchema),
      v.description('Array with related SKU Specifications.'),
    ),
    TaxCode: v.optional(v.pipe(v.string(), v.description('SKU Tax Code.'))),
    UnitMultiplier: v.pipe(
      v.number(),
      v.description(
        'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type GetSKUAltID = v.InferOutput<typeof GetSKUAltIDSchema>

export const GetSKUandContextSchema = v.pipe(
  v.object({
    AlternateIdValues: v.pipe(
      v.array(v.string()),
      v.description('Array with values of alternative SKU IDs.'),
    ),
    AlternateIds: AlternateIdsSchema,
    Attachments: v.pipe(
      v.array(AttachmentSchema),
      v.description('Array with Attachments ID that are related to the SKU.'),
    ),
    BrandId: v.pipe(v.string(), v.description('Product Brand ID.')),
    BrandName: v.pipe(v.string(), v.description('Product Brand Name.')),
    CSCIdentification: v.pipe(v.nullable(v.string()), v.description('SKU Seller identification.')),
    Categories: v.pipe(
      v.array(v.pipe(v.string(), v.description('Category ID.'))),
      v.description('Array with Categories from the related Product.'),
    ),
    Collections: v.pipe(
      v.array(v.pipe(v.string(), v.description('Collection ID.'))),
      v.description('Array with Collections ID that are related to the Product.'),
    ),
    CommercialConditionId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('SKU Commercial Condition ID.'),
    ),
    ComplementName: v.optional(v.pipe(v.string(), v.description('Product Complement Name.'))),
    DetailUrl: v.pipe(v.string(), v.description('Product URL.')),
    Dimension: DimensionSchema,
    EstimatedDateArrival: v.pipe(
      v.nullable(v.string()),
      v.description(
        'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
      ),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('SKU ID.'),
    ),
    ImageUrl: v.pipe(v.string(), v.description('SKU image URL.')),
    Images: v.pipe(v.array(ImageSchema), v.description('Array with SKU images.')),
    InformationSource: v.pipe(v.nullable(v.string()), v.description('Information Source.')),
    IsActive: v.pipe(v.boolean(), v.description('Defines if the SKU is active or not.')),
    IsGiftCardRecharge: v.pipe(
      v.boolean(),
      v.description('Defines if the purchase will generate a reward.'),
    ),
    IsInventoried: v.pipe(v.nullable(v.boolean()), v.metadata({ deprecated: true })),
    IsKit: v.pipe(v.boolean(), v.description('Defines if the SKU is part of a bundle.')),
    IsProductActive: v.optional(
      v.pipe(v.boolean(), v.description('Defines if the product is active or not.')),
    ),
    IsTransported: v.pipe(v.nullable(v.boolean()), v.metadata({ deprecated: true })),
    KeyWords: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Keywords related to the product.')),
    ),
    KitItems: v.pipe(
      v.array(v.pipe(v.string(), v.description('SKU ID.'))),
      v.description('Array with SKU IDs of bundle components.'),
    ),
    ManufacturerCode: v.pipe(v.string(), v.description('Product Supplier ID.')),
    MeasurementUnit: v.pipe(v.string(), v.description('SKU Measurement Unit.')),
    ModalType: v.pipe(v.nullable(v.string()), v.description('Modal Type.')),
    NameComplete: v.pipe(v.string(), v.description('Product Name and SKU Name concatenated.')),
    ProductCategories: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.description('Category ID.'))),
      v.description(
        'Object containing product categories. Structure: "{CategoryID}": "{CategoryName}".',
      ),
    ),
    ProductCategoryIds: v.pipe(v.string(), v.description('Category Hierarchy with Category IDs.')),
    ProductClustersIds: v.pipe(v.string(), v.description('Product Clusters IDs.')),
    ProductDescription: v.pipe(v.string(), v.description('Product Description. HTML is allowed.')),
    ProductFinalScore: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Product Final Score.')),
    ),
    ProductGlobalCategoryId: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Global Category ID.'),
    ),
    ProductId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('ID of the related Product.'),
    ),
    ProductIsVisible: v.optional(
      v.pipe(v.boolean(), v.description('Defines if the product is visible or not.')),
    ),
    ProductName: v.pipe(v.string(), v.description('Product Name.')),
    ProductRefId: v.optional(
      v.pipe(v.string(), v.description('Reference ID of the related Product.')),
    ),
    ProductSpecifications: v.pipe(
      v.array(ProductSpecificationSchema),
      v.description('Array with related Product Specifications.'),
    ),
    RealDimension: RealDimensionSchema,
    ReleaseDate: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Release date of the product.')),
    ),
    RewardValue: v.pipe(v.number(), v.description('Reward value related to the SKU.')),
    SalesChannels: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Array with the ID of all the Sales Channels that are related to the product.'),
    ),
    Services: v.pipe(
      v.array(v.pipe(v.string(), v.description('Service ID.'))),
      v.description('Array with Service IDs that are related to the SKU.'),
    ),
    ShowIfNotAvailable: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Defines if the product will be shown if it is not available.'),
      ),
    ),
    SkuName: v.pipe(v.string(), v.description('SKU Name.')),
    SkuSellers: v.pipe(v.array(SkuSellerSchema), v.description('Array with SKU Sellers data.')),
    SkuSpecifications: v.pipe(
      v.array(SkuSpecificationSchema),
      v.description('Array with related SKU Specifications.'),
    ),
    TaxCode: v.optional(v.pipe(v.string(), v.description('SKU Tax Code.'))),
    UnitMultiplier: v.pipe(
      v.number(),
      v.description(
        'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type GetSKUandContext = v.InferOutput<typeof GetSKUandContextSchema>

export const GetSpecFieldValueSchema = v.pipe(
  v.object({
    FieldValueId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Specification Field Value ID.'),
    ),
    IsActive: v.pipe(
      v.boolean(),
      v.description('Defines if the Specification Field is active (`true`) or inactive (`false`).'),
    ),
    Position: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Specification Field Value Position.'),
    ),
    Value: v.pipe(v.string(), v.description('Specification Field Value.')),
  }),
  v.metadata({
    examples: [{ FieldValueId: 52, IsActive: true, Position: 1, Value: '0 a 6 meses' }],
  }),
)

export type GetSpecFieldValue = v.InferOutput<typeof GetSpecFieldValueSchema>

export const GetorUpdateProductSpecificationSchema = v.pipe(
  v.object({
    Id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ID of the Specification.'),
        v.metadata({ examples: [7] }),
      ),
    ),
    Name: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of the Specification.'),
        v.metadata({ examples: ['Fabric'] }),
      ),
    ),
    Value: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.description('Specification value.'),
          v.metadata({ examples: ['Cotton'] }),
        ),
      ),
      v.description('Array with Specification values.'),
    ),
  }),
  v.metadata({ examples: [{ Id: 30, Name: 'Material', Value: ['Iron', 'Plastic'] }] }),
)

export type GetorUpdateProductSpecification = v.InferOutput<
  typeof GetorUpdateProductSpecificationSchema
>

export const SKUFileSchema = v.pipe(
  v.file(),
  v.description('The image file has a size limit of 3200 x 3200 pixels.'),
)

export type SKUFile = v.InferOutput<typeof SKUFileSchema>

export const SKUFileURLSchema = v.object({
  IsMain: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Defines if the Image is the main image of the SKU.'),
      v.metadata({ examples: [true] }),
    ),
  ),
  Label: v.optional(
    v.pipe(v.string(), v.description('SKU image label.'), v.metadata({ examples: ['Main'] })),
  ),
  Name: v.pipe(
    v.string(),
    v.description('SKU image name.'),
    v.metadata({ examples: ['Nike-Red-Janoski-1'] }),
  ),
  Text: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('General text of the image.'),
      v.metadata({ examples: ['Nike-Red-Janoski'] }),
    ),
  ),
  Url: v.pipe(
    v.string(),
    v.description(
      "External Image's URL.  The URL must start with the protocol identifier (`http://` or `https://`) and end with the file extension (`.jpg`, `.png` or `.gif`).",
    ),
    v.metadata({ examples: ['https://m.media-amazon.com/images/I/610G2-sJx5L._AC_UX695_.jpg'] }),
  ),
})

export type SKUFileURL = v.InferOutput<typeof SKUFileURLSchema>

export const SKUServiceSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('SKU Service ID.'),
        v.metadata({ examples: [1] }),
      ),
      IsActive: v.pipe(
        v.boolean(),
        v.description('Defines if the SKU Service is active or not.'),
        v.metadata({ examples: [true] }),
      ),
      Name: v.pipe(
        v.string(),
        v.description('SKU Service Name. Maximum of 50 characters.'),
        v.metadata({ examples: ['Engraving'] }),
      ),
      SkuId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('SKU ID.'),
        v.metadata({ examples: [1] }),
      ),
      SkuServiceTypeId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('SKU Service Type ID.'),
        v.metadata({ examples: [1] }),
      ),
      SkuServiceValueId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('SKU Service Value ID.'),
        v.metadata({ examples: [1] }),
      ),
      Text: v.pipe(
        v.string(),
        v.description('Internal description of the SKU Service. Maximum of 100 characters.'),
        v.metadata({ examples: ['Name engraving additional service.'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type SKUService = v.InferOutput<typeof SKUServiceSchema>

export const SKUServiceTypeRequestSchema = v.object({
  IsActive: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Defines if the SKU Service Type is active or not.'),
  ),
  IsGiftCard: v.pipe(
    v.boolean(),
    v.description('Defines if the SKU Service Type is displayed as a Gift Card.'),
    v.metadata({ examples: [false] }),
  ),
  IsRequired: v.pipe(
    v.boolean(),
    v.description('Defines if the SKU Service type is mandatory.'),
    v.metadata({ examples: [false] }),
  ),
  Name: v.pipe(
    v.optional(v.string(), 'Test API Sku Services'),
    v.description('SKU Service Type Name. Maximum of 100 characters.'),
  ),
  ShowOnAttachmentFront: v.pipe(
    v.boolean(),
    v.description('Defines if the SKU Service Type has an attachment.'),
    v.metadata({ examples: [false] }),
  ),
  ShowOnCartFront: v.pipe(
    v.boolean(),
    v.description('Defines if the SKU Service Type is displayed on the cart screen.'),
    v.metadata({ examples: [false] }),
  ),
  ShowOnFileUpload: v.pipe(
    v.boolean(),
    v.description('Defines if the SKU Service Type can be associated with an attachment or not.'),
    v.metadata({ examples: [false] }),
  ),
  ShowOnProductFront: v.pipe(
    v.boolean(),
    v.description('Deprecated'),
    v.metadata({ examples: [false], deprecated: true }),
  ),
})

export type SKUServiceTypeRequest = v.InferOutput<typeof SKUServiceTypeRequestSchema>

export const SKUServiceTypeResponseSchema = v.pipe(
  v.object({
    Id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('SKU Service Type ID.'),
        v.metadata({ examples: [2] }),
      ),
    ),
    IsActive: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Defines if the SKU Service Type is active or not.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    IsGiftCard: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Defines if the SKU Service Type is displayed as a Gift Card.'),
    ),
    IsRequired: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Defines if the SKU Service type is mandatory.'),
    ),
    Name: v.optional(
      v.pipe(
        v.string(),
        v.description('SKU Service Type Name. Maximum of 100 characters.'),
        v.metadata({ examples: ['Test API Sku Services'] }),
      ),
    ),
    ShowOnAttachmentFront: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Defines if the SKU Service Type has an attachment.'),
    ),
    ShowOnCartFront: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Defines if the SKU Service Type is displayed on the cart screen.'),
        v.metadata({ examples: [false] }),
      ),
    ),
    ShowOnFileUpload: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Defines if the SKU Service Type can be associated with an attachment or not.'),
    ),
    ShowOnProductFront: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Deprecated.'),
        v.metadata({ examples: [false], deprecated: true }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type SKUServiceTypeResponse = v.InferOutput<typeof SKUServiceTypeResponseSchema>

export const SKUServiceValueRequestSchema = v.pipe(
  v.object({
    Cost: v.pipe(
      v.number(),
      v.description('SKU Service Value cost.'),
      v.metadata({ examples: [10.5] }),
    ),
    Name: v.pipe(
      v.string(),
      v.description('SKU Service Value name. Maximum of 100 characters.'),
      v.metadata({ examples: ['Test ServiceValue API'] }),
    ),
    SkuServiceTypeId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('SKU Service Type ID.'),
      v.metadata({ examples: [2] }),
    ),
    Value: v.pipe(
      v.number(),
      v.description('SKU Service Value value.'),
      v.metadata({ examples: [10.5] }),
    ),
  }),
  v.metadata({
    examples: [{ Cost: 10.5, Name: 'Test ServiceValue API', SkuServiceTypeId: 2, Value: 10.5 }],
  }),
)

export type SKUServiceValueRequest = v.InferOutput<typeof SKUServiceValueRequestSchema>

export const SKUServiceValueResponseSchema = v.pipe(
  v.object({
    Cost: v.pipe(
      v.number(),
      v.description('SKU Service Value cost.'),
      v.metadata({ examples: [10.5] }),
    ),
    Id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('SKU Service Value ID.'),
        v.metadata({ examples: [2] }),
      ),
    ),
    Name: v.pipe(
      v.string(),
      v.description('SKU Service Value name. Maximum of 100 characters.'),
      v.metadata({ examples: ['Test ServiceValue API'] }),
    ),
    SkuServiceTypeId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('SKU Service Type ID.'),
      v.metadata({ examples: [2] }),
    ),
    Value: v.pipe(
      v.number(),
      v.description('SKU Service Value value.'),
      v.metadata({ examples: [10.5] }),
    ),
  }),
  v.metadata({
    examples: [
      { Cost: 10.5, Id: 2, Name: 'Test ServiceValue API', SkuServiceTypeId: 2, Value: 10.5 },
    ],
  }),
)

export type SKUServiceValueResponse = v.InferOutput<typeof SKUServiceValueResponseSchema>

export const SKUSpecificationResponseSchema = v.pipe(
  v.partial(
    v.object({
      FieldId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Specification ID.')),
      FieldValueId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Specification Value ID. Required only for `FieldTypeId` as `5`, `6` and `7`.',
        ),
      ),
      Id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'ID of the association of the specification and the SKU. This ID is used to update or delete the specification.',
        ),
      ),
      SkuId: v.pipe(v.pipe(v.number(), v.integer()), v.description('SKU ID.')),
      Text: v.pipe(
        v.string(),
        v.description(
          'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
        ),
      ),
    }),
  ),
  v.metadata({
    examples: [{ FieldId: 193, FieldValueId: 360, Id: 1505, SkuId: 1234568387, Text: 'Size 10' }],
  }),
)

export type SKUSpecificationResponse = v.InferOutput<typeof SKUSpecificationResponseSchema>

export const SkuComplementSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        ComplementTypeId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
          ),
        ),
        Id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('SKU Complement’s unique numerical identifier.'),
        ),
        ParentSkuId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the Parent SKU, where the Complement will be inserted.'),
        ),
        SkuId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the SKU which will be inserted as a Complement in the Parent SKU.'),
        ),
      }),
    ),
  ),
  v.metadata({ examples: [[{ ComplementTypeId: 1, Id: 61, ParentSkuId: 1, SkuId: 7 }]] }),
)

export type SkuComplement = v.InferOutput<typeof SkuComplementSchema>

export const SkuKitSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('SKU Kit ID, same as `StockKeepingUnitParent`.'),
      ),
      Quantity: v.pipe(v.pipe(v.number(), v.integer()), v.description('Component quantity.')),
      StockKeepingUnitId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('SKU ID of the kit component.'),
      ),
      StockKeepingUnitParent: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Parent SKU ID.'),
      ),
      UnitPrice: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Component price per unit.'),
      ),
    }),
  ),
  v.metadata({
    examples: [
      { Id: 7, Quantity: 1, StockKeepingUnitId: 1, StockKeepingUnitParent: 7, UnitPrice: 50 },
    ],
  }),
)

export type SkuKit = v.InferOutput<typeof SkuKitSchema>

export const SkulistbyProductIdSchema = v.pipe(
  v.partial(
    v.object({
      ActivateIfPossible: v.pipe(
        v.boolean(),
        v.description(
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
        ),
      ),
      CommercialConditionId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('SKU Commercial Condition ID.'),
      ),
      CubicWeight: v.pipe(
        v.number(),
        v.description(
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
        ),
      ),
      DateUpdated: v.pipe(
        v.string(),
        v.description('Date when the product was updated for the most recent time.'),
      ),
      EstimatedDateArrival: v.pipe(
        v.nullable(v.string()),
        v.description(
          'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        ),
      ),
      FlagKitItensSellApart: v.pipe(
        v.boolean(),
        v.description('Defines if the SKU bundle items can be sold separately.'),
      ),
      Height: v.pipe(v.number(), v.description('SKU Height.')),
      Id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('SKU ID.'),
      ),
      InternalNote: v.pipe(v.nullable(v.string()), v.description('Internal note.')),
      IsActive: v.pipe(v.boolean(), v.description('Defines if the SKU is active or not.')),
      IsDynamicKit: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
      IsGiftCardRecharge: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Defines if the purchase of the SKU will generate reward value for the customer.',
        ),
      ),
      IsInventoried: v.pipe(v.nullable(v.boolean()), v.metadata({ deprecated: true })),
      IsKit: v.pipe(
        v.boolean(),
        v.description(
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
        ),
      ),
      IsPersisted: v.pipe(v.boolean(), v.description('Defines if the SKU is persisted.')),
      IsRemoved: v.pipe(
        v.boolean(),
        v.description('Defines if the SKU is removed.'),
        v.metadata({ deprecated: true }),
      ),
      IsTransported: v.pipe(v.nullable(v.boolean()), v.metadata({ deprecated: true })),
      Length: v.pipe(v.number(), v.description('SKU Length.')),
      ManufacturerCode: v.pipe(v.string(), v.description('Product Supplier ID.')),
      MeasurementUnit: v.pipe(v.string(), v.description('Measurement unit.')),
      ModalId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Delivery Method (Modal Type) ID.'),
      ),
      ModalType: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        ),
      ),
      Name: v.pipe(v.string(), v.description('SKU Name.')),
      Position: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('SKU Position.'),
      ),
      ProductId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Product ID.'),
      ),
      RealHeight: v.pipe(v.nullable(v.number()), v.description('Real SKU Height.')),
      RealLength: v.pipe(v.nullable(v.number()), v.description('Real SKU Length.')),
      RealWeightKg: v.pipe(
        v.nullable(v.number()),
        v.description(
          'Real Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
      ),
      RealWidth: v.pipe(v.nullable(v.number()), v.description('Real SKU Width.')),
      RefId: v.pipe(v.string(), v.description('Product Reference ID.')),
      ReferenceStockKeepingUnitId: v.pipe(
        v.nullable(v.string()),
        v.description('SKU Reference ID.'),
      ),
      RewardValue: v.pipe(
        v.nullable(v.number()),
        v.description('Reward value related to the SKU.'),
      ),
      UnitMultiplier: v.pipe(
        v.number(),
        v.description(
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
        ),
      ),
      WeightKg: v.pipe(
        v.nullable(v.number()),
        v.description(
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
      ),
      Width: v.pipe(v.number(), v.description('SKU Width.')),
      isKitOptimized: v.pipe(
        v.boolean(),
        v.description('Defines if the SKU is a Optimized bundle.'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type SkulistbyProductId = v.InferOutput<typeof SkulistbyProductIdSchema>

export const SpecificationGroupInsertRequestSchema = v.pipe(
  v.object({
    CategoryId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Category ID.'),
    ),
    Name: v.pipe(v.string(), v.description('Specification Group Name.')),
  }),
  v.metadata({ examples: [{ CategoryId: 1, Name: 'GroupName1' }] }),
)

export type SpecificationGroupInsertRequest = v.InferOutput<
  typeof SpecificationGroupInsertRequestSchema
>

export const SpecificationsGroupSchema = v.pipe(
  v.object({
    CategoryId: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Category ID.')),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Specification Group ID.'),
    ),
    Name: v.pipe(v.string(), v.description('Specification Group Name.')),
    Position: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Specification Group Position.'),
    ),
  }),
  v.metadata({ examples: [{ CategoryId: 1, Id: 4, Name: 'Sizes', Position: 1 }] }),
)

export type SpecificationsGroup = v.InferOutput<typeof SpecificationsGroupSchema>

export const SpecificationsInsertFieldRequestSchema = v.pipe(
  v.object({
    CategoryId: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Category ID.')),
    DefaultValue: v.pipe(
      v.nullable(v.string()),
      v.description('Specification Field default Value.'),
    ),
    Description: v.pipe(v.nullable(v.string()), v.description('Specification Field Description.')),
    FieldGroupId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Specification Field Group ID.'),
    ),
    FieldGroupName: v.pipe(v.string(), v.description('Specification Field Group Name.')),
    FieldId: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Specification Field ID.'),
    ),
    FieldTypeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Specification Field Type ID.'),
    ),
    FieldValueId: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Specification Field Value ID.'),
    ),
    IsActive: v.pipe(
      v.boolean(),
      v.description('Defines if the Specification Field is active. The default value is `true`.'),
    ),
    IsFilter: v.pipe(
      v.boolean(),
      v.description(
        'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
      ),
    ),
    IsOnProductDetails: v.pipe(
      v.boolean(),
      v.description(
        'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
      ),
    ),
    IsRequired: v.pipe(
      v.boolean(),
      v.description('Makes the Specification Field mandatory (`true`) or optional (`false`).'),
    ),
    IsSideMenuLinkActive: v.pipe(
      v.boolean(),
      v.description(
        'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
      ),
    ),
    IsStockKeepingUnit: v.pipe(
      v.boolean(),
      v.description(
        'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
      ),
    ),
    IsTopMenuLinkActive: v.pipe(
      v.boolean(),
      v.description(
        "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
      ),
    ),
    IsWizard: v.pipe(
      v.boolean(),
      v.description('Deprecated field.'),
      v.metadata({ deprecated: true }),
    ),
    Name: v.pipe(v.string(), v.description('Specification Field ID.')),
    Position: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Specification Field Position.'),
    ),
  }),
  v.metadata({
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
  }),
)

export type SpecificationsInsertFieldRequest = v.InferOutput<
  typeof SpecificationsInsertFieldRequestSchema
>

export const SpecificationsInsertFieldUpdateRequestSchema = v.object({
  CategoryId: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Category ID.')),
  DefaultValue: v.pipe(v.nullable(v.string()), v.description('Specification Field default Value.')),
  Description: v.pipe(v.nullable(v.string()), v.description('Specification Field Description.')),
  FieldGroupId: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Specification Field Group ID.'),
  ),
  FieldGroupName: v.pipe(v.string(), v.description('Specification Field Group Name.')),
  FieldId: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description('Specification Field ID.'),
  ),
  FieldTypeId: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Specification Field Type ID.'),
  ),
  FieldValueId: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Specification Field Value ID.'),
    ),
  ),
  IsActive: v.pipe(
    v.boolean(),
    v.description('Enables(`true`) or disables (`false`) the Specification Field.'),
    v.metadata({ examples: [true] }),
  ),
  IsFilter: v.pipe(
    v.boolean(),
    v.description(
      'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
    ),
  ),
  IsOnProductDetails: v.pipe(
    v.boolean(),
    v.description(
      'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
    ),
  ),
  IsRequired: v.pipe(
    v.boolean(),
    v.description('Makes the Specification Field mandatory (`true`) or optional (`false`).'),
  ),
  IsSideMenuLinkActive: v.pipe(
    v.boolean(),
    v.description(
      'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
    ),
    v.metadata({ examples: [false] }),
  ),
  IsStockKeepingUnit: v.pipe(
    v.boolean(),
    v.description(
      'If `true`, it will be added as a SKU specification field. If `false`, it will be added as a product specification field.',
    ),
  ),
  IsTopMenuLinkActive: v.pipe(
    v.boolean(),
    v.description(
      "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
    ),
  ),
  IsWizard: v.pipe(
    v.boolean(),
    v.description('Deprecated field.'),
    v.metadata({ deprecated: true }),
  ),
  Name: v.pipe(v.string(), v.description('Specification Field ID.')),
  Position: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Specification Field Position.'),
  ),
})

export type SpecificationsInsertFieldUpdateRequest = v.InferOutput<
  typeof SpecificationsInsertFieldUpdateRequestSchema
>

export const SpecificationsInsertFieldValueRequestSchema = v.pipe(
  v.object({
    FieldId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Specification Field ID.'),
    ),
    IsActive: v.pipe(
      v.boolean(),
      v.description(
        'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
      ),
    ),
    Name: v.pipe(v.string(), v.description('Specification Field Value Name.')),
    Position: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Specification Field Value Position.'),
    ),
    Text: v.pipe(v.string(), v.description('Specification Field Value Description.')),
  }),
  v.metadata({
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
  }),
)

export type SpecificationsInsertFieldValueRequest = v.InferOutput<
  typeof SpecificationsInsertFieldValueRequestSchema
>

export const SpecificationsUpdateFieldValueRequestSchema = v.pipe(
  v.object({
    FieldId: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Specification Field ID.'),
    ),
    IsActive: v.pipe(
      v.boolean(),
      v.description(
        'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
      ),
    ),
    Name: v.pipe(v.string(), v.description('Specification Field Value Name.')),
    Position: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Specification Field Position.'),
    ),
    Text: v.pipe(v.nullable(v.string()), v.description('Specification Field Value Description.')),
  }),
  v.metadata({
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
  }),
)

export type SpecificationsUpdateFieldValueRequest = v.InferOutput<
  typeof SpecificationsUpdateFieldValueRequestSchema
>

export const SupplierRequestSchema = v.object({
  CellPhone: v.pipe(
    v.string(),
    v.description('Supplier Cellphone.'),
    v.metadata({ examples: ['4444444444'] }),
  ),
  Cnpj: v.pipe(
    v.string(),
    v.description('Corporate legal ID.'),
    v.metadata({ examples: ['33304981001272'] }),
  ),
  CorporateName: v.pipe(
    v.string(),
    v.description('Supplier Corporate Name.'),
    v.metadata({ examples: ['TopStore'] }),
  ),
  CorportePhone: v.pipe(
    v.string(),
    v.description('Supplier Corporate Phone.'),
    v.metadata({ examples: ['5555555555'] }),
  ),
  Email: v.pipe(
    v.string(),
    v.description('Supplier email.'),
    v.metadata({ examples: ['email@email.com'] }),
  ),
  IsActive: v.pipe(
    v.boolean(),
    v.description('Defines if the Supplier is active (`true`) or not (`false`).'),
    v.metadata({ examples: [false] }),
  ),
  Name: v.pipe(v.string(), v.description('Supplier Name.'), v.metadata({ examples: ['Supplier'] })),
  Phone: v.pipe(
    v.string(),
    v.description('Supplier Phone.'),
    v.metadata({ examples: ['3333333333'] }),
  ),
  StateInscription: v.pipe(
    v.string(),
    v.description('State Inscription.'),
    v.metadata({ examples: ['123456'] }),
  ),
})

export type SupplierRequest = v.InferOutput<typeof SupplierRequestSchema>

export const SupplierResponseSchema = v.partial(
  v.object({
    CellPhone: v.pipe(
      v.string(),
      v.description('Supplier Cellphone.'),
      v.metadata({ examples: ['4444444444'] }),
    ),
    Cnpj: v.pipe(
      v.string(),
      v.description('Corporate legal ID.'),
      v.metadata({ examples: ['33304981001272'] }),
    ),
    CorporateName: v.pipe(
      v.string(),
      v.description('Supplier Corporate Name.'),
      v.metadata({ examples: ['TopStore'] }),
    ),
    CorportePhone: v.pipe(
      v.string(),
      v.description('Supplier Corporate Phone.'),
      v.metadata({ examples: ['5555555555'] }),
    ),
    Email: v.pipe(
      v.string(),
      v.description('Supplier email.'),
      v.metadata({ examples: ['email@email.com'] }),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Supplier unique identifier code.'),
      v.metadata({ examples: [123] }),
    ),
    IsActive: v.pipe(
      v.boolean(),
      v.description('Defines if the Supplier is active (`true`) or not (`false`).'),
      v.metadata({ examples: [false] }),
    ),
    Name: v.pipe(
      v.string(),
      v.description('Supplier Name.'),
      v.metadata({ examples: ['Supplier'] }),
    ),
    Phone: v.pipe(
      v.string(),
      v.description('Supplier Phone.'),
      v.metadata({ examples: ['3333333333'] }),
    ),
    StateInscription: v.pipe(
      v.string(),
      v.description('State Inscription.'),
      v.metadata({ examples: ['123456'] }),
    ),
  }),
)

export type SupplierResponse = v.InferOutput<typeof SupplierResponseSchema>

export const UpdateSellerRequestSchema = v.object({
  ArchiveId: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Seller archive ID.'),
    v.metadata({ examples: [1] }),
  ),
  CNPJ: v.pipe(
    v.string(),
    v.description('Company registration number.'),
    v.metadata({ examples: ['12035072751'] }),
  ),
  CSCIdentification: v.pipe(
    v.string(),
    v.description('CSC identification.'),
    v.metadata({ examples: ['pedrostore'] }),
  ),
  CatalogSystemEndpoint: v.pipe(
    v.string(),
    v.description(
      "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
    ),
    v.metadata({ examples: ['http://pedrostore.vtexcommercestable.com.br/api/catalog_system/'] }),
  ),
  CategoryCommissionPercentage: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
      ),
      v.metadata({
        examples: ['[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]'],
      }),
    ),
  ),
  DeliveryPolicy: v.pipe(
    v.string(),
    v.description(
      'Text describing the delivery policy previously agreed between the marketplace and the seller.',
    ),
    v.metadata({ examples: ['Delivery policy text'] }),
  ),
  Description: v.pipe(
    v.string(),
    v.description(
      'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
    ),
    v.metadata({ examples: ['Brief description'] }),
  ),
  Email: v.pipe(
    v.string(),
    v.description('Email of the admin responsible for the seller.'),
    v.metadata({ examples: ['breno@breno.com'] }),
  ),
  ExchangeReturnPolicy: v.pipe(
    v.string(),
    v.description(
      'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
    ),
    v.metadata({ examples: ['Exchange return policy text'] }),
  ),
  FreightCommissionPercentage: v.pipe(
    v.number(),
    v.description(
      'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
    ),
    v.metadata({ examples: [0] }),
  ),
  FulfillmentEndpoint: v.pipe(
    v.string(),
    v.description(
      "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
    ),
    v.metadata({
      examples: [
        'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
      ],
    }),
  ),
  FulfillmentSellerId: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
    ),
    v.metadata({ examples: [1] }),
  ),
  IsActive: v.pipe(
    v.boolean(),
    v.description('If the selle is active (`true`) or not (`false`).'),
    v.metadata({ examples: [true] }),
  ),
  IsBetterScope: v.pipe(
    v.boolean(),
    v.description(
      'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
    ),
    v.metadata({ examples: [false] }),
  ),
  MerchantName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-payment--6k5JidhYRUxileNolY2VLx) article to know more.',
      ),
      v.metadata({ examples: ['pedrostore'] }),
    ),
  ),
  Name: v.pipe(
    v.string(),
    v.description(
      "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
    ),
    v.metadata({ examples: ['My pedrostore'] }),
  ),
  Password: v.pipe(
    v.string(),
    v.description('Seller password.'),
    v.metadata({ examples: ['passoword'] }),
  ),
  ProductCommissionPercentage: v.pipe(
    v.number(),
    v.description(
      'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
    ),
    v.metadata({ examples: [0] }),
  ),
  SecutityPrivacyPolicy: v.pipe(
    v.string(),
    v.description(
      'Text describing the security policy previously agreed between the marketplace and the seller.',
    ),
    v.metadata({ examples: ['Secutity privacy policy text'] }),
  ),
  SellerId: v.pipe(
    v.string(),
    v.description(
      'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
    ),
    v.metadata({ examples: ['pedrostore'] }),
  ),
  SellerType: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Seller type.'),
    v.metadata({ examples: [1] }),
  ),
  TrustPolicy: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
      ),
      v.metadata({ examples: ['Default'] }),
    ),
  ),
  UrlLogo: v.pipe(
    v.string(),
    v.description('Seller URL logo.'),
    v.metadata({ examples: ['/myseller'] }),
  ),
  UseHybridPaymentOptions: v.pipe(
    v.boolean(),
    v.description(
      'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
    ),
    v.metadata({ examples: [false] }),
  ),
  UserName: v.pipe(
    v.string(),
    v.description('Seller username.'),
    v.metadata({ examples: ['myseller'] }),
  ),
})

export type UpdateSellerRequest = v.InferOutput<typeof UpdateSellerRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiAddonPvtGiftlistGetListIdHandler = defineHandler({
  param: v.object({
    listId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        IsPublic: v.pipe(
          v.boolean(),
          v.description('Defines if the gift list is public.'),
          v.metadata({ examples: [true] }),
        ),
        address: v.pipe(
          v.nullable(v.string()),
          v.description('Address of the gift list.'),
          v.metadata({ examples: ['Botafogo'] }),
        ),
        dateCreated: v.pipe(
          v.string(),
          v.description('Date when the gift list was created.'),
          v.metadata({ examples: ['2013-10-31T19:03:00'] }),
        ),
        eventCity: v.pipe(
          v.string(),
          v.description('City of the event associated with the Gift List.'),
          v.metadata({ examples: ['Rio de Janeiro'] }),
        ),
        eventDate: v.pipe(
          v.string(),
          v.description('Date of the event associated with the Gift List.'),
          v.metadata({ examples: ['2014-07-20T00:00:00'] }),
        ),
        eventLocation: v.pipe(
          v.string(),
          v.description('Location of the event associated with the Gift List.'),
          v.metadata({ examples: ['Botafogo'] }),
        ),
        eventState: v.pipe(
          v.string(),
          v.description('State of the event associated with the Gift List.'),
          v.metadata({ examples: ['RJ'] }),
        ),
        fileId: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('File ID.'),
          v.metadata({ examples: [155233] }),
        ),
        fileUrl: v.pipe(
          v.nullable(v.string()),
          v.description('File URL.'),
          v.metadata({ examples: ['/arquivos/ids/155233-800-800/gl-0_635266293044683588.jpg'] }),
        ),
        giftCardId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Gift Card ID.'),
          v.metadata({ examples: [2] }),
        ),
        giftCardRechargeSkuId: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('ID of the SKU that recharges the gift card.'),
          v.metadata({ examples: [1] }),
        ),
        giftListId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Gift List ID.'),
          v.metadata({ examples: [1] }),
        ),
        giftListMembers: v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  clientId: v.pipe(v.nullable(v.string()), v.description('Client ID.')),
                  giftListId: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Gift List ID.'),
                  ),
                  giftListMemberId: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Gift List member ID.'),
                  ),
                  isActive: v.pipe(
                    v.boolean(),
                    v.description('Defines if the Gift List user is active or not.'),
                  ),
                  isAdmin: v.pipe(
                    v.boolean(),
                    v.description(
                      'Defines if the Gift List member is an administrator of the Gift List or not.',
                    ),
                  ),
                  name: v.pipe(v.string(), v.description('Name of the Gift List member.')),
                  surname: v.pipe(v.string(), v.description('Surname of the Gift List member.')),
                  text1: v.pipe(v.nullable(v.string()), v.description('Complementary text.')),
                  text2: v.pipe(v.nullable(v.string()), v.description('Complementary text.')),
                  title: v.pipe(
                    v.nullable(v.string()),
                    v.description('Title of the Gift List member.'),
                  ),
                  userId: v.pipe(v.string(), v.description('User ID.')),
                }),
              ),
              v.description('Object with information about each gift list member.'),
              v.metadata({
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
            ),
          ),
          v.description('Array of members of the gift list.'),
        ),
        giftListSkuIds: v.pipe(
          v.array(v.pipe(v.string(), v.description('SKU ID.'))),
          v.description('Array with the IDs of SKUs that are part of the gift list.'),
        ),
        giftListTypeId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Gift List Type ID.'),
          v.metadata({ examples: [1] }),
        ),
        giftListTypeName: v.pipe(
          v.string(),
          v.description('Gift List Type name.'),
          v.metadata({ examples: ['Wedding list'] }),
        ),
        isActive: v.pipe(
          v.boolean(),
          v.description('Defines if the gift list is active.'),
          v.metadata({ examples: [true] }),
        ),
        isAddressOk: v.pipe(
          v.boolean(),
          v.description('Validates the address of the gift list.'),
          v.metadata({ examples: [false] }),
        ),
        memberNames: v.pipe(
          v.string(),
          v.description('Name of the members of the gift list.'),
          v.metadata({ examples: ['Rafael Villa-Verde'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('Gift List message.'),
          v.metadata({ examples: ['This is a gift list for my wedding.'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Gift List name.'),
          v.metadata({ examples: ['My list'] }),
        ),
        profileSystemUserAddressName: v.pipe(
          v.string(),
          v.description("Name of the user's address."),
          v.metadata({ examples: ['CASA'] }),
        ),
        profileSystemUserId: v.pipe(
          v.string(),
          v.description('User ID on Profile System.'),
          v.metadata({ examples: ['a6e7d995-e884-409d-911f-36b25c40169a'] }),
        ),
        shipsToOwner: v.pipe(
          v.boolean(),
          v.description(
            'Defines if items purchased from the gift list will be shipped to the owner of the gift list.',
          ),
          v.metadata({ examples: [false] }),
        ),
        telemarketingId: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Telemarketing ID.'),
          v.metadata({ examples: [1] }),
        ),
        telemarketingObservation: v.pipe(
          v.string(),
          v.description('Telemarketing observation.'),
          v.metadata({ examples: [''] }),
        ),
        urlFolder: v.pipe(
          v.string(),
          v.description('Slug of the gift list that will be part of its URL.'),
          v.metadata({ examples: ['myweddinglist'] }),
        ),
        userId: v.pipe(
          v.string(),
          v.description('User ID.'),
          v.metadata({ examples: ['a6e7d995-e884-409d-911f-36b25c40169a'] }),
        ),
        version: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Version of the gift list.'),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    v.description('Object with information about the Gift List.'),
    v.metadata({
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
  ),
})

export const getApiAddonPvtReviewGetProductRateProductIdHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.number(),
    v.description('Review rate numeber.'),
    v.metadata({ examples: [3] }),
  ),
})

export const postApiCatalogPvtAttachmentHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: AttachmentRequestSchema,
  response: AttachmentResponseSchema,
})

export const getApiCatalogPvtAttachmentAttachmentidHandler = defineHandler({
  param: v.object({ attachmentid: v.pipe(v.string(), v.metadata({ examples: ['8'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: AttachmentResponseSchema,
})

export const putApiCatalogPvtAttachmentAttachmentidHandler = defineHandler({
  param: v.object({
    attachmentid: v.pipe(v.string(), v.metadata({ examples: ['vtexcommercestable'] })),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: AttachmentRequestSchema,
  response: AttachmentResponseSchema,
})

export const deleteApiCatalogPvtAttachmentAttachmentidHandler = defineHandler({
  param: v.object({
    attachmentid: v.pipe(v.string(), v.metadata({ examples: ['vtexcommercestable'] })),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getApiCatalogPvtAttachmentsHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.partial(
    v.object({
      Data: v.pipe(
        v.array(AttachmentResponseSchema),
        v.description('Array containing attachments data.'),
      ),
      Page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Current page of results.'),
        v.metadata({ examples: [1] }),
      ),
      Size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of results in the current page.'),
        v.metadata({ examples: [11] }),
      ),
      TotalPage: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of pages with results.'),
        v.metadata({ examples: [1] }),
      ),
      TotalRows: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of rows with results.'),
        v.metadata({ examples: [11] }),
      ),
    }),
  ),
})

export const postApiCatalogPvtBrandHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: BrandCreateUpdateSchema,
  response: BrandCreateUpdateSchema,
})

export const getApiCatalogPvtBrandBrandIdHandler = defineHandler({
  param: v.object({ brandId: v.pipe(v.string(), v.metadata({ examples: ['123'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: BrandCreateUpdateSchema,
})

export const putApiCatalogPvtBrandBrandIdHandler = defineHandler({
  param: v.object({ brandId: v.pipe(v.string(), v.metadata({ examples: ['123'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: BrandCreateUpdateSchema,
  response: BrandCreateUpdateSchema,
})

export const deleteApiCatalogPvtBrandBrandIdHandler = defineHandler({
  param: v.object({ brandId: v.pipe(v.string(), v.metadata({ examples: ['123'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const postApiCatalogPvtCategoryHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: CreateCategoryRequestSchema,
  response: CategorySchema,
})

export const getApiCatalogPvtCategoryCategoryIdHandler = defineHandler({
  param: v.object({
    categoryId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [9289] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: CategorySchema,
})

export const putApiCatalogPvtCategoryCategoryIdHandler = defineHandler({
  param: v.object({
    categoryId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [9289] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    ActiveStoreFrontLink: v.pipe(
      v.boolean(),
      v.description('If true, the Category link becomes active in store.'),
      v.metadata({ examples: [true] }),
    ),
    AdWordsRemarketingCode: v.pipe(
      v.string(),
      v.description('This is a legacy field. Do not take this information into consideration.'),
      v.metadata({ examples: ['Sale'], deprecated: true }),
    ),
    Description: v.pipe(
      v.string(),
      v.description('Text used in meta description tag for Category page.'),
      v.metadata({
        examples: [
          'Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.',
        ],
      }),
    ),
    FatherCategoryId: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('ID of the parent category, apply in case of category and subcategory.'),
      v.metadata({ examples: [2] }),
    ),
    GlobalCategoryId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Google Global Category ID.'),
      v.metadata({ examples: [222] }),
    ),
    IsActive: v.pipe(
      v.boolean(),
      v.description('If true, the Category page becomes available in store.'),
      v.metadata({ examples: [true] }),
    ),
    Keywords: v.pipe(
      v.string(),
      v.description('Substitute words for the Category.'),
      v.metadata({ examples: ['Kitchen, Laundry, Appliances'] }),
    ),
    LomadeeCampaignCode: v.pipe(
      v.string(),
      v.description('This is a legacy field. Do not take this information into consideration.'),
      v.metadata({ examples: ['Sale'], deprecated: true }),
    ),
    Name: v.pipe(
      v.string(),
      v.description('Category name.'),
      v.metadata({ examples: ['Home Appliances'] }),
    ),
    Score: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Score for search sorting order.'),
      v.metadata({ examples: [3] }),
    ),
    ShowBrandFilter: v.pipe(
      v.boolean(),
      v.description('If true, the Category page displays a Brand filter.'),
      v.metadata({ examples: [true] }),
    ),
    ShowInStoreFront: v.pipe(
      v.boolean(),
      v.description('If true, the Category is shown in the top and side menu.'),
      v.metadata({ examples: [true] }),
    ),
    StockKeepingUnitSelectionMode: v.pipe(
      v.string(),
      v.description('Defines how the SKU will be exhibited'),
      v.metadata({ examples: ['SPECIFICATION'] }),
    ),
    Title: v.pipe(
      v.string(),
      v.description('Text used in title tag for Category page.'),
      v.metadata({ examples: ['Home Appliances'] }),
    ),
  }),
  response: CategorySchema,
})

export const postApiCatalogPvtCollectionHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    DateFrom: v.pipe(
      v.string(),
      v.description('Initial value date for the Collection.'),
      v.metadata({ examples: ['2017-09-27T10:47:00'] }),
    ),
    DateTo: v.pipe(
      v.string(),
      v.description('Final value date for the Collection.'),
      v.metadata({ examples: ['2017-09-27T10:47:00'] }),
    ),
    Highlight: v.pipe(
      v.boolean(),
      v.description('Defines if the Collection is highlighted or not.'),
      v.metadata({ examples: [false] }),
    ),
    Name: v.pipe(v.string(), v.description('Collection Name.'), v.metadata({ examples: ['Test'] })),
    Searchable: v.pipe(
      v.boolean(),
      v.description('Defines if the Collection is searchable or not.'),
      v.metadata({ examples: [true] }),
    ),
  }),
  response: v.partial(
    v.object({
      DateFrom: v.pipe(
        v.string(),
        v.description('Initial value date for the Collection.'),
        v.metadata({ examples: ['2017-09-27T10:47:00'] }),
      ),
      DateTo: v.pipe(
        v.string(),
        v.description('Final value date for the Collection.'),
        v.metadata({ examples: ['2017-09-27T10:47:00'] }),
      ),
      Description: v.pipe(
        v.nullable(v.string()),
        v.description('Collection description.'),
        v.metadata({ examples: ['Winter outfits.'] }),
      ),
      Highlight: v.pipe(
        v.boolean(),
        v.description('Defines if the Collection is highlighted or not.'),
        v.metadata({ examples: [false] }),
      ),
      Id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Collection ID.'),
        v.metadata({ examples: [150] }),
      ),
      Name: v.pipe(
        v.string(),
        v.description('Collection Name.'),
        v.metadata({ examples: ['Test'] }),
      ),
      Searchable: v.pipe(
        v.boolean(),
        v.description('Defines if the Collection is searchable or not.'),
        v.metadata({ examples: [true] }),
      ),
      TotalProducts: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total quantity of products in the collection.'),
        v.metadata({ examples: [150] }),
      ),
      Type: v.pipe(
        v.string(),
        v.description('Type of collection.'),
        v.metadata({ examples: ['Manual'] }),
      ),
    }),
  ),
})

export const postApiCatalogPvtCollectionIndexHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.pipe(
    v.pipe(
      v.looseObject({
        DateFrom: v.pipe(
          v.string(),
          v.description(
            'Collection start date and time. If a future date and time are set, the collection will have a scheduled status.',
          ),
          v.metadata({ examples: ['2020-11-26T15:23:00'] }),
        ),
        DateTo: v.pipe(
          v.string(),
          v.description('Collection end date and time.'),
          v.metadata({ examples: ['2069-11-26T15:23:00'] }),
        ),
        Description: v.pipe(
          v.string(),
          v.description(
            "Collection's description for internal use, with the collection's details. It will not be used for search engines.",
          ),
          v.metadata({ examples: ['HomeHalloween'] }),
        ),
        Highlight: v.pipe(
          v.boolean(),
          v.description(
            'Option if you want the collection to highlight specific products using a tag.',
          ),
          v.metadata({ examples: [false] }),
        ),
        Name: v.pipe(
          v.string(),
          v.description("Collection's Name."),
          v.metadata({ examples: ['Halloween costumes'] }),
        ),
        Searchable: v.pipe(
          v.boolean(),
          v.description('Option making the collection searchable in the store.'),
          v.metadata({ examples: [false] }),
        ),
      }),
      v.check((input) => ['TotalProducts', 'Type'].every((key) => key in input)),
    ),
    v.description(''),
  ),
})

export const getApiCatalogPvtCollectionInactiveHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getApiCatalogPvtCollectionStockkeepingunitImportfileexampleHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getApiCatalogPvtCollectionCollectionIdHandler = defineHandler({
  param: v.object({
    collectionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [151] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.partial(
    v.object({
      DateFrom: v.pipe(
        v.string(),
        v.description('Initial value date for the Collection.'),
        v.metadata({ examples: ['2017-09-27T10:47:00'] }),
      ),
      DateTo: v.pipe(
        v.string(),
        v.description('Final value date for the Collection.'),
        v.metadata({ examples: ['2017-09-27T10:47:00'] }),
      ),
      Description: v.pipe(
        v.nullable(v.string()),
        v.description('Collection description.'),
        v.metadata({ examples: ['Winter outfits.'] }),
      ),
      Highlight: v.pipe(
        v.boolean(),
        v.description('Defines if the Collection is highlighted or not.'),
        v.metadata({ examples: [false] }),
      ),
      Id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Collection ID.'),
        v.metadata({ examples: [150] }),
      ),
      Name: v.pipe(
        v.string(),
        v.description('Collection Name.'),
        v.metadata({ examples: ['Test'] }),
      ),
      Searchable: v.pipe(
        v.boolean(),
        v.description('Defines if the Collection is searchable or not.'),
        v.metadata({ examples: [true] }),
      ),
      TotalProducts: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total quantity of products in the collection.'),
        v.metadata({ examples: [150] }),
      ),
      Type: v.pipe(
        v.string(),
        v.description('Type of collection.'),
        v.metadata({ examples: ['Manual'] }),
      ),
    }),
  ),
})

export const putApiCatalogPvtCollectionCollectionIdHandler = defineHandler({
  param: v.object({
    collectionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [151] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    DateFrom: v.pipe(
      v.string(),
      v.description('Initial value date for the Collection.'),
      v.metadata({ examples: ['2017-09-27T10:47:00'] }),
    ),
    DateTo: v.pipe(
      v.string(),
      v.description('Final value date for the Collection.'),
      v.metadata({ examples: ['2017-09-27T10:47:00'] }),
    ),
    Highlight: v.pipe(
      v.boolean(),
      v.description('Defines if the Collection is highlighted or not'),
      v.metadata({ examples: [false] }),
    ),
    Name: v.pipe(v.string(), v.description('Collection Name.'), v.metadata({ examples: ['Test'] })),
    Searchable: v.pipe(
      v.boolean(),
      v.description('Defines if the Collection is searchable or not.'),
      v.metadata({ examples: [true] }),
    ),
  }),
  response: v.partial(
    v.object({
      DateFrom: v.pipe(
        v.string(),
        v.description('Initial value date for the Collection.'),
        v.metadata({ examples: ['2017-09-27T10:47:00'] }),
      ),
      DateTo: v.pipe(
        v.string(),
        v.description('Final value date for the Collection.'),
        v.metadata({ examples: ['2017-09-27T10:47:00'] }),
      ),
      Description: v.pipe(
        v.nullable(v.string()),
        v.description('Collection description.'),
        v.metadata({ examples: ['Winter outfits.'] }),
      ),
      Highlight: v.pipe(
        v.boolean(),
        v.description('Defines if the Collection is highlighted or not.'),
        v.metadata({ examples: [false] }),
      ),
      Id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Collection ID.'),
        v.metadata({ examples: [150] }),
      ),
      Name: v.pipe(
        v.string(),
        v.description('Collection Name.'),
        v.metadata({ examples: ['Test'] }),
      ),
      Searchable: v.pipe(
        v.boolean(),
        v.description('Defines if the Collection is searchable or not.'),
        v.metadata({ examples: [true] }),
      ),
      TotalProducts: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total quantity of products in the collection.'),
        v.metadata({ examples: [150] }),
      ),
      Type: v.pipe(
        v.string(),
        v.description('Type of collection.'),
        v.metadata({ examples: ['Manual'] }),
      ),
    }),
  ),
})

export const deleteApiCatalogPvtCollectionCollectionIdHandler = defineHandler({
  param: v.object({
    collectionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [151] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const postApiCatalogPvtCollectionCollectionIdPositionHandler = defineHandler({
  param: v.object({
    collectionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [151] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    position: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('SKU position.'),
      v.metadata({ examples: [1] }),
    ),
    skuId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('SKU ID.'),
      v.metadata({ examples: [1] }),
    ),
    subCollectionId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Subcollection ID.'),
      v.metadata({ examples: [17] }),
    ),
  }),
})

export const getApiCatalogPvtCollectionCollectionIdProductsHandler = defineHandler({
  param: v.object({
    collectionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [2] }),
      ),
      pageSize: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [15] }),
      ),
      Filter: v.pipe(v.string(), v.metadata({ examples: ['Pre launch'] })),
      Active: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      Visible: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      CategoryId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [12] }),
      ),
      BrandId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [3] }),
      ),
      SupplierId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      SalesChannelId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      ReleaseFrom: v.pipe(v.string(), v.metadata({ examples: ['2069-11-26T15:23:00'] })),
      ReleaseTo: v.pipe(v.string(), v.metadata({ examples: ['2069-11-26T15:23:00'] })),
      SpecificationProduct: v.pipe(v.string(), v.metadata({ examples: ['M'] })),
      SpecificationFieldId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [40] }),
      ),
    }),
  ),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const postApiCatalogPvtCollectionCollectionIdStockkeepingunitImportexcludeHandler =
  defineHandler({
    param: v.object({
      collectionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
    header: v.object({
      'content-type': v.optional(v.string(), 'multipart/form-data'),
      accept: v.optional(v.string(), 'application/json'),
    }),
    form: v.partial(
      v.object({
        file: v.pipe(
          v.any(),
          v.description(
            'XLS file with information about products to be added to a Collection. The file must be an imported template from [Import Collection file example](https://developers.vtex.com/vtex-developer-docs/reference/get-importfileexample) endpoint.',
          ),
        ),
      }),
    ),
  })

export const postApiCatalogPvtCollectionCollectionIdStockkeepingunitImportinsertHandler =
  defineHandler({
    param: v.object({
      collectionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
    header: v.object({
      'content-type': v.optional(v.string(), 'multipart/form-data'),
      accept: v.optional(v.string(), 'application/json'),
    }),
    form: v.partial(
      v.object({
        file: v.pipe(
          v.any(),
          v.description(
            'XLS file with information about products to be added to a Collection. The file must be an imported template from [Import Collection file example](https://developers.vtex.com/vtex-developer-docs/reference/get-importfileexample) endpoint.',
          ),
        ),
      }),
    ),
  })

export const getApiCatalogPvtCollectionCollectionIdSubcollectionHandler = defineHandler({
  param: v.object({
    collectionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [151] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.array(
    v.partial(
      v.object({
        CollectionId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Collection ID.')),
        Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Subcollection ID.')),
        Name: v.pipe(v.string(), v.description('Subcollection Name.')),
        PreSale: v.pipe(v.boolean(), v.description('Defines if the collection is on PreSale.')),
        Release: v.pipe(
          v.boolean(),
          v.description('Defines if the collection is a new released one.'),
        ),
        Type: v.pipe(
          v.string(),
          v.description(
            'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
          ),
        ),
      }),
    ),
  ),
})

export const postApiCatalogPvtProductHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    AdWordsRemarketingCode: v.optional(
      v.pipe(
        v.string(),
        v.description('This is a legacy field. Do not take this information into consideration.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    BrandId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'ID of an existing Brand that will be associated with this product. It is mandatory to use either this field or the `BrandName` field.',
        ),
        v.metadata({ examples: [12121219] }),
      ),
    ),
    BrandName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Name of the brand that will be associated with this product. It is mandatory to use either this field or the `BrandId` field. If you wish to create a new brand, that is, in case the brand does not exist yet, use this field instead of `BrandId`.',
        ),
        v.metadata({ examples: ['Sample Brand'] }),
      ),
    ),
    CategoryId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'ID of an existing Category that will be associated with this product. It is mandatory to use either this field or the `CategoryPath` field.',
        ),
        v.metadata({ examples: [2000090] }),
      ),
    ),
    CategoryPath: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Path of categories associated with this product, from the highest level of category to the lowest level, separated by `/`. It is mandatory to use either this field or the `CategoryId` field.',
        ),
        v.metadata({ examples: ['Mens/Clothing/T-Shirts'] }),
      ),
    ),
    Description: v.optional(
      v.pipe(
        v.string(),
        v.description('Product description.'),
        v.metadata({
          examples: [
            "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
          ],
        }),
      ),
    ),
    DescriptionShort: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
        ),
        v.metadata({ examples: ['The Nike Zoom Stefan Janoski is made with a premium leather.'] }),
      ),
    ),
    Id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Product’s unique numerical identifier. If not informed, it will be automatically generated by VTEX.',
        ),
        v.metadata({ examples: [42] }),
      ),
    ),
    IsActive: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Activate (`true`) or inactivate (`false`) product.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    IsVisible: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    KeyWords: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
        ),
        v.metadata({ examples: ['Zoom,Stefan,Janoski'] }),
      ),
    ),
    LinkId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
        ),
        v.metadata({ examples: ['stefan-janoski-canvas-varsity-red'] }),
      ),
    ),
    LomadeeCampaignCode: v.optional(
      v.pipe(
        v.string(),
        v.description('This is a legacy field. Do not take this information into consideration.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    MetaTagDescription: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
        ),
        v.metadata({
          examples: [
            "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
          ],
        }),
      ),
    ),
    Name: v.pipe(
      v.string(),
      v.description("Product's name. Limited to 150 characters."),
      v.metadata({ examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'] }),
    ),
    RefId: v.optional(
      v.pipe(
        v.string(),
        v.description('Product Reference Code.'),
        v.metadata({ examples: ['sr_1_90'] }),
      ),
    ),
    ReleaseDate: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
        ),
        v.metadata({ examples: ['2019-01-01T00:00:00'] }),
      ),
    ),
    Score: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Value used to set the priority on the search result page.'),
        v.metadata({ examples: [1] }),
      ),
    ),
    ShowWithoutStock: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    SupplierId: v.optional(
      v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ deprecated: true })),
    ),
    TaxCode: v.optional(
      v.pipe(
        v.string(),
        v.description('Product tax code, used for tax calculation.'),
        v.metadata({ examples: ['12345'] }),
      ),
    ),
    Title: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        ),
        v.metadata({ examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'] }),
      ),
    ),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        AdWordsRemarketingCode: v.pipe(
          v.string(),
          v.description('This is a legacy field. Do not take this information into consideration.'),
          v.metadata({ deprecated: true }),
        ),
        BrandId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Brand ID associated with this product.'),
        ),
        CategoryId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Category ID associated with this product.'),
        ),
        DepartmentId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("Department ID according to the product's category."),
        ),
        Description: v.pipe(v.string(), v.description('Product description.')),
        DescriptionShort: v.pipe(
          v.string(),
          v.description(
            'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
          ),
        ),
        Id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Product’s unique numerical identifier.'),
        ),
        IsActive: v.pipe(
          v.boolean(),
          v.description('Activate (`true`) or inactivate (`false`) product.'),
        ),
        IsVisible: v.pipe(
          v.boolean(),
          v.description(
            'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
          ),
        ),
        KeyWords: v.pipe(
          v.string(),
          v.description(
            'Store Framework: Deprecated. \r\nLegacy CMS Portal:  Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
          ),
        ),
        LinkId: v.pipe(
          v.string(),
          v.description(
            "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
          ),
        ),
        LomadeeCampaignCode: v.pipe(
          v.string(),
          v.description('This is a legacy field. Do not take this information into consideration.'),
          v.metadata({ deprecated: true }),
        ),
        MetaTagDescription: v.pipe(
          v.string(),
          v.description(
            "Brief description of the product for SEO. It's recommended that you don't exceed 150 characters.",
          ),
        ),
        Name: v.pipe(v.string(), v.description("Product's name. Limited to 150 characters.")),
        RefId: v.pipe(v.string(), v.description('Product Reference Code.')),
        ReleaseDate: v.pipe(
          v.string(),
          v.description(
            'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
          ),
        ),
        Score: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Value used to set the priority on the search result page.'),
        ),
        ShowWithoutStock: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
          ),
        ),
        SupplierId: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.metadata({ deprecated: true }),
        ),
        TaxCode: v.pipe(v.string(), v.description('Product tax  code, used for tax calculation.')),
        Title: v.pipe(
          v.string(),
          v.description(
            "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
          ),
        ),
      }),
    ),
    v.metadata({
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
  ),
})

export const getApiCatalogPvtProductProductIdHandler = defineHandler({
  param: v.object({ productId: v.string() }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        AdWordsRemarketingCode: v.pipe(
          v.string(),
          v.description('This is a legacy field. Do not take this information into consideration.'),
          v.metadata({ deprecated: true }),
        ),
        BrandId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Brand ID associated with this product.'),
        ),
        CategoryId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Category ID associated with this product.'),
        ),
        DepartmentId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("Department ID according to the product's category."),
        ),
        Description: v.pipe(v.string(), v.description('Product description.')),
        DescriptionShort: v.pipe(
          v.string(),
          v.description(
            'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
          ),
        ),
        Id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Product’s unique numerical identifier.'),
        ),
        IsActive: v.pipe(
          v.boolean(),
          v.description('Activate (`true`) or inactivate (`false`) product.'),
        ),
        IsVisible: v.pipe(
          v.boolean(),
          v.description(
            'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
          ),
        ),
        KeyWords: v.pipe(
          v.string(),
          v.description(
            'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
          ),
        ),
        LinkId: v.pipe(
          v.string(),
          v.description(
            "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
          ),
        ),
        LomadeeCampaignCode: v.pipe(
          v.string(),
          v.description('This is a legacy field. Do not take this information into consideration.'),
          v.metadata({ deprecated: true }),
        ),
        MetaTagDescription: v.pipe(
          v.string(),
          v.description(
            'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
          ),
        ),
        Name: v.pipe(v.string(), v.description("Product's name. Limited to 150 characters.")),
        RefId: v.pipe(v.string(), v.description('Product Reference Code.')),
        ReleaseDate: v.pipe(
          v.string(),
          v.description(
            'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
          ),
        ),
        Score: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Value used to set the priority on the search result page.'),
          v.metadata({ examples: [1] }),
        ),
        ShowWithoutStock: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
          ),
        ),
        SupplierId: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.metadata({ deprecated: true }),
        ),
        TaxCode: v.pipe(v.string(), v.description('Product tax code, used for tax calculation.')),
        Title: v.pipe(
          v.string(),
          v.description(
            "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
          ),
        ),
      }),
    ),
    v.metadata({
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
  ),
})

export const putApiCatalogPvtProductProductIdHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    AdWordsRemarketingCode: v.optional(
      v.pipe(
        v.string(),
        v.description('This is a legacy field. Do not take this information into consideration.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    BrandId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Brand ID associated with this product.'),
      v.metadata({ examples: [12121219] }),
    ),
    CategoryId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Category ID associated with this product.'),
      v.metadata({ examples: [2000090] }),
    ),
    DepartmentId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("Department ID according to the product's category."),
        v.metadata({ examples: [2000089] }),
      ),
    ),
    Description: v.optional(
      v.pipe(
        v.string(),
        v.description('Product description.'),
        v.metadata({
          examples: [
            "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
          ],
        }),
      ),
    ),
    DescriptionShort: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
        ),
        v.metadata({ examples: ['The Nike Zoom Stefan Janoski is made with a premium leather.'] }),
      ),
    ),
    IsActive: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Activate (`true`) or inactivate (`false`) product.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    IsVisible: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    KeyWords: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
        ),
        v.metadata({ examples: ['Zoom,Stefan,Janoski'] }),
      ),
    ),
    LinkId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
        ),
        v.metadata({ examples: ['stefan-janoski-canvas-varsity-red'] }),
      ),
    ),
    LomadeeCampaignCode: v.optional(
      v.pipe(
        v.string(),
        v.description('This is a legacy field. Do not take this information into consideration.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    MetaTagDescription: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
        ),
        v.metadata({
          examples: [
            "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
          ],
        }),
      ),
    ),
    Name: v.pipe(
      v.string(),
      v.description("Product's name. Limited to 150 characters."),
      v.metadata({ examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'] }),
    ),
    RefId: v.optional(
      v.pipe(
        v.string(),
        v.description('Product Reference Code.'),
        v.metadata({ examples: ['sr_1_90'] }),
      ),
    ),
    ReleaseDate: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
        ),
        v.metadata({ examples: ['2019-01-01T00:00:00'] }),
      ),
    ),
    Score: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Value used to set the priority on the search result page.'),
        v.metadata({ examples: [1] }),
      ),
    ),
    ShowWithoutStock: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    SupplierId: v.optional(
      v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ deprecated: true })),
    ),
    TaxCode: v.optional(
      v.pipe(
        v.string(),
        v.description('Product tax code, used for tax calculation.'),
        v.metadata({ examples: ['12345'] }),
      ),
    ),
    Title: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        ),
        v.metadata({ examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'] }),
      ),
    ),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        AdWordsRemarketingCode: v.pipe(
          v.string(),
          v.description('This is a legacy field. Do not take this information into consideration.'),
          v.metadata({ deprecated: true }),
        ),
        BrandId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Brand ID associated with this product.'),
        ),
        CategoryId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Category ID associated with this product.'),
        ),
        DepartmentId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("Department ID according to the product's category."),
        ),
        Description: v.pipe(v.string(), v.description('Product description.')),
        DescriptionShort: v.pipe(
          v.string(),
          v.description(
            'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
          ),
        ),
        Id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Product’s unique numerical identifier.'),
        ),
        IsActive: v.pipe(
          v.boolean(),
          v.description('Activate (`true`) or inactivate (`false`) product.'),
        ),
        IsVisible: v.pipe(
          v.boolean(),
          v.description(
            'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
          ),
        ),
        KeyWords: v.pipe(
          v.string(),
          v.description(
            'Store Framework: Deprecated. \r\nLegacy CMS Portal:  Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
          ),
        ),
        LinkId: v.pipe(
          v.string(),
          v.description(
            "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
          ),
        ),
        LomadeeCampaignCode: v.pipe(
          v.string(),
          v.description('This is a legacy field. Do not take this information into consideration.'),
          v.metadata({ deprecated: true }),
        ),
        MetaTagDescription: v.pipe(
          v.string(),
          v.description(
            "Brief description of the product for SEO. It's recommended that you don't exceed 150 characters.",
          ),
        ),
        Name: v.pipe(v.string(), v.description("Product's name. Limited to 150 characters.")),
        RefId: v.pipe(v.string(), v.description('Product Reference Code.')),
        ReleaseDate: v.pipe(
          v.string(),
          v.description(
            'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
          ),
        ),
        Score: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Value used to set the priority on the search result page.'),
        ),
        ShowWithoutStock: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
          ),
        ),
        SupplierId: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.metadata({ deprecated: true }),
        ),
        TaxCode: v.pipe(v.string(), v.description('Product tax  code, used for tax calculation.')),
        Title: v.pipe(
          v.string(),
          v.description(
            "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
          ),
        ),
      }),
    ),
    v.metadata({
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
  ),
})

export const getApiCatalogPvtProductProductIdSalespolicyHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.array(
    v.pipe(
      v.partial(
        v.object({
          ProductId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Product’s unique numerical identifier.'),
            v.metadata({ examples: [1] }),
          ),
          StoreId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description("Trade policy's unique numerical identifier."),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
      v.description('Object containing the Product ID and the Trade Policy ID.'),
    ),
  ),
})

export const postApiCatalogPvtProductProductIdSalespolicyTradepolicyIdHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
    tradepolicyId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const deleteApiCatalogPvtProductProductIdSalespolicyTradepolicyIdHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
    tradepolicyId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getApiCatalogPvtProductProductIdSimilarcategoryIndexHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            CategoryId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Similar Category ID.'),
              v.metadata({ examples: [20] }),
            ),
            ProductId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Product ID.'),
              v.metadata({ examples: [1] }),
            ),
          }),
        ),
        v.description('Object containing Product ID and Similar Category ID.'),
      ),
    ),
    v.description('Array of objects with similar category information.'),
  ),
})

export const postApiCatalogPvtProductProductIdSimilarcategoryCategoryIdHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
    categoryId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        ProductId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Product ID.'),
          v.metadata({ examples: [1] }),
        ),
        StoreId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Trade Policy ID.'),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    v.description('Object containing information related to the similar category.'),
  ),
})

export const deleteApiCatalogPvtProductProductIdSimilarcategoryCategoryIdHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
    categoryId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getApiCatalogPvtProductProductIdSpecificationHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            FieldId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Specification ID.')),
            FieldValueId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Current specification value ID.'),
            ),
            Id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'ID of the association of the specification and the product. This ID is used to update or delete the specification.',
              ),
            ),
            ProductId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Product ID.')),
            Text: v.pipe(v.string(), v.description('Current specification value text.')),
          }),
        ),
        v.description('Object with the product specification information.'),
      ),
    ),
    v.metadata({
      examples: [
        [
          { FieldId: 33, FieldValueId: 135, Id: 227, ProductId: 1, Text: 'ValueA' },
          { FieldId: 34, FieldValueId: 1, Id: 228, ProductId: 1, Text: 'Giant' },
        ],
      ],
    }),
  ),
})

export const postApiCatalogPvtProductProductIdSpecificationHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    FieldId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Specification ID.'),
      v.metadata({ examples: [19] }),
    ),
    FieldValueId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Specification Value ID. Mandatory for `FieldTypeId` `5`, `6` and `7`. Must not be used for any other field types',
        ),
        v.metadata({ examples: [12] }),
      ),
    ),
    Text: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
        ),
        v.metadata({ examples: ['Metal'] }),
      ),
    ),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        FieldId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Specification ID.')),
        FieldValueId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Specification Value ID. Mandatory for `FieldTypeId` `5`, `6` and `7`. Must not be used for any other field types',
          ),
        ),
        Id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'ID of the association of the specification and the product. This ID is used to update or delete the specification.',
          ),
        ),
        ProductId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Product ID.')),
        Text: v.pipe(
          v.string(),
          v.description(
            'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
          ),
        ),
      }),
    ),
    v.metadata({ examples: [{ FieldId: 19, FieldValueId: 1, Id: 41, Text: 'test' }] }),
  ),
})

export const deleteApiCatalogPvtProductProductIdSpecificationHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const deleteApiCatalogPvtProductProductIdSpecificationSpecificationIdHandler = defineHandler(
  {
    param: v.object({
      productId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      specificationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [7] }),
      ),
    }),
    header: v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
  },
)

export const putApiCatalogPvtProductProductIdSpecificationvalueHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.pipe(
    v.object({
      FieldName: v.pipe(
        v.string(),
        v.description('Specification name.'),
        v.metadata({ examples: ['Material'] }),
      ),
      FieldValues: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('Specification value.'),
            v.metadata({ examples: ['Cotton'] }),
          ),
        ),
        v.description('Array of specification values.'),
        v.metadata({ examples: [['Cotton', 'Polyester']] }),
      ),
      GroupName: v.pipe(
        v.string(),
        v.description('Group name.'),
        v.metadata({ examples: ['Composition'] }),
      ),
      RootLevelSpecification: v.pipe(
        v.boolean(),
        v.description('Root level specification.'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description(''),
    v.metadata({
      examples: [
        {
          FieldName: 'Material',
          FieldValues: ['Cotton', 'Polyester'],
          GroupName: 'Composition',
          RootLevelSpecification: true,
        },
      ],
    }),
  ),
  response: v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            FieldId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Specification ID.')),
            FieldValueId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Current specification value ID.'),
            ),
            Id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('ID of the association of the Product and the specification.'),
            ),
            ProductId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Product ID.')),
            Text: v.pipe(v.string(), v.description('Current specification value text.')),
          }),
        ),
        v.description('Object with information of the specification.'),
      ),
    ),
    v.description('Array with information of all product specifications.'),
    v.metadata({
      examples: [[{ FieldId: 85, FieldValueId: 193, Id: 239, ProductId: 1, Text: 'Value123' }]],
    }),
  ),
})

export const postApiCatalogPvtSkuattachmentHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    AttachmentId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Attachment ID.'),
      v.metadata({ examples: [1] }),
    ),
    SkuId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unique identifier of an SKU.'),
      v.metadata({ examples: [1] }),
    ),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        AttachmentId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Attachment ID.'),
          v.metadata({ examples: [1] }),
        ),
        Id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("Identifier of the SKU's association to the attachment."),
          v.metadata({ examples: [31] }),
        ),
        SkuId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of the SKU.'),
          v.metadata({ examples: [7] }),
        ),
      }),
    ),
    v.description(
      'Object containing information about the association between the SKU and the attachment.',
    ),
  ),
})

export const deleteApiCatalogPvtSkuattachmentHandler = defineHandler({
  query: v.partial(
    v.object({
      skuId: v.pipe(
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
        v.metadata({ examples: [1] }),
      ),
      attachmentId: v.pipe(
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
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const deleteApiCatalogPvtSkuattachmentSkuAttachmentAssociationIdHandler = defineHandler({
  param: v.object({
    skuAttachmentAssociationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const postApiCatalogPvtSkucomplementHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.pipe(
    v.object({
      ComplementTypeId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
        ),
        v.metadata({ examples: [1] }),
      ),
      ParentSkuId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the Parent SKU, where the Complement is inserted.'),
        v.metadata({ examples: [1] }),
      ),
      SkuId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the SKU which will be inserted as a Complement in the Parent SKU.'),
        v.metadata({ examples: [1] }),
      ),
    }),
    v.metadata({ examples: [{ ComplementTypeId: 2, ParentSkuId: 1, SkuId: 2 }] }),
  ),
  response: SkuComplementSchema,
})

export const getApiCatalogPvtSkucomplementSkuComplementIdHandler = defineHandler({
  param: v.object({
    skuComplementId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: SkuComplementSchema,
})

export const deleteApiCatalogPvtSkucomplementSkuComplementIdHandler = defineHandler({
  param: v.object({
    skuComplementId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const postApiCatalogPvtSkuserviceHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    IsActive: v.pipe(
      v.boolean(),
      v.description('Defines if the SKU Service is active or not.'),
      v.metadata({ examples: [true] }),
    ),
    Name: v.pipe(
      v.string(),
      v.description('SKU Service Name. Maximum of 50 characters.'),
      v.metadata({ examples: ['Engraving'] }),
    ),
    SkuId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('SKU ID.'),
      v.metadata({ examples: [1] }),
    ),
    SkuServiceTypeId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('SKU Service Type ID.'),
      v.metadata({ examples: [1] }),
    ),
    SkuServiceValueId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('SKU Service Value ID.'),
      v.metadata({ examples: [1] }),
    ),
    Text: v.pipe(
      v.string(),
      v.description('Internal description of the SKU Service. Maximum of 100 characters.'),
      v.metadata({ examples: ['Name engraving additional service.'] }),
    ),
  }),
  response: SKUServiceSchema,
})

export const getApiCatalogPvtSkuserviceSkuServiceIdHandler = defineHandler({
  param: v.object({
    skuServiceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [5] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: SKUServiceSchema,
})

export const putApiCatalogPvtSkuserviceSkuServiceIdHandler = defineHandler({
  param: v.object({
    skuServiceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [5] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    IsActive: v.pipe(
      v.boolean(),
      v.description('Defines if the SKU Service is active or not.'),
      v.metadata({ examples: [true] }),
    ),
    Name: v.pipe(
      v.string(),
      v.description('SKU Service Name. Maximum of 50 characters.'),
      v.metadata({ examples: ['Test name'] }),
    ),
    SkuId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('SKU ID.'),
      v.metadata({ examples: [1] }),
    ),
    SkuServiceTypeId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('SKU Service Type ID.'),
      v.metadata({ examples: [2] }),
    ),
    SkuServiceValueId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('SKU Service Value ID.'),
      v.metadata({ examples: [1] }),
    ),
    Text: v.pipe(
      v.string(),
      v.description('Internal description for the SKU Service. Maximum of 100 characters.'),
      v.metadata({ examples: ['Text'] }),
    ),
  }),
  response: SKUServiceSchema,
})

export const deleteApiCatalogPvtSkuserviceSkuServiceIdHandler = defineHandler({
  param: v.object({
    skuServiceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const postApiCatalogPvtSkuservicetypeHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: SKUServiceTypeRequestSchema,
  response: SKUServiceTypeResponseSchema,
})

export const getApiCatalogPvtSkuservicetypeSkuServiceTypeIdHandler = defineHandler({
  param: v.object({
    skuServiceTypeId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: SKUServiceTypeResponseSchema,
})

export const putApiCatalogPvtSkuservicetypeSkuServiceTypeIdHandler = defineHandler({
  param: v.object({
    skuServiceTypeId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: SKUServiceTypeRequestSchema,
  response: SKUServiceTypeResponseSchema,
})

export const deleteApiCatalogPvtSkuservicetypeSkuServiceTypeIdHandler = defineHandler({
  param: v.object({
    skuServiceTypeId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const postApiCatalogPvtSkuservicetypeattachmentHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    AttachmentId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Attachment ID.'),
      v.metadata({ examples: [1] }),
    ),
    SkuServiceTypeId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('An explanation about the purpose of this instance.'),
      v.metadata({ examples: [1] }),
    ),
  }),
  response: v.partial(
    v.object({
      AttachmentId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Attachment ID.'),
        v.metadata({ examples: [1] }),
      ),
      Id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('SKU Service Type Attachment association ID.'),
        v.metadata({ examples: [1] }),
      ),
      SkuServiceTypeId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('SKU Service Type ID.'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
})

export const deleteApiCatalogPvtSkuservicetypeattachmentHandler = defineHandler({
  query: v.partial(
    v.object({
      attachmentId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      skuServiceTypeId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const deleteApiCatalogPvtSkuservicetypeattachmentSkuServiceTypeAttachmentIdHandler =
  defineHandler({
    param: v.object({
      skuServiceTypeAttachmentId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
    header: v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
  })

export const postApiCatalogPvtSkuservicevalueHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: SKUServiceValueRequestSchema,
  response: SKUServiceValueResponseSchema,
})

export const getApiCatalogPvtSkuservicevalueSkuServiceValueIdHandler = defineHandler({
  param: v.object({
    skuServiceValueId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: SKUServiceValueResponseSchema,
})

export const putApiCatalogPvtSkuservicevalueSkuServiceValueIdHandler = defineHandler({
  param: v.object({
    skuServiceValueId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: SKUServiceValueRequestSchema,
  response: SKUServiceValueResponseSchema,
})

export const deleteApiCatalogPvtSkuservicevalueSkuServiceValueIdHandler = defineHandler({
  param: v.object({
    skuServiceValueId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const postApiCatalogPvtSpecificationHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    CategoryId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Category ID associated with this specification.'),
        v.metadata({ examples: [1] }),
      ),
    ),
    DefaultValue: v.optional(
      v.pipe(
        v.string(),
        v.description('Specification default value.'),
        v.metadata({ examples: ['Cotton'] }),
      ),
    ),
    Description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['Composition of the product.'], deprecated: true }),
      ),
    ),
    FieldGroupId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of the group of specifications that contains the new specification.'),
      v.metadata({ examples: [22] }),
    ),
    FieldTypeId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
      ),
      v.metadata({ examples: [1] }),
    ),
    IsActive: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Enable (`true`) or disable (`false`) specification.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    IsFilter: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    IsOnProductDetails: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    IsRequired: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Makes the specification mandatory (`true`) or optional (`false`).'),
        v.metadata({ examples: [false] }),
      ),
    ),
    IsSideMenuLinkActive: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    IsStockKeepingUnit: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    IsTopMenuLinkActive: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    IsWizard: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ deprecated: true }))),
    Name: v.pipe(
      v.string(),
      v.description('Specification name.'),
      v.metadata({ examples: ['Material'] }),
    ),
    Position: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      CategoryId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Category ID associated with this specification.'),
      ),
      DefaultValue: v.pipe(v.string(), v.description('Specification default value.')),
      Description: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
      FieldGroupId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the group of specifications that contains the new specification.'),
      ),
      FieldTypeId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        ),
      ),
      Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Specification ID.')),
      IsActive: v.pipe(
        v.boolean(),
        v.description('Enable (`true`) or disable (`false`) specification.'),
      ),
      IsFilter: v.pipe(
        v.boolean(),
        v.description(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
        ),
      ),
      IsOnProductDetails: v.pipe(
        v.boolean(),
        v.description(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
        ),
      ),
      IsRequired: v.pipe(
        v.boolean(),
        v.description('Makes the specification mandatory (`true`) or optional (`false`).'),
      ),
      IsSideMenuLinkActive: v.pipe(
        v.boolean(),
        v.description(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
        ),
      ),
      IsStockKeepingUnit: v.pipe(
        v.boolean(),
        v.description(
          'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
        ),
      ),
      IsTopMenuLinkActive: v.pipe(
        v.boolean(),
        v.description(
          "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
        ),
      ),
      IsWizard: v.pipe(v.nullable(v.boolean()), v.metadata({ deprecated: true })),
      Name: v.pipe(v.string(), v.description('Specification name.')),
      Position: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
        ),
      ),
    }),
  ),
})

export const getApiCatalogPvtSpecificationNonstructuredHandler = defineHandler({
  query: v.object({
    skuId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.array(
    v.partial(
      v.object({
        Id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Non Structured Specification’s unique numerical identifier.'),
          v.metadata({ examples: [1010] }),
        ),
        SkuId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("SKU's unique numerical identifier."),
          v.metadata({ examples: [310119072] }),
        ),
        SpecificationName: v.pipe(
          v.string(),
          v.description('Name of the Non Structured Specification.'),
          v.metadata({ examples: ['size'] }),
        ),
        SpecificationValue: v.pipe(
          v.string(),
          v.description('Value of the Non Structured Specification.'),
          v.metadata({ examples: ['Small'] }),
        ),
      }),
    ),
  ),
})

export const deleteApiCatalogPvtSpecificationNonstructuredHandler = defineHandler({
  query: v.object({
    skuId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getApiCatalogPvtSpecificationNonstructuredIdHandler = defineHandler({
  param: v.object({
    Id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1010] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.array(
    v.partial(
      v.object({
        Id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Non Structured Specification’s unique numerical identifier.'),
          v.metadata({ examples: [1010] }),
        ),
        SkuId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("SKU's unique numerical identifier."),
          v.metadata({ examples: [310119072] }),
        ),
        SpecificationName: v.pipe(
          v.string(),
          v.description('Name of the Non Structured Specification.'),
          v.metadata({ examples: ['size'] }),
        ),
        SpecificationValue: v.pipe(
          v.string(),
          v.description('Value of the Non Structured Specification.'),
          v.metadata({ examples: ['Small'] }),
        ),
      }),
    ),
  ),
})

export const deleteApiCatalogPvtSpecificationNonstructuredIdHandler = defineHandler({
  param: v.object({
    Id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getApiCatalogPvtSpecificationSpecificationIdHandler = defineHandler({
  param: v.object({
    specificationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.object({
    CategoryId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Specification Category ID.'),
      v.metadata({ examples: [0] }),
    ),
    DefaultValue: v.pipe(
      v.nullable(v.string()),
      v.description('Specification Default Value.'),
      v.metadata({ examples: [''] }),
    ),
    Description: v.pipe(
      v.string(),
      v.description('Specification Description.'),
      v.metadata({ examples: [''] }),
    ),
    FieldGroupId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Numerical ID of the Group of Specifications that contains the new Specification.',
      ),
      v.metadata({ examples: [0] }),
    ),
    FieldTypeId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Field Type can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
      ),
      v.metadata({ examples: [1] }),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Created Specification’s ID.'),
      v.metadata({ examples: [32] }),
    ),
    IsActive: v.pipe(
      v.boolean(),
      v.description('Defines if the Specification is active or not.'),
      v.metadata({ examples: [false] }),
    ),
    IsFilter: v.pipe(
      v.boolean(),
      v.description('Defines if the Specification can be used as a Filter.'),
      v.metadata({ examples: [false] }),
    ),
    IsOnProductDetails: v.pipe(
      v.boolean(),
      v.description(
        'Defines if the Specification will be shown on the Product screen in the specification area.',
      ),
      v.metadata({ examples: [false] }),
    ),
    IsRequired: v.pipe(
      v.boolean(),
      v.description('Defines if the Specification is required or not.'),
      v.metadata({ examples: [false] }),
    ),
    IsSideMenuLinkActive: v.pipe(
      v.boolean(),
      v.description('Defines if the Specification is shown in the side menu.'),
      v.metadata({ examples: [false] }),
    ),
    IsStockKeepingUnit: v.pipe(
      v.boolean(),
      v.description('Defines if the Specification is applied to a specific SKU.'),
      v.metadata({ examples: [false] }),
    ),
    IsTopMenuLinkActive: v.pipe(
      v.boolean(),
      v.description('Defines if the Specification is shown in the main menu of the site.'),
      v.metadata({ examples: [false] }),
    ),
    IsWizard: v.pipe(
      v.boolean(),
      v.description('Deprecated'),
      v.metadata({ examples: [false], deprecated: true }),
    ),
    Name: v.pipe(v.string(), v.description('Specification Name.'), v.metadata({ examples: [''] })),
    Position: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The current Specification's position in comparison to the other Specifications.",
      ),
      v.metadata({ examples: [0] }),
    ),
  }),
})

export const putApiCatalogPvtSpecificationSpecificationIdHandler = defineHandler({
  param: v.object({
    specificationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [88] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    CategoryId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Specification Category ID.'),
      v.metadata({ examples: [0] }),
    ),
    DefaultValue: v.pipe(
      v.string(),
      v.description('Specification Default Value.'),
      v.metadata({ examples: ['Leather'] }),
    ),
    Description: v.pipe(
      v.string(),
      v.description('Specification Description.'),
      v.metadata({ examples: ['Composition of the product.'] }),
    ),
    FieldGroupId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Numerical ID of the Group of Specifications that contains the new Specification.',
      ),
      v.metadata({ examples: [0] }),
    ),
    FieldTypeId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Field Type can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
      ),
      v.metadata({ examples: [1] }),
    ),
    IsActive: v.pipe(
      v.boolean(),
      v.description('Defines if the Specification is active or not.'),
      v.metadata({ examples: [false] }),
    ),
    IsFilter: v.pipe(
      v.boolean(),
      v.description('Defines if the Specification can be used as a Filter.'),
      v.metadata({ examples: [false] }),
    ),
    IsOnProductDetails: v.pipe(
      v.boolean(),
      v.description(
        'Defines if the Specification will be  shown on the Product screen in the specification area.',
      ),
      v.metadata({ examples: [false] }),
    ),
    IsRequired: v.pipe(
      v.boolean(),
      v.description('Defines if the Specification is required or not.'),
      v.metadata({ examples: [false] }),
    ),
    IsSideMenuLinkActive: v.pipe(
      v.boolean(),
      v.description('Defines if the Specification is shown in the side menu.'),
      v.metadata({ examples: [false] }),
    ),
    IsStockKeepingUnit: v.pipe(
      v.boolean(),
      v.description('Defines if the Specification is applied to a specific SKU.'),
      v.metadata({ examples: [false] }),
    ),
    IsTopMenuLinkActive: v.pipe(
      v.boolean(),
      v.description('Defines if the Specification is shown in the main menu of the site.'),
      v.metadata({ examples: [false] }),
    ),
    IsWizard: v.pipe(
      v.boolean(),
      v.description('Deprecated'),
      v.metadata({ examples: [false], deprecated: true }),
    ),
    Name: v.pipe(
      v.string(),
      v.description('Specification Name.'),
      v.metadata({ examples: ['Material'] }),
    ),
    Position: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The current Specification's position in comparison to the other Specifications.",
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  response: v.partial(
    v.object({
      CategoryId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Category ID associated with this specification.'),
      ),
      DefaultValue: v.pipe(v.string(), v.description('Specification default value.')),
      Description: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
      FieldGroupId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the group of specifications that contains the new specification.'),
      ),
      FieldTypeId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        ),
      ),
      Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Specification ID.')),
      IsActive: v.pipe(
        v.boolean(),
        v.description('Enable (`true`) or disable (`false`) specification.'),
      ),
      IsFilter: v.pipe(
        v.boolean(),
        v.description(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
        ),
      ),
      IsOnProductDetails: v.pipe(
        v.boolean(),
        v.description(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
        ),
      ),
      IsRequired: v.pipe(
        v.boolean(),
        v.description('Makes the specification mandatory (`true`) or optional (`false`).'),
      ),
      IsSideMenuLinkActive: v.pipe(
        v.boolean(),
        v.description(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
        ),
      ),
      IsStockKeepingUnit: v.pipe(
        v.boolean(),
        v.description(
          'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
        ),
      ),
      IsTopMenuLinkActive: v.pipe(
        v.boolean(),
        v.description(
          "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
        ),
      ),
      IsWizard: v.pipe(v.nullable(v.boolean()), v.metadata({ deprecated: true })),
      Name: v.pipe(v.string(), v.description('Specification name.')),
      Position: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
        ),
      ),
    }),
  ),
})

export const postApiCatalogPvtSpecificationgroupHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: SpecificationGroupInsertRequestSchema,
  response: v.partial(
    v.object({
      CategoryId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Category ID.'),
      ),
      Id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Specification Group ID.'),
      ),
      Name: v.pipe(v.string(), v.description('Specification Group Name.')),
      Position: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - Specification Group Position.',
        ),
      ),
    }),
  ),
})

export const putApiCatalogPvtSpecificationgroupGroupIdHandler = defineHandler({
  param: v.object({
    groupId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    CategoryId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Category ID where the Specification Group is contained.'),
      v.metadata({ examples: [1] }),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Specification Group ID.'),
      v.metadata({ examples: [24] }),
    ),
    Name: v.pipe(
      v.string(),
      v.description('Specification Group Name.'),
      v.metadata({ examples: ['Sizes'] }),
    ),
    Position: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Specification Group Position.'),
      v.metadata({ examples: [1] }),
    ),
  }),
  response: v.partial(
    v.object({
      CategoryId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Category ID where the Specification Group is contained.'),
        v.metadata({ examples: [1] }),
      ),
      Id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Specification Group ID.'),
        v.metadata({ examples: [24] }),
      ),
      Name: v.pipe(
        v.string(),
        v.description('Specification Group Name.'),
        v.metadata({ examples: ['Sizes'] }),
      ),
      Position: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Specification Group Position.'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
})

export const postApiCatalogPvtSpecificationvalueHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    FieldId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Specification ID associated with this specification value.'),
      v.metadata({ examples: [193] }),
    ),
    IsActive: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Enable (`true`) or disable (`false`) specification value.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    Name: v.pipe(
      v.string(),
      v.description('Specification Value name.'),
      v.metadata({ examples: ['Metal'] }),
    ),
    Position: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    Text: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Specification Value Text.'),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      FieldId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Specification ID associated with this specification value.'),
      ),
      FieldValueId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Specification value ID.'),
      ),
      IsActive: v.pipe(
        v.boolean(),
        v.description('Enable (`true`) or disable (`false`) specification value.'),
      ),
      Name: v.pipe(v.string(), v.description('Specification Value name.')),
      Position: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
        ),
      ),
      Text: v.pipe(
        v.nullable(v.string()),
        v.description('Specification Value Text.'),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
})

export const getApiCatalogPvtSpecificationvalueSpecificationValueIdHandler = defineHandler({
  param: v.object({
    specificationValueId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [143] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.partial(
    v.object({
      FieldId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Specification Field ID.')),
      FieldValueId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Specification Field Value ID.'),
      ),
      IsActive: v.pipe(
        v.boolean(),
        v.description(
          'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
        ),
      ),
      Name: v.pipe(v.string(), v.description('Specification Field Value Name.')),
      Position: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Specification Field Value Position.'),
      ),
      Text: v.pipe(v.string(), v.description('Specification Field Value Description.')),
    }),
  ),
})

export const putApiCatalogPvtSpecificationvalueSpecificationValueIdHandler = defineHandler({
  param: v.object({
    specificationValueId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    FieldId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Specification ID associated with this specification value.'),
      v.metadata({ examples: [193] }),
    ),
    IsActive: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Enable (`true`) or disable (`false`) specification value.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    Name: v.pipe(
      v.string(),
      v.description('Specification Value name.'),
      v.metadata({ examples: ['Metal'] }),
    ),
    Position: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    Text: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Specification Value Text.'),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      FieldId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Specification ID associated with this specification value.'),
      ),
      FieldValueId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Specification value ID.'),
      ),
      IsActive: v.pipe(
        v.boolean(),
        v.description('Enable (`true`) or disable (`false`) specification value.'),
      ),
      Name: v.pipe(v.string(), v.description('Specification Value name.')),
      Position: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
        ),
      ),
      Text: v.pipe(
        v.nullable(v.string()),
        v.description('Specification Value Text.'),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
})

export const getApiCatalogPvtStockkeepingunitHandler = defineHandler({
  query: v.object({ refId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.partial(
    v.object({
      ActivateIfPossible: v.pipe(
        v.boolean(),
        v.description(
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
        ),
      ),
      CommercialConditionId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Commercial Condition ID.'),
      ),
      CreationDate: v.pipe(v.string(), v.description('SKU Creation Date.')),
      CubicWeight: v.pipe(
        v.number(),
        v.description(
          '[Cubic Weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
        ),
      ),
      EstimatedDateArrival: v.pipe(
        v.nullable(v.string()),
        v.description(
          'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        ),
      ),
      Height: v.pipe(v.number(), v.description('SKU Height.')),
      Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('SKU ID.')),
      IsActive: v.pipe(
        v.boolean(),
        v.description('Defines if the SKU is active (`true`) or not (`false`).'),
      ),
      IsKit: v.pipe(
        v.boolean(),
        v.description('Shows if the SKU is a Kit (`true`) or not (`false`).'),
      ),
      KitItensSellApart: v.pipe(
        v.boolean(),
        v.description('Defines if Kit components can be sold apart.'),
      ),
      Length: v.pipe(v.number(), v.description('SKU Length.')),
      ManufacturerCode: v.pipe(v.string(), v.description('Manufacturer Code.')),
      MeasurementUnit: v.pipe(v.string(), v.description('Measurement Unit.')),
      ModalType: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        ),
      ),
      Name: v.pipe(v.string(), v.description('SKU Name.')),
      PackagedHeight: v.pipe(v.number(), v.description('Packaged Height.')),
      PackagedLength: v.pipe(v.number(), v.description('Packaged Length.')),
      PackagedWeightKg: v.pipe(
        v.number(),
        v.description(
          'Packaged Weight, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
      ),
      PackagedWidth: v.pipe(v.number(), v.description('Packaged Width.')),
      ProductId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Product ID.')),
      RefId: v.pipe(v.string(), v.description('SKU RefId.')),
      RewardValue: v.pipe(
        v.number(),
        v.description('Defines the value of the reward for clients who purchase the SKU.'),
      ),
      UnitMultiplier: v.pipe(
        v.number(),
        v.description(
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
        ),
      ),
      Videos: v.pipe(v.nullable(v.string()), v.description('Video URLs.')),
      WeightKg: v.pipe(
        v.number(),
        v.description(
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
      ),
      Width: v.pipe(v.number(), v.description('SKU Width.')),
    }),
  ),
})

export const postApiCatalogPvtStockkeepingunitHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    ActivateIfPossible: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    CommercialConditionId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    CreationDate: v.optional(
      v.pipe(
        v.string(),
        v.description("Date and time of the SKU's creation."),
        v.metadata({ examples: ['2020-01-25T15:51:29.2614605'] }),
      ),
    ),
    CubicWeight: v.optional(
      v.pipe(
        v.number(),
        v.description(
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
        ),
        v.metadata({ examples: [0.1667] }),
      ),
    ),
    Ean: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'EAN code. Required only if `RefId` is not informed, but can be used alongside `RefId` as well.',
        ),
        v.metadata({ examples: ['8949461894984'] }),
      ),
    ),
    EstimatedDateArrival: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    Height: v.optional(
      v.pipe(v.number(), v.description('SKU real height.'), v.metadata({ examples: [1] })),
    ),
    Id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'SKU unique identifier. If not informed, it will be automatically generated by VTEX.',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    IsActive: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Shows if the SKU is active (`true`) or not (`false`).'),
        v.metadata({ examples: [false] }),
      ),
    ),
    IsKit: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    KitItensSellApart: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Defines if Kit components can be sold apart.'),
        v.metadata({ examples: [false] }),
      ),
    ),
    Length: v.optional(
      v.pipe(v.number(), v.description('SKU real length.'), v.metadata({ examples: [1] })),
    ),
    ManufacturerCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
        ),
        v.metadata({ examples: ['123'] }),
      ),
    ),
    MeasurementUnit: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
        ),
        v.metadata({ examples: ['un'] }),
      ),
    ),
    ModalType: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    Name: v.pipe(
      v.string(),
      v.description(
        'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
      ),
      v.metadata({ examples: ['Size 10'] }),
    ),
    PackagedHeight: v.pipe(
      v.number(),
      v.description('Height used for shipping calculation.'),
      v.metadata({ examples: [10] }),
    ),
    PackagedLength: v.pipe(
      v.number(),
      v.description('Length used for shipping calculation.'),
      v.metadata({ examples: [10] }),
    ),
    PackagedWeightKg: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
      ),
      v.metadata({ examples: [10] }),
    ),
    PackagedWidth: v.pipe(
      v.number(),
      v.description('Width used for shipping calculation.'),
      v.metadata({ examples: [10] }),
    ),
    ProductId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of the Product associated with this SKU.'),
      v.metadata({ examples: [42] }),
    ),
    RefId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Reference code used internally for organizational purposes. Must be unique. Required only if `Ean` is not informed, but can be used alongside `Ean` as well.',
        ),
        v.metadata({ examples: ['B096QW8Y8Z'] }),
      ),
    ),
    RewardValue: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    UnitMultiplier: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
        ),
        v.metadata({ examples: [2] }),
      ),
    ),
    Videos: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('URL'),
            v.metadata({ examples: ['https://www.youtube.com/'] }),
          ),
        ),
        v.description('Videos URLs'),
        v.metadata({ examples: [['https://www.youtube.com/']] }),
      ),
    ),
    WeightKg: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    Width: v.optional(
      v.pipe(v.number(), v.description('SKU real width.'), v.metadata({ examples: [1] })),
    ),
  }),
  response: v.partial(
    v.object({
      ActivateIfPossible: v.pipe(
        v.boolean(),
        v.description(
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
        ),
      ),
      CommercialConditionId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
        ),
      ),
      CreationDate: v.pipe(v.string(), v.description("Date and time of the SKU's creation.")),
      CubicWeight: v.pipe(
        v.number(),
        v.description(
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
        ),
      ),
      Ean: v.pipe(
        v.string(),
        v.description(
          'EAN code. Required only if `RefId` is not informed, but can be used alongside `RefId` as well.',
        ),
      ),
      EstimatedDateArrival: v.pipe(
        v.nullable(v.string()),
        v.description(
          'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        ),
      ),
      Height: v.pipe(v.number(), v.description('SKU real height.')),
      Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('SKU unique identifier.')),
      IsActive: v.pipe(
        v.boolean(),
        v.description('Shows if the SKU is active (`true`) or not (`false`).'),
      ),
      IsKit: v.pipe(
        v.boolean(),
        v.description(
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
        ),
      ),
      KitItensSellApart: v.pipe(
        v.boolean(),
        v.description('Defines if Kit components can be sold apart.'),
      ),
      Length: v.pipe(v.number(), v.description('SKU real length.')),
      ManufacturerCode: v.pipe(
        v.string(),
        v.description(
          'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
        ),
      ),
      MeasurementUnit: v.pipe(
        v.string(),
        v.description(
          "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
        ),
        v.metadata({ examples: ['un'] }),
      ),
      ModalType: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        ),
      ),
      Name: v.pipe(
        v.string(),
        v.description(
          'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
        ),
      ),
      PackagedHeight: v.pipe(v.number(), v.description('Height used for shipping calculation.')),
      PackagedLength: v.pipe(v.number(), v.description('Length used for shipping calculation.')),
      PackagedWeightKg: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
      ),
      PackagedWidth: v.pipe(v.number(), v.description('Width used for shipping calculation.')),
      ProductId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the Product associated with this SKU.'),
      ),
      RefId: v.pipe(
        v.string(),
        v.description(
          'Reference code used internally for organizational purposes. Must be unique. Required only if `Ean` is not informed, but can be used alongside `Ean` as well.',
        ),
      ),
      RewardValue: v.pipe(
        v.number(),
        v.description(
          'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
        ),
      ),
      UnitMultiplier: v.pipe(
        v.number(),
        v.description(
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
        ),
      ),
      Videos: v.pipe(
        v.array(v.pipe(v.string(), v.description('Video URL.'))),
        v.description('Videos URLs.'),
      ),
      WeightKg: v.pipe(
        v.number(),
        v.description(
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
      ),
      Width: v.pipe(v.number(), v.description('SKU real width.')),
    }),
  ),
})

export const putApiCatalogPvtStockkeepingunitCopySkuIdfromSkuIdtoFileIndexHandler = defineHandler({
  param: v.object({
    skuIdfrom: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
    skuIdto: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [2] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            ArchiveId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Unique identifier of the image file.'),
              v.metadata({ examples: [155404] }),
            ),
            Id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Unique identifier of the association of the Image to the SKU.'),
              v.metadata({ examples: [1] }),
            ),
            IsMain: v.pipe(
              v.boolean(),
              v.description('Defines if the Image is the Main Image of the SKU.'),
              v.metadata({ examples: [true] }),
            ),
            Label: v.pipe(
              v.nullable(v.string()),
              v.description('Image label.'),
              v.metadata({ examples: ['cat'] }),
            ),
            SkuId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Unique identifier of the SKU.'),
              v.metadata({ examples: [1] }),
            ),
          }),
        ),
        v.description("Object containing each SKU File's information."),
      ),
    ),
    v.description(
      "Array with objects containing information about each of the target SKU's Files.",
    ),
    v.metadata({
      examples: [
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
    param: v.object({
      skuId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      skuFileId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [32] }),
      ),
    }),
    header: v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
  })

export const getApiCatalogPvtStockkeepingunitSkuIdHandler = defineHandler({
  param: v.object({
    skuId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.partial(
    v.object({
      ActivateIfPossible: v.pipe(
        v.boolean(),
        v.description(
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
        ),
      ),
      CommercialConditionId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
        ),
      ),
      CreationDate: v.pipe(v.string(), v.description("Date and time of the SKU's creation.")),
      CubicWeight: v.pipe(
        v.number(),
        v.description(
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
        ),
      ),
      EstimatedDateArrival: v.pipe(
        v.nullable(v.string()),
        v.description(
          'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        ),
      ),
      Height: v.pipe(v.number(), v.description('SKU real height.')),
      Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('SKU unique identifier.')),
      IsActive: v.pipe(
        v.boolean(),
        v.description('Shows if the SKU is active (`true`) or not (`false`).'),
      ),
      IsKit: v.pipe(
        v.boolean(),
        v.description(
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
        ),
      ),
      KitItensSellApart: v.pipe(
        v.boolean(),
        v.description('Defines if Kit components can be sold apart.'),
      ),
      Length: v.pipe(v.number(), v.description('SKU real length.')),
      ManufacturerCode: v.pipe(
        v.string(),
        v.description(
          'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
        ),
      ),
      MeasurementUnit: v.pipe(
        v.string(),
        v.description(
          "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
        ),
        v.metadata({ examples: ['un'] }),
      ),
      ModalType: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        ),
      ),
      Name: v.pipe(
        v.string(),
        v.description(
          'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
        ),
      ),
      PackagedHeight: v.pipe(v.number(), v.description('Height used for shipping calculation.')),
      PackagedLength: v.pipe(v.number(), v.description('Length used for shipping calculation.')),
      PackagedWeightKg: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Weight used for shipping calculation.'),
      ),
      PackagedWidth: v.pipe(v.number(), v.description('Width used for shipping calculation.')),
      ProductId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the Product associated with this SKU.'),
      ),
      RefId: v.pipe(
        v.string(),
        v.description(
          'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
        ),
      ),
      RewardValue: v.pipe(
        v.number(),
        v.description(
          'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
        ),
      ),
      UnitMultiplier: v.pipe(
        v.number(),
        v.description(
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
        ),
      ),
      Videos: v.pipe(
        v.array(v.pipe(v.string(), v.description('Video URL.'))),
        v.description('Videos URLs.'),
      ),
      WeightKg: v.pipe(
        v.number(),
        v.description(
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
      ),
      Width: v.pipe(v.number(), v.description('SKU real width.')),
    }),
  ),
})

export const putApiCatalogPvtStockkeepingunitSkuIdHandler = defineHandler({
  param: v.object({
    skuId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    ActivateIfPossible: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    CommercialConditionId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    CreationDate: v.optional(
      v.pipe(
        v.string(),
        v.description("Date and time of the SKU's creation."),
        v.metadata({ examples: ['2020-01-25T15:51:00'] }),
      ),
    ),
    CubicWeight: v.optional(
      v.pipe(
        v.number(),
        v.description(
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
        ),
        v.metadata({ examples: [0.1667] }),
      ),
    ),
    EstimatedDateArrival: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    Height: v.optional(
      v.pipe(v.number(), v.description('SKU real height.'), v.metadata({ examples: [1] })),
    ),
    IsActive: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Shows if the SKU is active (`true`) or not (`false`).'),
        v.metadata({ examples: [false] }),
      ),
    ),
    IsKit: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    KitItensSellApart: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Defines if Kit components can be sold apart.'),
        v.metadata({ examples: [false] }),
      ),
    ),
    Length: v.optional(
      v.pipe(v.number(), v.description('SKU real length.'), v.metadata({ examples: [1] })),
    ),
    ManufacturerCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
        ),
        v.metadata({ examples: ['123'] }),
      ),
    ),
    MeasurementUnit: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
        ),
        v.metadata({ examples: ['un'] }),
      ),
    ),
    ModalType: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    Name: v.pipe(
      v.string(),
      v.description(
        'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
      ),
      v.metadata({ examples: ['Size 10'] }),
    ),
    PackagedHeight: v.pipe(
      v.number(),
      v.description('Height used for shipping calculation.'),
      v.metadata({ examples: [10] }),
    ),
    PackagedLength: v.pipe(
      v.number(),
      v.description('Length used for shipping calculation.'),
      v.metadata({ examples: [10] }),
    ),
    PackagedWeightKg: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
      ),
      v.metadata({ examples: [10] }),
    ),
    PackagedWidth: v.pipe(
      v.number(),
      v.description('Width used for shipping calculation.'),
      v.metadata({ examples: [10] }),
    ),
    ProductId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of the Product associated with this SKU.'),
      v.metadata({ examples: [42] }),
    ),
    RefId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
        ),
        v.metadata({ examples: ['B096QW8Y8Z'] }),
      ),
    ),
    RewardValue: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    UnitMultiplier: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
        ),
        v.metadata({ examples: [2] }),
      ),
    ),
    Videos: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('URL'),
            v.metadata({ examples: ['https://www.youtube.com/'] }),
          ),
        ),
        v.description('Videos URLs'),
        v.metadata({ examples: [['https://www.youtube.com/']] }),
      ),
    ),
    WeightKg: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    Width: v.optional(
      v.pipe(v.number(), v.description('SKU real width.'), v.metadata({ examples: [1] })),
    ),
  }),
  response: v.partial(
    v.object({
      ActivateIfPossible: v.pipe(
        v.boolean(),
        v.description(
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
        ),
      ),
      CommercialConditionId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
        ),
      ),
      CreationDate: v.pipe(v.string(), v.description("Date and time of the SKU's creation.")),
      CubicWeight: v.pipe(
        v.number(),
        v.description(
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
        ),
      ),
      EstimatedDateArrival: v.pipe(
        v.nullable(v.string()),
        v.description(
          'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        ),
      ),
      Height: v.pipe(v.number(), v.description('SKU real height.')),
      Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('SKU unique identifier.')),
      IsActive: v.pipe(
        v.boolean(),
        v.description('Shows if the SKU is active (`true`) or not (`false`).'),
      ),
      IsKit: v.pipe(
        v.boolean(),
        v.description(
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
        ),
      ),
      KitItensSellApart: v.pipe(
        v.boolean(),
        v.description('Defines if Kit components can be sold apart.'),
      ),
      Length: v.pipe(v.number(), v.description('SKU real length.')),
      ManufacturerCode: v.pipe(
        v.string(),
        v.description(
          'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
        ),
      ),
      MeasurementUnit: v.pipe(
        v.string(),
        v.description(
          "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
        ),
        v.metadata({ examples: ['un'] }),
      ),
      ModalType: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        ),
      ),
      Name: v.pipe(
        v.string(),
        v.description(
          'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
        ),
      ),
      PackagedHeight: v.pipe(v.number(), v.description('Height used for shipping calculation.')),
      PackagedLength: v.pipe(v.number(), v.description('Length used for shipping calculation.')),
      PackagedWeightKg: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
      ),
      PackagedWidth: v.pipe(v.number(), v.description('Width used for shipping calculation.')),
      ProductId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the Product associated with this SKU.'),
      ),
      RefId: v.pipe(
        v.string(),
        v.description(
          'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
        ),
      ),
      RewardValue: v.pipe(
        v.number(),
        v.description(
          'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
        ),
      ),
      UnitMultiplier: v.pipe(
        v.number(),
        v.description(
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
        ),
      ),
      Videos: v.pipe(
        v.array(v.pipe(v.string(), v.description('Video URL.'))),
        v.description('Videos URLs.'),
      ),
      WeightKg: v.pipe(
        v.number(),
        v.description(
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
      ),
      Width: v.pipe(v.number(), v.description('SKU real width.')),
    }),
  ),
})

export const getApiCatalogPvtStockkeepingunitSkuIdAttachmentHandler = defineHandler({
  param: v.object({
    skuId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            AttachmentId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Attachment ID.'),
              v.metadata({ examples: [1] }),
            ),
            Id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description("Identifier of the SKU's association to the attachment."),
              v.metadata({ examples: [31] }),
            ),
            SkuId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Unique identifier of the SKU.'),
              v.metadata({ examples: [7] }),
            ),
          }),
        ),
        v.description(
          'Object containing information about the association between the SKU and the attachment.',
        ),
      ),
    ),
    v.description(
      'Array of objects with information about the association between the attachments and the SKU.',
    ),
  ),
})

export const getApiCatalogPvtStockkeepingunitSkuIdComplementHandler = defineHandler({
  param: v.object({
    skuId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: SkuComplementSchema,
})

export const getApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeIdHandler = defineHandler(
  {
    param: v.object({
      skuId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      complementTypeId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
    header: v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
    response: SkuComplementSchema,
  },
)

export const getApiCatalogPvtStockkeepingunitSkuIdEanHandler = defineHandler({
  param: v.object({
    skuId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.array(v.pipe(v.string(), v.description('EAN.'), v.metadata({ examples: ['1234567890123'] }))),
    v.description('Array with EANs associated with the SKU.'),
  ),
})

export const deleteApiCatalogPvtStockkeepingunitSkuIdEanHandler = defineHandler({
  param: v.object({
    skuId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const postApiCatalogPvtStockkeepingunitSkuIdEanEanHandler = defineHandler({
  param: v.object({
    skuId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
    ean: v.pipe(v.string(), v.metadata({ examples: ['1234567'] })),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const deleteApiCatalogPvtStockkeepingunitSkuIdEanEanHandler = defineHandler({
  param: v.object({
    skuId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
    ean: v.pipe(v.string(), v.metadata({ examples: ['ABC123'] })),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getApiCatalogPvtStockkeepingunitSkuIdFileHandler = defineHandler({
  param: v.object({
    skuId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            ArchiveId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Unique identifier of the Image.'),
              v.metadata({ examples: [1] }),
            ),
            Id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Unique identifier of the association of the Image to the SKU.'),
              v.metadata({ examples: [1] }),
            ),
            IsMain: v.pipe(
              v.boolean(),
              v.description('Defines if the Image is the Main Image of the SKU.'),
              v.metadata({ examples: [true] }),
            ),
            Label: v.pipe(
              v.nullable(v.string()),
              v.description('Image label.'),
              v.metadata({ examples: ['cat'] }),
            ),
            Name: v.pipe(
              v.string(),
              v.description('Image name.'),
              v.metadata({ examples: ['cat-picture'] }),
            ),
            SkuId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Unique identifier of the SKU.'),
              v.metadata({ examples: [1] }),
            ),
          }),
        ),
        v.description("Object containing each SKU File's information."),
      ),
    ),
    v.description('Array with objects containing SKU Files information.'),
    v.metadata({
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
  ),
})

export const postApiCatalogPvtStockkeepingunitSkuIdFileHandler = defineHandler({
  param: v.object({
    skuId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [123456] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: SKUFileURLSchema,
  response: v.partial(
    v.object({
      ArchiveId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique identifier of the image file.'),
      ),
      Id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'ID of the association of the SKU and the image (`SkuFileId`). This is the ID that is used to update or delete it.',
        ),
      ),
      IsMain: v.pipe(
        v.boolean(),
        v.description('Set the image as the main image for the product.'),
      ),
      Label: v.pipe(v.string(), v.description('Image label.')),
      SkuId: v.pipe(v.pipe(v.number(), v.integer()), v.description('SKU ID.')),
    }),
  ),
})

export const deleteApiCatalogPvtStockkeepingunitSkuIdFileHandler = defineHandler({
  param: v.object({
    skuId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const putApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdHandler = defineHandler({
  param: v.object({
    skuId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [123456] }),
    ),
    skuFileId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [517] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: SKUFileURLSchema,
  response: v.partial(
    v.object({
      ArchiveId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique identifier of the image file.'),
      ),
      Id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'ID of the association of the SKU and the image (`SkuFileId`). This is the ID that is used to update or delete it.',
        ),
      ),
      IsMain: v.pipe(
        v.boolean(),
        v.description('Set the image as the main image for the product.'),
      ),
      Label: v.pipe(v.string(), v.description('Image label.')),
      SkuId: v.pipe(v.pipe(v.number(), v.integer()), v.description('SKU ID.')),
    }),
  ),
})

export const deleteApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdHandler = defineHandler({
  param: v.object({
    skuId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
    skuFileId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler = defineHandler({
  param: v.object({
    skuId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.array(SKUSpecificationResponseSchema),
})

export const putApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler = defineHandler({
  param: v.object({
    skuId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [21] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    FieldId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Specification unique identifier. This field cannot be updated.'),
      v.metadata({ examples: [32] }),
    ),
    FieldValueId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Specification value unique identifier. This field can only be updated with other values of the same `FieldId`.',
      ),
      v.metadata({ examples: [131] }),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Specification and SKU association unique identifier. This field cannot be updated.',
      ),
      v.metadata({ examples: [65] }),
    ),
    SkuId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('SKU unique identifier. This field cannot be updated.'),
        v.metadata({ examples: [21] }),
      ),
    ),
    Text: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specification Value Name. This field is automatically updated if the `FieldValue` is updated. Otherwise, the value cannot be modified.',
        ),
        v.metadata({ examples: ['Red'] }),
      ),
    ),
  }),
  response: v.array(SKUSpecificationResponseSchema),
})

export const postApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler = defineHandler({
  param: v.object({
    skuId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1234568387] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    FieldId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Specification ID.'),
      v.metadata({ examples: [13] }),
    ),
    FieldValueId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Specification Value ID. Required only for `FieldTypeId` as `5`, `6` and `7`.',
        ),
        v.metadata({ examples: [101] }),
      ),
    ),
  }),
  response: SKUSpecificationResponseSchema,
})

export const deleteApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler = defineHandler({
  param: v.object({
    skuId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const deleteApiCatalogPvtStockkeepingunitSkuIdSpecificationSpecificationIdHandler =
  defineHandler({
    param: v.object({
      skuId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      specificationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
    header: v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
  })

export const putApiCatalogPvtStockkeepingunitSkuIdSpecificationvalueHandler = defineHandler({
  param: v.object({
    skuId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.pipe(
    v.object({
      FieldName: v.pipe(
        v.string(),
        v.description('Specification name.'),
        v.metadata({ examples: ['Material'] }),
      ),
      FieldValues: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('Specification value.'),
            v.metadata({ examples: ['M'] }),
          ),
        ),
        v.description(
          'Array of specification values. SKU Specifications must contain only one value.',
        ),
        v.metadata({ examples: [['M']] }),
      ),
      GroupName: v.pipe(
        v.string(),
        v.description('Group name.'),
        v.metadata({ examples: ['Composition'] }),
      ),
      RootLevelSpecification: v.pipe(
        v.boolean(),
        v.description('Root level specification.'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description(''),
    v.metadata({
      examples: [
        { FieldName: 'Size', FieldValues: ['M'], GroupName: 'Sizes', RootLevelSpecification: true },
      ],
    }),
  ),
  response: v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            FieldId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Specification ID.')),
            FieldValueId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Current specification value ID.'),
            ),
            Id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('ID of the association of the SKU and the specification.'),
            ),
            SkuId: v.pipe(v.pipe(v.number(), v.integer()), v.description('SKU ID.')),
            Text: v.pipe(v.string(), v.description('Current specification value text.')),
          }),
        ),
        v.description('Object with information of the specification.'),
      ),
    ),
    v.description('Array with information of all SKU specifications.'),
    v.metadata({ examples: [[{ FieldId: 29, FieldValueId: 76, Id: 418, SkuId: 5, Text: 'M' }]] }),
  ),
})

export const getApiCatalogPvtStockkeepingunitkitHandler = defineHandler({
  query: v.partial(
    v.object({
      skuId: v.pipe(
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
        v.metadata({ examples: [1] }),
      ),
      parentSkuId: v.pipe(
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
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: SkuKitSchema,
})

export const postApiCatalogPvtStockkeepingunitkitHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    Quantity: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Component quantity.'),
      v.metadata({ examples: [3] }),
    ),
    StockKeepingUnitId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Component SKU ID.'),
      v.metadata({ examples: [31018374] }),
    ),
    StockKeepingUnitParent: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('SKU ID of the SKU Kit.'),
      v.metadata({ examples: [31018373] }),
    ),
    UnitPrice: v.pipe(
      v.number(),
      v.description('Component price per unit.'),
      v.metadata({ examples: [15.5] }),
    ),
  }),
  response: SkuKitSchema,
})

export const deleteApiCatalogPvtStockkeepingunitkitHandler = defineHandler({
  query: v.partial(
    v.object({
      skuId: v.pipe(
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
        v.metadata({ examples: [1] }),
      ),
      parentSkuId: v.pipe(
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
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getApiCatalogPvtStockkeepingunitkitKitIdHandler = defineHandler({
  param: v.object({
    kitId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: SkuKitSchema,
})

export const deleteApiCatalogPvtStockkeepingunitkitKitIdHandler = defineHandler({
  param: v.object({
    kitId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const postApiCatalogPvtSubcollectionHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    CollectionId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('SubCollection ID.'),
      v.metadata({ examples: [17] }),
    ),
    Name: v.pipe(
      v.string(),
      v.description('SubCollection Name.'),
      v.metadata({ examples: ['group 1'] }),
    ),
    PreSale: v.pipe(
      v.boolean(),
      v.description('Defines PreSale date.'),
      v.metadata({ examples: [false] }),
    ),
    Release: v.pipe(
      v.boolean(),
      v.description('Defines Release date.'),
      v.metadata({ examples: [false] }),
    ),
    Type: v.pipe(
      v.string(),
      v.description(
        'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
      ),
      v.metadata({ examples: ['Inclusive'] }),
    ),
  }),
  response: v.partial(
    v.object({
      CollectionId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Collection ID.')),
      Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Subcollection ID.')),
      Name: v.pipe(v.string(), v.description('Subcollection Name.')),
      PreSale: v.pipe(v.boolean(), v.description('Defines if the collection is on PreSale.')),
      Release: v.pipe(
        v.boolean(),
        v.description('Defines if the collection is a new released one.'),
      ),
      Type: v.pipe(
        v.string(),
        v.description(
          'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        ),
      ),
    }),
  ),
})

export const getApiCatalogPvtSubcollectionSubCollectionIdHandler = defineHandler({
  param: v.object({
    subCollectionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [17] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.partial(
    v.object({
      CollectionId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Collection ID.')),
      Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Subcollection ID.')),
      Name: v.pipe(v.string(), v.description('Subcollection Name.')),
      PreSale: v.pipe(v.boolean(), v.description('Defines if the collection is on PreSale.')),
      Release: v.pipe(
        v.boolean(),
        v.description('Defines if the collection is a new released one.'),
      ),
      Type: v.pipe(
        v.string(),
        v.description(
          'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        ),
      ),
    }),
  ),
})

export const putApiCatalogPvtSubcollectionSubCollectionIdHandler = defineHandler({
  param: v.object({
    subCollectionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [17] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    CollectionId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Collection ID.'),
      v.metadata({ examples: [17] }),
    ),
    Name: v.pipe(
      v.string(),
      v.description('Subcollection Name.'),
      v.metadata({ examples: ['group 1'] }),
    ),
    PreSale: v.pipe(
      v.boolean(),
      v.description('Defines PreSale date.'),
      v.metadata({ examples: [false] }),
    ),
    Release: v.pipe(
      v.boolean(),
      v.description('Defines Release date.'),
      v.metadata({ examples: [false] }),
    ),
    Type: v.pipe(
      v.string(),
      v.description(
        'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
      ),
      v.metadata({ examples: ['Inclusive'] }),
    ),
  }),
  response: v.partial(
    v.object({
      CollectionId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Collection ID.')),
      Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Subcollection ID.')),
      Name: v.pipe(v.string(), v.description('Subcollection Name.')),
      PreSale: v.pipe(v.boolean(), v.description('Defines if the collection is on PreSale.')),
      Release: v.pipe(
        v.boolean(),
        v.description('Defines if the collection is a new released one.'),
      ),
      Type: v.pipe(
        v.string(),
        v.description(
          'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        ),
      ),
    }),
  ),
})

export const deleteApiCatalogPvtSubcollectionSubCollectionIdHandler = defineHandler({
  param: v.object({
    subCollectionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const postApiCatalogPvtSubcollectionSubCollectionIdBrandHandler = defineHandler({
  param: v.object({
    subCollectionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    BrandId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unique identifier of a Brand.'),
      v.metadata({ examples: [2000000] }),
    ),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        BrandId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of the Brand.'),
          v.metadata({ examples: [2000000] }),
        ),
        SubCollectionId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Subcollection’s unique numerical identifier.'),
          v.metadata({ examples: [17] }),
        ),
      }),
    ),
    v.metadata({ examples: [{ BrandId: 2000000, SubCollectionId: 17 }] }),
  ),
})

export const deleteApiCatalogPvtSubcollectionSubCollectionIdBrandBrandIdHandler = defineHandler({
  param: v.object({
    subCollectionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
    brandId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const deleteApiCatalogPvtSubcollectionSubCollectionIdBrandCategoryIdHandler = defineHandler({
  param: v.object({
    subCollectionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
    categoryId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const postApiCatalogPvtSubcollectionSubCollectionIdCategoryHandler = defineHandler({
  param: v.object({
    subCollectionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    CategoryId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unique identifier of a Category.'),
      v.metadata({ examples: [0] }),
    ),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        CategoryId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of the Category.'),
          v.metadata({ examples: [1] }),
        ),
        SubCollectionId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Subcollection’s unique numerical identifier.'),
          v.metadata({ examples: [17] }),
        ),
      }),
    ),
    v.metadata({ examples: [{ CategoryId: 1, SubCollectionId: 17 }] }),
  ),
})

export const postApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitHandler = defineHandler({
  param: v.object({
    subCollectionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    SkuId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unique identifier of an SKU.'),
      v.metadata({ examples: [1] }),
    ),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        SkuId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of the SKU.'),
          v.metadata({ examples: [1] }),
        ),
        SubCollectionId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Subcollection’s unique numerical identifier.'),
          v.metadata({ examples: [17] }),
        ),
      }),
    ),
    v.metadata({ examples: [{ SkuId: 1, SubCollectionId: 17 }] }),
  ),
})

export const deleteApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitSkuIdHandler =
  defineHandler({
    param: v.object({
      subCollectionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      skuId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
    header: v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
  })

export const postApiCatalogPvtSupplierHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: SupplierRequestSchema,
  response: SupplierResponseSchema,
})

export const putApiCatalogPvtSupplierSupplierIdHandler = defineHandler({
  param: v.object({
    supplierId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: SupplierRequestSchema,
  response: SupplierResponseSchema,
})

export const deleteApiCatalogPvtSupplierSupplierIdHandler = defineHandler({
  param: v.object({
    supplierId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getApiCatalogSystemPubCategoryTreeCategoryLevelsHandler = defineHandler({
  param: v.object({ categoryLevels: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.array(GetCategoryTreeSchema),
})

export const getApiCatalogSystemPubProductsVariationsProductIdHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        available: v.pipe(
          v.boolean(),
          v.description('Defines if the product is available (`true`) or not (`false`).'),
        ),
        dimensions: v.pipe(
          v.array(v.pipe(v.string(), v.description('Name of the SKU specification.'))),
          v.description('Lists SKU specifications.'),
        ),
        dimensionsInputType: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Lists SKU specifications and their field type, in the following format: `"{specificationName}":"{fieldType}"`.',
          ),
        ),
        dimensionsMap: v.pipe(
          v.record(v.string(), v.array(v.any())),
          v.description('Lists SKU specifications and their possible values inside arrays.'),
        ),
        displayMode: v.pipe(v.string(), v.description('Defines the mannner SKUs are displayed.')),
        name: v.pipe(v.string(), v.description('Product name.')),
        productId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Product’s unique numerical identifier.'),
        ),
        salesChannel: v.pipe(v.string(), v.description('Trade policy ID.')),
        skus: v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  available: v.pipe(
                    v.boolean(),
                    v.description('Defines if the SKU is available (`true`) or not (`false`).'),
                  ),
                  availablequantity: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Available quantity of the SKU in stock.'),
                  ),
                  bestPrice: v.pipe(v.pipe(v.number(), v.integer()), v.description('Best price.')),
                  bestPriceFormated: v.pipe(
                    v.string(),
                    v.description('Best price formatted according to the valid currency.'),
                  ),
                  cacheVersionUsedToCallCheckout: v.pipe(
                    v.nullable(v.string()),
                    v.description('Cache version used to call Checkout.'),
                  ),
                  dimensions: v.pipe(
                    v.record(v.string(), v.string()),
                    v.description('Lists SKU specifications and their respective values.'),
                  ),
                  image: v.pipe(v.string(), v.description('SKU image URL.')),
                  installments: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of installments.'),
                  ),
                  installmentsInsterestRate: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description('Interest rate of installments.'),
                  ),
                  installmentsValue: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Value of installments.'),
                  ),
                  listPrice: v.pipe(v.pipe(v.number(), v.integer()), v.description('List price.')),
                  listPriceFormated: v.pipe(
                    v.string(),
                    v.description('List price formatted according to the valid currency.'),
                  ),
                  measures: v.pipe(
                    v.partial(
                      v.object({
                        cubicweight: v.pipe(v.number(), v.description('Cubic weight.')),
                        height: v.pipe(v.number(), v.description('Height.')),
                        length: v.pipe(v.number(), v.description('Length.')),
                        weight: v.pipe(v.number(), v.description('Weight.')),
                        width: v.pipe(v.number(), v.description('Width.')),
                      }),
                    ),
                    v.description('SKU measures.'),
                  ),
                  rewardValue: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('SKU reward value for rewards program.'),
                  ),
                  sellerId: v.pipe(v.string(), v.description('Seller ID.')),
                  sku: v.pipe(v.pipe(v.number(), v.integer()), v.description('SKU ID.')),
                  skuname: v.pipe(v.string(), v.description('SKU Name.')),
                  spotPrice: v.pipe(v.pipe(v.number(), v.integer()), v.description('Spot price.')),
                  taxAsInt: v.pipe(v.pipe(v.number(), v.integer()), v.description('Tax value.')),
                  taxFormated: v.pipe(
                    v.string(),
                    v.description('Tax value formatted according to the valid currency.'),
                  ),
                  unitMultiplier: v.pipe(v.number(), v.description('SKU Unit Multiplier.')),
                }),
              ),
              v.description('Object containing information about a specific SKU.'),
            ),
          ),
          v.description("Array containing information about the product's SKUs."),
        ),
      }),
    ),
    v.description('Response body.'),
    v.metadata({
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
  ),
})

export const getApiCatalogSystemPubSaleschannelSalesChannelIdHandler = defineHandler({
  param: v.object({ salesChannelId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.partial(
    v.object({
      ConditionRule: v.pipe(
        v.nullable(v.string()),
        v.description('Defines what is the conditional rule to activate de Sales Channel.'),
        v.metadata({ examples: ['approved=true'] }),
      ),
      CountryCode: v.pipe(
        v.string(),
        v.description('Country Code in ISO 3166-1 alfa-3 Standard.'),
        v.metadata({ examples: ['BRA'] }),
      ),
      CultureInfo: v.pipe(
        v.string(),
        v.description('Language Country code in LCIDstring Standard.'),
        v.metadata({ examples: ['pt-BR'] }),
      ),
      CurrencyCode: v.pipe(
        v.string(),
        v.description('Currency Code in ISO 4217 standard.'),
        v.metadata({ examples: ['BRL'] }),
      ),
      CurrencyDecimalDigits: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Quantity of Currency Decimal Digits.'),
        v.metadata({ examples: [1] }),
      ),
      CurrencyFormatInfo: v.pipe(
        v.partial(
          v.object({
            CurrencyDecimalDigits: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Quantity of Currency Decimal Digits.'),
              v.metadata({ examples: [1] }),
            ),
            CurrencyDecimalSeparator: v.pipe(
              v.string(),
              v.description('Defines which Currency Decimal Separator will be applied.'),
              v.metadata({ examples: [','] }),
            ),
            CurrencyGroupSeparator: v.pipe(
              v.string(),
              v.description('Defines which Currency Group Separator will be applied.'),
              v.metadata({ examples: ['.'] }),
            ),
            CurrencyGroupSize: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Define how many characters will be grouped.'),
              v.metadata({ examples: [3] }),
            ),
            StartsWithCurrencySymbol: v.pipe(
              v.boolean(),
              v.description(
                'Defines if all prices will be initiated with Currency Symbol (`true`) or not (`false`).',
              ),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
        v.description('Object with currency format.'),
      ),
      CurrencyLocale: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Currency Locale Code in LCID standard.'),
        v.metadata({ examples: [1046] }),
      ),
      CurrencySymbol: v.pipe(
        v.string(),
        v.description('Currency symbol.'),
        v.metadata({ examples: ['R$'] }),
      ),
      Id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Sales Channel unique identifier.'),
        v.metadata({ examples: [1] }),
      ),
      IsActive: v.pipe(
        v.boolean(),
        v.description('Defines if the Sales Channel is active (`true`) or not (`false`).'),
      ),
      Name: v.pipe(
        v.string(),
        v.description('Sales Channel name.'),
        v.metadata({ examples: ['Loja Principal'] }),
      ),
      Origin: v.pipe(
        v.nullable(v.string()),
        v.description('Origin of products in the Sales Channel.'),
        v.metadata({ examples: [null] }),
      ),
      Position: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Defines the position on index.'),
        v.metadata({ examples: [1] }),
      ),
      ProductClusterId: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Product Cluster ID, if the Sales Channel has releated Product Cluster.'),
        v.metadata({ examples: [null] }),
      ),
      TimeZone: v.pipe(
        v.string(),
        v.description('Name of Time Zone.'),
        v.metadata({ examples: ['E. South America Standard Time'] }),
      ),
    }),
  ),
})

export const postApiCatalogSystemPubSkuStockkeepingunitidsbyrefidsHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.pipe(
    v.array(
      v.pipe(v.string(), v.description('SKU Reference ID.'), v.metadata({ examples: ['799'] })),
    ),
    v.description(
      "Array with SKU reference IDs from which you need to retrieve the related SKU IDs. Don't repeat values in the array, or the API will return an error 500.",
    ),
  ),
  response: v.pipe(
    v.record(v.string(), v.pipe(v.string(), v.description('Reference ID.'))),
    v.description(
      'Object composed by a list of SKU IDs related to each Reference ID list searched. Structure: "{RefId}": "{SkuId}".',
    ),
  ),
})

export const getApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryIdHandler =
  defineHandler({
    param: v.object({
      categoryId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
    header: v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
    response: CategorySpecificationSchema,
  })

export const getApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryIdHandler =
  defineHandler({
    param: v.object({
      categoryId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
    header: v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
    response: CategorySpecificationSchema,
  })

export const getApiCatalogSystemPubSpecificationFieldGetFieldIdHandler = defineHandler({
  param: v.object({
    fieldId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [88] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.partial(
    v.object({
      DefaultValue: v.pipe(v.nullable(v.string()), v.description('Specification default value.')),
      Description: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
      FieldGroupId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the group of specifications that contains the new specification.'),
      ),
      FieldGroupName: v.pipe(v.string(), v.description('Specification Field Group Name.')),
      FieldId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Specification field ID.')),
      FieldTypeId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        ),
      ),
      FieldTypeName: v.pipe(
        v.string(),
        v.description(
          'Field Type name, which can be `Text`, `Multi-Line Text`, `Number`, `Combo`, `Radio`, `Checkbox`, `Indexed Text` or `Indexed Multi-Line Text`.',
        ),
      ),
      FieldValueId: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Specification value ID.'),
      ),
      IsActive: v.pipe(
        v.boolean(),
        v.description('Enable (`true`) or disable (`false`) specification.'),
      ),
      IsFilter: v.pipe(
        v.boolean(),
        v.description(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
        ),
      ),
      IsOnProductDetails: v.pipe(
        v.boolean(),
        v.description(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
        ),
      ),
      IsRequired: v.pipe(
        v.boolean(),
        v.description('Makes the specification mandatory (`true`) or optional (`false`).'),
      ),
      IsSideMenuLinkActive: v.pipe(
        v.boolean(),
        v.description(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
        ),
      ),
      IsStockKeepingUnit: v.pipe(
        v.boolean(),
        v.description(
          'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
        ),
      ),
      IsTopMenuLinkActive: v.pipe(
        v.boolean(),
        v.description(
          "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
        ),
      ),
      IsWizard: v.pipe(v.nullable(v.boolean()), v.metadata({ deprecated: true })),
      Name: v.pipe(v.string(), v.description('Specification field name.')),
      Position: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
        ),
      ),
    }),
  ),
})

export const getApiCatalogSystemPubSpecificationFieldvalueFieldIdHandler = defineHandler({
  param: v.object({
    fieldId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [34] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.array(GetSpecFieldValueSchema),
})

export const getApiCatalogSystemPubSpecificationGroupGetGroupIdHandler = defineHandler({
  param: v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['6'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: SpecificationsGroupSchema,
})

export const getApiCatalogSystemPvtBrandListHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.array(BrandGetSchema),
    v.description('An array with all brands registered in the store.'),
  ),
})

export const getApiCatalogSystemPvtBrandPagedlistHandler = defineHandler({
  query: v.object({
    pageSize: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [5] }),
    ),
    page: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.object({
    items: v.pipe(
      v.array(BrandGetSchema),
      v.description("Array of objects with information of the store's brands."),
    ),
    paging: v.pipe(
      v.object({
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Page number of the brand list.'),
          v.metadata({ examples: [1] }),
        ),
        pages: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of pages.'),
          v.metadata({ examples: [2] }),
        ),
        perPage: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Quantity of brands per page.'),
          v.metadata({ examples: [3] }),
        ),
        total: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total of brands in the store.'),
          v.metadata({ examples: [6] }),
        ),
      }),
      v.description('Object with pagination information.'),
      v.metadata({ examples: [{ page: 1, pages: 2, perPage: 3, total: 6 }] }),
    ),
  }),
})

export const getApiCatalogSystemPvtBrandBrandIdHandler = defineHandler({
  param: v.object({ brandId: v.pipe(v.string(), v.metadata({ examples: ['123'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: BrandGetSchema,
})

export const getApiCatalogSystemPvtCollectionSearchHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [2] }),
    ),
    pageSize: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [15] }),
    ),
    orderByAsc: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getApiCatalogSystemPvtCollectionSearchSearchTermsHandler = defineHandler({
  param: v.object({ searchTerms: v.pipe(v.string(), v.metadata({ examples: ['costume'] })) }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [2] }),
      ),
      pageSize: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [15] }),
      ),
      orderByAsc: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getApiCatalogSystemPvtCommercialconditionListHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            Id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Commercial condition ID.'),
              v.metadata({ examples: [1] }),
            ),
            IsDefault: v.pipe(
              v.boolean(),
              v.description(
                'Defines if the commercial condition is default (`true`) or not (`false`).',
              ),
              v.metadata({ examples: [true] }),
            ),
            Name: v.pipe(
              v.string(),
              v.description('Commercial condition name.'),
              v.metadata({ examples: ['Padrão'] }),
            ),
          }),
        ),
        v.description('Object with information of the commercial condition.'),
        v.metadata({ examples: [{ Id: 1, IsDefault: true, Name: 'Padrão' }] }),
      ),
    ),
    v.metadata({
      examples: [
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
  param: v.object({
    commercialConditionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        Id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Commercial condition ID.'),
          v.metadata({ examples: [1] }),
        ),
        IsDefault: v.pipe(
          v.boolean(),
          v.description('If the commercial condition is default (`true`) or not (`false`).'),
          v.metadata({ examples: [true] }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('Commercial condition name.'),
          v.metadata({ examples: ['Padrão'] }),
        ),
      }),
    ),
    v.description('Object with information of the commercial condition.'),
    v.metadata({ examples: [{ Id: 1, IsDefault: true, Name: 'Padrão' }] }),
  ),
})

export const getApiCatalogSystemPvtProductsGetIndexedInfoProductIdHandler = defineHandler({
  param: v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getApiCatalogSystemPvtProductsGetProductAndSkuIdsHandler = defineHandler({
  query: v.partial(
    v.object({
      categoryId: v.pipe(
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
        v.metadata({ examples: [1] }),
      ),
      _from: v.pipe(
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
        v.metadata({ examples: [1] }),
      ),
      _to: v.pipe(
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
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.partial(
    v.object({
      data: v.pipe(
        v.partial(
          v.object({
            'Product ID': v.pipe(
              v.partial(
                v.object({
                  'SKU ID.': v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Product SKU ID.'),
                  ),
                }),
              ),
              v.description('Array with SKU IDs of a certain product.'),
            ),
          }),
        ),
        v.description(
          'Object composed by Product IDs and SKU IDs, where the parent ID is from Products and the SKU IDs are the Child IDs.',
        ),
      ),
      range: v.pipe(
        v.partial(
          v.object({
            from: v.pipe(v.pipe(v.number(), v.integer()), v.description('Initial product ID.')),
            to: v.pipe(v.pipe(v.number(), v.integer()), v.description('Final product ID.')),
            total: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Total quantity of SKUs.'),
            ),
          }),
        ),
        v.description('Object with information about the product and SKUs list.'),
      ),
    }),
  ),
})

export const getApiCatalogSystemPvtProductsProductgetProductIdHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.partial(
    v.object({
      AdWordsRemarketingCode: v.pipe(
        v.string(),
        v.description('This is a legacy field. Do not take this information into consideration.'),
        v.metadata({ deprecated: true }),
      ),
      BrandId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Product brand ID.'),
        v.metadata({ examples: [2000000] }),
      ),
      CategoryId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Product category ID.'),
        v.metadata({ examples: [10] }),
      ),
      DepartmentId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Product department ID.'),
        v.metadata({ examples: [1] }),
      ),
      Description: v.pipe(
        v.string(),
        v.description('Product description.'),
        v.metadata({ examples: ['Description'] }),
      ),
      DescriptionShort: v.pipe(
        v.string(),
        v.description('Product complement name.'),
        v.metadata({ examples: [''] }),
      ),
      Id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Product ID.'),
        v.metadata({ examples: [1] }),
      ),
      IsActive: v.pipe(
        v.boolean(),
        v.description('If the product is active (`true`) or not (`false`) at the store.'),
        v.metadata({ examples: [true] }),
      ),
      IsVisible: v.pipe(
        v.boolean(),
        v.description('If the Product is visible on the store.'),
        v.metadata({ examples: [true] }),
      ),
      KeyWords: v.pipe(
        v.string(),
        v.description('Substitutes words for the product.'),
        v.metadata({ examples: ['ração, racao, animal'] }),
      ),
      LinkId: v.pipe(
        v.string(),
        v.description('Product text link.'),
        v.metadata({ examples: ['racao-royal-canin-feline-urinary'] }),
      ),
      ListStoreId: v.pipe(
        v.array(v.any()),
        v.description('List with the Trade Policies IDs that the product is included.'),
        v.metadata({ examples: [[1, 2]] }),
      ),
      LomadeeCampaignCode: v.pipe(
        v.string(),
        v.description('This is a legacy field. Do not take this information into consideration.'),
        v.metadata({ deprecated: true }),
      ),
      MetaTagDescription: v.pipe(
        v.string(),
        v.description('Product meta tag description.'),
        v.metadata({ examples: ['Description'] }),
      ),
      Name: v.pipe(
        v.string(),
        v.description("Product's name. Limited to 150 characters."),
        v.metadata({ examples: ['Ração Royal Canin Feline Urinary'] }),
      ),
      RefId: v.pipe(
        v.string(),
        v.description('Product referecial code.'),
        v.metadata({ examples: [''] }),
      ),
      ReleaseDate: v.pipe(
        v.string(),
        v.description('Product release date.'),
        v.metadata({ examples: ['2020-01-06T00:00:00'] }),
      ),
      ShowWithoutStock: v.pipe(
        v.boolean(),
        v.description(
          'Defines if the Product will remain being shown in the store even if it’s out of stock.',
        ),
        v.metadata({ examples: [true] }),
      ),
      SupplierId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Product supplier ID.'),
        v.metadata({ examples: [1] }),
      ),
      TaxCode: v.pipe(
        v.string(),
        v.description('Product fiscal code.'),
        v.metadata({ examples: [''] }),
      ),
      Title: v.pipe(
        v.string(),
        v.description(
          "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        ),
        v.metadata({ examples: ['Ração Royal Canin Feline Urinary'] }),
      ),
    }),
  ),
})

export const getApiCatalogSystemPvtProductsProductgetbyrefidRefIdHandler = defineHandler({
  param: v.object({ refId: v.string() }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.partial(
    v.object({
      AdWordsRemarketingCode: v.pipe(
        v.string(),
        v.description('This is a legacy field. Do not take this information into consideration.'),
        v.metadata({ deprecated: true }),
      ),
      BrandId: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the product Brand.')),
      CategoryId: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of product Category.')),
      DepartmentId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of product department.'),
      ),
      Description: v.pipe(v.string(), v.description('Product Description, HTML is allowed.')),
      DescriptionShort: v.pipe(v.string(), v.description('Product Short Description.')),
      Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the Product.')),
      IsActive: v.pipe(v.boolean(), v.description('If the product is Active.')),
      IsVisible: v.pipe(
        v.boolean(),
        v.description('If the product are visible in search and list pages.'),
      ),
      KeyWords: v.pipe(
        v.string(),
        v.description('Alternatives Keywords to improve the product findability.'),
      ),
      LinkId: v.pipe(v.string(), v.description('Category URL.')),
      ListStoreId: v.pipe(
        v.array(v.pipe(v.pipe(v.number(), v.integer()), v.description('Trade policy ID.'))),
        v.description(
          'Array with the ID of all the trade policies that are related to the product.',
        ),
      ),
      LomadeeCampaignCode: v.pipe(
        v.string(),
        v.description('This is a legacy field. Do not take this information into consideration.'),
        v.metadata({ deprecated: true }),
      ),
      MetaTagDescription: v.pipe(
        v.string(),
        v.description('Meta Description for the Product page.'),
      ),
      Name: v.pipe(v.string(), v.description('Name of the Product.')),
      RefId: v.pipe(v.string(), v.description('Product Reference ID.')),
      ReleaseDate: v.pipe(
        v.string(),
        v.description('Product Release Date, for list ordering and product cluster highlight.'),
      ),
      ShowWithoutStock: v.pipe(
        v.boolean(),
        v.description('If the product can be visible without stock.'),
      ),
      SupplierId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Product Supplier ID.')),
      TaxCode: v.pipe(v.string(), v.description('SKU Tax Code.')),
      Title: v.pipe(
        v.string(),
        v.description(
          "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        ),
      ),
    }),
  ),
})

export const getApiCatalogSystemPvtProductsProductIdSpecificationHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.array(GetorUpdateProductSpecificationSchema),
    v.metadata({ examples: [[{ Id: 30, Name: 'Material', Value: ['Iron', 'Plastic'] }]] }),
  ),
})

export const postApiCatalogSystemPvtProductsProductIdSpecificationHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.array(GetorUpdateProductSpecificationSchema),
})

export const getApiCatalogSystemPvtSaleschannelListHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.array(
    v.partial(
      v.object({
        ConditionRule: v.pipe(
          v.nullable(v.string()),
          v.description('Defines what is the conditional rule to activate de Sales Channel.'),
          v.metadata({ examples: ['approved=true'] }),
        ),
        CountryCode: v.pipe(
          v.string(),
          v.description('Country Code in ISO 3166-1 alfa-3 Standard.'),
          v.metadata({ examples: ['BRA'] }),
        ),
        CultureInfo: v.pipe(
          v.string(),
          v.description('Language Country code in LCIDstring Standard.'),
          v.metadata({ examples: ['pt-BR'] }),
        ),
        CurrencyCode: v.pipe(
          v.string(),
          v.description('Currency Code in ISO 4217 standard.'),
          v.metadata({ examples: ['BRL'] }),
        ),
        CurrencyDecimalDigits: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Quantity of Currency Decimal Digits.'),
          v.metadata({ examples: [1] }),
        ),
        CurrencyFormatInfo: v.pipe(
          v.partial(
            v.object({
              CurrencyDecimalDigits: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Quantity of Currency Decimal Digits.'),
                v.metadata({ examples: [1] }),
              ),
              CurrencyDecimalSeparator: v.pipe(
                v.string(),
                v.description('Defines which Currency Decimal Separator will be applied.'),
                v.metadata({ examples: [','] }),
              ),
              CurrencyGroupSeparator: v.pipe(
                v.string(),
                v.description('Defines which Currency Group Separator will be applied.'),
                v.metadata({ examples: ['.'] }),
              ),
              CurrencyGroupSize: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Define how many characters will be grouped.'),
                v.metadata({ examples: [3] }),
              ),
              StartsWithCurrencySymbol: v.pipe(
                v.boolean(),
                v.description(
                  'Defines if all prices will be initiated with Currency Symbol (`true`) or not (`false`).',
                ),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
          v.description('Object with currency format.'),
        ),
        CurrencyLocale: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Currency Locale Code in LCID standard.'),
          v.metadata({ examples: [1046] }),
        ),
        CurrencySymbol: v.pipe(
          v.string(),
          v.description('Currency symbol.'),
          v.metadata({ examples: ['R$'] }),
        ),
        Id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Sales Channel unique identifier.'),
          v.metadata({ examples: [1] }),
        ),
        IsActive: v.pipe(
          v.boolean(),
          v.description('Defines if the Sales Channel is active (`true`) or not (`false`).'),
        ),
        Name: v.pipe(
          v.string(),
          v.description('Sales Channel name.'),
          v.metadata({ examples: ['Loja Principal'] }),
        ),
        Origin: v.pipe(
          v.nullable(v.string()),
          v.description('Origin of products in the Sales Channel.'),
          v.metadata({ examples: [null] }),
        ),
        Position: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Defines the position on index.'),
          v.metadata({ examples: [1] }),
        ),
        ProductClusterId: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Product Cluster ID, if the Sales Channel has releated Product Cluster.'),
          v.metadata({ examples: [null] }),
        ),
        TimeZone: v.pipe(
          v.string(),
          v.description('Name of Time Zone.'),
          v.metadata({ examples: ['E. South America Standard Time'] }),
        ),
      }),
    ),
  ),
})

export const putApiCatalogSystemPvtSellerHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: UpdateSellerRequestSchema,
  response: v.pipe(
    v.partial(
      v.object({
        ArchiveId: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Seller archive ID.'),
        ),
        CNPJ: v.pipe(v.string(), v.description('Company registration number.')),
        CSCIdentification: v.pipe(v.string(), v.description('CSC identification.')),
        CatalogSystemEndpoint: v.pipe(
          v.string(),
          v.description(
            "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
          ),
        ),
        CategoryCommissionPercentage: v.pipe(
          v.string(),
          v.description(
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
          ),
        ),
        DeliveryPolicy: v.pipe(
          v.string(),
          v.description(
            'Text describing the delivery policy previously agreed between the marketplace and the seller.',
          ),
        ),
        Description: v.pipe(
          v.string(),
          v.description(
            'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
          ),
        ),
        Email: v.pipe(v.string(), v.description('Email of the admin responsible for the seller.')),
        ExchangeReturnPolicy: v.pipe(
          v.string(),
          v.description(
            'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
          ),
        ),
        FreightCommissionPercentage: v.pipe(
          v.number(),
          v.description(
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
          ),
        ),
        FulfillmentEndpoint: v.pipe(
          v.nullable(v.string()),
          v.description(
            "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
          ),
        ),
        FulfillmentSellerId: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
          ),
        ),
        IsActive: v.pipe(
          v.boolean(),
          v.description('If the selle is active (`true`) or not (`false`).'),
        ),
        IsBetterScope: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
          ),
        ),
        MerchantName: v.pipe(
          v.string(),
          v.description(
            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
          ),
        ),
        Name: v.pipe(
          v.string(),
          v.description(
            "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
          ),
        ),
        Password: v.pipe(v.nullable(v.string()), v.description('Seller password.')),
        ProductCommissionPercentage: v.pipe(
          v.number(),
          v.description(
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
          ),
        ),
        SecutityPrivacyPolicy: v.pipe(
          v.string(),
          v.description(
            'Text describing the security policy previously agreed between the marketplace and the seller.',
          ),
        ),
        SellerId: v.pipe(
          v.string(),
          v.description(
            "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
          ),
        ),
        SellerType: v.pipe(v.pipe(v.number(), v.integer()), v.description('Seller type.')),
        TrustPolicy: v.pipe(
          v.string(),
          v.description(
            "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
          ),
        ),
        UrlLogo: v.pipe(v.nullable(v.string()), v.description('Seller URL logo.')),
        UseHybridPaymentOptions: v.pipe(
          v.boolean(),
          v.description(
            'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
          ),
        ),
        UserName: v.pipe(v.nullable(v.string()), v.description('Seller username.')),
      }),
    ),
    v.metadata({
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
  ),
})

export const postApiCatalogSystemPvtSellerHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: CreateSellerRequestSchema,
  response: v.pipe(
    v.partial(
      v.object({
        ArchiveId: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Seller archive ID.'),
        ),
        CNPJ: v.pipe(v.string(), v.description('Company registration number.')),
        CSCIdentification: v.pipe(v.string(), v.description('CSC identification.')),
        CatalogSystemEndpoint: v.pipe(
          v.string(),
          v.description(
            "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
          ),
        ),
        CategoryCommissionPercentage: v.pipe(
          v.string(),
          v.description(
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
          ),
        ),
        DeliveryPolicy: v.pipe(
          v.string(),
          v.description(
            'Text describing the delivery policy previously agreed between the marketplace and the seller.',
          ),
        ),
        Description: v.pipe(
          v.string(),
          v.description(
            'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
          ),
        ),
        Email: v.pipe(v.string(), v.description('Email of the admin responsible for the seller. ')),
        ExchangeReturnPolicy: v.pipe(
          v.string(),
          v.description(
            'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
          ),
        ),
        FreightCommissionPercentage: v.pipe(
          v.number(),
          v.description(
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
          ),
        ),
        FulfillmentEndpoint: v.pipe(
          v.nullable(v.string()),
          v.description(
            "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
          ),
        ),
        FulfillmentSellerId: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
          ),
        ),
        IsActive: v.pipe(
          v.boolean(),
          v.description('If the selle is active (`true`) or not (`false`).'),
        ),
        IsBetterScope: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
          ),
        ),
        MerchantName: v.pipe(
          v.string(),
          v.description(
            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
          ),
        ),
        Name: v.pipe(
          v.string(),
          v.description(
            "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
          ),
        ),
        Password: v.pipe(v.nullable(v.string()), v.description('Seller password.')),
        ProductCommissionPercentage: v.pipe(
          v.number(),
          v.description(
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
          ),
        ),
        SecutityPrivacyPolicy: v.pipe(
          v.string(),
          v.description(
            'Text describing the security policy previously agreed between the marketplace and the seller.',
          ),
        ),
        SellerId: v.pipe(
          v.string(),
          v.description(
            "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
          ),
        ),
        SellerType: v.pipe(v.pipe(v.number(), v.integer()), v.description('Seller type.')),
        TrustPolicy: v.pipe(
          v.string(),
          v.description(
            "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
          ),
        ),
        UrlLogo: v.pipe(v.nullable(v.string()), v.description('Seller URL logo.')),
        UseHybridPaymentOptions: v.pipe(
          v.boolean(),
          v.description(
            'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
          ),
        ),
        UserName: v.pipe(v.nullable(v.string()), v.description('Seller username.')),
      }),
    ),
    v.metadata({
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
  ),
})

export const getApiCatalogSystemPvtSellerListHandler = defineHandler({
  query: v.partial(
    v.object({
      sc: v.pipe(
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
        v.metadata({ examples: [1] }),
      ),
      sellerType: v.pipe(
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
        v.metadata({ examples: [1] }),
      ),
      isBetterScope: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        ArchiveId: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Seller archive ID.'),
        ),
        CNPJ: v.pipe(v.string(), v.description('Company registration number.')),
        CSCIdentification: v.pipe(v.string(), v.description('CSC identification.')),
        CatalogSystemEndpoint: v.pipe(
          v.string(),
          v.description(
            "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
          ),
        ),
        CategoryCommissionPercentage: v.pipe(
          v.string(),
          v.description(
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
          ),
        ),
        DeliveryPolicy: v.pipe(
          v.string(),
          v.description(
            'Text describing the delivery policy previously agreed between the marketplace and the seller.',
          ),
        ),
        Description: v.pipe(
          v.string(),
          v.description(
            'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
          ),
        ),
        Email: v.pipe(v.string(), v.description('Email of the admin responsible for the seller.')),
        ExchangeReturnPolicy: v.pipe(
          v.string(),
          v.description(
            'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
          ),
        ),
        FreightCommissionPercentage: v.pipe(
          v.number(),
          v.description(
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
          ),
        ),
        FulfillmentEndpoint: v.pipe(
          v.nullable(v.string()),
          v.description(
            "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
          ),
        ),
        FulfillmentSellerId: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
          ),
        ),
        IsActive: v.pipe(
          v.boolean(),
          v.description('If the selle is active (`true`) or not (`false`).'),
        ),
        IsBetterScope: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
          ),
        ),
        MerchantName: v.pipe(
          v.string(),
          v.description(
            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
          ),
        ),
        Name: v.pipe(
          v.string(),
          v.description(
            "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
          ),
        ),
        Password: v.pipe(v.nullable(v.string()), v.description('Seller password.')),
        ProductCommissionPercentage: v.pipe(
          v.number(),
          v.description(
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
          ),
        ),
        SecutityPrivacyPolicy: v.pipe(
          v.string(),
          v.description(
            'Text describing the security policy previously agreed between the marketplace and the seller.',
          ),
        ),
        SellerId: v.pipe(
          v.string(),
          v.description(
            "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
          ),
        ),
        SellerType: v.pipe(v.pipe(v.number(), v.integer()), v.description('Seller type.')),
        TrustPolicy: v.pipe(
          v.string(),
          v.description(
            "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
          ),
        ),
        UrlLogo: v.pipe(v.nullable(v.string()), v.description('Seller URL logo.')),
        UseHybridPaymentOptions: v.pipe(
          v.boolean(),
          v.description(
            'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
          ),
        ),
        UserName: v.pipe(v.nullable(v.string()), v.description('Seller username.')),
      }),
    ),
    v.metadata({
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
  ),
})

export const getApiCatalogSystemPvtSellerSellerIdHandler = defineHandler({
  param: v.object({ sellerId: v.pipe(v.string(), v.metadata({ examples: ['pedrostore'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        ArchiveId: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Seller archive ID.'),
        ),
        CNPJ: v.pipe(v.string(), v.description('Company registration number.')),
        CSCIdentification: v.pipe(v.string(), v.description('CSC identification.')),
        CatalogSystemEndpoint: v.pipe(
          v.string(),
          v.description(
            "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
          ),
        ),
        CategoryCommissionPercentage: v.pipe(
          v.string(),
          v.description(
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
          ),
        ),
        DeliveryPolicy: v.pipe(
          v.string(),
          v.description(
            'Text describing the delivery policy previously agreed between the marketplace and the seller.',
          ),
        ),
        Description: v.pipe(
          v.string(),
          v.description(
            'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
          ),
        ),
        Email: v.pipe(v.string(), v.description('Email of the admin responsible for the seller.')),
        ExchangeReturnPolicy: v.pipe(
          v.string(),
          v.description(
            'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
          ),
        ),
        FreightCommissionPercentage: v.pipe(
          v.number(),
          v.description(
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
          ),
        ),
        FulfillmentEndpoint: v.pipe(
          v.nullable(v.string()),
          v.description(
            "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
          ),
        ),
        FulfillmentSellerId: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
          ),
        ),
        IsActive: v.pipe(
          v.boolean(),
          v.description('If the selle is active (`true`) or not (`false`).'),
        ),
        IsBetterScope: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
          ),
        ),
        MerchantName: v.pipe(
          v.string(),
          v.description(
            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
          ),
        ),
        Name: v.pipe(
          v.string(),
          v.description(
            "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
          ),
        ),
        Password: v.pipe(v.nullable(v.string()), v.description('Seller password.')),
        ProductCommissionPercentage: v.pipe(
          v.number(),
          v.description(
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
          ),
        ),
        SecutityPrivacyPolicy: v.pipe(
          v.string(),
          v.description(
            'Text describing the security policy previously agreed between the marketplace and the seller.',
          ),
        ),
        SellerId: v.pipe(
          v.string(),
          v.description(
            "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
          ),
        ),
        SellerType: v.pipe(v.pipe(v.number(), v.integer()), v.description('Seller type.')),
        TrustPolicy: v.pipe(
          v.string(),
          v.description(
            "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
          ),
        ),
        UrlLogo: v.pipe(v.string(), v.description('Seller URL logo.')),
        UseHybridPaymentOptions: v.pipe(
          v.boolean(),
          v.description(
            'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
          ),
        ),
        UserName: v.pipe(v.nullable(v.string()), v.description('Seller username.')),
      }),
    ),
    v.description('Object with information of all sellers in the store.'),
    v.metadata({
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
  ),
})

export const getApiCatalogSystemPvtSellersSellerIdHandler = defineHandler({
  param: v.object({ sellerId: v.pipe(v.string(), v.metadata({ examples: ['pedrostore'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        ArchiveId: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Seller archive ID.'),
        ),
        CNPJ: v.pipe(v.string(), v.description('Company registration number.')),
        CSCIdentification: v.pipe(v.string(), v.description('CSC identification.')),
        CatalogSystemEndpoint: v.pipe(
          v.string(),
          v.description(
            "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
          ),
        ),
        CategoryCommissionPercentage: v.pipe(
          v.string(),
          v.description(
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
          ),
        ),
        DeliveryPolicy: v.pipe(
          v.string(),
          v.description(
            'Text describing the delivery policy previously agreed between the marketplace and the seller.',
          ),
        ),
        Description: v.pipe(
          v.string(),
          v.description(
            'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
          ),
        ),
        Email: v.pipe(
          v.nullable(v.string()),
          v.description('Email of the admin responsible for the seller. '),
        ),
        ExchangeReturnPolicy: v.pipe(
          v.string(),
          v.description(
            'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
          ),
        ),
        FreightCommissionPercentage: v.pipe(
          v.number(),
          v.description(
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
          ),
        ),
        FulfillmentEndpoint: v.pipe(
          v.nullable(v.string()),
          v.description(
            "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
          ),
        ),
        FulfillmentSellerId: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
          ),
        ),
        IsActive: v.pipe(
          v.boolean(),
          v.description('If the selle is active (`true`) or not (`false`).'),
        ),
        IsBetterScope: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
          ),
        ),
        MerchantName: v.pipe(
          v.string(),
          v.description(
            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
          ),
        ),
        Name: v.pipe(
          v.nullable(v.string()),
          v.description(
            "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
          ),
        ),
        Password: v.pipe(v.nullable(v.string()), v.description('Seller password.')),
        ProductCommissionPercentage: v.pipe(
          v.number(),
          v.description(
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
          ),
        ),
        SecutityPrivacyPolicy: v.pipe(
          v.string(),
          v.description(
            'Text describing the security policy previously agreed between the marketplace and the seller.',
          ),
        ),
        SellerId: v.pipe(
          v.string(),
          v.description(
            "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
          ),
        ),
        SellerType: v.pipe(v.pipe(v.number(), v.integer()), v.description('Seller type.')),
        TrustPolicy: v.pipe(
          v.string(),
          v.description(
            "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
          ),
        ),
        UrlLogo: v.pipe(v.string(), v.description('Seller URL logo.')),
        UseHybridPaymentOptions: v.pipe(
          v.boolean(),
          v.description(
            'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
          ),
        ),
        UserName: v.pipe(v.nullable(v.string()), v.description('Seller username.')),
      }),
    ),
    v.description('Object with information of all sellers in the store.'),
    v.metadata({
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
  ),
})

export const postApiCatalogSystemPvtSkuAssociateattachmentsHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    AttachmentNames: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.description('Attachment Name.'),
          v.metadata({ examples: ['T-Shirt Customization'] }),
        ),
      ),
      v.description(
        'Array with all the names of the attachments that you need to associate to the SKU.',
      ),
    ),
    SkuId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unique identifier of the SKU.'),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const getApiCatalogSystemPvtSkuComplementsParentSkuIdTypeHandler = defineHandler({
  param: v.object({
    parentSkuId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
    type: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.object({
      ComplementSkuIds: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('SKU Complement ID.'),
            v.metadata({ examples: [7] }),
          ),
        ),
        v.description('Array with SKU complements IDs.'),
        v.metadata({ examples: [[7]] }),
      ),
      ParentSkuId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the Parent SKU, where the Complement is inserted.'),
        v.metadata({ examples: [1] }),
      ),
      Type: v.pipe(
        v.string(),
        v.description(
          'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
        ),
        v.metadata({ examples: ['1'] }),
      ),
    }),
    v.metadata({ examples: [{ ComplementSkuIds: [7], ParentSkuId: 1, Type: '1' }] }),
  ),
})

export const getApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductIdHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.array(SkulistbyProductIdSchema),
    v.metadata({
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
  ),
})

export const getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdHandler =
  defineHandler({
    param: v.object({
      alternateId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
    header: v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
    response: GetSKUAltIDSchema,
  })

export const getApiCatalogSystemPvtSkuStockkeepingunitbyeanEanHandler = defineHandler({
  param: v.object({ ean: v.string() }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: GetSKUAltIDSchema,
})

export const getApiCatalogSystemPvtSkuStockkeepingunitbyidSkuIdHandler = defineHandler({
  param: v.object({
    skuId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [2001773] }),
    ),
  }),
  query: v.partial(
    v.object({
      sc: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: GetSKUandContextSchema,
})

export const getApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefIdHandler = defineHandler({
  param: v.object({ refId: v.pipe(v.string(), v.metadata({ examples: ['0001'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(v.string(), v.description('SKU ID.'), v.metadata({ examples: ['1'] })),
})

export const getApiCatalogSystemPvtSkuStockkeepingunitidsHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
    pagesize: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [25] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.array(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('SKU ID.'),
        v.metadata({ examples: [1] }),
      ),
    ),
    v.description('Array composed by SKU IDs, in the search context.'),
    v.metadata({ examples: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]] }),
  ),
})

export const getApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannelHandler = defineHandler({
  query: v.object({
    sc: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
    page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    pageSize: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    onlyAssigned: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.array(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
    v.description('List of SKU IDs of the Trade Policy.'),
  ),
})

export const postApiCatalogSystemPvtSkusellerChangenotificationSellerIdSellerSkuIdHandler =
  defineHandler({
    param: v.object({
      sellerId: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
      sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
    }),
    header: v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
  })

export const postApiCatalogSystemPvtSkusellerChangenotificationSkuIdHandler = defineHandler({
  param: v.object({ skuId: v.pipe(v.string(), v.metadata({ examples: ['10'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const postApiCatalogSystemPvtSkusellerRemoveSellerIdSellerSkuIdHandler = defineHandler({
  param: v.object({
    sellerId: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
    sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getApiCatalogSystemPvtSkusellerSellerIdSellerSkuIdHandler = defineHandler({
  param: v.object({
    sellerId: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
    sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.object({
      IsActive: v.pipe(v.boolean(), v.description('Defines if the SKU binding is active.')),
      IsPersisted: v.pipe(v.boolean(), v.description('Defines if the seller is persisted.')),
      IsRemoved: v.pipe(v.boolean(), v.description('Defines if the seller is removed.')),
      RequestedUpdateDate: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Date when an SKU binding update was requested for the last time, in UTC format.',
        ),
      ),
      SellerId: v.pipe(
        v.string(),
        v.description(
          'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
        ),
      ),
      SellerStockKeepingUnitId: v.pipe(v.string(), v.description('SKU seller ID.')),
      SkuSellerId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description("SKU ID in the seller's store."),
      ),
      StockKeepingUnitId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('SKU ID in the VTEX marketplace.'),
      ),
      UpdateDate: v.pipe(
        v.string(),
        v.description('Date when the SKU binding was updated for the last time, in UTC format.'),
      ),
    }),
    v.metadata({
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
  ),
})

export const putApiCatalogSystemPvtSpecificationFieldHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: SpecificationsInsertFieldUpdateRequestSchema,
  response: v.pipe(v.pipe(v.number(), v.integer()), v.description('Specification field ID.')),
})

export const postApiCatalogSystemPvtSpecificationFieldHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: SpecificationsInsertFieldRequestSchema,
  response: v.pipe(v.pipe(v.number(), v.integer()), v.description('Specification field ID.')),
})

export const putApiCatalogSystemPvtSpecificationFieldValueHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: SpecificationsUpdateFieldValueRequestSchema,
  response: v.pipe(v.string(), v.description('Status of the request.')),
})

export const postApiCatalogSystemPvtSpecificationFieldValueHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: SpecificationsInsertFieldValueRequestSchema,
  response: v.partial(
    v.object({
      FieldId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Specification Field ID.')),
      FieldValueId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Specification Field Value ID.'),
      ),
      IsActive: v.pipe(
        v.boolean(),
        v.description(
          'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
        ),
      ),
      Name: v.pipe(v.string(), v.description('Specification Field Value Name.')),
      Position: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Specification Field Value Position.'),
      ),
      Text: v.pipe(v.string(), v.description('Specification Field Value Description.')),
    }),
  ),
})

export const getApiCatalogSystemPvtSpecificationFieldValueFieldValueIdHandler = defineHandler({
  param: v.object({ fieldValueId: v.pipe(v.string(), v.metadata({ examples: ['143'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.partial(
    v.object({
      FieldId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Specification Field ID.')),
      FieldValueId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Specification Field Value ID.'),
      ),
      IsActive: v.pipe(
        v.boolean(),
        v.description(
          'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
        ),
      ),
      Name: v.pipe(v.string(), v.description('Specification Field Value Name.')),
      Position: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Specification Field Value Position.'),
      ),
      Text: v.pipe(v.string(), v.description('Specification Field Value Description.')),
    }),
  ),
})

export const getApiCatalogSystemPvtSpecificationGroupbycategoryCategoryIdHandler = defineHandler({
  param: v.object({ categoryId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.array(SpecificationsGroupSchema),
})
