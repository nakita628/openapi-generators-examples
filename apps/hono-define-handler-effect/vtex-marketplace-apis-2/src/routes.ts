import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ImageSchema = Schema.Struct({
  imageName: Schema.String.annotate({ description: 'Name of the SKU image.' }),
  imageUrl: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('https://imageurl.example')),
  ).annotate({
    description:
      'URL of the SKU image. The image must be sent through `https` protocol, otherwise it will not be rendered in VTEX Admin.',
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      imageName: 'Principal',
      imageUrl: 'https://i.pinimg.com/originals/2d/96/4a/2d964a6bf37d9224d0615dc85fccdd62.jpg',
    },
  ],
})

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const ImagesSchema = Schema.Struct({
  'imagem1.jpg': Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('https://imageurl.example')),
  ).annotate({
    description:
      "Array containing the URLs of the SKU's images.  The image must be sent through `https` protocol, otherwise it will not be rendered in VTEX Admin.",
  }),
}).annotate({ jsonSchemaExamples: [[{ 'imagem1.jpg': 'imageurl.example' }]] })

export type Images = Schema.Schema.Type<typeof ImagesSchema>

export const MatchMultipleSchema = Schema.Struct({
  object: Schema.Struct({
    brandId: Schema.NullOr(Schema.Number.check(Schema.isInt32()))
      .pipe(Schema.withDecodingDefault(Effect.succeed(1234567)))
      .annotate({
        description:
          "Marketplace's Brand ID that the product belongs to, configured in the Catalog. It should be the brand chosen for the received SKU to be matched with. The `brandId` is already mapped through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion). This field is nulled when the inserted value is 0, and is mandatory for the 'newproduct' action.",
      }),
    categoryId: Schema.NullOr(Schema.Number.check(Schema.isInt32()))
      .pipe(Schema.withDecodingDefault(Effect.succeed(12)))
      .annotate({
        description:
          "Marketplace's Category ID that the product belongs to, configured in the Catalog. It should be the category chosen for the received SKU to be matched with. The `categoryId` is already mapped through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion). You can choose to keep the same suggested `categoryID`, or overwrite it with another value in this request. This field is nulled when the inserted value is 0.",
      }),
    itemId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1234567'))).annotate({
      description:
        "This field can be used to link any string that identifies that SKU. Its most common use is the seller's SKU ID.",
    }),
    matchId: Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('vtex-matcher')),
    ).annotate({
      description:
        "Whenever an SKU suggestion is matched, it is associated to a unique ID. Fill in this field with the matchId you wish to filter by. The `matchId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
    }),
    matcherId: Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('vtex-matcher')),
    ).annotate({
      description:
        "Identifies the matching entity. It can be either VTEX's matcher, or an external matcher developed by partners, for example. The `matcherId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
    }),
    productRef: Schema.NullOr(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed('123 product ref')))
      .annotate({
        description:
          "Fill in this field on your request when the matched item is a product. This field is mandatory for the 'productassociation' action.",
      }),
    sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))).annotate({
      description:
        'A string that identifies the seller in the marketplace. This ID must be created by the marketplace and informed to the seller before the integration is built.',
    }),
    skuRef: Schema.NullOr(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed('123 sku ref')))
      .annotate({
        description:
          "Fill in this field on your request when the matched item is an SKU. This field is mandatory for the 'skuassociation' action.",
      }),
    versionId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
      description:
        "Whenever an SKU Suggestion is updated or changed, a new version of the original one is created. All versions are logged, so you can search for previous our current states of SKU suggestions. This field is the versionId associated to the version you choose to search for. You can get this field's value through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion). through the `latestVersionId` field.",
    }),
  }),
})

export type MatchMultiple = Schema.Schema.Type<typeof MatchMultipleSchema>

export const ProductSchema = Schema.Struct({
  brandId: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1234567)))
    .annotate({
      description:
        "Marketplace's Brand ID that the product belongs to, configured in the Catalog. It should be the brand chosen for the received SKU to be matched with. The brandId is already mapped through the Get Suggestions API. This field is nulled when the inserted value is 0.",
    }),
  categoryId: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(12)))
    .annotate({
      description:
        "Marketplace's Category ID that the product belongs to, configured in the Catalog. It should be the category chosen for the received SKU to be matched with. The `categoryId` is already mapped through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion). You can choose to keep the same suggested `categoryID`, or overwrite it with another value in this request. This field is nulled when the inserted value is 0.",
    }),
  description: Schema.String.pipe(
    Schema.withDecodingDefault(
      Effect.succeed('Description of the product, how it will appear on the marketplace.'),
    ),
  ).annotate({ description: "Product's description." }),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Book'))).annotate({
    description: 'Name of the product that will be matched.',
  }),
  specifications: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'This field is optional. Add here any product specifications or details.',
    }),
})

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const SpecificationsSchema = Schema.Struct({
  Embalagem: Schema.String.annotate({
    description: "Packaging specifications. Should include package's weight.",
  }),
}).annotate({ jsonSchemaExamples: [{ Embalagem: '3 kg' }] })

