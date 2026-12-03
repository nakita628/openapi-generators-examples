import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ImageSchema = type({
  imageName: type('string').describe('Name of the SKU image.'),
  imageUrl: type('string').describe(
    'URL of the SKU image. The image must be sent through `https` protocol, otherwise it will not be rendered in VTEX Admin.',
  ),
})

export type Image = typeof ImageSchema.infer

export const ImagesSchema = type({
  'imagem1.jpg': type('string').describe(
    "Array containing the URLs of the SKU's images.  The image must be sent through `https` protocol, otherwise it will not be rendered in VTEX Admin.",
  ),
})

export type Images = typeof ImagesSchema.infer

export const MatchMultipleSchema = type({
  'object?': type({
    'brandId?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    ).describe(
      "Marketplace's Brand ID that the product belongs to, configured in the Catalog. It should be the brand chosen for the received SKU to be matched with. The `brandId` is already mapped through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion). This field is nulled when the inserted value is 0, and is mandatory for the 'newproduct' action.",
    ),
    categoryId: type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    ).describe(
      "Marketplace's Category ID that the product belongs to, configured in the Catalog. It should be the category chosen for the received SKU to be matched with. The `categoryId` is already mapped through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion). You can choose to keep the same suggested `categoryID`, or overwrite it with another value in this request. This field is nulled when the inserted value is 0.",
    ),
    itemId: type('string').describe(
      "This field can be used to link any string that identifies that SKU. Its most common use is the seller's SKU ID.",
    ),
    matchId: type('string').describe(
      "Whenever an SKU suggestion is matched, it is associated to a unique ID. Fill in this field with the matchId you wish to filter by. The `matchId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
    ),
    matcherId: type('string').describe(
      "Identifies the matching entity. It can be either VTEX's matcher, or an external matcher developed by partners, for example. The `matcherId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
    ),
    'productRef?': type('string | null').describe(
      "Fill in this field on your request when the matched item is a product. This field is mandatory for the 'productassociation' action.",
    ),
    sellerId: type('string').describe(
      'A string that identifies the seller in the marketplace. This ID must be created by the marketplace and informed to the seller before the integration is built.',
    ),
    'skuRef?': type('string | null').describe(
      "Fill in this field on your request when the matched item is an SKU. This field is mandatory for the 'skuassociation' action.",
    ),
    versionId: type('string').describe(
      "Whenever an SKU Suggestion is updated or changed, a new version of the original one is created. All versions are logged, so you can search for previous our current states of SKU suggestions. This field is the versionId associated to the version you choose to search for. You can get this field's value through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion). through the `latestVersionId` field.",
    ),
  }),
})

export type MatchMultiple = typeof MatchMultipleSchema.infer

export const ProductSchema = type({
  brandId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Marketplace's Brand ID that the product belongs to, configured in the Catalog. It should be the brand chosen for the received SKU to be matched with. The brandId is already mapped through the Get Suggestions API. This field is nulled when the inserted value is 0.",
  ),
  categoryId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Marketplace's Category ID that the product belongs to, configured in the Catalog. It should be the category chosen for the received SKU to be matched with. The `categoryId` is already mapped through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion). You can choose to keep the same suggested `categoryID`, or overwrite it with another value in this request. This field is nulled when the inserted value is 0.",
  ),
  description: type('string').describe("Product's description."),
  name: type('string').describe('Name of the product that will be matched.'),
  specifications: type('string | null').describe(
    'This field is optional. Add here any product specifications or details.',
  ),
})

export type Product = typeof ProductSchema.infer

export const SpecificationsSchema = type({
  Embalagem: type('string').describe("Packaging specifications. Should include package's weight."),
})

export type Specifications = typeof SpecificationsSchema.infer

