import { Type, type Static } from 'typebox'

export const ImageSchema = Type.Object(
  {
    imageName: Type.String({ description: 'Name of the SKU image.' }),
    imageUrl: Type.Optional(
      Type.String({
        description:
          'URL of the SKU image. The image must be sent through `https` protocol, otherwise it will not be rendered in VTEX Admin.',
        default: 'https://imageurl.example',
      }),
    ),
  },
  {
    ref: 'Image',
    examples: [
      {
        imageName: 'Principal',
        imageUrl: 'https://i.pinimg.com/originals/2d/96/4a/2d964a6bf37d9224d0615dc85fccdd62.jpg',
      },
    ],
  },
)

export type Image = Static<typeof ImageSchema>

export const ImagesSchema = Type.Object(
  {
    'imagem1.jpg': Type.Optional(
      Type.String({
        description:
          "Array containing the URLs of the SKU's images.  The image must be sent through `https` protocol, otherwise it will not be rendered in VTEX Admin.",
        default: 'https://imageurl.example',
      }),
    ),
  },
  { ref: 'Images', examples: [[{ 'imagem1.jpg': 'imageurl.example' }]] },
)

export type Images = Static<typeof ImagesSchema>

export const MatchMultipleSchema = Type.Object(
  {
    object: Type.Optional(
      Type.Object({
        brandId: Type.Optional(
          Type.Union([
            Type.Integer({
              description:
                "Marketplace's Brand ID that the product belongs to, configured in the Catalog. It should be the brand chosen for the received SKU to be matched with. The `brandId` is already mapped through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion). This field is nulled when the inserted value is 0, and is mandatory for the 'newproduct' action.",
              default: 1234567,
            }),
            Type.Null(),
          ]),
        ),
        categoryId: Type.Optional(
          Type.Union([
            Type.Integer({
              description:
                "Marketplace's Category ID that the product belongs to, configured in the Catalog. It should be the category chosen for the received SKU to be matched with. The `categoryId` is already mapped through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion). You can choose to keep the same suggested `categoryID`, or overwrite it with another value in this request. This field is nulled when the inserted value is 0.",
              default: 12,
            }),
            Type.Null(),
          ]),
        ),
        itemId: Type.Optional(
          Type.String({
            description:
              "This field can be used to link any string that identifies that SKU. Its most common use is the seller's SKU ID.",
            default: '1234567',
          }),
        ),
        matchId: Type.Optional(
          Type.String({
            description:
              "Whenever an SKU suggestion is matched, it is associated to a unique ID. Fill in this field with the matchId you wish to filter by. The `matchId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
            default: 'vtex-matcher',
          }),
        ),
        matcherId: Type.Optional(
          Type.String({
            description:
              "Identifies the matching entity. It can be either VTEX's matcher, or an external matcher developed by partners, for example. The `matcherId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
            default: 'vtex-matcher',
          }),
        ),
        productRef: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "Fill in this field on your request when the matched item is a product. This field is mandatory for the 'productassociation' action.",
              default: '123 product ref',
            }),
            Type.Null(),
          ]),
        ),
        sellerId: Type.Optional(
          Type.String({
            description:
              'A string that identifies the seller in the marketplace. This ID must be created by the marketplace and informed to the seller before the integration is built.',
            default: 'seller123',
          }),
        ),
        skuRef: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "Fill in this field on your request when the matched item is an SKU. This field is mandatory for the 'skuassociation' action.",
              default: '123 sku ref',
            }),
            Type.Null(),
          ]),
        ),
        versionId: Type.Optional(
          Type.String({
            description:
              "Whenever an SKU Suggestion is updated or changed, a new version of the original one is created. All versions are logged, so you can search for previous our current states of SKU suggestions. This field is the versionId associated to the version you choose to search for. You can get this field's value through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion). through the `latestVersionId` field.",
            default: '',
          }),
        ),
      }),
    ),
  },
  { ref: 'MatchMultiple' },
)

export type MatchMultiple = Static<typeof MatchMultipleSchema>

