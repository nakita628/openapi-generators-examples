import { t } from 'elysia'

export const ImageSchema = t.Object(
  {
    imageName: t.String({ description: 'Name of the SKU image.' }),
    imageUrl: t.String({
      description:
        'URL of the SKU image. The image must be sent through `https` protocol, otherwise it will not be rendered in VTEX Admin.',
      default: 'https://imageurl.example',
    }),
  },
  {
    example: {
      imageName: 'Principal',
      imageUrl: 'https://i.pinimg.com/originals/2d/96/4a/2d964a6bf37d9224d0615dc85fccdd62.jpg',
    },
    title: 'Image',
  },
)

export const ImagesSchema = t.Array(t.Unknown(), {
  example: [{ 'imagem1.jpg': 'imageurl.example' }],
  title: 'Images',
})

export const MatchMultipleSchema = t.Array(t.Unknown(), { title: 'MatchMultiple' })

export const ProductSchema = t.Object(
  {
    brandId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "Marketplace's Brand ID that the product belongs to, configured in the Catalog. It should be the brand chosen for the received SKU to be matched with. The brandId is already mapped through the Get Suggestions API. This field is nulled when the inserted value is 0.",
      default: 1234567,
    }),
    categoryId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "Marketplace's Category ID that the product belongs to, configured in the Catalog. It should be the category chosen for the received SKU to be matched with. The `categoryId` is already mapped through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion). You can choose to keep the same suggested `categoryID`, or overwrite it with another value in this request. This field is nulled when the inserted value is 0.",
      default: 12,
    }),
    description: t.String({
      description: "Product's description.",
      default: 'Description of the product, how it will appear on the marketplace.',
    }),
    name: t.String({ description: 'Name of the product that will be matched.', default: 'Book' }),
    specifications: t.Union([
      t.String({
        description: 'This field is optional. Add here any product specifications or details.',
        default: '',
      }),
      t.Null(),
    ]),
  },
  { title: 'Product' },
)

export const SpecificationsSchema = t.Object(
  {
    Embalagem: t.String({
      description: "Packaging specifications. Should include package's weight.",
    }),
  },
  { example: { Embalagem: '3 kg' }, title: 'Specifications' },
)

export const SkuSchema = t.Object(
  {
    eans: t.Union([
      t.Array(t.String(), { description: 'SKU reference code.', default: ['12345678901213'] }),
      t.Null(),
    ]),
    height: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Height of the SKU.',
      default: 10,
    }),
    images: ImagesSchema,
    length: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Length of the SKU.',
      default: 10,
    }),
    measurementUnit: t.Union([
      t.String({
        description:
          "Measurement unit that should be used for this SKU. If this information doesn't apply, you should use the default value un.",
        default: 'un',
      }),
      t.Null(),
    ]),
    name: t.String({ description: '', default: '' }),
    refId: t.Union([t.String({ description: 'SKU reference code.', default: '1234' }), t.Null()]),
    specifications: SpecificationsSchema,
    unitMultiplier: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "Unit multiplier for this SKU. If this information doesn't apply, you should use the default value 1.",
      default: 1,
    }),
    weight: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Weight of the SKU.',
      default: 100,
    }),
    width: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Width of the SKU.',
      default: 20,
    }),
  },
  {
    example: {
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
    title: 'SKU',
  },
)