export type Specifications = Schema.Schema.Type<typeof SpecificationsSchema>

export const SkuSchema = Schema.Struct({
  eans: Schema.NullOr(Schema.Array(Schema.String))
    .pipe(Schema.withDecodingDefault(Effect.succeed(['12345678901213'])))
    .annotate({ description: 'SKU reference code.' }),
  height: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
    .annotate({ description: 'Height of the SKU.' }),
  images: ImagesSchema,
  length: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
    .annotate({ description: 'Length of the SKU.' }),
  measurementUnit: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('un')))
    .annotate({
      description:
        "Measurement unit that should be used for this SKU. If this information doesn't apply, you should use the default value un.",
    }),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: '',
  }),
  refId: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('1234')))
    .annotate({ description: 'SKU reference code.' }),
  specifications: SpecificationsSchema,
  unitMultiplier: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        "Unit multiplier for this SKU. If this information doesn't apply, you should use the default value 1.",
    }),
  weight: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
    .annotate({ description: 'Weight of the SKU.' }),
  width: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
    .annotate({ description: 'Width of the SKU.' }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type Sku = Schema.Schema.Type<typeof SkuSchema>

export const MatchRequestSchema = Schema.Struct({
  matchType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('itemMatch'))).annotate({
    description:
      "Define the action you want to apply to each SKU. Values include: \n\n1. `newproduct`: match the SKU as a new product. \n\n2. `itemMatch`: associate the received SKU to an existing SKU. \n\n3. `productMatch`: associate the received SKU to an existing product. \n\n4. `deny`: deny the received SKU. \n\n5. `pending`: the received SKU requires attention. \n\n6. `incomplete`: the received SKU is lacking information to be matched. \n\n7. `insufficientScore`: the score given by the Matcher to this received SKU doesn't qualify it to be matched. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.",
  }),
  matcherId: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('vtex-matcher')),
  ).annotate({
    description:
      "Identifies the matching entity. It can be either VTEX's matcher, or an external matcher developed by partners, for example. The `matcherId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
  }),
  product: Schema.optionalKey(ProductSchema),
  productRef: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description:
        'In `productMatch` actions, fill in this field on your request to match the item to an existing product in the marketplace.',
    }),
  score: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('80'))).annotate({
    description:
      'Matcher rates received SKUs by correlating the data sent by sellers, to existing fields in the marketplace. The calculation of these scores determines whether the product has been: \n\n`Approved`: score equal to or greater than 80 points. \n\n`Pending`: from 31 to 79 points.\n\n`Denied`: from 0 to 30 points. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.',
  }),
  sku: Schema.optionalKey(SkuSchema),
  skuRef: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description:
        'In `itemMatch` actions, fill in this field on your request to match the item to an existing SKU in the marketplace.',
    }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type MatchRequest = Schema.Schema.Type<typeof MatchRequestSchema>

export const MatcherSchema = Schema.Struct({
  Description: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description: 'Insert in this field any notes about the approval. This field is optional.',
    }),
  IsActive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Whether the matcher is active in the account (`true`), or not (`false`).',
  }),
  MatcherId: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('vtex-matcher')),
  ).annotate({
    description:
      "Identifies the matching entity. It can be either VTEX's matcher, or an external matcher developed by partners, for example. The `matcherId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
  }),
  UpdatesNotificationEndpoint: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'The Received SKUs module uses this endpoint to send updates about a suggestion, to the chosen Matcher.',
    }),
  'hook-base-address': Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('http://simple-suggestion-matcher.vtex.com.br')),
  ).annotate({
    description:
      "The chosen Matcher's url. It is the endpoint that the Received SKUs module calls, to send new suggestions for the Matcher's review.",
  }),
})

export type Matcher = Schema.Schema.Type<typeof MatcherSchema>

