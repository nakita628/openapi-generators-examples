import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ImageSchema = z
  .object({
    imageName: z.string().meta({ description: 'Name of the SKU image.' }),
    imageUrl: z
      .string()
      .default('https://imageurl.example')
      .meta({
        description:
          'URL of the SKU image. The image must be sent through `https` protocol, otherwise it will not be rendered in VTEX Admin.',
      }),
  })
  .meta({
    examples: [
      {
        imageName: 'Principal',
        imageUrl: 'https://i.pinimg.com/originals/2d/96/4a/2d964a6bf37d9224d0615dc85fccdd62.jpg',
      },
    ],
  })

export type Image = z.infer<typeof ImageSchema>

export const ImagesSchema = z
  .object({
    'imagem1.jpg': z
      .string()
      .default('https://imageurl.example')
      .meta({
        description:
          "Array containing the URLs of the SKU's images.  The image must be sent through `https` protocol, otherwise it will not be rendered in VTEX Admin.",
      }),
  })
  .meta({ examples: [[{ 'imagem1.jpg': 'imageurl.example' }]] })

export type Images = z.infer<typeof ImagesSchema>

export const MatchMultipleSchema = z.object({
  object: z
    .object({
      brandId: z
        .int32()
        .nullable()
        .default(1234567)
        .meta({
          description:
            "Marketplace's Brand ID that the product belongs to, configured in the Catalog. It should be the brand chosen for the received SKU to be matched with. The `brandId` is already mapped through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion). This field is nulled when the inserted value is 0, and is mandatory for the 'newproduct' action.",
        })
        .exactOptional(),
      categoryId: z
        .int32()
        .nullable()
        .default(12)
        .meta({
          description:
            "Marketplace's Category ID that the product belongs to, configured in the Catalog. It should be the category chosen for the received SKU to be matched with. The `categoryId` is already mapped through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion). You can choose to keep the same suggested `categoryID`, or overwrite it with another value in this request. This field is nulled when the inserted value is 0.",
        }),
      itemId: z
        .string()
        .default('1234567')
        .meta({
          description:
            "This field can be used to link any string that identifies that SKU. Its most common use is the seller's SKU ID.",
        }),
      matchId: z
        .string()
        .default('vtex-matcher')
        .meta({
          description:
            "Whenever an SKU suggestion is matched, it is associated to a unique ID. Fill in this field with the matchId you wish to filter by. The `matchId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
        }),
      matcherId: z
        .string()
        .default('vtex-matcher')
        .meta({
          description:
            "Identifies the matching entity. It can be either VTEX's matcher, or an external matcher developed by partners, for example. The `matcherId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
        }),
      productRef: z
        .string()
        .nullable()
        .default('123 product ref')
        .meta({
          description:
            "Fill in this field on your request when the matched item is a product. This field is mandatory for the 'productassociation' action.",
        })
        .exactOptional(),
      sellerId: z
        .string()
        .default('seller123')
        .meta({
          description:
            'A string that identifies the seller in the marketplace. This ID must be created by the marketplace and informed to the seller before the integration is built.',
        }),
      skuRef: z
        .string()
        .nullable()
        .default('123 sku ref')
        .meta({
          description:
            "Fill in this field on your request when the matched item is an SKU. This field is mandatory for the 'skuassociation' action.",
        })
        .exactOptional(),
      versionId: z
        .string()
        .default('')
        .meta({
          description:
            "Whenever an SKU Suggestion is updated or changed, a new version of the original one is created. All versions are logged, so you can search for previous our current states of SKU suggestions. This field is the versionId associated to the version you choose to search for. You can get this field's value through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion). through the `latestVersionId` field.",
        }),
    })
    .exactOptional(),
})

export type MatchMultiple = z.infer<typeof MatchMultipleSchema>

export const ProductSchema = z.object({
  brandId: z
    .int32()
    .default(1234567)
    .meta({
      description:
        "Marketplace's Brand ID that the product belongs to, configured in the Catalog. It should be the brand chosen for the received SKU to be matched with. The brandId is already mapped through the Get Suggestions API. This field is nulled when the inserted value is 0.",
    }),
  categoryId: z
    .int32()
    .default(12)
    .meta({
      description:
        "Marketplace's Category ID that the product belongs to, configured in the Catalog. It should be the category chosen for the received SKU to be matched with. The `categoryId` is already mapped through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion). You can choose to keep the same suggested `categoryID`, or overwrite it with another value in this request. This field is nulled when the inserted value is 0.",
    }),
  description: z
    .string()
    .default('Description of the product, how it will appear on the marketplace.')
    .meta({ description: "Product's description." }),
  name: z
    .string()
    .default('Book')
    .meta({ description: 'Name of the product that will be matched.' }),
  specifications: z
    .string()
    .nullable()
    .default('')
    .meta({
      description: 'This field is optional. Add here any product specifications or details.',
    }),
})