export const SkuSchema = type({
  eans: type('string[] | null').describe('SKU reference code.'),
  height: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Height of the SKU.',
  ),
  images: ImagesSchema,
  length: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Length of the SKU.',
  ),
  measurementUnit: type('string | null').describe(
    "Measurement unit that should be used for this SKU. If this information doesn't apply, you should use the default value un.",
  ),
  name: type('string').describe(''),
  refId: type('string | null').describe('SKU reference code.'),
  specifications: SpecificationsSchema,
  unitMultiplier: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Unit multiplier for this SKU. If this information doesn't apply, you should use the default value 1.",
  ),
  weight: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Weight of the SKU.',
  ),
  width: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Width of the SKU.',
  ),
})

export type Sku = typeof SkuSchema.infer

export const MatchRequestSchema = type({
  matchType: type('string').describe(
    "Define the action you want to apply to each SKU. Values include: \n\n1. `newproduct`: match the SKU as a new product. \n\n2. `itemMatch`: associate the received SKU to an existing SKU. \n\n3. `productMatch`: associate the received SKU to an existing product. \n\n4. `deny`: deny the received SKU. \n\n5. `pending`: the received SKU requires attention. \n\n6. `incomplete`: the received SKU is lacking information to be matched. \n\n7. `insufficientScore`: the score given by the Matcher to this received SKU doesn't qualify it to be matched. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.",
  ),
  matcherId: type('string').describe(
    "Identifies the matching entity. It can be either VTEX's matcher, or an external matcher developed by partners, for example. The `matcherId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
  ),
  'product?': ProductSchema,
  'productRef?': type('string | null').describe(
    'In `productMatch` actions, fill in this field on your request to match the item to an existing product in the marketplace.',
  ),
  score: type('string').describe(
    'Matcher rates received SKUs by correlating the data sent by sellers, to existing fields in the marketplace. The calculation of these scores determines whether the product has been: \n\n`Approved`: score equal to or greater than 80 points. \n\n`Pending`: from 31 to 79 points.\n\n`Denied`: from 0 to 30 points. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.',
  ),
  'sku?': SkuSchema,
  'skuRef?': type('string | null').describe(
    'In `itemMatch` actions, fill in this field on your request to match the item to an existing SKU in the marketplace.',
  ),
})

export type MatchRequest = typeof MatchRequestSchema.infer

export const MatcherSchema = type({
  'Description?': type('string | null').describe(
    'Insert in this field any notes about the approval. This field is optional.',
  ),
  IsActive: type('boolean').describe(
    'Whether the matcher is active in the account (`true`), or not (`false`).',
  ),
  MatcherId: type('string').describe(
    "Identifies the matching entity. It can be either VTEX's matcher, or an external matcher developed by partners, for example. The `matcherId`'s value can be obtained through the [Get SKU Suggestion by ID](https://developers.vtex.com/vtex-rest-api/reference/getsuggestion) endpoint.",
  ),
  UpdatesNotificationEndpoint: type('string | null').describe(
    'The Received SKUs module uses this endpoint to send updates about a suggestion, to the chosen Matcher.',
  ),
  'hook-base-address': type('string').describe(
    "The chosen Matcher's url. It is the endpoint that the Received SKUs module calls, to send new suggestions for the Matcher's review.",
  ),
})

export type Matcher = typeof MatcherSchema.infer

export const ProductSpecificationSchema = type({
  'fieldName?': type('string').describe(
    "Name of the product specification field. Example: 'Fabric'.",
  ),
  'fieldValues?': type(type('string').describe('Value of the product specification field.'))
    .array()
    .describe("Value of the product specification field. Example: 'Cotton'."),
})

export type ProductSpecification = typeof ProductSpecificationSchema.infer