export const MatchRequestSchema = t.Object(
  {
    matchType: t.String({
      title: 'Match Type',
      description:
        "Define the action you want to apply to each SKU. Values include: \n\n1. `newproduct`: match the SKU as a new product. \n\n2. `itemMatch`: associate the received SKU to an existing SKU. \n\n3. `productMatch`: associate the received SKU to an existing product. \n\n4. `deny`: deny the received SKU. \n\n5. `pending`: the received SKU requires attention. \n\n6. `incomplete`: the received SKU is lacking information to be matched. \n\n7. `insufficientScore`: the score given by the Matcher to this received SKU doesn't qualify it to be matched. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.",
      default: 'itemMatch',
    }),
    matcherId: t.String({
      description:
        "Identifies the matching entity. It can be either VTEX's matcher, or an external matcher developed by partners, for example. The `matcherId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
      default: 'vtex-matcher',
    }),
    product: t.Optional(ProductSchema),
    productRef: t.Optional(
      t.Union([
        t.String({
          description:
            'In `productMatch` actions, fill in this field on your request to match the item to an existing product in the marketplace.',
          default: '',
        }),
        t.Null(),
      ]),
    ),
    score: t.String({
      description:
        'Matcher rates received SKUs by correlating the data sent by sellers, to existing fields in the marketplace. The calculation of these scores determines whether the product has been: \n\n`Approved`: score equal to or greater than 80 points. \n\n`Pending`: from 31 to 79 points.\n\n`Denied`: from 0 to 30 points. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.',
      default: '80',
    }),
    sku: t.Optional(SkuSchema),
    skuRef: t.Optional(
      t.Union([
        t.String({
          description:
            'In `itemMatch` actions, fill in this field on your request to match the item to an existing SKU in the marketplace.',
          default: '',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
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
    title: '',
  },
)

export const MatcherSchema = t.Object(
  {
    Description: t.Optional(
      t.Union([
        t.String({
          description: 'Insert in this field any notes about the approval. This field is optional.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    IsActive: t.Boolean({
      description: 'Whether the matcher is active in the account (`true`), or not (`false`).',
      default: true,
    }),
    MatcherId: t.String({
      description:
        "Identifies the matching entity. It can be either VTEX's matcher, or an external matcher developed by partners, for example. The `matcherId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
      default: 'vtex-matcher',
    }),
    UpdatesNotificationEndpoint: t.Union([
      t.String({
        description:
          'The Received SKUs module uses this endpoint to send updates about a suggestion, to the chosen Matcher.',
        default: null,
      }),
      t.Null(),
    ]),
    'hook-base-address': t.String({
      description:
        "The chosen Matcher's url. It is the endpoint that the Received SKUs module calls, to send new suggestions for the Matcher's review.",
      default: 'http://simple-suggestion-matcher.vtex.com.br',
    }),
  },
  { title: 'Matcher' },
)

export const ProductSpecificationSchema = t.Object(
  {
    fieldName: t.Optional(
      t.String({
        description: "Name of the product specification field. Example: 'Fabric'.",
        default: 'Fabric type',
      }),
    ),
    fieldValues: t.Optional(
      t.Array(
        t.String({ description: 'Value of the product specification field.', default: 'Cotton' }),
        { description: "Value of the product specification field. Example: 'Cotton'." },
      ),
    ),
  },
  {
    example: { fieldName: 'Color', fieldValues: ['Red', 'Green'] },
    title: 'Product Specification',
  },
)

export const PutselleraccountconfigRequestSchema = t.Object(
  {
    mapping: t.Union([
      t.Object(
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
      t.Null(),
    ]),
    matchFlux: t.String({
      description:
        'This field determines the type of approval configuration applied to SKUs received  from a seller. The possible values include: \n\n- `default` where the Matcher reviews the SKU, and approves it based on its score \n\n- `manual` for manual approvals through the Received SKU UI or Match API \n\n- `autoApprove` for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
      default: 'autoApprove',
    }),
    sellerId: t.String({
      description:
        'A string that identifies the seller in the marketplace. This ID must be created by the marketplace.',
      default: 'seller123',
    }),
  },
  { title: 'PutselleraccountconfigRequest' },
)

export const SkuSpecificationSchema = t.Object(
  {
    fieldName: t.Optional(
      t.String({
        description: "Name of the SKU specification field. Example: 'Color'.",
        default: 'color',
      }),
    ),
    fieldValues: t.Optional(
      t.Array(t.String({ description: 'Value of the SKU specification field.', default: 'Red' }), {
        description: "Array with values of the SKU specification field. Example: 'Red'.",
        default: ['Red'],
      }),
    ),
  },
  { title: 'skuSpecification', default: { fieldName: 'Color', fieldValues: ['Red', 'Green'] } },
)

export const SaveSuggestionRequestSchema = t.Object(
  {
    AvailableQuantity: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '',
    }),
    BrandName: t.String({
      description:
        'Name of the brand to which this SKU belongs. It must match the brand created in the marketplace.',
    }),
    CategoryFullPath: t.String({
      description:
        "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
    }),
    EAN: t.String({
      description: 'SKU reference code. Mandatory if the RefId is not informed.',
      default: 'EAN10',
    }),
    Height: t.Integer({
      format: 'decimal',
      maximum: 9007199254740991,
      description: 'Height of the SKU.',
      default: 10,
    }),
    Images: t.Array(ImageSchema, {
      description: 'Array containing the URLs and names the SKU images.',
    }),
    Length: t.Integer({
      format: 'decimal',
      maximum: 9007199254740991,
      description: 'Length of the SKU.',
      default: 10,
    }),
    MeasurementUnit: t.Optional(
      t.String({
        description:
          "Measurement unit that should be used for this SKU. If this information doesn't apply, you should use the default value `un`.",
      }),
    ),
    Pricing: t.Object(
      {
        Currency: t.Optional(t.String()),
        CurrencySymbol: t.Optional(t.String()),
        SalePrice: t.Optional(
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        ),
      },
      { description: '' },
    ),
    ProductDescription: t.String({
      description:
        'Product Description containing the main information about the product (not the SKU).',
    }),
    ProductId: t.String({ description: "Product ID in seller's account.", default: '1234' }),
    ProductName: t.String({
      description: 'Name of the suggested product. This field has a limit of 150 characters.',
      default: '',
    }),
    ProductSpecifications: t.Optional(
      t.Array(ProductSpecificationSchema, {
        description: 'Array containing the names and values of the product specifications.',
      }),
    ),
    RefId: t.String({
      description: 'SKU reference code. Mandotory if the EAN is not informed.',
      default: 'REF10',
    }),
    SellerId: t.String({
      description:
        'ID of the seller in the marketplace. This ID must be created by the marketplace and informed to the seller before the integration is built.',
      default: '1',
    }),
    SellerStockKeepingUnitId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'ID of the SKU registered in the seller.',
      }),
    ),
    SkuName: t.String({ description: 'Name of the suggested SKU.' }),
    SkuSpecifications: t.Optional(
      t.Array(SkuSpecificationSchema, {
        description: 'Array containing the names and values of the SKU specifications.',
      }),
    ),
    UnitMultiplier: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Unit multiplier for this SKU. If this information doesn't apply, you should use the default value `1`.",
      }),
    ),
    Weight: t.Integer({
      format: 'decimal',
      maximum: 9007199254740991,
      description: 'Weight of the SKU in grams.',
      default: 100,
    }),
    Width: t.Integer({
      format: 'decimal',
      maximum: 9007199254740991,
      description: 'Width of the SKU.',
      default: 10,
    }),
  },
  {
    title: 'SaveSuggestionRequest',
    default: {
      AvailableQuantity: 111,
      BrandName: 'Brand 1',
      CategoryFullPath: 'Category 1',
      EAN: 'EAN123',
      Height: 1,
      Images: [
        {
          imageName: 'Principal',
          imageUrl: 'https://i.pinimg.com/originals/2d/96/4a/2d964a6bf37d9224d0615dc85fccdd62.jpg',
        },
      ],
      Length: 1,
      MeasurementUnit: 'un',
      NameComplete: 'My complete product name?',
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
      Updated: null,
      Weight: 1,
      Width: 1,
    },
  },
)

export const ScoreSchema = t.Object(
  {
    Approve: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Insert in this field the desired minimum score to approve SKUs. If this field is set as 99, it means all approvals will be made manually.',
      default: 80,
    }),
    Reject: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Insert in this field the desired maximum score to reject SKUs.',
      default: 30,
    }),
  },
  {
    title: 'Score',
    description:
      'Matcher rates received SKUs by comparing the data sent by sellers to existing fields in the marketplace. The calculation of these scores determines whether the product has been: `Approved` or `Denied`.',
  },
)

