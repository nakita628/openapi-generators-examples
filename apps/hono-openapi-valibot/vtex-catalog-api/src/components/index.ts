import * as v from 'valibot'

export const AlternateIdsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Ean: v.pipe(v.string(), v.description('SKU EAN.')),
        RefId: v.pipe(v.string(), v.description('SKU Reference ID.')),
      }),
    ),
    v.description('Array with alternate SKU IDs, such as EAN and RefId.'),
    v.metadata({ examples: [{ Ean: '8781', RefId: '878181' }] }),
  ),
  v.metadata({ ref: 'AlternateIds' }),
)

export type AlternateIds = v.InferOutput<typeof AlternateIdsSchema>

export const FieldSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Field' }),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const AttachmentSchema = v.pipe(
  v.pipe(
    v.object({
      Fields: v.pipe(v.array(FieldSchema), v.description('Array containing Attachment fields.')),
      Id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Attachment ID.'),
      ),
      IsActive: v.pipe(v.boolean(), v.description('Defines if the Attachment is active or not.')),
      IsRequired: v.pipe(
        v.boolean(),
        v.description('Defines if the Attachment is required or not.'),
      ),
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
  ),
  v.metadata({ ref: 'Attachment' }),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const AttachmentRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AttachmentRequest' }),
)

export type AttachmentRequest = v.InferOutput<typeof AttachmentRequestSchema>

export const AttachmentResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AttachmentResponse' }),
)

export type AttachmentResponse = v.InferOutput<typeof AttachmentResponseSchema>

export const BrandCreateUpdateSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BrandCreateUpdate' }),
)

export type BrandCreateUpdate = v.InferOutput<typeof BrandCreateUpdateSchema>

export const BrandGetSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BrandGet' }),
)

export type BrandGet = v.InferOutput<typeof BrandGetSchema>

export const CategorySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Category' }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const CategorySpecificationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CategorySpecification' }),
)

export type CategorySpecification = v.InferOutput<typeof CategorySpecificationSchema>

export const CreateCategoryRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CreateCategoryRequest' }),
)

export type CreateCategoryRequest = v.InferOutput<typeof CreateCategoryRequestSchema>

export const CreateSellerRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateSellerRequest' }),
)

export type CreateSellerRequest = v.InferOutput<typeof CreateSellerRequestSchema>

export const DimensionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Dimension' }),
)

export type Dimension = v.InferOutput<typeof DimensionSchema>

export const GetCategoryTreeChildSchema = v.pipe(
  v.pipe(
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
      name: v.pipe(
        v.string(),
        v.description('Category name.'),
        v.metadata({ examples: ['Dolls'] }),
      ),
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
  ),
  v.metadata({ ref: 'GetCategoryTreeChild' }),
)

export type GetCategoryTreeChild = v.InferOutput<typeof GetCategoryTreeChildSchema>

export const GetCategoryTreeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GetCategoryTree' }),
)

export type GetCategoryTree = v.InferOutput<typeof GetCategoryTreeSchema>

export const ImageSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Image' }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const ProductSpecificationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ProductSpecification' }),
)

export type ProductSpecification = v.InferOutput<typeof ProductSpecificationSchema>

export const RealDimensionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RealDimension' }),
)

export type RealDimension = v.InferOutput<typeof RealDimensionSchema>

export const SkuSellerSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SkuSeller' }),
)

export type SkuSeller = v.InferOutput<typeof SkuSellerSchema>

export const SkuSpecificationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SkuSpecification' }),
)

export type SkuSpecification = v.InferOutput<typeof SkuSpecificationSchema>