export const PutselleraccountconfigRequestSchema = type({
  mapping: type(type({}))
    .or('null')
    .describe(
      'Mapping of SKU and product Specifications. This object should be sent in the following format for all fields you wish to map:\n\n{specificationName}:{specificationValue},\n\nExample:\n\nChoose voltage: Voltage,\n\nChoose size: Size',
    ),
  matchFlux: type('string').describe(
    'This field determines the type of approval configuration applied to SKUs received  from a seller. The possible values include: \n\n- `default` where the Matcher reviews the SKU, and approves it based on its score \n\n- `manual` for manual approvals through the Received SKU UI or Match API \n\n- `autoApprove` for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
  ),
  sellerId: type('string').describe(
    'A string that identifies the seller in the marketplace. This ID must be created by the marketplace.',
  ),
})

export type PutselleraccountconfigRequest = typeof PutselleraccountconfigRequestSchema.infer

export const SkuSpecificationSchema = type({
  'fieldName?': type('string').describe("Name of the SKU specification field. Example: 'Color'."),
  'fieldValues?': type(type('string').describe('Value of the SKU specification field.'))
    .array()
    .describe("Array with values of the SKU specification field. Example: 'Red'."),
})

export type SkuSpecification = typeof SkuSpecificationSchema.infer

export const SaveSuggestionRequestSchema = type({
  AvailableQuantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '',
  ),
  BrandName: type('string').describe(
    'Name of the brand to which this SKU belongs. It must match the brand created in the marketplace.',
  ),
  CategoryFullPath: type('string').describe(
    "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
  ),
  EAN: type('string').describe('SKU reference code. Mandatory if the RefId is not informed.'),
  Height: type('number.integer').describe('Height of the SKU.'),
  Images: type(ImageSchema).array().describe('Array containing the URLs and names the SKU images.'),
  Length: type('number.integer').describe('Length of the SKU.'),
  'MeasurementUnit?': type('string').describe(
    "Measurement unit that should be used for this SKU. If this information doesn't apply, you should use the default value `un`.",
  ),
  Pricing: type({
    'Currency?': 'string',
    'CurrencySymbol?': 'string',
    'SalePrice?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }).describe(''),
  ProductDescription: type('string').describe(
    'Product Description containing the main information about the product (not the SKU).',
  ),
  ProductId: type('string').describe("Product ID in seller's account."),
  ProductName: type('string').describe(
    'Name of the suggested product. This field has a limit of 150 characters.',
  ),
  'ProductSpecifications?': type(ProductSpecificationSchema)
    .array()
    .describe('Array containing the names and values of the product specifications.'),
  RefId: type('string').describe('SKU reference code. Mandotory if the EAN is not informed.'),
  SellerId: type('string').describe(
    'ID of the seller in the marketplace. This ID must be created by the marketplace and informed to the seller before the integration is built.',
  ),
  'SellerStockKeepingUnitId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('ID of the SKU registered in the seller.'),
  SkuName: type('string').describe('Name of the suggested SKU.'),
  'SkuSpecifications?': type(SkuSpecificationSchema)
    .array()
    .describe('Array containing the names and values of the SKU specifications.'),
  'UnitMultiplier?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Unit multiplier for this SKU. If this information doesn't apply, you should use the default value `1`.",
  ),
  Weight: type('number.integer').describe('Weight of the SKU in grams.'),
  Width: type('number.integer').describe('Width of the SKU.'),
  Updated: 'unknown',
})

export type SaveSuggestionRequest = typeof SaveSuggestionRequestSchema.infer

export const ScoreSchema = type({
  Approve: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Insert in this field the desired minimum score to approve SKUs. If this field is set as 99, it means all approvals will be made manually.',
  ),
  Reject: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Insert in this field the desired maximum score to reject SKUs.',
  ),
}).describe(
  'Matcher rates received SKUs by comparing the data sent by sellers to existing fields in the marketplace. The calculation of these scores determines whether the product has been: `Approved` or `Denied`.',
)

export type Score = typeof ScoreSchema.infer

