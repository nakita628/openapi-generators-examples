import * as v from 'valibot'

export const ImageSchema = v.pipe(
  v.pipe(
    v.object({
      imageName: v.pipe(v.string(), v.description('Name of the SKU image.')),
      imageUrl: v.pipe(
        v.optional(v.string(), 'https://imageurl.example'),
        v.description(
          'URL of the SKU image. The image must be sent through `https` protocol, otherwise it will not be rendered in VTEX Admin.',
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          imageName: 'Principal',
          imageUrl: 'https://i.pinimg.com/originals/2d/96/4a/2d964a6bf37d9224d0615dc85fccdd62.jpg',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Image' }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const ImagesSchema = v.pipe(
  v.pipe(
    v.object({
      'imagem1.jpg': v.pipe(
        v.optional(v.string(), 'https://imageurl.example'),
        v.description(
          "Array containing the URLs of the SKU's images.  The image must be sent through `https` protocol, otherwise it will not be rendered in VTEX Admin.",
        ),
      ),
    }),
    v.metadata({ examples: [[{ 'imagem1.jpg': 'imageurl.example' }]] }),
  ),
  v.metadata({ ref: 'Images' }),
)

export type Images = v.InferOutput<typeof ImagesSchema>

export const MatchMultipleSchema = v.pipe(
  v.partial(
    v.object({
      object: v.object({
        brandId: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            1234567,
          ),
          v.description(
            "Marketplace's Brand ID that the product belongs to, configured in the Catalog. It should be the brand chosen for the received SKU to be matched with. The `brandId` is already mapped through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion). This field is nulled when the inserted value is 0, and is mandatory for the 'newproduct' action.",
          ),
        ),
        categoryId: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            12,
          ),
          v.description(
            "Marketplace's Category ID that the product belongs to, configured in the Catalog. It should be the category chosen for the received SKU to be matched with. The `categoryId` is already mapped through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion). You can choose to keep the same suggested `categoryID`, or overwrite it with another value in this request. This field is nulled when the inserted value is 0.",
          ),
        ),
        itemId: v.pipe(
          v.optional(v.string(), '1234567'),
          v.description(
            "This field can be used to link any string that identifies that SKU. Its most common use is the seller's SKU ID.",
          ),
        ),
        matchId: v.pipe(
          v.optional(v.string(), 'vtex-matcher'),
          v.description(
            "Whenever an SKU suggestion is matched, it is associated to a unique ID. Fill in this field with the matchId you wish to filter by. The `matchId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
          ),
        ),
        matcherId: v.pipe(
          v.optional(v.string(), 'vtex-matcher'),
          v.description(
            "Identifies the matching entity. It can be either VTEX's matcher, or an external matcher developed by partners, for example. The `matcherId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
          ),
        ),
        productRef: v.pipe(
          v.optional(v.nullable(v.string()), '123 product ref'),
          v.description(
            "Fill in this field on your request when the matched item is a product. This field is mandatory for the 'productassociation' action.",
          ),
        ),
        sellerId: v.pipe(
          v.optional(v.string(), 'seller123'),
          v.description(
            'A string that identifies the seller in the marketplace. This ID must be created by the marketplace and informed to the seller before the integration is built.',
          ),
        ),
        skuRef: v.pipe(
          v.optional(v.nullable(v.string()), '123 sku ref'),
          v.description(
            "Fill in this field on your request when the matched item is an SKU. This field is mandatory for the 'skuassociation' action.",
          ),
        ),
        versionId: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            "Whenever an SKU Suggestion is updated or changed, a new version of the original one is created. All versions are logged, so you can search for previous our current states of SKU suggestions. This field is the versionId associated to the version you choose to search for. You can get this field's value through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion). through the `latestVersionId` field.",
          ),
        ),
      }),
    }),
  ),
  v.metadata({ ref: 'MatchMultiple' }),
)

export type MatchMultiple = v.InferOutput<typeof MatchMultipleSchema>

export const ProductSchema = v.pipe(
  v.object({
    brandId: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        1234567,
      ),
      v.description(
        "Marketplace's Brand ID that the product belongs to, configured in the Catalog. It should be the brand chosen for the received SKU to be matched with. The brandId is already mapped through the Get Suggestions API. This field is nulled when the inserted value is 0.",
      ),
    ),
    categoryId: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        12,
      ),
      v.description(
        "Marketplace's Category ID that the product belongs to, configured in the Catalog. It should be the category chosen for the received SKU to be matched with. The `categoryId` is already mapped through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion). You can choose to keep the same suggested `categoryID`, or overwrite it with another value in this request. This field is nulled when the inserted value is 0.",
      ),
    ),
    description: v.pipe(
      v.optional(v.string(), 'Description of the product, how it will appear on the marketplace.'),
      v.description("Product's description."),
    ),
    name: v.pipe(
      v.optional(v.string(), 'Book'),
      v.description('Name of the product that will be matched.'),
    ),
    specifications: v.pipe(
      v.optional(v.nullable(v.string()), ''),
      v.description('This field is optional. Add here any product specifications or details.'),
    ),
  }),
  v.metadata({ ref: 'Product' }),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const SpecificationsSchema = v.pipe(
  v.pipe(
    v.object({
      Embalagem: v.pipe(
        v.string(),
        v.description("Packaging specifications. Should include package's weight."),
      ),
    }),
    v.metadata({ examples: [{ Embalagem: '3 kg' }] }),
  ),
  v.metadata({ ref: 'Specifications' }),
)