export const ProductSpecificationSchema = Schema.Struct({
  fieldName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Fabric type'))).annotate(
    { description: "Name of the product specification field. Example: 'Fabric'." },
  ),
  fieldValues: Schema.Array(
    Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Cotton'))).annotate({
      description: 'Value of the product specification field.',
    }),
  ).annotate({ description: "Value of the product specification field. Example: 'Cotton'." }),
}).annotate({ jsonSchemaExamples: [{ fieldName: 'Color', fieldValues: ['Red', 'Green'] }] })

export type ProductSpecification = Schema.Schema.Type<typeof ProductSpecificationSchema>

export const PutselleraccountconfigRequestSchema = Schema.Struct({
  mapping: Schema.NullOr(Schema.Struct({}))
    .pipe(
      Schema.withDecodingDefault(
        Effect.succeed({
          'Choose size': 'Size',
          'Choose type': 'Type',
          'Choose voltage': 'Voltage',
          'Choose volume': 'Volume',
        }),
      ),
    )
    .annotate({
      description:
        'Mapping of SKU and product Specifications. This object should be sent in the following format for all fields you wish to map:\n\n{specificationName}:{specificationValue},\n\nExample:\n\nChoose voltage: Voltage,\n\nChoose size: Size',
    }),
  matchFlux: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('autoApprove'))).annotate(
    {
      description:
        'This field determines the type of approval configuration applied to SKUs received  from a seller. The possible values include: \n\n- `default` where the Matcher reviews the SKU, and approves it based on its score \n\n- `manual` for manual approvals through the Received SKU UI or Match API \n\n- `autoApprove` for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
    },
  ),
  sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))).annotate({
    description:
      'A string that identifies the seller in the marketplace. This ID must be created by the marketplace.',
  }),
})

export type PutselleraccountconfigRequest = Schema.Schema.Type<
  typeof PutselleraccountconfigRequestSchema
>

export const SkuSpecificationSchema = Schema.Struct({
  fieldName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('color'))).annotate({
    description: "Name of the SKU specification field. Example: 'Color'.",
  }),
  fieldValues: Schema.Array(
    Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Red'))).annotate({
      description: 'Value of the SKU specification field.',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(['Red'])))
    .annotate({ description: "Array with values of the SKU specification field. Example: 'Red'." }),
}).pipe(
  Schema.withDecodingDefault(Effect.succeed({ fieldName: 'Color', fieldValues: ['Red', 'Green'] })),
)

export type SkuSpecification = Schema.Schema.Type<typeof SkuSpecificationSchema>

export const SaveSuggestionRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    AvailableQuantity: Schema.Number.check(Schema.isInt32()).annotate({ description: '' }),
    BrandName: Schema.String.annotate({
      description:
        'Name of the brand to which this SKU belongs. It must match the brand created in the marketplace.',
    }),
    CategoryFullPath: Schema.String.annotate({
      description:
        "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
    }),
    EAN: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('EAN10'))).annotate({
      description: 'SKU reference code. Mandatory if the RefId is not informed.',
    }),
    Height: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
      .annotate({ description: 'Height of the SKU.' }),
    Images: Schema.Array(ImageSchema).annotate({
      description: 'Array containing the URLs and names the SKU images.',
    }),
    Length: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
      .annotate({ description: 'Length of the SKU.' }),
    MeasurementUnit: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Measurement unit that should be used for this SKU. If this information doesn't apply, you should use the default value `un`.",
      }),
    ),
    Pricing: Schema.Struct({
      Currency: Schema.optionalKey(Schema.String),
      CurrencySymbol: Schema.optionalKey(Schema.String),
      SalePrice: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    }).annotate({ description: '' }),
    ProductDescription: Schema.String.annotate({
      description:
        'Product Description containing the main information about the product (not the SKU).',
    }),
    ProductId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1234'))).annotate({
      description: "Product ID in seller's account.",
    }),
    ProductName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
      description: 'Name of the suggested product. This field has a limit of 150 characters.',
    }),
    ProductSpecifications: Schema.optionalKey(
      Schema.Array(ProductSpecificationSchema).annotate({
        description: 'Array containing the names and values of the product specifications.',
      }),
    ),
    RefId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('REF10'))).annotate({
      description: 'SKU reference code. Mandotory if the EAN is not informed.',
    }),
    SellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))).annotate({
      description:
        'ID of the seller in the marketplace. This ID must be created by the marketplace and informed to the seller before the integration is built.',
    }),
    SellerStockKeepingUnitId: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'ID of the SKU registered in the seller.',
      }),
    ),
    SkuName: Schema.String.annotate({ description: 'Name of the suggested SKU.' }),
    SkuSpecifications: Schema.optionalKey(
      Schema.Array(SkuSpecificationSchema).annotate({
        description: 'Array containing the names and values of the SKU specifications.',
      }),
    ),
    UnitMultiplier: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          "Unit multiplier for this SKU. If this information doesn't apply, you should use the default value `1`.",
      }),
    ),
    Weight: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
      .annotate({ description: 'Weight of the SKU in grams.' }),
    Width: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
      .annotate({ description: 'Width of the SKU.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['Updated'].every((key) => key in input)))
  .pipe(
    Schema.withDecodingDefault(
      Effect.succeed({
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
      }),
    ),
  )

export type SaveSuggestionRequest = Schema.Schema.Type<typeof SaveSuggestionRequestSchema>

export const ScoreSchema = Schema.Struct({
  Approve: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(80)))
    .annotate({
      description:
        'Insert in this field the desired minimum score to approve SKUs. If this field is set as 99, it means all approvals will be made manually.',
    }),
  Reject: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
    .annotate({ description: 'Insert in this field the desired maximum score to reject SKUs.' }),
}).annotate({
  description:
    'Matcher rates received SKUs by comparing the data sent by sellers to existing fields in the marketplace. The calculation of these scores determines whether the product has been: `Approved` or `Denied`.',
})