export const SaveaccountconfigRequestSchema = type({
  MatchFlux: type('string').describe(
    'This field determines the type of approval configuration applied to SKUs received  from a seller. The possible values include: \n\n- `default` where the Matcher reviews the SKU, and approves it based on its score \n\n- `manual` for manual approvals through the Received SKU UI or Match API \n\n- `autoApprove` for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
  ),
  Matchers: type(MatcherSchema)
    .array()
    .describe('Matchers for approving and rejecting SKUs received from sellers.'),
  Score: ScoreSchema,
  SpecificationsMapping: type('string[]').describe(
    'This attribute maps product and SKU specifications.',
  ),
})

export type SaveaccountconfigRequest = typeof SaveaccountconfigRequestSchema.infer

export const SaveautoapproveforaccountRequestSchema = type({
  Enabled: type('boolean').describe(
    'Insert `true` if you wish to activate the autoapprove rule for an entire marketplace account. Insert `false` if you wish to deactivate it. Be aware that once enabling the setting through this request, all received SKUs will be automatically approved on your store, regardless of the seller, or the Matcher Score.',
  ),
})

export type SaveautoapproveforaccountRequest = typeof SaveautoapproveforaccountRequestSchema.infer

export const SaveautoapproveforaccountsellerRequestSchema = type({
  Enabled: type('boolean').describe(
    'Insert `true` if you wish to activate the autoapprove rule for that specific seller account. Insert `false` if you wish to deactivate it. Be aware that once enabling the setting through this request, all SKUs received from this seller will be automatically approved on your store regardless of the Matcher Score.',
  ),
})