export type Product = z.infer<typeof ProductSchema>

export const SpecificationsSchema = z
  .object({
    Embalagem: z
      .string()
      .meta({ description: "Packaging specifications. Should include package's weight." }),
  })
  .meta({ examples: [{ Embalagem: '3 kg' }] })

export type Specifications = z.infer<typeof SpecificationsSchema>

export const SkuSchema = z
  .object({
    eans: z
      .array(z.string())
      .nullable()
      .default(['12345678901213'])
      .meta({ description: 'SKU reference code.' }),
    height: z.int32().default(10).meta({ description: 'Height of the SKU.' }),
    images: ImagesSchema,
    length: z.int32().default(10).meta({ description: 'Length of the SKU.' }),
    measurementUnit: z
      .string()
      .nullable()
      .default('un')
      .meta({
        description:
          "Measurement unit that should be used for this SKU. If this information doesn't apply, you should use the default value un.",
      }),
    name: z.string().default('').meta({ description: '' }),
    refId: z.string().nullable().default('1234').meta({ description: 'SKU reference code.' }),
    specifications: SpecificationsSchema,
    unitMultiplier: z
      .int32()
      .default(1)
      .meta({
        description:
          "Unit multiplier for this SKU. If this information doesn't apply, you should use the default value 1.",
      }),
    weight: z.int32().default(100).meta({ description: 'Weight of the SKU.' }),
    width: z.int32().default(20).meta({ description: 'Width of the SKU.' }),
  })
  .meta({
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
  })

export type Sku = z.infer<typeof SkuSchema>