export type Specifications = v.InferOutput<typeof SpecificationsSchema>

export const SkuSchema = v.pipe(
  v.pipe(
    v.object({
      eans: v.pipe(
        v.optional(v.nullable(v.array(v.string())), ['12345678901213']),
        v.description('SKU reference code.'),
      ),
      height: v.pipe(
        v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        v.description('Height of the SKU.'),
      ),
      images: ImagesSchema,
      length: v.pipe(
        v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        v.description('Length of the SKU.'),
      ),
      measurementUnit: v.pipe(
        v.optional(v.nullable(v.string()), 'un'),
        v.description(
          "Measurement unit that should be used for this SKU. If this information doesn't apply, you should use the default value un.",
        ),
      ),
      name: v.pipe(v.optional(v.string(), ''), v.description('')),
      refId: v.pipe(
        v.optional(v.nullable(v.string()), '1234'),
        v.description('SKU reference code.'),
      ),
      specifications: SpecificationsSchema,
      unitMultiplier: v.pipe(
        v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        v.description(
          "Unit multiplier for this SKU. If this information doesn't apply, you should use the default value 1.",
        ),
      ),
      weight: v.pipe(
        v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        v.description('Weight of the SKU.'),
      ),
      width: v.pipe(
        v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        v.description('Width of the SKU.'),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Sku' }),
)

export type Sku = v.InferOutput<typeof SkuSchema>

export const MatchRequestSchema = v.pipe(
  v.pipe(
    v.object({
      matchType: v.pipe(
        v.optional(v.string(), 'itemMatch'),
        v.description(
          "Define the action you want to apply to each SKU. Values include: \n\n1. `newproduct`: match the SKU as a new product. \n\n2. `itemMatch`: associate the received SKU to an existing SKU. \n\n3. `productMatch`: associate the received SKU to an existing product. \n\n4. `deny`: deny the received SKU. \n\n5. `pending`: the received SKU requires attention. \n\n6. `incomplete`: the received SKU is lacking information to be matched. \n\n7. `insufficientScore`: the score given by the Matcher to this received SKU doesn't qualify it to be matched. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.",
        ),
      ),
      matcherId: v.pipe(
        v.optional(v.string(), 'vtex-matcher'),
        v.description(
          "Identifies the matching entity. It can be either VTEX's matcher, or an external matcher developed by partners, for example. The `matcherId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
        ),
      ),
      product: v.optional(ProductSchema),
      productRef: v.pipe(
        v.optional(v.nullable(v.string()), ''),
        v.description(
          'In `productMatch` actions, fill in this field on your request to match the item to an existing product in the marketplace.',
        ),
      ),
      score: v.pipe(
        v.optional(v.string(), '80'),
        v.description(
          'Matcher rates received SKUs by correlating the data sent by sellers, to existing fields in the marketplace. The calculation of these scores determines whether the product has been: \n\n`Approved`: score equal to or greater than 80 points. \n\n`Pending`: from 31 to 79 points.\n\n`Denied`: from 0 to 30 points. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.',
        ),
      ),
      sku: v.optional(SkuSchema),
      skuRef: v.pipe(
        v.optional(v.nullable(v.string()), ''),
        v.description(
          'In `itemMatch` actions, fill in this field on your request to match the item to an existing SKU in the marketplace.',
        ),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'MatchRequest' }),
)

export type MatchRequest = v.InferOutput<typeof MatchRequestSchema>

export const MatcherSchema = v.pipe(
  v.object({
    Description: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Insert in this field any notes about the approval. This field is optional.'),
    ),
    IsActive: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether the matcher is active in the account (`true`), or not (`false`).'),
    ),
    MatcherId: v.pipe(
      v.optional(v.string(), 'vtex-matcher'),
      v.description(
        "Identifies the matching entity. It can be either VTEX's matcher, or an external matcher developed by partners, for example. The `matcherId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
      ),
    ),
    UpdatesNotificationEndpoint: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'The Received SKUs module uses this endpoint to send updates about a suggestion, to the chosen Matcher.',
      ),
    ),
    'hook-base-address': v.pipe(
      v.optional(v.string(), 'http://simple-suggestion-matcher.vtex.com.br'),
      v.description(
        "The chosen Matcher's url. It is the endpoint that the Received SKUs module calls, to send new suggestions for the Matcher's review.",
      ),
    ),
  }),
  v.metadata({ ref: 'Matcher' }),
)

export type Matcher = v.InferOutput<typeof MatcherSchema>

export const ProductSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      fieldName: v.pipe(
        v.optional(v.string(), 'Fabric type'),
        v.description("Name of the product specification field. Example: 'Fabric'."),
      ),
      fieldValues: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.optional(v.string(), 'Cotton'),
              v.description('Value of the product specification field.'),
            ),
          ),
          v.description("Value of the product specification field. Example: 'Cotton'."),
        ),
      ),
    }),
    v.metadata({ examples: [{ fieldName: 'Color', fieldValues: ['Red', 'Green'] }] }),
  ),
  v.metadata({ ref: 'ProductSpecification' }),
)