export const SaveaccountconfigRequestSchema = t.Object(
  {
    MatchFlux: t.String({
      description:
        'This field determines the type of approval configuration applied to SKUs received  from a seller. The possible values include: \n\n- `default` where the Matcher reviews the SKU, and approves it based on its score \n\n- `manual` for manual approvals through the Received SKU UI or Match API \n\n- `autoApprove` for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
      default: 'autoApprove',
    }),
    Matchers: t.Array(MatcherSchema, {
      description: 'Matchers for approving and rejecting SKUs received from sellers.',
    }),
    Score: ScoreSchema,
    SpecificationsMapping: t.Array(
      t.String({
        default:
          '                    "SellerId": "sellerID",\n                    "Mapping": {\n                        "Choose voltage": "Voltage",\n                        "Choose size": "Size",\n                        "Choose volume": "Volume",\n                        "Choose type": "Type"\n                    }',
      }),
      { description: 'This attribute maps product and SKU specifications.' },
    ),
  },
  {
    example: {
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
    title: 'SaveaccountconfigRequest',
  },
)

export const SaveautoapproveforaccountRequestSchema = t.Object(
  {
    Enabled: t.Boolean({
      description:
        'Insert `true` if you wish to activate the autoapprove rule for an entire marketplace account. Insert `false` if you wish to deactivate it. Be aware that once enabling the setting through this request, all received SKUs will be automatically approved on your store, regardless of the seller, or the Matcher Score.',
      default: true,
    }),
  },
  { title: 'SaveautoapproveforaccountRequest' },
)

export const SaveautoapproveforaccountsellerRequestSchema = t.Object(
  {
    Enabled: t.Boolean({
      description:
        'Insert `true` if you wish to activate the autoapprove rule for that specific seller account. Insert `false` if you wish to deactivate it. Be aware that once enabling the setting through this request, all SKUs received from this seller will be automatically approved on your store regardless of the Matcher Score.',
      default: true,
    }),
  },
  { title: 'SaveautoapproveforaccountsellerRequest' },
)
