import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ImageSchema,
  MatcherSchema,
  ProductSchema,
  ProductSpecificationSchema,
  ScoreSchema,
  SkuSchema,
  SkuSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const suggestionsRouter = t.router({
  getSuggestions: t.procedure
    .input(
      type({
        accountName: 'string',
        'q?': 'string',
        'type?': 'string',
        'seller?': 'string',
        'status?': 'string',
        'hasmapping?': 'string',
        'matcherid?': 'string',
        '_from?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        '_to?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsConfiguration: t.procedure
    .input(type({ accountName: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsConfiguration: t.procedure
    .input(
      type({
        accountName: 'string',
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
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsConfigurationAutoapprovalToggle: t.procedure
    .input(type({ sellerId: 'string', accountName: 'string' }))
    .output(
      type({
        'Enabled?': type('boolean').describe(
          'If the auto-approve setting is active for a given seller (`true`) or not (`false`).',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsConfigurationAutoapprovalToggle: t.procedure
    .input(
      type({
        accountName: 'string',
        Enabled: type('boolean').describe(
          'Insert `true` if you wish to activate the autoapprove rule for an entire marketplace account. Insert `false` if you wish to deactivate it. Be aware that once enabling the setting through this request, all received SKUs will be automatically approved on your store, regardless of the seller, or the Matcher Score.',
        ),
      }),
    )
    .output(
      type({
        'Enabled?': type('boolean').describe(
          'If the auto-approve setting is active (`true`) or not (`false`).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsConfigurationAutoapprovalToggleSellerSellerId: t.procedure
    .input(
      type({
        accountName: 'string',
        sellerId: 'string',
        Enabled: type('boolean').describe(
          'Insert `true` if you wish to activate the autoapprove rule for that specific seller account. Insert `false` if you wish to deactivate it. Be aware that once enabling the setting through this request, all SKUs received from this seller will be automatically approved on your store regardless of the Matcher Score.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsConfigurationSellerSellerId: t.procedure
    .input(type({ accountName: 'string', sellerId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsConfigurationSellerSellerId: t.procedure
    .input(
      type({
        accountName: 'string',
        sellerId: 'string',
        mapping: type(type({}))
          .or('null')
          .describe(
            'Mapping of SKU and product Specifications. This object should be sent in the following format for all fields you wish to map:\n\n{specificationName}:{specificationValue},\n\nExample:\n\nChoose voltage: Voltage,\n\nChoose size: Size',
          ),
        matchFlux: type('string').describe(
          'This field determines the type of approval configuration applied to SKUs received  from a seller. The possible values include: \n\n- `default` where the Matcher reviews the SKU, and approves it based on its score \n\n- `manual` for manual approvals through the Received SKU UI or Match API \n\n- `autoApprove` for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsMatchesActionActionName: t.procedure
    .input(type({ accountName: 'string', actionName: 'string', body: 'unknown' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsSellerIdSellerSkuId: t.procedure
    .input(type({ accountName: 'string', sellerId: 'string', sellerSkuId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsSellerIdSellerSkuId: t.procedure
    .input(
      type({
        accountName: 'string',
        sellerId: 'string',
        sellerSkuId: 'string',
        AvailableQuantity: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(''),
        BrandName: type('string').describe(
          'Name of the brand to which this SKU belongs. It must match the brand created in the marketplace.',
        ),
        CategoryFullPath: type('string').describe(
          "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
        ),
        EAN: type('string').describe('SKU reference code. Mandatory if the RefId is not informed.'),
        Height: type('number.integer').describe('Height of the SKU.'),
        Images: type(ImageSchema)
          .array()
          .describe('Array containing the URLs and names the SKU images.'),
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
        'UnitMultiplier?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          "Unit multiplier for this SKU. If this information doesn't apply, you should use the default value `1`.",
        ),
        Weight: type('number.integer').describe('Weight of the SKU in grams.'),
        Width: type('number.integer').describe('Width of the SKU.'),
        Updated: 'unknown',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuggestionsSellerIdSellerSkuId: t.procedure
    .input(type({ accountName: 'string', sellerId: 'string', sellerSkuId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsSellerIdSellerskuidVersions: t.procedure
    .input(type({ accountName: 'string', sellerId: 'string', sellerskuid: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuggestionsSellerIdSellerskuidVersionsVersion: t.procedure
    .input(
      type({ accountName: 'string', sellerId: 'string', sellerskuid: 'string', version: 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSuggestionsSellerIdSellerskuidVersionsVersionMatchesMatchid: t.procedure
    .input(
      type({
        accountName: 'string',
        sellerId: 'string',
        sellerskuid: 'string',
        version: 'string',
        matchid: 'string',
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