export type ProductSpecification = v.InferOutput<typeof ProductSpecificationSchema>

export const PutselleraccountconfigRequestSchema = v.pipe(
  v.object({
    mapping: v.pipe(
      v.optional(v.nullable(v.object({})), {
        'Choose size': 'Size',
        'Choose type': 'Type',
        'Choose voltage': 'Voltage',
        'Choose volume': 'Volume',
      }),
      v.description(
        'Mapping of SKU and product Specifications. This object should be sent in the following format for all fields you wish to map:\n\n{specificationName}:{specificationValue},\n\nExample:\n\nChoose voltage: Voltage,\n\nChoose size: Size',
      ),
    ),
    matchFlux: v.pipe(
      v.optional(v.string(), 'autoApprove'),
      v.description(
        'This field determines the type of approval configuration applied to SKUs received  from a seller. The possible values include: \n\n- `default` where the Matcher reviews the SKU, and approves it based on its score \n\n- `manual` for manual approvals through the Received SKU UI or Match API \n\n- `autoApprove` for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
      ),
    ),
    sellerId: v.pipe(
      v.optional(v.string(), 'seller123'),
      v.description(
        'A string that identifies the seller in the marketplace. This ID must be created by the marketplace.',
      ),
    ),
  }),
  v.metadata({ ref: 'PutselleraccountconfigRequest' }),
)

export type PutselleraccountconfigRequest = v.InferOutput<
  typeof PutselleraccountconfigRequestSchema
>

export const SkuSpecificationSchema = v.pipe(
  v.optional(
    v.object({
      fieldName: v.pipe(
        v.optional(v.string(), 'color'),
        v.description("Name of the SKU specification field. Example: 'Color'."),
      ),
      fieldValues: v.pipe(
        v.optional(
          v.array(
            v.pipe(
              v.optional(v.string(), 'Red'),
              v.description('Value of the SKU specification field.'),
            ),
          ),
          ['Red'],
        ),
        v.description("Array with values of the SKU specification field. Example: 'Red'."),
      ),
    }),
    { fieldName: 'Color', fieldValues: ['Red', 'Green'] },
  ),
  v.metadata({ ref: 'SkuSpecification' }),
)

export type SkuSpecification = v.InferOutput<typeof SkuSpecificationSchema>

export const SaveSuggestionRequestSchema = v.pipe(
  v.optional(
    v.pipe(
      v.looseObject({
        AvailableQuantity: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
        ),
        BrandName: v.pipe(
          v.string(),
          v.description(
            'Name of the brand to which this SKU belongs. It must match the brand created in the marketplace.',
          ),
        ),
        CategoryFullPath: v.pipe(
          v.string(),
          v.description(
            "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
          ),
        ),
        EAN: v.pipe(
          v.optional(v.string(), 'EAN10'),
          v.description('SKU reference code. Mandatory if the RefId is not informed.'),
        ),
        Height: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 10),
          v.description('Height of the SKU.'),
        ),
        Images: v.pipe(
          v.array(ImageSchema),
          v.description('Array containing the URLs and names the SKU images.'),
        ),
        Length: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 10),
          v.description('Length of the SKU.'),
        ),
        MeasurementUnit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Measurement unit that should be used for this SKU. If this information doesn't apply, you should use the default value `un`.",
            ),
          ),
        ),
        Pricing: v.pipe(
          v.partial(
            v.object({
              Currency: v.string(),
              CurrencySymbol: v.string(),
              SalePrice: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            }),
          ),
          v.description(''),
        ),
        ProductDescription: v.pipe(
          v.string(),
          v.description(
            'Product Description containing the main information about the product (not the SKU).',
          ),
        ),
        ProductId: v.pipe(
          v.optional(v.string(), '1234'),
          v.description("Product ID in seller's account."),
        ),
        ProductName: v.pipe(
          v.optional(v.string(), ''),
          v.description('Name of the suggested product. This field has a limit of 150 characters.'),
        ),
        ProductSpecifications: v.optional(
          v.pipe(
            v.array(ProductSpecificationSchema),
            v.description('Array containing the names and values of the product specifications.'),
          ),
        ),
        RefId: v.pipe(
          v.optional(v.string(), 'REF10'),
          v.description('SKU reference code. Mandotory if the EAN is not informed.'),
        ),
        SellerId: v.pipe(
          v.optional(v.string(), '1'),
          v.description(
            'ID of the seller in the marketplace. This ID must be created by the marketplace and informed to the seller before the integration is built.',
          ),
        ),
        SellerStockKeepingUnitId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('ID of the SKU registered in the seller.'),
          ),
        ),
        SkuName: v.pipe(v.string(), v.description('Name of the suggested SKU.')),
        SkuSpecifications: v.optional(
          v.pipe(
            v.array(SkuSpecificationSchema),
            v.description('Array containing the names and values of the SKU specifications.'),
          ),
        ),
        UnitMultiplier: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              "Unit multiplier for this SKU. If this information doesn't apply, you should use the default value `1`.",
            ),
          ),
        ),
        Weight: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 100),
          v.description('Weight of the SKU in grams.'),
        ),
        Width: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 10),
          v.description('Width of the SKU.'),
        ),
      }),
      v.check((input) => ['Updated'].every((key) => key in input)),
    ),
    {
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
  ),
  v.metadata({ ref: 'SaveSuggestionRequest' }),
)