export const MatchRequestSchema = z
  .object({
    matchType: z
      .string()
      .default('itemMatch')
      .meta({
        description:
          "Define the action you want to apply to each SKU. Values include: \n\n1. `newproduct`: match the SKU as a new product. \n\n2. `itemMatch`: associate the received SKU to an existing SKU. \n\n3. `productMatch`: associate the received SKU to an existing product. \n\n4. `deny`: deny the received SKU. \n\n5. `pending`: the received SKU requires attention. \n\n6. `incomplete`: the received SKU is lacking information to be matched. \n\n7. `insufficientScore`: the score given by the Matcher to this received SKU doesn't qualify it to be matched. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.",
      }),
    matcherId: z
      .string()
      .default('vtex-matcher')
      .meta({
        description:
          "Identifies the matching entity. It can be either VTEX's matcher, or an external matcher developed by partners, for example. The `matcherId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
      }),
    product: ProductSchema.exactOptional(),
    productRef: z
      .string()
      .nullable()
      .default('')
      .meta({
        description:
          'In `productMatch` actions, fill in this field on your request to match the item to an existing product in the marketplace.',
      })
      .exactOptional(),
    score: z
      .string()
      .default('80')
      .meta({
        description:
          'Matcher rates received SKUs by correlating the data sent by sellers, to existing fields in the marketplace. The calculation of these scores determines whether the product has been: \n\n`Approved`: score equal to or greater than 80 points. \n\n`Pending`: from 31 to 79 points.\n\n`Denied`: from 0 to 30 points. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.',
      }),
    sku: SkuSchema.exactOptional(),
    skuRef: z
      .string()
      .nullable()
      .default('')
      .meta({
        description:
          'In `itemMatch` actions, fill in this field on your request to match the item to an existing SKU in the marketplace.',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type MatchRequest = z.infer<typeof MatchRequestSchema>

export const MatcherSchema = z.object({
  Description: z
    .string()
    .nullable()
    .default(null)
    .meta({
      description: 'Insert in this field any notes about the approval. This field is optional.',
    })
    .exactOptional(),
  IsActive: z
    .boolean()
    .default(true)
    .meta({
      description: 'Whether the matcher is active in the account (`true`), or not (`false`).',
    }),
  MatcherId: z
    .string()
    .default('vtex-matcher')
    .meta({
      description:
        "Identifies the matching entity. It can be either VTEX's matcher, or an external matcher developed by partners, for example. The `matcherId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
    }),
  UpdatesNotificationEndpoint: z
    .string()
    .nullable()
    .default(null)
    .meta({
      description:
        'The Received SKUs module uses this endpoint to send updates about a suggestion, to the chosen Matcher.',
    }),
  'hook-base-address': z
    .string()
    .default('http://simple-suggestion-matcher.vtex.com.br')
    .meta({
      description:
        "The chosen Matcher's url. It is the endpoint that the Received SKUs module calls, to send new suggestions for the Matcher's review.",
    }),
})

export type Matcher = z.infer<typeof MatcherSchema>

export const ProductSpecificationSchema = z
  .object({
    fieldName: z
      .string()
      .default('Fabric type')
      .meta({ description: "Name of the product specification field. Example: 'Fabric'." })
      .exactOptional(),
    fieldValues: z
      .array(
        z
          .string()
          .default('Cotton')
          .meta({ description: 'Value of the product specification field.' }),
      )
      .meta({ description: "Value of the product specification field. Example: 'Cotton'." })
      .exactOptional(),
  })
  .meta({ examples: [{ fieldName: 'Color', fieldValues: ['Red', 'Green'] }] })

export type ProductSpecification = z.infer<typeof ProductSpecificationSchema>

export const PutselleraccountconfigRequestSchema = z.object({
  mapping: z
    .object({})
    .nullable()
    .default({
      'Choose size': 'Size',
      'Choose type': 'Type',
      'Choose voltage': 'Voltage',
      'Choose volume': 'Volume',
    })
    .meta({
      description:
        'Mapping of SKU and product Specifications. This object should be sent in the following format for all fields you wish to map:\n\n{specificationName}:{specificationValue},\n\nExample:\n\nChoose voltage: Voltage,\n\nChoose size: Size',
    }),
  matchFlux: z
    .string()
    .default('autoApprove')
    .meta({
      description:
        'This field determines the type of approval configuration applied to SKUs received  from a seller. The possible values include: \n\n- `default` where the Matcher reviews the SKU, and approves it based on its score \n\n- `manual` for manual approvals through the Received SKU UI or Match API \n\n- `autoApprove` for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
    }),
  sellerId: z
    .string()
    .default('seller123')
    .meta({
      description:
        'A string that identifies the seller in the marketplace. This ID must be created by the marketplace.',
    }),
})

export type PutselleraccountconfigRequest = z.infer<typeof PutselleraccountconfigRequestSchema>

export const SkuSpecificationSchema = z
  .object({
    fieldName: z
      .string()
      .default('color')
      .meta({ description: "Name of the SKU specification field. Example: 'Color'." })
      .exactOptional(),
    fieldValues: z
      .array(
        z.string().default('Red').meta({ description: 'Value of the SKU specification field.' }),
      )
      .default(['Red'])
      .meta({ description: "Array with values of the SKU specification field. Example: 'Red'." })
      .exactOptional(),
  })
  .default({ fieldName: 'Color', fieldValues: ['Red', 'Green'] })

export type SkuSpecification = z.infer<typeof SkuSpecificationSchema>

export const SaveSuggestionRequestSchema = z
  .looseObject({
    AvailableQuantity: z.int32().meta({ description: '' }),
    BrandName: z
      .string()
      .meta({
        description:
          'Name of the brand to which this SKU belongs. It must match the brand created in the marketplace.',
      }),
    CategoryFullPath: z
      .string()
      .meta({
        description:
          "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
      }),
    EAN: z
      .string()
      .default('EAN10')
      .meta({ description: 'SKU reference code. Mandatory if the RefId is not informed.' }),
    Height: z.int().default(10).meta({ description: 'Height of the SKU.' }),
    Images: z
      .array(ImageSchema)
      .meta({ description: 'Array containing the URLs and names the SKU images.' }),
    Length: z.int().default(10).meta({ description: 'Length of the SKU.' }),
    MeasurementUnit: z
      .string()
      .meta({
        description:
          "Measurement unit that should be used for this SKU. If this information doesn't apply, you should use the default value `un`.",
      })
      .exactOptional(),
    Pricing: z
      .object({
        Currency: z.string().exactOptional(),
        CurrencySymbol: z.string().exactOptional(),
        SalePrice: z.int32().exactOptional(),
      })
      .meta({ description: '' }),
    ProductDescription: z
      .string()
      .meta({
        description:
          'Product Description containing the main information about the product (not the SKU).',
      }),
    ProductId: z.string().default('1234').meta({ description: "Product ID in seller's account." }),
    ProductName: z
      .string()
      .default('')
      .meta({
        description: 'Name of the suggested product. This field has a limit of 150 characters.',
      }),
    ProductSpecifications: z
      .array(ProductSpecificationSchema)
      .meta({ description: 'Array containing the names and values of the product specifications.' })
      .exactOptional(),
    RefId: z
      .string()
      .default('REF10')
      .meta({ description: 'SKU reference code. Mandotory if the EAN is not informed.' }),
    SellerId: z
      .string()
      .default('1')
      .meta({
        description:
          'ID of the seller in the marketplace. This ID must be created by the marketplace and informed to the seller before the integration is built.',
      }),
    SellerStockKeepingUnitId: z
      .int32()
      .meta({ description: 'ID of the SKU registered in the seller.' })
      .exactOptional(),
    SkuName: z.string().meta({ description: 'Name of the suggested SKU.' }),
    SkuSpecifications: z
      .array(SkuSpecificationSchema)
      .meta({ description: 'Array containing the names and values of the SKU specifications.' })
      .exactOptional(),
    UnitMultiplier: z
      .int32()
      .meta({
        description:
          "Unit multiplier for this SKU. If this information doesn't apply, you should use the default value `1`.",
      })
      .exactOptional(),
    Weight: z.int().default(100).meta({ description: 'Weight of the SKU in grams.' }),
    Width: z.int().default(10).meta({ description: 'Width of the SKU.' }),
  })
  .refine((val) => ['Updated'].every((key) => key in val))
  .default({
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
  })

export type SaveSuggestionRequest = z.infer<typeof SaveSuggestionRequestSchema>

export const ScoreSchema = z
  .object({
    Approve: z
      .int32()
      .default(80)
      .meta({
        description:
          'Insert in this field the desired minimum score to approve SKUs. If this field is set as 99, it means all approvals will be made manually.',
      }),
    Reject: z
      .int32()
      .default(30)
      .meta({ description: 'Insert in this field the desired maximum score to reject SKUs.' }),
  })
  .meta({
    description:
      'Matcher rates received SKUs by comparing the data sent by sellers to existing fields in the marketplace. The calculation of these scores determines whether the product has been: `Approved` or `Denied`.',
  })

export type Score = z.infer<typeof ScoreSchema>

export const SaveaccountconfigRequestSchema = z
  .object({
    MatchFlux: z
      .string()
      .default('autoApprove')
      .meta({
        description:
          'This field determines the type of approval configuration applied to SKUs received  from a seller. The possible values include: \n\n- `default` where the Matcher reviews the SKU, and approves it based on its score \n\n- `manual` for manual approvals through the Received SKU UI or Match API \n\n- `autoApprove` for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
      }),
    Matchers: z
      .array(MatcherSchema)
      .meta({ description: 'Matchers for approving and rejecting SKUs received from sellers.' }),
    Score: ScoreSchema,
    SpecificationsMapping: z
      .array(
        z
          .string()
          .default(
            '                    "SellerId": "sellerID",\n                    "Mapping": {\n                        "Choose voltage": "Voltage",\n                        "Choose size": "Size",\n                        "Choose volume": "Volume",\n                        "Choose type": "Type"\n                    }',
          ),
      )
      .meta({ description: 'This attribute maps product and SKU specifications.' }),
  })
  .meta({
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
  })

export type SaveaccountconfigRequest = z.infer<typeof SaveaccountconfigRequestSchema>

export const SaveautoapproveforaccountRequestSchema = z.object({
  Enabled: z
    .boolean()
    .default(true)
    .meta({
      description:
        'Insert `true` if you wish to activate the autoapprove rule for an entire marketplace account. Insert `false` if you wish to deactivate it. Be aware that once enabling the setting through this request, all received SKUs will be automatically approved on your store, regardless of the seller, or the Matcher Score.',
    }),
})

export type SaveautoapproveforaccountRequest = z.infer<
  typeof SaveautoapproveforaccountRequestSchema
>

export const SaveautoapproveforaccountsellerRequestSchema = z.object({
  Enabled: z
    .boolean()
    .default(true)
    .meta({
      description:
        'Insert `true` if you wish to activate the autoapprove rule for that specific seller account. Insert `false` if you wish to deactivate it. Be aware that once enabling the setting through this request, all SKUs received from this seller will be automatically approved on your store regardless of the Matcher Score.',
    }),
})

export type SaveautoapproveforaccountsellerRequest = z.infer<
  typeof SaveautoapproveforaccountsellerRequestSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getSuggestionsHandler = defineHandler({
  query: z.object({
    accountName: z.string().default('apiexamples'),
    q: z
      .string()
      .meta({ examples: [''] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['new'] })
      .exactOptional(),
    seller: z
      .string()
      .meta({ examples: [''] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['accepted'] })
      .exactOptional(),
    hasmapping: z
      .string()
      .meta({ examples: ['true'] })
      .exactOptional(),
    matcherid: z.string().default('vtex-matcher').exactOptional(),
    _from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    _to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(50)
      .exactOptional(),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
})

export const getSuggestionsConfigurationHandler = defineHandler({
  query: z.object({ accountName: z.string().default('apiexamples') }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  response: z.object({
    MatchFlux: z
      .string()
      .meta({
        description:
          'This field determines the type of approval configuration applied to SKUs received from a seller.',
      })
      .exactOptional(),
    Matchers: z
      .array(z.any())
      .meta({
        description: 'All Matchers configured on the marketplace, and their respective details.',
      })
      .exactOptional(),
    Rules: z.object({}).meta({ description: 'Items and products.' }).exactOptional(),
    Score: z
      .object({})
      .meta({
        description: 'Matcher scores for approving and rejecting SKUs received from sellers.',
      })
      .exactOptional(),
    SpecificationsMapping: z
      .array(z.any())
      .meta({ description: 'Mapping of product and SKU specifications, per seller.' })
      .exactOptional(),
  }),
})

export const putSuggestionsConfigurationHandler = defineHandler({
  query: z.object({ accountName: z.string().default('apiexamples') }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  json: SaveaccountconfigRequestSchema,
  response: z
    .object({
      MatchFlux: z
        .string()
        .meta({
          description:
            "Type of approval configuration that apply to received SKUs sent by sellers. The possible values are: \n\n`default`: the matcher approves the SKU. \n\n`manual`: manual SKU's approvals. \n\n`AutoApprove`: automatic SKU's approvals.",
        })
        .exactOptional(),
      Matchers: z
        .object({
          Description: z
            .string()
            .meta({ description: 'The note inserted on the request body.' })
            .exactOptional(),
          IsActive: z
            .boolean()
            .meta({
              description:
                'Whether the matcher is active in the account (`true`), or not (`false`).',
            })
            .exactOptional(),
          MatcherId: z
            .string()
            .meta({
              description:
                "Identifies the matching entity. It can be either [VTEX's matcher](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring), or an external matcher.",
            })
            .exactOptional(),
          UpdatesNotificationEndpoint: z
            .string()
            .meta({
              description:
                "The [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) module calls this endpoint for matcher's suggestions updates.",
            })
            .exactOptional(),
          'hook-base-address': z
            .string()
            .meta({ description: "The given Matcher's URL." })
            .exactOptional(),
        })
        .meta({
          description:
            '[Matchers](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring) configurations for approving and rejecting [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) sent by sellers.',
        })
        .exactOptional(),
      Rules: z
        .object({
          Item: z
            .array(z.int().meta({ description: 'SKU ID.' }))
            .meta({ description: "SKUs' ID." })
            .exactOptional(),
          Product: z
            .array(z.string().meta({ description: 'Product name.' }))
            .meta({ description: "Product's name." })
            .exactOptional(),
        })
        .meta({ description: 'Items and products that belong to sellers.' })
        .exactOptional(),
      Score: z
        .object({
          Approve: z
            .int()
            .meta({ description: 'Score to approve SKUs sent by sellers.' })
            .exactOptional(),
          Reject: z
            .int()
            .meta({ description: 'Score to reject SKUs sent by sellers.' })
            .exactOptional(),
        })
        .meta({
          description:
            "[Matcher's rates](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring) to approve or reject [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) sent by sellers.",
          examples: [{ Approve: 80, Reject: 30 }],
        })
        .exactOptional(),
      SpecificationsMapping: z
        .object({
          Mapping: z
            .object({})
            .meta({
              description:
                'The attributes and values mapped between the marketplace and the seller.',
            })
            .exactOptional(),
          SellerId: z.string().meta({ description: 'The Seller ID.' }).exactOptional(),
        })
        .meta({
          description:
            "This attribute maps product and SKU's specifications between the marketplace and the seller.",
        })
        .exactOptional(),
    })
    .meta({
      examples: [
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
})

export const getSuggestionsConfigurationAutoapprovalToggleHandler = defineHandler({
  query: z.object({
    sellerId: z.string().default('seller123'),
    accountName: z.string().default('apiexamples'),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  response: z.object({
    Enabled: z
      .boolean()
      .meta({
        description:
          'If the auto-approve setting is active for a given seller (`true`) or not (`false`).',
      })
      .exactOptional(),
  }),
})

export const putSuggestionsConfigurationAutoapprovalToggleHandler = defineHandler({
  query: z.object({ accountName: z.string().default('apiexamples') }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  json: SaveautoapproveforaccountRequestSchema,
  response: z.object({
    Enabled: z
      .boolean()
      .meta({ description: 'If the auto-approve setting is active (`true`) or not (`false`).' })
      .exactOptional(),
  }),
})

export const putSuggestionsConfigurationAutoapprovalToggleSellerSellerIdHandler = defineHandler({
  param: z.object({ sellerId: z.string().default('seller123') }),
  query: z.object({ accountName: z.string().default('apiexamples') }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  json: SaveautoapproveforaccountsellerRequestSchema,
})

export const getSuggestionsConfigurationSellerSellerIdHandler = defineHandler({
  param: z.object({ sellerId: z.string().default('seller123') }),
  query: z.object({ accountName: z.string().default('apiexamples') }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
})

export const putSuggestionsConfigurationSellerSellerIdHandler = defineHandler({
  param: z.object({ sellerId: z.string().default('seller123') }),
  query: z.object({ accountName: z.string().default('apiexamples') }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  json: PutselleraccountconfigRequestSchema,
})

export const putSuggestionsMatchesActionActionNameHandler = defineHandler({
  param: z.object({ actionName: z.string().default('newprodcut') }),
  query: z.object({ accountName: z.string().default('apiexamples') }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.any(),
})

export const getSuggestionsSellerIdSellerSkuIdHandler = defineHandler({
  param: z.object({
    sellerId: z.string().default('seller123'),
    sellerSkuId: z.string().default('1234'),
  }),
  query: z.object({ accountName: z.string().default('apiexamples') }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
})

export const putSuggestionsSellerIdSellerSkuIdHandler = defineHandler({
  param: z.object({
    sellerId: z.string().default('seller123'),
    sellerSkuId: z.string().default('1234'),
  }),
  query: z.object({ accountName: z.string().default('apiexamples') }),
  header: z.object({
    accept: z
      .string()
      .default('application/json')
      .meta({ examples: ['application/vnd.vtex.suggestion.v0+json'] }),
    'content-type': z.string().default('application/json'),
  }),
  json: SaveSuggestionRequestSchema,
})

export const deleteSuggestionsSellerIdSellerSkuIdHandler = defineHandler({
  param: z.object({
    sellerId: z.string().default('seller123'),
    sellerSkuId: z.string().default('1234'),
  }),
  query: z.object({ accountName: z.string().default('apiexamples') }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
})

export const getSuggestionsSellerIdSellerskuidVersionsHandler = defineHandler({
  param: z.object({
    sellerId: z.string().default('seller123'),
    sellerskuid: z.string().default('1234'),
  }),
  query: z.object({ accountName: z.string().default('apiexamples') }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
})

export const getSuggestionsSellerIdSellerskuidVersionsVersionHandler = defineHandler({
  param: z.object({
    sellerId: z.string().default('seller123'),
    sellerskuid: z.string().default('1234'),
    version: z.string().default('09072021142808277'),
  }),
  query: z.object({ accountName: z.string().default('apiexamples') }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
})

export const putSuggestionsSellerIdSellerskuidVersionsVersionMatchesMatchidHandler = defineHandler({
  param: z.object({
    sellerId: z.string().default('seller123'),
    sellerskuid: z.string().default('1234'),
    version: z.string().default('09072021142808277'),
    matchid: z.string(),
  }),
  query: z.object({ accountName: z.string().default('apiexamples') }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  json: MatchRequestSchema,
})