export const ProductSchema = Type.Object(
  {
    brandId: Type.Optional(
      Type.Integer({
        description:
          "Marketplace's Brand ID that the product belongs to, configured in the Catalog. It should be the brand chosen for the received SKU to be matched with. The brandId is already mapped through the Get Suggestions API. This field is nulled when the inserted value is 0.",
        default: 1234567,
      }),
    ),
    categoryId: Type.Optional(
      Type.Integer({
        description:
          "Marketplace's Category ID that the product belongs to, configured in the Catalog. It should be the category chosen for the received SKU to be matched with. The `categoryId` is already mapped through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion). You can choose to keep the same suggested `categoryID`, or overwrite it with another value in this request. This field is nulled when the inserted value is 0.",
        default: 12,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: "Product's description.",
        default: 'Description of the product, how it will appear on the marketplace.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the product that will be matched.', default: 'Book' }),
    ),
    specifications: Type.Optional(
      Type.Union([
        Type.String({
          description: 'This field is optional. Add here any product specifications or details.',
          default: '',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Product' },
)

export type Product = Static<typeof ProductSchema>

export const SpecificationsSchema = Type.Object(
  {
    Embalagem: Type.String({
      description: "Packaging specifications. Should include package's weight.",
    }),
  },
  { ref: 'Specifications', examples: [{ Embalagem: '3 kg' }] },
)

export type Specifications = Static<typeof SpecificationsSchema>

export const SkuSchema = Type.Object(
  {
    eans: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'SKU reference code.',
          default: ['12345678901213'],
        }),
        Type.Null(),
      ]),
    ),
    height: Type.Optional(Type.Integer({ description: 'Height of the SKU.', default: 10 })),
    images: ImagesSchema,
    length: Type.Optional(Type.Integer({ description: 'Length of the SKU.', default: 10 })),
    measurementUnit: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Measurement unit that should be used for this SKU. If this information doesn't apply, you should use the default value un.",
          default: 'un',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ description: '', default: '' })),
    refId: Type.Optional(
      Type.Union([
        Type.String({ description: 'SKU reference code.', default: '1234' }),
        Type.Null(),
      ]),
    ),
    specifications: SpecificationsSchema,
    unitMultiplier: Type.Optional(
      Type.Integer({
        description:
          "Unit multiplier for this SKU. If this information doesn't apply, you should use the default value 1.",
        default: 1,
      }),
    ),
    weight: Type.Optional(Type.Integer({ description: 'Weight of the SKU.', default: 100 })),
    width: Type.Optional(Type.Integer({ description: 'Width of the SKU.', default: 20 })),
  },
  {
    ref: 'Sku',
    examples: [
      {
        eans: ['12345678901213'],
        height: 1,
        images: [{ 'imagem1.jpg': 'imageurl.example' }],
        length: 1,
        measurementUnit: 'un',
        name: 'Sku exemplo',
        refId: null,
        specifications: { Embalagem: '3 kg' },
        unitMultiplier: 1,
        weight: 1,
        width: 1,
      },
    ],
  },
)

export type Sku = Static<typeof SkuSchema>

export const MatchRequestSchema = Type.Object(
  {
    matchType: Type.Optional(
      Type.String({
        description:
          "Define the action you want to apply to each SKU. Values include: \n\n1. `newproduct`: match the SKU as a new product. \n\n2. `itemMatch`: associate the received SKU to an existing SKU. \n\n3. `productMatch`: associate the received SKU to an existing product. \n\n4. `deny`: deny the received SKU. \n\n5. `pending`: the received SKU requires attention. \n\n6. `incomplete`: the received SKU is lacking information to be matched. \n\n7. `insufficientScore`: the score given by the Matcher to this received SKU doesn't qualify it to be matched. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.",
        default: 'itemMatch',
      }),
    ),
    matcherId: Type.Optional(
      Type.String({
        description:
          "Identifies the matching entity. It can be either VTEX's matcher, or an external matcher developed by partners, for example. The `matcherId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
        default: 'vtex-matcher',
      }),
    ),
    product: Type.Optional(ProductSchema),
    productRef: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'In `productMatch` actions, fill in this field on your request to match the item to an existing product in the marketplace.',
          default: '',
        }),
        Type.Null(),
      ]),
    ),
    score: Type.Optional(
      Type.String({
        description:
          'Matcher rates received SKUs by correlating the data sent by sellers, to existing fields in the marketplace. The calculation of these scores determines whether the product has been: \n\n`Approved`: score equal to or greater than 80 points. \n\n`Pending`: from 31 to 79 points.\n\n`Denied`: from 0 to 30 points. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.',
        default: '80',
      }),
    ),
    sku: Type.Optional(SkuSchema),
    skuRef: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'In `itemMatch` actions, fill in this field on your request to match the item to an existing SKU in the marketplace.',
          default: '',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'MatchRequest',
    examples: [
      {
        matchType: 'itemMatch',
        matcherId: '{{matcherid}}',
        product: {
          brandId: 1234567,
          categoryId: 12,
          description: 'Descricao exemplo',
          name: 'Produto exemplo',
          specifications: null,
        },
        productRef: '{{productRef}}(should be specified when match is a product match)',
        score: '{{score}} (must be decimal)',
        sku: {
          eans: ['12345678901213'],
          height: 1,
          images: [{ 'imagem1.jpg': 'imageurl.example' }],
          length: 1,
          measurementUnit: 'un',
          name: 'Sku exemplo',
          refId: null,
          specifications: { Embalagem: '3 kg' },
          unitMultiplier: 1,
          weight: 1,
          width: 1,
        },
        skuRef: '{{skuid}}(should be specifed when match is a sku match)',
      },
    ],
  },
)