export type Score = Schema.Schema.Type<typeof ScoreSchema>

export const SaveaccountconfigRequestSchema = Schema.Struct({
  MatchFlux: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('autoApprove'))).annotate(
    {
      description:
        'This field determines the type of approval configuration applied to SKUs received  from a seller. The possible values include: \n\n- `default` where the Matcher reviews the SKU, and approves it based on its score \n\n- `manual` for manual approvals through the Received SKU UI or Match API \n\n- `autoApprove` for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
    },
  ),
  Matchers: Schema.Array(MatcherSchema).annotate({
    description: 'Matchers for approving and rejecting SKUs received from sellers.',
  }),
  Score: ScoreSchema,
  SpecificationsMapping: Schema.Array(
    Schema.String.pipe(
      Schema.withDecodingDefault(
        Effect.succeed(
          '                    "SellerId": "sellerID",\n                    "Mapping": {\n                        "Choose voltage": "Voltage",\n                        "Choose size": "Size",\n                        "Choose volume": "Volume",\n                        "Choose type": "Type"\n                    }',
        ),
      ),
    ),
  ).annotate({ description: 'This attribute maps product and SKU specifications.' }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type SaveaccountconfigRequest = Schema.Schema.Type<typeof SaveaccountconfigRequestSchema>

export const SaveautoapproveforaccountRequestSchema = Schema.Struct({
  Enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Insert `true` if you wish to activate the autoapprove rule for an entire marketplace account. Insert `false` if you wish to deactivate it. Be aware that once enabling the setting through this request, all received SKUs will be automatically approved on your store, regardless of the seller, or the Matcher Score.',
  }),
})

export type SaveautoapproveforaccountRequest = Schema.Schema.Type<
  typeof SaveautoapproveforaccountRequestSchema
>

export const SaveautoapproveforaccountsellerRequestSchema = Schema.Struct({
  Enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Insert `true` if you wish to activate the autoapprove rule for that specific seller account. Insert `false` if you wish to deactivate it. Be aware that once enabling the setting through this request, all SKUs received from this seller will be automatically approved on your store regardless of the Matcher Score.',
  }),
})

export type SaveautoapproveforaccountsellerRequest = Schema.Schema.Type<
  typeof SaveautoapproveforaccountsellerRequestSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getSuggestionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
      q: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
      type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['new'] })),
      seller: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['accepted'] })),
      hasmapping: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['true'] })),
      matcherid: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('vtex-matcher'))),
      _from: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      _to: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getSuggestionsConfigurationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      MatchFlux: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'This field determines the type of approval configuration applied to SKUs received from a seller.',
        }),
      ),
      Matchers: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'All Matchers configured on the marketplace, and their respective details.',
        }),
      ),
      Rules: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'Items and products.' })),
      Score: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Matcher scores for approving and rejecting SKUs received from sellers.',
        }),
      ),
      SpecificationsMapping: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'Mapping of product and SKU specifications, per seller.',
        }),
      ),
    }),
  ),
})