export type SaveSuggestionRequest = v.InferOutput<typeof SaveSuggestionRequestSchema>

export const ScoreSchema = v.pipe(
  v.pipe(
    v.object({
      Approve: v.pipe(
        v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          80,
        ),
        v.description(
          'Insert in this field the desired minimum score to approve SKUs. If this field is set as 99, it means all approvals will be made manually.',
        ),
      ),
      Reject: v.pipe(
        v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          30,
        ),
        v.description('Insert in this field the desired maximum score to reject SKUs.'),
      ),
    }),
    v.description(
      'Matcher rates received SKUs by comparing the data sent by sellers to existing fields in the marketplace. The calculation of these scores determines whether the product has been: `Approved` or `Denied`.',
    ),
  ),
  v.metadata({ ref: 'Score' }),
)

export type Score = v.InferOutput<typeof ScoreSchema>

export const SaveaccountconfigRequestSchema = v.pipe(
  v.pipe(
    v.object({
      MatchFlux: v.pipe(
        v.optional(v.string(), 'autoApprove'),
        v.description(
          'This field determines the type of approval configuration applied to SKUs received  from a seller. The possible values include: \n\n- `default` where the Matcher reviews the SKU, and approves it based on its score \n\n- `manual` for manual approvals through the Received SKU UI or Match API \n\n- `autoApprove` for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
        ),
      ),
      Matchers: v.pipe(
        v.array(MatcherSchema),
        v.description('Matchers for approving and rejecting SKUs received from sellers.'),
      ),
      Score: ScoreSchema,
      SpecificationsMapping: v.pipe(
        v.array(
          v.optional(
            v.string(),
            '                    "SellerId": "sellerID",\n                    "Mapping": {\n                        "Choose voltage": "Voltage",\n                        "Choose size": "Size",\n                        "Choose volume": "Volume",\n                        "Choose type": "Type"\n                    }',
          ),
        ),
        v.description('This attribute maps product and SKU specifications.'),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'SaveaccountconfigRequest' }),
)

export type SaveaccountconfigRequest = v.InferOutput<typeof SaveaccountconfigRequestSchema>

export const SaveautoapproveforaccountRequestSchema = v.pipe(
  v.object({
    Enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Insert `true` if you wish to activate the autoapprove rule for an entire marketplace account. Insert `false` if you wish to deactivate it. Be aware that once enabling the setting through this request, all received SKUs will be automatically approved on your store, regardless of the seller, or the Matcher Score.',
      ),
    ),
  }),
  v.metadata({ ref: 'SaveautoapproveforaccountRequest' }),
)

export type SaveautoapproveforaccountRequest = v.InferOutput<
  typeof SaveautoapproveforaccountRequestSchema
>

export const SaveautoapproveforaccountsellerRequestSchema = v.pipe(
  v.object({
    Enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Insert `true` if you wish to activate the autoapprove rule for that specific seller account. Insert `false` if you wish to deactivate it. Be aware that once enabling the setting through this request, all SKUs received from this seller will be automatically approved on your store regardless of the Matcher Score.',
      ),
    ),
  }),
  v.metadata({ ref: 'SaveautoapproveforaccountsellerRequest' }),
)

export type SaveautoapproveforaccountsellerRequest = v.InferOutput<
  typeof SaveautoapproveforaccountsellerRequestSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