export type SaveautoapproveforaccountsellerRequest =
  typeof SaveautoapproveforaccountsellerRequestSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getSuggestionsHandler = defineHandler({
  query: {
    '~standard': type({
      accountName: 'string',
      'q?': 'string',
      'type?': 'string',
      'seller?': 'string',
      'status?': 'string',
      'hasmapping?': 'string',
      'matcherid?': 'string',
      '_from?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      '_to?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const getSuggestionsConfigurationHandler = defineHandler({
  query: { '~standard': type({ accountName: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'MatchFlux?': type('string').describe(
        'This field determines the type of approval configuration applied to SKUs received from a seller.',
      ),
      'Matchers?': type('unknown[]').describe(
        'All Matchers configured on the marketplace, and their respective details.',
      ),
      'Rules?': type({}).describe('Items and products.'),
      'Score?': type({}).describe(
        'Matcher scores for approving and rejecting SKUs received from sellers.',
      ),
      'SpecificationsMapping?': type('unknown[]').describe(
        'Mapping of product and SKU specifications, per seller.',
      ),
    })['~standard'],
  },
})

export const putSuggestionsConfigurationHandler = defineHandler({
  query: { '~standard': type({ accountName: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: { '~standard': SaveaccountconfigRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'MatchFlux?': type('string').describe(
        "Type of approval configuration that apply to received SKUs sent by sellers. The possible values are: \n\n`default`: the matcher approves the SKU. \n\n`manual`: manual SKU's approvals. \n\n`AutoApprove`: automatic SKU's approvals.",
      ),
      'Matchers?': type({
        'Description?': type('string').describe('The note inserted on the request body.'),
        'IsActive?': type('boolean').describe(
          'Whether the matcher is active in the account (`true`), or not (`false`).',
        ),
        'MatcherId?': type('string').describe(
          "Identifies the matching entity. It can be either [VTEX's matcher](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring), or an external matcher.",
        ),
        'UpdatesNotificationEndpoint?': type('string').describe(
          "The [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) module calls this endpoint for matcher's suggestions updates.",
        ),
        'hook-base-address?': type('string').describe("The given Matcher's URL."),
      }).describe(
        '[Matchers](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring) configurations for approving and rejecting [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) sent by sellers.',
      ),
      'Rules?': type({
        'Item?': type(type('number.integer').describe('SKU ID.')).array().describe("SKUs' ID."),
        'Product?': type(type('string').describe('Product name.'))
          .array()
          .describe("Product's name."),
      }).describe('Items and products that belong to sellers.'),
      'Score?': type({
        'Approve?': type('number.integer').describe('Score to approve SKUs sent by sellers.'),
        'Reject?': type('number.integer').describe('Score to reject SKUs sent by sellers.'),
      }).describe(
        "[Matcher's rates](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring) to approve or reject [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) sent by sellers.",
      ),
      'SpecificationsMapping?': type({
        'Mapping?': type({}).describe(
          'The attributes and values mapped between the marketplace and the seller.',
        ),
        'SellerId?': type('string').describe('The Seller ID.'),
      }).describe(
        "This attribute maps product and SKU's specifications between the marketplace and the seller.",
      ),
    })['~standard'],
  },
})

export const getSuggestionsConfigurationAutoapprovalToggleHandler = defineHandler({
  query: { '~standard': type({ sellerId: 'string', accountName: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'Enabled?': type('boolean').describe(
        'If the auto-approve setting is active for a given seller (`true`) or not (`false`).',
      ),
    })['~standard'],
  },
})

export const putSuggestionsConfigurationAutoapprovalToggleHandler = defineHandler({
  query: { '~standard': type({ accountName: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: { '~standard': SaveautoapproveforaccountRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'Enabled?': type('boolean').describe(
        'If the auto-approve setting is active (`true`) or not (`false`).',
      ),
    })['~standard'],
  },
})

export const putSuggestionsConfigurationAutoapprovalToggleSellerSellerIdHandler = defineHandler({
  param: { '~standard': type({ sellerId: 'string' })['~standard'] },
  query: { '~standard': type({ accountName: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: { '~standard': SaveautoapproveforaccountsellerRequestSchema['~standard'] },
})

export const getSuggestionsConfigurationSellerSellerIdHandler = defineHandler({
  param: { '~standard': type({ sellerId: 'string' })['~standard'] },
  query: { '~standard': type({ accountName: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const putSuggestionsConfigurationSellerSellerIdHandler = defineHandler({
  param: { '~standard': type({ sellerId: 'string' })['~standard'] },
  query: { '~standard': type({ accountName: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: { '~standard': PutselleraccountconfigRequestSchema['~standard'] },
})

export const putSuggestionsMatchesActionActionNameHandler = defineHandler({
  param: { '~standard': type({ actionName: 'string' })['~standard'] },
  query: { '~standard': type({ accountName: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
})

export const getSuggestionsSellerIdSellerSkuIdHandler = defineHandler({
  param: { '~standard': type({ sellerId: 'string', sellerSkuId: 'string' })['~standard'] },
  query: { '~standard': type({ accountName: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const putSuggestionsSellerIdSellerSkuIdHandler = defineHandler({
  param: { '~standard': type({ sellerId: 'string', sellerSkuId: 'string' })['~standard'] },
  query: { '~standard': type({ accountName: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: { '~standard': SaveSuggestionRequestSchema['~standard'] },
})

export const deleteSuggestionsSellerIdSellerSkuIdHandler = defineHandler({
  param: { '~standard': type({ sellerId: 'string', sellerSkuId: 'string' })['~standard'] },
  query: { '~standard': type({ accountName: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const getSuggestionsSellerIdSellerskuidVersionsHandler = defineHandler({
  param: { '~standard': type({ sellerId: 'string', sellerskuid: 'string' })['~standard'] },
  query: { '~standard': type({ accountName: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const getSuggestionsSellerIdSellerskuidVersionsVersionHandler = defineHandler({
  param: {
    '~standard': type({ sellerId: 'string', sellerskuid: 'string', version: 'string' })[
      '~standard'
    ],
  },
  query: { '~standard': type({ accountName: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const putSuggestionsSellerIdSellerskuidVersionsVersionMatchesMatchidHandler = defineHandler({
  param: {
    '~standard': type({
      sellerId: 'string',
      sellerskuid: 'string',
      version: 'string',
      matchid: 'string',
    })['~standard'],
  },
  query: { '~standard': type({ accountName: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: { '~standard': MatchRequestSchema['~standard'] },
})