export type MatchRequest = Static<typeof MatchRequestSchema>

export const MatcherSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Insert in this field any notes about the approval. This field is optional.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    IsActive: Type.Optional(
      Type.Boolean({
        description: 'Whether the matcher is active in the account (`true`), or not (`false`).',
        default: true,
      }),
    ),
    MatcherId: Type.Optional(
      Type.String({
        description:
          "Identifies the matching entity. It can be either VTEX's matcher, or an external matcher developed by partners, for example. The `matcherId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
        default: 'vtex-matcher',
      }),
    ),
    UpdatesNotificationEndpoint: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The Received SKUs module uses this endpoint to send updates about a suggestion, to the chosen Matcher.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    'hook-base-address': Type.Optional(
      Type.String({
        description:
          "The chosen Matcher's url. It is the endpoint that the Received SKUs module calls, to send new suggestions for the Matcher's review.",
        default: 'http://simple-suggestion-matcher.vtex.com.br',
      }),
    ),
  },
  { ref: 'Matcher' },
)

export type Matcher = Static<typeof MatcherSchema>

export const ProductSpecificationSchema = Type.Object(
  {
    fieldName: Type.Optional(
      Type.String({
        description: "Name of the product specification field. Example: 'Fabric'.",
        default: 'Fabric type',
      }),
    ),
    fieldValues: Type.Optional(
      Type.Array(
        Type.Optional(
          Type.String({
            description: 'Value of the product specification field.',
            default: 'Cotton',
          }),
        ),
        { description: "Value of the product specification field. Example: 'Cotton'." },
      ),
    ),
  },
  {
    ref: 'ProductSpecification',
    examples: [{ fieldName: 'Color', fieldValues: ['Red', 'Green'] }],
  },
)

export type ProductSpecification = Static<typeof ProductSpecificationSchema>

export const PutselleraccountconfigRequestSchema = Type.Object(
  {
    mapping: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'Mapping of SKU and product Specifications. This object should be sent in the following format for all fields you wish to map:\n\n{specificationName}:{specificationValue},\n\nExample:\n\nChoose voltage: Voltage,\n\nChoose size: Size',
            default: {
              'Choose size': 'Size',
              'Choose type': 'Type',
              'Choose voltage': 'Voltage',
              'Choose volume': 'Volume',
            },
          },
        ),
        Type.Null(),
      ]),
    ),
    matchFlux: Type.Optional(
      Type.String({
        description:
          'This field determines the type of approval configuration applied to SKUs received  from a seller. The possible values include: \n\n- `default` where the Matcher reviews the SKU, and approves it based on its score \n\n- `manual` for manual approvals through the Received SKU UI or Match API \n\n- `autoApprove` for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
        default: 'autoApprove',
      }),
    ),
    sellerId: Type.Optional(
      Type.String({
        description:
          'A string that identifies the seller in the marketplace. This ID must be created by the marketplace.',
        default: 'seller123',
      }),
    ),
  },
  { ref: 'PutselleraccountconfigRequest' },
)

export type PutselleraccountconfigRequest = Static<typeof PutselleraccountconfigRequestSchema>