export const GetSKUAltIDSchema = v.pipe(
  v.pipe(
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
      CSCIdentification: v.pipe(
        v.nullable(v.string()),
        v.description('SKU Seller Identification.'),
      ),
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
      Images: v.pipe(
        v.array(ImageSchema),
        v.description('Array of objects with SKU image details.'),
      ),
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
      ProductDescription: v.pipe(
        v.string(),
        v.description('Product Description. HTML is allowed.'),
      ),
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
        v.array(
          v.pipe(v.string(), v.description('Service IDs of each service related to the SKU.')),
        ),
        v.description('Array with Service IDs that are related to the SKU.'),
      ),
      ShowIfNotAvailable: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Defines if the product will be shown if it is not available.'),
        ),
      ),
      SkuName: v.pipe(v.string(), v.description('SKU Name.')),
      SkuSellers: v.pipe(
        v.array(SkuSellerSchema),
        v.description('Array with related Sellers data.'),
      ),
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
  ),
  v.metadata({ ref: 'GetSKUAltID' }),
)

export type GetSKUAltID = v.InferOutput<typeof GetSKUAltIDSchema>

export const GetSKUandContextSchema = v.pipe(
  v.pipe(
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
      CSCIdentification: v.pipe(
        v.nullable(v.string()),
        v.description('SKU Seller identification.'),
      ),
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
      ProductCategoryIds: v.pipe(
        v.string(),
        v.description('Category Hierarchy with Category IDs.'),
      ),
      ProductClustersIds: v.pipe(v.string(), v.description('Product Clusters IDs.')),
      ProductDescription: v.pipe(
        v.string(),
        v.description('Product Description. HTML is allowed.'),
      ),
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
        v.description(
          'Array with the ID of all the Sales Channels that are related to the product.',
        ),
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
  ),
  v.metadata({ ref: 'GetSKUandContext' }),
)

export type GetSKUandContext = v.InferOutput<typeof GetSKUandContextSchema>

export const GetSpecFieldValueSchema = v.pipe(
  v.pipe(
    v.object({
      FieldValueId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Specification Field Value ID.'),
      ),
      IsActive: v.pipe(
        v.boolean(),
        v.description(
          'Defines if the Specification Field is active (`true`) or inactive (`false`).',
        ),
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
  ),
  v.metadata({ ref: 'GetSpecFieldValue' }),
)

export type GetSpecFieldValue = v.InferOutput<typeof GetSpecFieldValueSchema>

export const GetorUpdateProductSpecificationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GetorUpdateProductSpecification' }),
)

export type GetorUpdateProductSpecification = v.InferOutput<
  typeof GetorUpdateProductSpecificationSchema
>

export const SKUFileSchema = v.pipe(
  v.pipe(v.file(), v.description('The image file has a size limit of 3200 x 3200 pixels.')),
  v.metadata({ ref: 'SKUFile' }),
)

export type SKUFile = v.InferOutput<typeof SKUFileSchema>

export const SKUFileURLSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'SKUFileURL' }),
)

export type SKUFileURL = v.InferOutput<typeof SKUFileURLSchema>

export const SKUServiceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SKUService' }),
)

export type SKUService = v.InferOutput<typeof SKUServiceSchema>

export const SKUServiceTypeRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'SKUServiceTypeRequest' }),
)

export type SKUServiceTypeRequest = v.InferOutput<typeof SKUServiceTypeRequestSchema>

export const SKUServiceTypeResponseSchema = v.pipe(
  v.pipe(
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
        v.description(
          'Defines if the SKU Service Type can be associated with an attachment or not.',
        ),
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
  ),
  v.metadata({ ref: 'SKUServiceTypeResponse' }),
)

export type SKUServiceTypeResponse = v.InferOutput<typeof SKUServiceTypeResponseSchema>

export const SKUServiceValueRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SKUServiceValueRequest' }),
)

export type SKUServiceValueRequest = v.InferOutput<typeof SKUServiceValueRequestSchema>

export const SKUServiceValueResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SKUServiceValueResponse' }),
)

export type SKUServiceValueResponse = v.InferOutput<typeof SKUServiceValueResponseSchema>

export const SKUSpecificationResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SKUSpecificationResponse' }),
)

export type SKUSpecificationResponse = v.InferOutput<typeof SKUSpecificationResponseSchema>