export const putSuggestionsConfigurationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SaveaccountconfigRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      MatchFlux: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Type of approval configuration that apply to received SKUs sent by sellers. The possible values are: \n\n`default`: the matcher approves the SKU. \n\n`manual`: manual SKU's approvals. \n\n`AutoApprove`: automatic SKU's approvals.",
        }),
      ),
      Matchers: Schema.optionalKey(
        Schema.Struct({
          Description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The note inserted on the request body.' }),
          ),
          IsActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the matcher is active in the account (`true`), or not (`false`).',
            }),
          ),
          MatcherId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Identifies the matching entity. It can be either [VTEX's matcher](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring), or an external matcher.",
            }),
          ),
          UpdatesNotificationEndpoint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) module calls this endpoint for matcher's suggestions updates.",
            }),
          ),
          'hook-base-address': Schema.optionalKey(
            Schema.String.annotate({ description: "The given Matcher's URL." }),
          ),
        }).annotate({
          description:
            '[Matchers](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring) configurations for approving and rejecting [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) sent by sellers.',
        }),
      ),
      Rules: Schema.optionalKey(
        Schema.Struct({
          Item: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'SKU ID.' }),
            ).annotate({ description: "SKUs' ID." }),
          ),
          Product: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ description: 'Product name.' })).annotate({
              description: "Product's name.",
            }),
          ),
        }).annotate({ description: 'Items and products that belong to sellers.' }),
      ),
      Score: Schema.optionalKey(
        Schema.Struct({
          Approve: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Score to approve SKUs sent by sellers.',
            }),
          ),
          Reject: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Score to reject SKUs sent by sellers.',
            }),
          ),
        }).annotate({
          description:
            "[Matcher's rates](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring) to approve or reject [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) sent by sellers.",
          jsonSchemaExamples: [{ Approve: 80, Reject: 30 }],
        }),
      ),
      SpecificationsMapping: Schema.optionalKey(
        Schema.Struct({
          Mapping: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'The attributes and values mapped between the marketplace and the seller.',
            }),
          ),
          SellerId: Schema.optionalKey(Schema.String.annotate({ description: 'The Seller ID.' })),
        }).annotate({
          description:
            "This attribute maps product and SKU's specifications between the marketplace and the seller.",
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          MatchFlux: 'AutoApprove',
          Matchers: [
            {
              Description: 'Note',
              IsActive: true,
              MatcherId: 'vtex-matcher',
              UpdatesNotificationEndpoint: 'notification.endpoint',
              'hook-base-address': 'http://simple-suggestion-matcher.vtex.com.br',
            },
          ],
          Rules: { Item: [1], Product: ['Shirt'] },
          Score: { Approve: 80, Reject: 30 },
          SpecificationsMapping: [{ Mapping: { Yellow: 'Light yellow' }, SellerId: 'Store1' }],
        },
      ],
    }),
  ),
})

export const getSuggestionsConfigurationAutoapprovalToggleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If the auto-approve setting is active for a given seller (`true`) or not (`false`).',
        }),
      ),
    }),
  ),
})

export const putSuggestionsConfigurationAutoapprovalToggleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SaveautoapproveforaccountRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If the auto-approve setting is active (`true`) or not (`false`).',
        }),
      ),
    }),
  ),
})

export const putSuggestionsConfigurationAutoapprovalToggleSellerSellerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SaveautoapproveforaccountsellerRequestSchema),
})

export const getSuggestionsConfigurationSellerSellerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const putSuggestionsConfigurationSellerSellerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PutselleraccountconfigRequestSchema),
})

export const putSuggestionsMatchesActionActionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      actionName: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('newprodcut'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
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
  json: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getSuggestionsSellerIdSellerSkuIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
      sellerSkuId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const putSuggestionsSellerIdSellerSkuIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
      sellerSkuId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ).annotate({ jsonSchemaExamples: ['application/vnd.vtex.suggestion.v0+json'] }),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SaveSuggestionRequestSchema),
})

export const deleteSuggestionsSellerIdSellerSkuIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
      sellerSkuId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getSuggestionsSellerIdSellerskuidVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
      sellerskuid: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getSuggestionsSellerIdSellerskuidVersionsVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
      sellerskuid: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234'))),
      version: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('09072021142808277')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const putSuggestionsSellerIdSellerskuidVersionsVersionMatchesMatchidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
      sellerskuid: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234'))),
      version: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('09072021142808277')),
      ),
      matchid: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(MatchRequestSchema),
})