export const SkuSpecificationSchema = Type.Optional(
  Type.Object(
    {
      fieldName: Type.Optional(
        Type.String({
          description: "Name of the SKU specification field. Example: 'Color'.",
          default: 'color',
        }),
      ),
      fieldValues: Type.Optional(
        Type.Array(
          Type.Optional(
            Type.String({ description: 'Value of the SKU specification field.', default: 'Red' }),
          ),
          {
            description: "Array with values of the SKU specification field. Example: 'Red'.",
            default: ['Red'],
          },
        ),
      ),
    },
    { ref: 'SkuSpecification', default: { fieldName: 'Color', fieldValues: ['Red', 'Green'] } },
  ),
)

export type SkuSpecification = Static<typeof SkuSpecificationSchema>

export const SaveSuggestionRequestSchema = Type.Optional(
  Type.Object(
    {
      AvailableQuantity: Type.Integer({ description: '' }),
      BrandName: Type.String({
        description:
          'Name of the brand to which this SKU belongs. It must match the brand created in the marketplace.',
      }),
      CategoryFullPath: Type.String({
        description:
          "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
      }),
      EAN: Type.Optional(
        Type.String({
          description: 'SKU reference code. Mandatory if the RefId is not informed.',
          default: 'EAN10',
        }),
      ),
      Height: Type.Optional(Type.Integer({ description: 'Height of the SKU.', default: 10 })),
      Images: Type.Array(ImageSchema, {
        description: 'Array containing the URLs and names the SKU images.',
      }),
      Length: Type.Optional(Type.Integer({ description: 'Length of the SKU.', default: 10 })),
      MeasurementUnit: Type.Optional(
        Type.String({
          description:
            "Measurement unit that should be used for this SKU. If this information doesn't apply, you should use the default value `un`.",
        }),
      ),
      Pricing: Type.Object(
        {
          Currency: Type.Optional(Type.String()),
          CurrencySymbol: Type.Optional(Type.String()),
          SalePrice: Type.Optional(Type.Integer()),
        },
        { description: '' },
      ),
      ProductDescription: Type.String({
        description:
          'Product Description containing the main information about the product (not the SKU).',
      }),
      ProductId: Type.Optional(
        Type.String({ description: "Product ID in seller's account.", default: '1234' }),
      ),
      ProductName: Type.Optional(
        Type.String({
          description: 'Name of the suggested product. This field has a limit of 150 characters.',
          default: '',
        }),
      ),
      ProductSpecifications: Type.Optional(
        Type.Array(ProductSpecificationSchema, {
          description: 'Array containing the names and values of the product specifications.',
        }),
      ),
      RefId: Type.Optional(
        Type.String({
          description: 'SKU reference code. Mandotory if the EAN is not informed.',
          default: 'REF10',
        }),
      ),
      SellerId: Type.Optional(
        Type.String({
          description:
            'ID of the seller in the marketplace. This ID must be created by the marketplace and informed to the seller before the integration is built.',
          default: '1',
        }),
      ),
      SellerStockKeepingUnitId: Type.Optional(
        Type.Integer({ description: 'ID of the SKU registered in the seller.' }),
      ),
      SkuName: Type.String({ description: 'Name of the suggested SKU.' }),
      SkuSpecifications: Type.Optional(
        Type.Array(SkuSpecificationSchema, {
          description: 'Array containing the names and values of the SKU specifications.',
        }),
      ),
      UnitMultiplier: Type.Optional(
        Type.Integer({
          description:
            "Unit multiplier for this SKU. If this information doesn't apply, you should use the default value `1`.",
        }),
      ),
      Weight: Type.Optional(
        Type.Integer({ description: 'Weight of the SKU in grams.', default: 100 }),
      ),
      Width: Type.Optional(Type.Integer({ description: 'Width of the SKU.', default: 10 })),
      Updated: Type.Unknown(),
    },
    {
      ref: 'SaveSuggestionRequest',
      default: {
        AvailableQuantity: 111,
        BrandName: 'Brand 1',
        CategoryFullPath: 'Category 1',
        EAN: 'EAN123',
        Height: 1,
        Images: [
          {
            imageName: 'Principal',
            imageUrl:
              'https://i.pinimg.com/originals/2d/96/4a/2d964a6bf37d9224d0615dc85fccdd62.jpg',
          },
        ],
        Length: 1,
        MeasurementUnit: 'un',
        Pricing: { Currency: 'BRL', CurrencySymbol: 'R$', SalePrice: 399 },
        ProductDescription: 'sample',
        ProductId: '321',
        ProductName: 'Product sample',
        ProductSpecifications: [{ fieldName: 'prodspec1', fieldValues: ['value1', 'value2'] }],
        RefId: 'REFID123',
        SellerId: '123',
        SellerStockKeepingUnitId: 567,
        SkuName: 'Sku sample',
        SkuSpecifications: [{ fieldName: 'skuspec1', fieldValues: ['value1', 'value2'] }],
        UnitMultiplier: 1,
        Weight: 1,
        Width: 1,
      },
    },
  ),
)