export const SkuComplementSchema = v.pipe(
  v.pipe(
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
            v.description(
              'ID of the SKU which will be inserted as a Complement in the Parent SKU.',
            ),
          ),
        }),
      ),
    ),
    v.metadata({ examples: [[{ ComplementTypeId: 1, Id: 61, ParentSkuId: 1, SkuId: 7 }]] }),
  ),
  v.metadata({ ref: 'SkuComplement' }),
)

export type SkuComplement = v.InferOutput<typeof SkuComplementSchema>

export const SkuKitSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SkuKit' }),
)

export type SkuKit = v.InferOutput<typeof SkuKitSchema>

export const SkulistbyProductIdSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SkulistbyProductId' }),
)

export type SkulistbyProductId = v.InferOutput<typeof SkulistbyProductIdSchema>

export const SpecificationGroupInsertRequestSchema = v.pipe(
  v.pipe(
    v.object({
      CategoryId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Category ID.'),
      ),
      Name: v.pipe(v.string(), v.description('Specification Group Name.')),
    }),
    v.metadata({ examples: [{ CategoryId: 1, Name: 'GroupName1' }] }),
  ),
  v.metadata({ ref: 'SpecificationGroupInsertRequest' }),
)

export type SpecificationGroupInsertRequest = v.InferOutput<
  typeof SpecificationGroupInsertRequestSchema
>

export const SpecificationsGroupSchema = v.pipe(
  v.pipe(
    v.object({
      CategoryId: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Category ID.'),
      ),
      Id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Specification Group ID.'),
      ),
      Name: v.pipe(v.string(), v.description('Specification Group Name.')),
      Position: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Specification Group Position.'),
      ),
    }),
    v.metadata({ examples: [{ CategoryId: 1, Id: 4, Name: 'Sizes', Position: 1 }] }),
  ),
  v.metadata({ ref: 'SpecificationsGroup' }),
)

export type SpecificationsGroup = v.InferOutput<typeof SpecificationsGroupSchema>

export const SpecificationsInsertFieldRequestSchema = v.pipe(
  v.pipe(
    v.object({
      CategoryId: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Category ID.'),
      ),
      DefaultValue: v.pipe(
        v.nullable(v.string()),
        v.description('Specification Field default Value.'),
      ),
      Description: v.pipe(
        v.nullable(v.string()),
        v.description('Specification Field Description.'),
      ),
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
  ),
  v.metadata({ ref: 'SpecificationsInsertFieldRequest' }),
)

export type SpecificationsInsertFieldRequest = v.InferOutput<
  typeof SpecificationsInsertFieldRequestSchema
>

export const SpecificationsInsertFieldUpdateRequestSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'SpecificationsInsertFieldUpdateRequest' }),
)

export type SpecificationsInsertFieldUpdateRequest = v.InferOutput<
  typeof SpecificationsInsertFieldUpdateRequestSchema
>

export const SpecificationsInsertFieldValueRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SpecificationsInsertFieldValueRequest' }),
)

export type SpecificationsInsertFieldValueRequest = v.InferOutput<
  typeof SpecificationsInsertFieldValueRequestSchema
>

export const SpecificationsUpdateFieldValueRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SpecificationsUpdateFieldValueRequest' }),
)

export type SpecificationsUpdateFieldValueRequest = v.InferOutput<
  typeof SpecificationsUpdateFieldValueRequestSchema
>

export const SupplierRequestSchema = v.pipe(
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
  v.metadata({ ref: 'SupplierRequest' }),
)

export type SupplierRequest = v.InferOutput<typeof SupplierRequestSchema>

export const SupplierResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SupplierResponse' }),
)

export type SupplierResponse = v.InferOutput<typeof SupplierResponseSchema>

export const UpdateSellerRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateSellerRequest' }),
)

export type UpdateSellerRequest = v.InferOutput<typeof UpdateSellerRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