export type SaveSuggestionRequest = Static<typeof SaveSuggestionRequestSchema>

export const ScoreSchema = Type.Object(
  {
    Approve: Type.Optional(
      Type.Integer({
        description:
          'Insert in this field the desired minimum score to approve SKUs. If this field is set as 99, it means all approvals will be made manually.',
        default: 80,
      }),
    ),
    Reject: Type.Optional(
      Type.Integer({
        description: 'Insert in this field the desired maximum score to reject SKUs.',
        default: 30,
      }),
    ),
  },
  {
    ref: 'Score',
    description:
      'Matcher rates received SKUs by comparing the data sent by sellers to existing fields in the marketplace. The calculation of these scores determines whether the product has been: `Approved` or `Denied`.',
  },
)

export type Score = Static<typeof ScoreSchema>

export const SaveaccountconfigRequestSchema = Type.Object(
  {
    MatchFlux: Type.Optional(
      Type.String({
        description:
          'This field determines the type of approval configuration applied to SKUs received  from a seller. The possible values include: \n\n- `default` where the Matcher reviews the SKU, and approves it based on its score \n\n- `manual` for manual approvals through the Received SKU UI or Match API \n\n- `autoApprove` for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
        default: 'autoApprove',
      }),
    ),
    Matchers: Type.Array(MatcherSchema, {
      description: 'Matchers for approving and rejecting SKUs received from sellers.',
    }),
    Score: ScoreSchema,
    SpecificationsMapping: Type.Array(
      Type.Optional(
        Type.String({
          default:
            '                    "SellerId": "sellerID",\n                    "Mapping": {\n                        "Choose voltage": "Voltage",\n                        "Choose size": "Size",\n                        "Choose volume": "Volume",\n                        "Choose type": "Type"\n                    }',
        }),
      ),
      { description: 'This attribute maps product and SKU specifications.' },
    ),
  },
  {
    ref: 'SaveaccountconfigRequest',
    examples: [
      {
        MatchFlux: 'AutoApprove',
        Matchers: [
          {
            Description: null,
            IsActive: true,
            MatcherId: 'vtex-matcher',
            UpdatesNotificationEndpoint: null,
            'hook-base-address': 'http://simple-suggestion-matcher.vtex.com.br',
          },
        ],
        Score: { Approve: 80, Reject: 30 },
        SpecificationsMapping: [],
      },
    ],
  },
)

export type SaveaccountconfigRequest = Static<typeof SaveaccountconfigRequestSchema>

export const SaveautoapproveforaccountRequestSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Boolean({
        description:
          'Insert `true` if you wish to activate the autoapprove rule for an entire marketplace account. Insert `false` if you wish to deactivate it. Be aware that once enabling the setting through this request, all received SKUs will be automatically approved on your store, regardless of the seller, or the Matcher Score.',
        default: true,
      }),
    ),
  },
  { ref: 'SaveautoapproveforaccountRequest' },
)

export type SaveautoapproveforaccountRequest = Static<typeof SaveautoapproveforaccountRequestSchema>

export const SaveautoapproveforaccountsellerRequestSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Boolean({
        description:
          'Insert `true` if you wish to activate the autoapprove rule for that specific seller account. Insert `false` if you wish to deactivate it. Be aware that once enabling the setting through this request, all SKUs received from this seller will be automatically approved on your store regardless of the Matcher Score.',
        default: true,
      }),
    ),
  },
  { ref: 'SaveautoapproveforaccountsellerRequest' },
)

export type SaveautoapproveforaccountsellerRequest = Static<
  typeof SaveautoapproveforaccountsellerRequestSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
