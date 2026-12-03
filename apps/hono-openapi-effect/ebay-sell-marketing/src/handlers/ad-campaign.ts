import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AdSchema,
  AdGroupSchema,
  AdGroupPagedCollectionResponseSchema,
  AdIdsSchema,
  AdPagedCollectionResponseSchema,
  AdReferencesSchema,
  AdsSchema,
  BulkAdResponseSchema,
  BulkAdUpdateResponseSchema,
  BulkAdUpdateStatusByListingIdResponseSchema,
  BulkAdUpdateStatusResponseSchema,
  BulkCreateAdRequestSchema,
  BulkCreateAdsByInventoryReferenceRequestSchema,
  BulkCreateAdsByInventoryReferenceResponseSchema,
  BulkCreateKeywordRequestSchema,
  BulkCreateKeywordResponseSchema,
  BulkDeleteAdRequestSchema,
  BulkDeleteAdResponseSchema,
  BulkDeleteAdsByInventoryReferenceRequestSchema,
  BulkDeleteAdsByInventoryReferenceResponseSchema,
  BulkUpdateAdStatusByListingIdRequestSchema,
  BulkUpdateAdStatusRequestSchema,
  BulkUpdateAdsByInventoryReferenceResponseSchema,
  BulkUpdateKeywordRequestSchema,
  BulkUpdateKeywordResponseSchema,
  CampaignSchema,
  CampaignPagedCollectionResponseSchema,
  CampaignsSchema,
  CloneCampaignRequestSchema,
  CreateAdGroupRequestSchema,
  CreateAdRequestSchema,
  CreateAdsByInventoryReferenceRequestSchema,
  CreateCampaignRequestSchema,
  CreateKeywordRequestSchema,
  DeleteAdsByInventoryReferenceRequestSchema,
  KeywordSchema,
  KeywordPagedCollectionResponseSchema,
  TargetedAdsPagedCollectionSchema,
  TargetedBidRequestSchema,
  TargetedBidsPagedCollectionSchema,
  TargetedKeywordRequestSchema,
  TargetedKeywordsPagedCollectionSchema,
  UpdateAdGroupRequestSchema,
  UpdateAdrateStrategyRequestSchema,
  UpdateBidPercentageRequestSchema,
  UpdateCampaignBudgetRequestSchema,
  UpdateCampaignIdentificationRequestSchema,
  UpdateKeywordRequestSchema,
} from '../components'

export const adCampaignHandler = new Hono()
  .get(
    '/ad_campaign',
    describeRoute({
      description:
        "This method retrieves the details for all of the seller's defined campaigns. Request parameters can be used to retrieve a specific campaign, such as the campaign's name, the start and end date, the status, and the funding model (Cost Per Sale (CPS) or Cost Per Click (CPC). <p>You can filter the result set by a campaign name, end date range, start date range, or campaign status. You can also paginate the records returned from the result set using the <b>limit</b> query parameter, and control which records to return using the  <b>offset</b> parameter.</p>",
      operationId: 'getCampaigns',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CampaignPagedCollectionResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35020': {
                category: 'REQUEST',
                description:
                  'The campaign name cannot be more than {maxCampaignNameLength} characters.',
                domain: 'API_MARKETING',
              },
              '35023': {
                category: 'REQUEST',
                description:
                  'The request contains invalid characters. {notAllowedCharacters} are not allowed.',
                domain: 'API_MARKETING',
              },
              '35027': {
                category: 'REQUEST',
                description:
                  'The date range {dateRange} is not valid. Ensure the beginning of the range is before the end of the range.',
                domain: 'API_MARKETING',
              },
              '35028': {
                category: 'REQUEST',
                description:
                  'The format of the date range {dateRange} is invalid. The format for a date range is yyyy-MM-ddThh:mm:ss.sssZ..yyyy-MM-ddThh:mm:ss.sssZ or yyyy-MM-ddThh:mm:ss.sssZ.. or ..yyyy-MM-ddThh:mm:ss.sssZ.',
                domain: 'API_MARKETING',
              },
              '35029': {
                category: 'REQUEST',
                description:
                  "The 'limit' has to be greater than zero and less than {maxLimitValue}.",
                domain: 'API_MARKETING',
              },
              '35030': {
                category: 'REQUEST',
                description: "The 'offset' cannot be less than zero.",
                domain: 'API_MARKETING',
              },
              '35043': {
                category: 'REQUEST',
                description:
                  'The campaign status of {campaignStatus} is either invalid or not supported for this operation.',
                domain: 'API_MARKETING',
              },
              '35079': {
                category: 'REQUEST',
                description: 'Funding strategy needs to be one of {fundingStrategy} types.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use promoted listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
      tags: ['campaign'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_name: Schema.optionalKey(Schema.String),
          campaign_status: Schema.optionalKey(Schema.String),
          end_date_range: Schema.optionalKey(Schema.String),
          funding_strategy: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          start_date_range: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign',
    describeRoute({
      description:
        'This method creates a Promoted Listings ad campaign. <p>A Promoted Listings <i>campaign</i> is the structure into which you place the ads or ad group for the listings you want to promote.</p>  <p>Identify the items you want to place into a campaign either by "key" or by "rule" as follows:</p> <ul><li><b>Rules-based campaigns</b> &ndash; A rules-based campaign adds items to the campaign according to the <i>criteria</i> you specify in your call to <b>createCampaign</b>. You can set the <b>autoSelectFutureInventory</b> request field to <code>true</code> so that after your campaign launches, eBay will regularly assess your new, revised, or newly-eligible listings to determine whether any should be added or removed from your campaign according to the rules you set. If there are, eBay will add or remove them automatically on a daily basis.</li> <li><b>Key-based campaigns</b> &ndash; Add items to an existing campaign using either listing ID values or Inventory Reference values: <ul><li>Add <b>listingId</b> values to an existing campaign by calling either <b>createAdByListingID</b> or <b>bulkCreateAdsByListingId</b>.</li>  <li>Add <b>inventoryReference</b> values to an existing campaign by calling either <b>createAdByInventoryReference</b> or <b>bulkCreateAdsByInventoryReference</b>.</li><li>Add an <b>ad group</b> to an existing campaign by calling <b>createAdGroup</b>.</li></ul><p class="tablenote"><b>Note:</b> No matter how you add items to a Promoted Listings campaign, each campaign can contain ads for a maximum of 50,000 items. <br><br>If a rules-based campaign identifies more than 50,000 items, ads are created for only the first 50,000 items identified by the specified criteria, and ads are not created for the remaining items.</p>  <p><b>Creating a campaign</b></p> <p>To create a basic campaign, supply:</p>  <ul><li>The user-defined campaign name</li> <li>The start date (and optionally the end date) of the campaign</li> <li>The eBay marketplace on which the campaign is hosted</li> <li>Details on the campaign funding model</li></ul>  <p>The campaign funding model specifies how the Promoted Listings fee is calculated. Currently, the supported funding models are <code>COST_PER_SALE</code> and <code>COST_PER_CLICK</code>. For complete information on how the fee is calculated and when it applies, see <a href="/api-docs/sell/static/marketing/pl-overview.html#pl-fees">Promoted Listings fees</a>.</p>   <p>If you populate the <b>campaignCriterion</b> object in your <b>createCampaign</b> request, campaign "ads" are created by "rule" for the listings that meet the criteria you specify, and these ads are associated with the newly created campaign.</p>  <p>For details on creating Promoted Listings campaigns and how to select the items to be included in your campaigns, see <a href="/api-docs/sell/static/marketing/pl-create-campaign.html">Promoted Listings campaign creation</a>.</p>  <p>For recommendations on which listings are prime for a Promoted Listings ad campaign and to get guidance on how to set the <b>bidPercentage</b> field, see <a href="/api-docs/sell/static/marketing/pl-reco-api.html">Using the Recommendation API to help configure campaigns</a>.</p>  <p class="tablenote"><b>Tip:</b> See <a href="/api-docs/sell/marketing/static/overview.html#PL-requirements">Promoted Listings requirements and restrictions</a> for the details on the marketplaces that support Promoted Listings via the API. See <a href="/api-docs/sell/static/marketing/pl-restrictions">Promoted Listings restrictions</a> for details about campaign limitations and restrictions.</p>',
      operationId: 'createCampaign',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'Created',
          headers: {
            Location: {
              schema: {
                description:
                  'The <b>location</b> response header contains the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaign">getCampaign</a> URI to the newly created campaign. The URL includes the eBay-assigned <code>campaignId</code>, which you can use to reference the campaign.',
                type: 'string',
              },
            },
          },
          'x-response-codes': {
            errors: {
              '35103': {
                category: 'BUSINESS',
                description:
                  'This campaign has reached maximum capacity of {maxSupportedNumber} listings. To continue promoting listings, create a new campaign.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35003': {
                category: 'REQUEST',
                description: "'campaignCriterion' is required for a criterion based campaign.",
                domain: 'API_MARKETING',
              },
              '35004': {
                category: 'REQUEST',
                description:
                  "One of the selectionRule containers is empty. You must specify at least one rule in each selectionRule container. Note: 'categoryScope' is not a rule.",
                domain: 'API_MARKETING',
              },
              '35005': {
                category: 'REQUEST',
                description: "'selectionRules' is required for criterion based campaigns.",
                domain: 'API_MARKETING',
              },
              '35006': {
                category: 'REQUEST',
                description: "'fundingStrategy' is required for this call.",
                domain: 'API_MARKETING',
              },
              '35007': {
                category: 'REQUEST',
                description:
                  "The 'bidPercentage' {bidPercentage} is not valid. The bid percentage should be a single precision value. Minimum value: {minBidPercent} , Maximum value:{maxBidPercent}.",
                domain: 'API_MARKETING',
              },
              '35008': {
                category: 'REQUEST',
                description: 'The category ID {categoryId} is not valid.',
                domain: 'API_MARKETING',
              },
              '35009': {
                category: 'REQUEST',
                description:
                  'The listing Condition ID {listingConditionId} is not valid. Refer to the API call documentation for a list of valid values.',
                domain: 'API_MARKETING',
              },
              '35015': {
                category: 'REQUEST',
                description:
                  "The 'maxPrice' or 'minPrice' value is missing or invalid. The value cannot be less than or equal to zero.",
                domain: 'API_MARKETING',
              },
              '35016': {
                category: 'REQUEST',
                description:
                  "The 'minPrice' {minPrice} cannot be greater than the 'maxPrice' {maxPrice}.",
                domain: 'API_MARKETING',
              },
              '35017': {
                category: 'REQUEST',
                description: "'currency' is not valid or missing.",
                domain: 'API_MARKETING',
              },
              '35019': {
                category: 'REQUEST',
                description: 'Campaign name is required for this call.',
                domain: 'API_MARKETING',
              },
              '35020': {
                category: 'REQUEST',
                description:
                  'The campaign name cannot be more than {maxCampaignNameLength} characters.',
                domain: 'API_MARKETING',
              },
              '35021': {
                category: 'REQUEST',
                description:
                  'A campaign with the name of {campaignName} already exists. Please provide a different name.',
                domain: 'API_MARKETING',
              },
              '35022': {
                category: 'REQUEST',
                description: 'The brand name {brandName} is not valid.',
                domain: 'API_MARKETING',
              },
              '35023': {
                category: 'REQUEST',
                description:
                  'The request contains invalid characters. {notAllowedCharacters} are not allowed.',
                domain: 'API_MARKETING',
              },
              '35024': {
                category: 'REQUEST',
                description:
                  'The campaign start date {startDate} cannot be after the end date {endDate}.',
                domain: 'API_MARKETING',
              },
              '35025': {
                category: 'REQUEST',
                description: 'A campaign start date is required.',
                domain: 'API_MARKETING',
              },
              '35026': {
                category: 'REQUEST',
                description: 'A campaign start or end date {date} cannot be in the past.',
                domain: 'API_MARKETING',
              },
              '35038': {
                category: 'REQUEST',
                description:
                  "The funding model is required. Valid values for 'fundingModel' are: {fundingModelValues}.",
                domain: 'API_MARKETING',
              },
              '35039': {
                category: 'REQUEST',
                description:
                  "The 'categoryScope' is required for criterion based campaigns using category based listing selection rules. Valid values are: {categoryScopeValues}",
                domain: 'API_MARKETING',
              },
              '35041': {
                category: 'REQUEST',
                description: "The 'marketplaceId' is required.",
                domain: 'API_MARKETING',
              },
              '35042': {
                category: 'REQUEST',
                description:
                  'The criterion type is required for criterion based campaigns. Valid values are: {criterionTypeValues}.',
                domain: 'API_MARKETING',
              },
              '36101': {
                category: 'REQUEST',
                description: 'The daily budget value format is a maximum of two decimal points.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35051': {
                category: 'BUSINESS',
                description:
                  "'marketplaceId' {marketplaceId} is not supported. Promoted Listings is supported only on these marketplaces: {supportedMarketplaces}.",
                domain: 'API_MARKETING',
              },
              '35052': {
                category: 'BUSINESS',
                description:
                  'The category {categoryId} is not supported by the Promoted Listing service for multi-quantity listings.',
                domain: 'API_MARKETING',
              },
              '35053': {
                category: 'BUSINESS',
                description:
                  'MarketplaceId: {marketplaceId} and Currency: {currency} for the listing selection rule do not match.',
                domain: 'API_MARKETING',
              },
              '35067': {
                category: 'BUSINESS',
                description:
                  'The seller must accept the Promoted Listing terms and conditions. For the requirements to use the Promoted Listing API, refer to the documentation.',
                domain: 'API_MARKETING',
              },
              '35069': {
                category: 'BUSINESS',
                description:
                  'No more than {maxNumberOfSelectionRules} listing selection rules are allowed in a campaign.',
                domain: 'API_MARKETING',
              },
              '35072': {
                category: 'BUSINESS',
                description:
                  'The number of listings that result from the rules exceeds the maximum number of listings allowed in a campaign, which is {maxSupportedNumber}. Refine the rules and submit the call again.',
                domain: 'API_MARKETING',
              },
              '35074': {
                category: 'BUSINESS',
                description:
                  'There were no eligible listings found for the selection rules provided. Please check the rules and submit the call again.',
                domain: 'API_MARKETING',
              },
              '35075': {
                category: 'BUSINESS',
                description:
                  'The category {categoryId} is not supported by the Promoted Listing service for single-quantity listings.',
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use promoted listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35078': {
                category: 'BUSINESS',
                description:
                  'To gain access to Promoted Listings, you must be in good standing with recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
              '35104': {
                category: 'BUSINESS',
                description:
                  "'categoryScope' STORE can not be found. Please define the store categories first or use 'categoryScope' MARKETPLACE to select categories.",
                domain: 'API_MARKETING',
              },
              '35106': {
                category: 'BUSINESS',
                description:
                  "'BidPercentage' should be provided when selected 'adRateStrategy' is 'FIXED'.",
                domain: 'API_MARKETING',
              },
              '35107': {
                category: 'BUSINESS',
                description:
                  "'dynamicAdRatePreferences' can be provided only when selected 'adRateStrategy' is 'DYNAMIC'.",
                domain: 'API_MARKETING',
              },
              '35108': {
                category: 'BUSINESS',
                description:
                  "The 'adRateAdjustmentPercent' {adRateAdjustmentPercent} is not valid. Please set 'adRateAdjustmentPercent' {adRateAdjustmentPercent} between {minAllowedAdRateAdjustmentPercent}% - {maxAllowedAdRateAdjustmentPercent}%.",
                domain: 'API_MARKETING',
              },
              '35109': {
                category: 'BUSINESS',
                description:
                  "The 'adRateCapPercent' {adRateCapPercent} is not valid. Please set 'adRateCapPercent' between {minAllowedAdRateCapPercent}% - {maxAllowedAdRateCapPercent}%.",
                domain: 'API_MARKETING',
              },
              '35110': {
                category: 'BUSINESS',
                description: "The 'adRateStrategy' is not supported for CPC funding model.",
                domain: 'API_MARKETING',
              },
              '35111': {
                category: 'BUSINESS',
                description:
                  "The 'dynamicAdRatePreferences' is not supported for CPC funding model.",
                domain: 'API_MARKETING',
              },
              '35112': {
                category: 'BUSINESS',
                description:
                  "The 'adRateStrategy' is currently only supported for criterion based campaign with 'autoselectFutureInventory' as True.",
                domain: 'API_MARKETING',
              },
              '35114': {
                category: 'BUSINESS',
                description:
                  "The 'dynamicAdRatePreferences' list currently can only support one element containing dynamicAdRatePreference. Please remove additional elements and try again.",
                domain: 'API_MARKETING',
              },
              '36151': {
                category: 'BUSINESS',
                description:
                  "'campaignCriterion' {campaignCriterion} is not supported for CPC funding model.",
                domain: 'API_MARKETING',
              },
              '36152': {
                category: 'BUSINESS',
                description: "The 'bidPercentage' is not supported for CPC funding model.",
                domain: 'API_MARKETING',
              },
              '36153': {
                category: 'BUSINESS',
                description:
                  'The daily budget currency {currency} is not supported for {fieldName}. The supported currency for the {marketplaceId} marketplace is {supportedCurrencyCode}.',
                domain: 'API_MARKETING',
              },
              '36154': {
                category: 'BUSINESS',
                description: 'The daily budget below minimum allowed {minAllowed}.',
                domain: 'API_MARKETING',
              },
              '36155': {
                category: 'BUSINESS',
                description: 'The daily budget above maximum allowed {maxAllowed}.',
                domain: 'API_MARKETING',
              },
              '36156': {
                category: 'BUSINESS',
                description: 'campaignBudget is not supported for CPS funding model.',
                domain: 'API_MARKETING',
              },
              '36157': {
                category: 'BUSINESS',
                description: 'The daily budget is required for campaigns with CPC funding model.',
                domain: 'API_MARKETING',
              },
              '36158': {
                category: 'BUSINESS',
                description:
                  'The daily budget value format {dailyBudgetValue} cannot have more than 2 decimal places.',
                domain: 'API_MARKETING',
              },
              '36159': {
                category: 'BUSINESS',
                description:
                  "'marketplaceId' {marketPlaceId} is not supported. Promoted Listings with CPC funding model is supported only on these marketplaces: {supportedMarketplaces}.",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['campaign'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        CreateCampaignRequestSchema.annotate({
          description: 'This type defines the fields for the create campaign request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/find_campaign_by_ad_reference',
    describeRoute({
      description:
        'This method retrieves the campaigns containing the listing that is specified using either a listing ID, or an inventory reference ID and inventory reference type pair. The request accepts either a <b>listing_id</b>, <i>or</i> an <b>inventory_reference_id</b> and <b>inventory_reference_type</b> pair, as used in the Inventory API.<br /><br />eBay <i>listing IDs</i> are generated by either the <a href="/Devzone/XML/docs/Reference/eBay/index.html" title="Trading API Reference">Trading API</a> or the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a> when you create a listing.<br /><br />An <i>inventory reference ID</i> can be either a seller-defined <b>SKU</b> or <b>inventoryItemGroupKey</b>, as specified in the Inventory API.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
      operationId: 'findCampaignByAdReference',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CampaignsSchema)) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35013': {
                category: 'REQUEST',
                description: 'The listing ID {listingId} is not valid.',
                domain: 'API_MARKETING',
              },
              '35014': {
                category: 'REQUEST',
                description: 'The listing ID is required for this call.',
                domain: 'API_MARKETING',
              },
              '35031': {
                category: 'REQUEST',
                description:
                  "A 'listing_id' or an 'inventory_reference_id' and 'inventory_reference_type' is required for this call.",
                domain: 'API_MARKETING',
              },
              '35032': {
                category: 'REQUEST',
                description:
                  "A 'listing_id' and an 'inventory_reference_id' cannot be used together in the same call. To use both in a campaign, you must submit two calls.",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': { description: 'Business error' },
        '500': {
          description: 'Internal Server error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
      tags: ['campaign'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inventory_reference_id: Schema.optionalKey(Schema.String),
          inventory_reference_type: Schema.optionalKey(Schema.String),
          listing_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/get_campaign_by_name',
    describeRoute({
      description:
        'This method retrieves the details of a single campaign, as specified with the <b>campaign_name</b> query parameter. Note that the campaign name you specify must be an exact, case-sensitive match of the name of the campaign you want to retrieve.</p><p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a list of the seller\'s campaign names.</p>',
      operationId: 'getCampaignByName',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CampaignSchema)) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35019': {
                category: 'REQUEST',
                description: 'Campaign name is required for this call.',
                domain: 'API_MARKETING',
              },
              '35020': {
                category: 'REQUEST',
                description:
                  'The campaign name cannot be more than {maxCampaignNameLength} characters.',
                domain: 'API_MARKETING',
              },
              '35023': {
                category: 'REQUEST',
                description:
                  'The request contains invalid characters. {notAllowedCharacters} are not allowed.',
                domain: 'API_MARKETING',
              },
              '35046': {
                category: 'REQUEST',
                description: 'No campaign found with the name {campaign_name}.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': { description: 'Business error' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
      tags: ['campaign'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ campaign_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id',
    describeRoute({
      description:
        'This method retrieves the details of a single campaign, as specified with the <b>campaign_id</b> query parameter.  <p>This method returns all the details of a campaign (including the campaign\'s the selection rules), except the for the listing IDs or inventory reference IDs included in the campaign. These IDs are returned by <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a>.</p>  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a list of the seller\'s campaign IDs.</p>',
      operationId: 'getCampaign',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CampaignSchema)) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': { description: 'Business error' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developers support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
      tags: ['campaign'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_campaign/:campaign_id',
    describeRoute({
      description:
        'This method deletes the campaign specified by the <code>campaign_id</code> query parameter.<br /><br /><span class="tablenote"><b>Note: </b> You can only delete campaigns that have ended.</span><br /><br />Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve the <b>campaign_id</b> and the campaign status (<code>RUNNING</code>, <code>PAUSED</code>, <code>ENDED</code>, and so on) for all the seller\'s campaigns.',
      operationId: 'deleteCampaign',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35056': {
                category: 'BUSINESS',
                description: 'The state of the campaign cannot be changed as requested.',
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use Promoted Listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35078': {
                category: 'BUSINESS',
                description:
                  'To gain access to Promoted Listings, you must be in good standing with recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['campaign'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad',
    describeRoute({
      description:
        'This method retrieves Promoted Listings ads that are associated with listings created with either the <a href="/Devzone/XML/docs/Reference/eBay/index.html" title="Trading API Reference">Trading API</a> or the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>. <p>The method retrieves ads related to the specified campaign. Specify the Promoted Listings campaign to target with the <b>campaign_id</b> path parameter.</p>  <p>Because of the large number of possible results, you can use query parameters to paginate the result set by specifying a <b>limit</b>, which dictates how many ads to return on each page of the response. You can also specify how many ads to skip in the result set before returning the first result using the <b>offset</b> path parameter.</p>  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve the current campaign IDs for the seller.</p>',
      operationId: 'getAds',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdPagedCollectionResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35013': {
                category: 'REQUEST',
                description: 'The listing ID {listingId} is not valid.',
                domain: 'API_MARKETING',
              },
              '35029': {
                category: 'REQUEST',
                description:
                  "The 'limit' has to be greater than zero and less than {maxLimitValue}.",
                domain: 'API_MARKETING',
              },
              '35030': {
                category: 'REQUEST',
                description: "The 'offset' cannot be less than zero.",
                domain: 'API_MARKETING',
              },
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '35083': {
                category: 'REQUEST',
                description: "The requested 'adStatus' is not valid.",
                domain: 'API_MARKETING',
              },
              '36106': {
                category: 'REQUEST',
                description: "The 'ad_group_ids' is not supported for CPS funding model.",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35068': {
                category: 'BUSINESS',
                description:
                  'You have exceeded the maximum number of listing IDs. Only {maxSupportedNumber} listings are supported per call.',
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use promoted listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
      tags: ['ad'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_group_ids: Schema.optionalKey(Schema.String),
          ad_status: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          listing_ids: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad',
    describeRoute({
      description:
        'This method adds a listing to an existing Promoted Listings campaign using a <b>listingId</b> value generated by the <a href="/Devzone/XML/docs/Reference/eBay/index.html" title="Trading API Reference">Trading API</a> or <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>, or using a value generated by an ad group ID. <p>For Promoted Listings Standard (PLS) campaigns using the Cost Per Sale (CPS) funding model, an ad may be directly created for the listing.</p><p>For the listing ID specified in the request, this method:</p>  <ul><li>Creates an ad for the listing.</li> <li>Sets the bid percentage (also known as the <i>ad rate</i>) for the ad.</li> <li>Associates the ad with the specified campaign.</li></ul>  <p>To create an ad for a listing, specify its <b>listingId</b>, plus the <b>bidPercentage</b> for the ad in the payload of the request. Specify the campaign to associate the ad with using the <b>campaign_id</b> path parameter. Listing IDs are generated by eBay when a seller creates listings with the Trading API.</p><p>For Promoted Listings Advanced (PLA) campaigns using the Cost Per Click (CPC) funding model, an ad group must be created first. If no ad group has been created for the campaign, an ad cannot be created.</p><p>For the ad group specified in the request, this method associates the ad with the specified ad group.</p><p>To create an ad for an ad group, specify the name of the ad group in the payload of the request. Specify the campaign to associate the ads with using the <b>campaign_id</b> path parameter. Ad groups are generated using the <a href="/api-docs/sell/marketing/resources/adgroup/methods/createAdGroup">createAdGroup</a> method.</p> <p>You can specify one or more ad groups per campaign.</p><p>Use <a href="/api-docs/sell/marketing/resources/campaign/methods/createCampaign">createCampaign</a> to create a new campaign and use <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to get a list of existing campaigns.</p><p>This call has no response payload. If the ad is successfully created, a <code>201 Created</code> HTTP status code and the <a href="/api-docs/sell/marketing/resources/ad/methods/getAd">getAd</a> URI of the ad are returned in the location header.</p>',
      operationId: 'createAdByListingId',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'Created',
          headers: {
            Location: {
              schema: {
                description:
                  'The <b>location</b> response header contains the getAd URI of the newly created ad. The URI includes the newly created <code>adID</code>, which you can use to reference the ad.',
                type: 'string',
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35007': {
                category: 'REQUEST',
                description:
                  "The 'bidPercentage' {bidPercentage} is not valid. The bid percentage should be a single precision value. Minimum value: {minBidPercent} , Maximum value:{maxBidPercent}.",
                domain: 'API_MARKETING',
              },
              '35010': {
                category: 'REQUEST',
                description:
                  'The bidPercentage should not be provided when selected adRateStrategy is DYNAMIC for the campaign.',
                domain: 'API_MARKETING',
              },
              '35013': {
                category: 'REQUEST',
                description: 'The listing ID {listingId} is not valid.',
                domain: 'API_MARKETING',
              },
              '35014': {
                category: 'REQUEST',
                description: 'The listing ID is required for this call.',
                domain: 'API_MARKETING',
              },
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35036': {
                category: 'REQUEST',
                description: 'An ad for listing ID {listingId} already exists.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '35048': {
                category: 'REQUEST',
                description: 'The listing ID {listingId} is invalid or has ended.',
                domain: 'API_MARKETING',
              },
              '35080': {
                category: 'REQUEST',
                description: "The 'bidPercentage' is not supported for CPC funding model.",
                domain: 'API_MARKETING',
              },
              '36106': {
                category: 'REQUEST',
                description: "The 'adGroupId' {adGroupId} is not supported for CPS funding model.",
                domain: 'API_MARKETING',
              },
              '36210': {
                category: 'REQUEST',
                description: 'No adgroup found for adgroup id {ad_group_id}.',
                domain: 'API_MARKETING',
              },
              '36219': {
                category: 'REQUEST',
                description: 'The ad group with ad_group id {ad_group_id} has been archived.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Business error',
          'x-response-codes': {
            errors: {
              '35052': {
                category: 'BUSINESS',
                description:
                  'The category {categoryId} is not supported by the Promoted Listing service for multi-quantity listings.',
                domain: 'API_MARKETING',
              },
              '35054': {
                category: 'BUSINESS',
                description:
                  'The listing ID {listingId} was created on a different marketplace than the campaign. The listing and campaign must reside on the same marketplace.',
                domain: 'API_MARKETING',
              },
              '35057': {
                category: 'BUSINESS',
                description:
                  'The listing ID {listingId} does not belong to the seller making this call.',
                domain: 'API_MARKETING',
              },
              '35058': {
                category: 'BUSINESS',
                description:
                  'The listing ID {listingId} is not a fixed price item. This is a requirement for a promoted listing.',
                domain: 'API_MARKETING',
              },
              '35059': {
                category: 'BUSINESS',
                description:
                  'The listing ID {listingId} is not a multi-quantity item. This is a requirement for a promoted listing.',
                domain: 'API_MARKETING',
              },
              '35061': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is being synced to match the specifications of the campaign. Please wait a few minutes and try the call again.",
                domain: 'API_MARKETING',
              },
              '35063': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is ending soon. No update operations are allowed on this campaign until it ends.",
                domain: 'API_MARKETING',
              },
              '35064': {
                category: 'BUSINESS',
                description: 'This operation is only supported for key based campaigns.',
                domain: 'API_MARKETING',
              },
              '35075': {
                category: 'BUSINESS',
                description:
                  'The category {categoryId} is not supported by the Promoted Listing service for single-quantity listings.',
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use Promoted Listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35078': {
                category: 'BUSINESS',
                description:
                  'To gain access to Promoted Listings, you must be in good standing with recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
              '36221': {
                category: 'BUSINESS',
                description:
                  'You have exceeded the maximum number of ads supported in a ad group with this request. Only {maxItemsLimit} ads are allowed per ad group.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['ad'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        CreateAdRequestSchema.annotate({
          description:
            'This request object defines the fields used in the <b>createAdByListingId</b> request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad/:ad_id',
    describeRoute({
      description:
        'This method retrieves the specified ad from the specified campaign.  <p>In the request, supply the <b>campaign_id</b> and <b>ad_id</b> as path parameters.</p> <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a list of the seller\'s current campaign IDs and call <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a> to retrieve their current ad IDs.</p>',
      operationId: 'getAd',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AdSchema)) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35044': {
                category: 'REQUEST',
                description:
                  "No Ad found for 'ad_id' {ad_id}. Please correct the 'ad_id' and try again.",
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': { description: 'Business error' },
        '500': {
          description: 'Internal Server error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
      tags: ['ad'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ad_id: Schema.String, campaign_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_campaign/:campaign_id/ad/:ad_id',
    describeRoute({
      description:
        'This method removes the specified ad from the specified campaign.<br /><br />Pass the ID of the ad to delete with the ID of the campaign associated with the ad as path parameters to the call.<br /><br />Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to get the current list of the seller\'s campaign IDs.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span><br /><br />When using the CPC funding model, use the <b>bulkUpdateAdsStatusByListingId</b> method to change the status of ads to ARCHIVED.',
      operationId: 'deleteAd',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35044': {
                category: 'REQUEST',
                description:
                  "No Ad found for 'ad_id' {ad_id}. Please correct the 'ad_id' and try again.",
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '36101': {
                category: 'REQUEST',
                description: 'This functionality is not supported for the CPC funding model.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35061': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is being synced to match the specifications of the campaign. Please wait a few minutes and try the call again.",
                domain: 'API_MARKETING',
              },
              '35063': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is ending soon. No update operations are allowed on this campaign until it ends.",
                domain: 'API_MARKETING',
              },
              '35064': {
                category: 'BUSINESS',
                description: 'This operation is only supported for key based campaigns.',
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use Promoted Listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35078': {
                category: 'BUSINESS',
                description:
                  'To gain access to Promoted Listings, you must be in good standing with recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['ad'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ad_id: Schema.String, campaign_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad/:ad_id/update_bid',
    describeRoute({
      description:
        'This method updates the bid percentage (also known as the "ad rate") for the specified ad in the specified campaign. <p>In the request, supply the <b>campaign_id</b> and <b>ad_id</b> as path parameters, and supply the new <b>bidPercentage</b> value in the payload of the call.</p>  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a seller\'s current campaign IDs and call <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a> to get their ad IDs.</p><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
      operationId: 'updateBid',
      responses: {
        '204': { description: 'No content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35007': {
                category: 'REQUEST',
                description:
                  "The 'bidPercentage' {bidPercentage} is not valid. The bid percentage should be a single precision value. Minimum value: {minBidPercent} , Maximum value:{maxBidPercent}.",
                domain: 'API_MARKETING',
              },
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35044': {
                category: 'REQUEST',
                description:
                  "No Ad found for 'ad_id' {ad_id}. Please correct the 'ad_id' and try again.",
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '35048': {
                category: 'REQUEST',
                description: 'The listing ID {listingId} is invalid or has ended.',
                domain: 'API_MARKETING',
              },
              '36101': {
                category: 'REQUEST',
                description: 'This functionality is not supported for the CPC funding model.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35052': {
                category: 'BUSINESS',
                description:
                  'The category {categoryId} is not supported by the Promoted Listing service for multi-quantity listings.',
                domain: 'API_MARKETING',
              },
              '35058': {
                category: 'BUSINESS',
                description:
                  'The listing ID {listingId} is not a fixed price item. This is a requirement for a promoted listing.',
                domain: 'API_MARKETING',
              },
              '35059': {
                category: 'BUSINESS',
                description:
                  'The listing ID {listingId} is not a multi-quantity item. This is a requirement for a promoted listing.',
                domain: 'API_MARKETING',
              },
              '35061': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is being synced to match the specifications of the campaign. Please wait a few minutes and try the call again.",
                domain: 'API_MARKETING',
              },
              '35063': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is ending soon. No update operations are allowed on this campaign until it ends.",
                domain: 'API_MARKETING',
              },
              '35064': {
                category: 'BUSINESS',
                description: 'This operation is only supported for key based campaigns.',
                domain: 'API_MARKETING',
              },
              '35075': {
                category: 'BUSINESS',
                description:
                  'The category {categoryId} is not supported by the Promoted Listing service for single-quantity listings.',
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use Promoted Listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35078': {
                category: 'BUSINESS',
                description:
                  'To gain access to Promoted Listings, you must be in good standing with recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
              '35113': {
                category: 'BUSINESS',
                description:
                  'This operation is not supported when selected adRateStratergy is DYNAMIC for the campaign.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['ad'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ad_id: Schema.String, campaign_id: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        UpdateBidPercentageRequestSchema.annotate({
          description: 'This type defines the fields for the <b>updateBid</b> request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad_group',
    describeRoute({
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method retrieves ad groups for the specified campaigns.<br /><br />Each campaign can only have <b>one</b> ad group.<br /><br />In the request, supply the <b>campaign_ids</b> as path parameters.<br /><br />Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a list of the current campaign IDs for a seller.',
      operationId: 'getAdGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdGroupPagedCollectionResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35029': {
                category: 'REQUEST',
                description:
                  "The 'limit' has to be greater than zero and less than {maxLimitValue}.",
                domain: 'API_MARKETING',
              },
              '35030': {
                category: 'REQUEST',
                description: "The 'offset' cannot be less than zero.",
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': { description: 'Business error' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
      tags: ['ad_group'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_group_status: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad_group',
    describeRoute({
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method adds an ad group to an existing PLA campaign that uses the Cost Per Click (CPC) funding model.<br /><br />To create an ad group for a campaign, specify the <b>defaultBid</b> for the ad group in the payload of the request. Then specify the campaign to which the ad group should be associated using the <b>campaign_id</b> path parameter.<br /><br />Each campaign can have one or more associated ad groups.',
      operationId: 'createAdGroup',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'Created',
          headers: {
            Location: {
              schema: {
                description:
                  'The <b>location</b> response header contains the getAdGroup URL to the newly created ad group. The URL includes the newly assigned <code>adGroupID</code>, which you can use to retrieve the ad group.',
                type: 'string',
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '36201': {
                category: 'REQUEST',
                description: 'An ad group with name {name} already exists for this campaign.',
                domain: 'API_MARKETING',
              },
              '36202': {
                category: 'REQUEST',
                description:
                  'The ad group name cannot be more than {maxAdGroupNameLength} characters.',
                domain: 'API_MARKETING',
              },
              '36203': {
                category: 'REQUEST',
                description:
                  "The 'defaultBid' value {defaultBidValue} is not valid. The default bid value should be a double precision value.",
                domain: 'API_MARKETING',
              },
              '36204': {
                category: 'REQUEST',
                description:
                  "The 'defaultBid' currency {defaultBidCurrency} is not valid or missing.",
                domain: 'API_MARKETING',
              },
              '36205': {
                category: 'REQUEST',
                description:
                  "The 'defaultBid' value {defaultBidValue} is below floor value {bidFloorValue}.",
                domain: 'API_MARKETING',
              },
              '36206': {
                category: 'REQUEST',
                description:
                  "The 'defaultBid' value {defaultBidValue} is above max value {bidMaxValue}.",
                domain: 'API_MARKETING',
              },
              '36207': {
                category: 'REQUEST',
                description: "The 'defaultBid' value {defaultBidValue} is more than daily budget.",
                domain: 'API_MARKETING',
              },
              '36212': {
                category: 'REQUEST',
                description:
                  "The 'defaultBid' currency {defaultBidCurrency} should be the same as the daily budget.",
                domain: 'API_MARKETING',
              },
              '36214': {
                category: 'REQUEST',
                description: 'Ad Group name is required for this call.',
                domain: 'API_MARKETING',
              },
              '36215': {
                category: 'REQUEST',
                description: "The 'defaultBid' is required for this call.",
                domain: 'API_MARKETING',
              },
              '36216': {
                category: 'REQUEST',
                description: "The 'defaultBid' value is required for this call.",
                domain: 'API_MARKETING',
              },
              '36217': {
                category: 'REQUEST',
                description:
                  'The Ad Group name contains invalid characters. {notAllowedCharacters} are not allowed.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Business error',
          'x-response-codes': {
            errors: {
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
              '36213': {
                category: 'BUSINESS',
                description:
                  'The campaign funding model should be CPC. Please check funding model for provided campaign id.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['ad_group'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        CreateAdGroupRequestSchema.annotate({
          description: 'This type defines the fields for the <b>createAdGroup</b> request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id',
    describeRoute({
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method retrieves the details of a specified ad group, such as the ad group’s default bid and status.<br /><br />In the request, specify the <b>campaign_id</b> and <b>ad_group_id</b> as path parameters.<br /><br />Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a list of the current campaign IDs for a seller and call <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> for the ad group ID of the ad group you wish to retrieve.',
      operationId: 'getAdGroup',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AdGroupSchema)) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '36210': {
                category: 'REQUEST',
                description: 'No ad group found for ad group id {ad_group_id}.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Business error',
          'x-response-codes': {
            errors: {
              '36213': {
                category: 'BUSINESS',
                description:
                  'The campaign funding model should be CPC. Please check funding model for provided campaign id.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
      tags: ['ad_group'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ad_group_id: Schema.String, campaign_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id',
    describeRoute({
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method updates the ad group associated with a campaign.<br /><br />With this method, you can modify the <b>default bid</b> for the ad group, change the state of the ad group, or change the name of the ad group. Pass the <b>ad_group_id</b> you want to update as a URI parameter, and configure the <b>adGroupStatus</b> and <b>defaultBid</b> in the request payload.<br /><br />Call <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroup">getAdGroup</a> to retrieve the current default bid and status of the ad group that you would like to update.',
      operationId: 'updateAdGroup',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '36201': {
                category: 'REQUEST',
                description: 'An ad group with name {name} already exists for this campaign.',
                domain: 'API_MARKETING',
              },
              '36202': {
                category: 'REQUEST',
                description:
                  'The ad group name cannot be more than {maxAdGroupNameLength} characters.',
                domain: 'API_MARKETING',
              },
              '36203': {
                category: 'REQUEST',
                description:
                  "The 'defaultBid' value {defaultBidValue} is not valid. The default bid value should be a double precision value.",
                domain: 'API_MARKETING',
              },
              '36204': {
                category: 'REQUEST',
                description:
                  "The 'defaultBid' currency {defaultBidCurrency} is not valid or missing.",
                domain: 'API_MARKETING',
              },
              '36205': {
                category: 'REQUEST',
                description:
                  "The 'defaultBid' value {defaultBidValue} is below floor value {bidFloorValue}.",
                domain: 'API_MARKETING',
              },
              '36206': {
                category: 'REQUEST',
                description:
                  "The 'defaultBid' value {defaultBidValue} is above max value {bidMaxValue}.",
                domain: 'API_MARKETING',
              },
              '36207': {
                category: 'REQUEST',
                description: "The 'defaultBid' value {defaultBidValue} is more than daily budget.",
                domain: 'API_MARKETING',
              },
              '36210': {
                category: 'REQUEST',
                description: 'No ad group found for ad group id {ad_group_id}.',
                domain: 'API_MARKETING',
              },
              '36212': {
                category: 'REQUEST',
                description:
                  "The 'defaultBid' currency {defaultBidCurrency} should be the same as the daily budget.",
                domain: 'API_MARKETING',
              },
              '36216': {
                category: 'REQUEST',
                description: "The 'defaultBid' value {defaultBidValue} is not valid or missing.",
                domain: 'API_MARKETING',
              },
              '36217': {
                category: 'REQUEST',
                description:
                  'The Ad Group name contains invalid characters. {notAllowedCharacters} are not allowed.',
                domain: 'API_MARKETING',
              },
              '36224': {
                category: 'REQUEST',
                description:
                  "The 'defaultBid' or 'adGroupStatus' or 'name' value is required for this call.",
                domain: 'API_MARKETING',
              },
              '36225': {
                category: 'REQUEST',
                description:
                  "'ad_group_statuses' value is invalid. It should be either ACTIVE, PAUSED or ARCHIVED.",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Business error',
          'x-response-codes': {
            errors: {
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
              '36213': {
                category: 'BUSINESS',
                description:
                  'The campaign funding model should be CPC. Please check funding model for provided campaign id.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['ad_group'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ad_group_id: Schema.String, campaign_id: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        UpdateAdGroupRequestSchema.annotate({
          description: 'This type defines the fields for the <b>UpdateAdGroup</b> request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id/suggest_bids',
    describeRoute({
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method allows sellers to retrieve the suggested bids for input keywords and match type.',
      operationId: 'suggestBids',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TargetedBidsPagedCollectionSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35041': {
                category: 'REQUEST',
                description: "The 'marketplaceId' is required.",
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '35091': {
                category: 'REQUEST',
                description:
                  'You have exceeded the maximum number of requests. Only {maxSupportedNumber} are supported per call.',
                domain: 'API_MARKETING',
              },
              '36210': {
                category: 'REQUEST',
                description: 'No ad group found for ad group id {ad_group_id}.',
                domain: 'API_MARKETING',
              },
              '36301': {
                category: 'REQUEST',
                description:
                  'The provided keyword match type is not supported. Valid values are: {matchTypeValues}.',
                domain: 'API_MARKETING',
              },
              '36304': {
                category: 'REQUEST',
                description:
                  'The keywordText {keywordText} cannot be more than {maxKeywordTextLength} characters.',
                domain: 'API_MARKETING',
              },
              '36311': {
                category: 'REQUEST',
                description: 'The keywordText cannot be null or empty.',
                domain: 'API_MARKETING',
              },
              '36312': {
                category: 'REQUEST',
                description: 'The keywordText contains invalid characters {invalidCharacters}',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35051': {
                category: 'BUSINESS',
                description:
                  "'marketplaceId' {marketplaceId} is not supported. Promoted Listings is supported only on these marketplaces: {supportedMarketplaces}.",
                domain: 'API_MARKETING',
              },
              '36320': {
                category: 'BUSINESS',
                description:
                  'The keywordText {keywordText} cannot have total number of words more than {maxWordsInKeyword} words',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['ad_group'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ad_group_id: Schema.String, campaign_id: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        TargetedBidRequestSchema.annotate({
          description: 'The data requested to retrieve the suggested bids.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id/suggest_keywords',
    describeRoute({
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method allows sellers to retrieve a list of keyword ideas to be targeted for Promoted Listings campaigns.',
      operationId: 'suggestKeywords',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TargetedKeywordsPagedCollectionSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35013': {
                category: 'REQUEST',
                description: 'The listing Id {listingId} is not valid.',
                domain: 'API_MARKETING',
              },
              '35041': {
                category: 'REQUEST',
                description: "The 'marketplaceId' is required.",
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '36210': {
                category: 'REQUEST',
                description: 'No ad group found for ad group id {ad_group_id}.',
                domain: 'API_MARKETING',
              },
              '36301': {
                category: 'REQUEST',
                description:
                  'The provided keyword match type is not supported. Valid values are: {matchTypeValues}.',
                domain: 'API_MARKETING',
              },
              '70006': {
                category: 'REQUEST',
                description:
                  'The provided exclusion is not supported. Valid values are {supportedExclusions}.',
                domain: 'API_MARKETING',
              },
              '70007': {
                category: 'REQUEST',
                description:
                  'The provided additionalInfo is not supported. Valid values are {supportedAdditionalInfo}.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Business error',
          'x-response-codes': {
            errors: {
              '35051': {
                category: 'BUSINESS',
                description:
                  "'marketplaceId' {marketplaceId} is not supported. Promoted Listings is supported only on these marketplaces: {supportedMarketplaces}.",
                domain: 'API_MARKETING',
              },
              '35054': {
                category: 'BUSINESS',
                description:
                  'The listing Id {listingId} was created on a different marketplace than the campaign. The listing and campaign must reside on the same marketplace.',
                domain: 'API_MARKETING',
              },
              '35057': {
                category: 'BUSINESS',
                description:
                  'The listing Id {listingId} does not belong to the seller making this call.',
                domain: 'API_MARKETING',
              },
              '35068': {
                category: 'BUSINESS',
                description:
                  'You have exceeded the maximum number of listing Ids. Only {maxSupportedNumber} listings are supported per call.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['ad_group'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ad_group_id: Schema.String, campaign_id: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        TargetedKeywordRequestSchema.annotate({
          description: 'The required data to retrieve suggested keywords.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_create_ads_by_inventory_reference',
    describeRoute({
      description:
        'This method adds multiple listings that are managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a> to an existing Promoted Listings campaign.<br /><br />For Promoted Listings Standard (PLS) campaigns using the Cost Per Sale (CPS) model, bulk ads may be directly created for the listing.<br /><br />For each listing specified in the request, this method:<br /><ul><li>Creates an ad for the listing.</li> <li>Sets the bid percentage (also known as the <i>ad rate</i>) for the ads created.</li> <li>Associates the ads created with the specified campaign.</li></ul><br />To create ads for a listing, specify their <b>inventoryReferenceId</b> and <b>inventoryReferenceType</b>, plus the <b>bidPercentage</b> for the ad in the payload of the request. Specify the campaign to which you want to associate the ads using the <b>campaign_id</b> path parameter.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span><br /><br />Use <a href="/api-docs/sell/marketing/resources/campaign/methods/createCampaign">createCampaign</a> to create a new campaign and use <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to get a list of existing campaigns.',
      operationId: 'bulkCreateAdsByInventoryReference',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BulkCreateAdsByInventoryReferenceResponseSchema),
              ),
            },
          },
          description: 'Success',
        },
        '207': { description: 'Multi Status' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35007': {
                category: 'REQUEST',
                description:
                  "The 'bidPercentage' {bidPercentage} is not valid. The bid percentage should be a single precision value. Minimum value: {minBidPercent} , Maximum value:{maxBidPercent}.",
                domain: 'API_MARKETING',
              },
              '35010': {
                category: 'REQUEST',
                description:
                  'The bidPercentage should not be provided when selected adRateStrategy is DYNAMIC for the campaign.',
                domain: 'API_MARKETING',
              },
              '35012': {
                category: 'REQUEST',
                description: 'The inventory reference ID {inventoryReferenceId} is not valid.',
                domain: 'API_MARKETING',
              },
              '35018': {
                category: 'REQUEST',
                description:
                  'There are duplicate listing IDs or inventoryReference IDs in this request. You must remove the duplicate.',
                domain: 'API_MARKETING',
              },
              '35033': {
                category: 'REQUEST',
                description: 'At least one request is required for bulk requests.',
                domain: 'API_MARKETING',
              },
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35040': {
                category: 'REQUEST',
                description:
                  'The inventory reference type is not valid. Valid values are: {inventoryReferenceTypeValues}.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '36106': {
                category: 'REQUEST',
                description: "The 'adGroupId' is not supported for CPS funding model.",
                domain: 'API_MARKETING',
              },
              '36108': {
                category: 'REQUEST',
                description: "The 'adGroupId' is required for CPC funding model.",
                domain: 'API_MARKETING',
              },
              '36210': {
                category: 'REQUEST',
                description: 'No adgroup found for adgroup id {ad_group_id}.',
                domain: 'API_MARKETING',
              },
              '36219': {
                category: 'REQUEST',
                description: 'The ad group with ad group id {ad_group_id} has been archived.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35061': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is being synced to match the specifications of the campaign. Please wait a few minutes and try the call again.",
                domain: 'API_MARKETING',
              },
              '35063': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is ending soon. No update operations are allowed on this campaign until it ends.",
                domain: 'API_MARKETING',
              },
              '35064': {
                category: 'BUSINESS',
                description: 'This operation is only supported for key based campaigns.',
                domain: 'API_MARKETING',
              },
              '35071': {
                category: 'BUSINESS',
                description:
                  'You have exceeded the maximum number of listing IDs or inventory reference IDs. Only {maxSupportedNumber} IDs are supported per call.',
                domain: 'API_MARKETING',
              },
              '35072': {
                category: 'BUSINESS',
                description:
                  "InventoryReferenceId {inventoryReferenceId} is not eligible for Promoted Listings because it is a variation and variations can only be promoted using the parent ID to which it belongs. Replace this ID with the InventoryReferenceId of the parent and set 'inventoryReferenceType' to 'INVENTORY_ITEM_GROUP'.",
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use Promoted Listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35078': {
                category: 'BUSINESS',
                description:
                  'To gain access to Promoted Listings, you must be in good standing with recent sales activity.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['ad'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BulkCreateAdsByInventoryReferenceRequestSchema.annotate({
          description:
            'The container for the bulk request to create ads for eBay inventory reference IDs. eBay inventory reference IDs are seller-defined IDs used by theInventory API.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_create_ads_by_listing_id',
    describeRoute({
      description:
        'This method adds multiple listings to an existing Promoted Listings campaign using <b>listingId</b> values generated by the <a href="/Devzone/XML/docs/Reference/eBay/index.html" title="Trading API Reference">Trading API</a> or <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>, or using values generated by an ad group ID.<p>For Promoted Listings Standard (PLS) campaigns using the Cost Per Sale (CPS) funding model, bulk ads may be directly created for the listing.</p><p>For each listing ID specified in the request, this method:</p>  <ul><li>Creates an ad for the listing.</li> <li>Sets the bid percentage (also known as the <i>ad rate</i>) for the ad.</li> <li>Associates the ad with the specified campaign.</li></ul><p>To create an ad for a listing, specify its <b>listingId</b>, plus the <b>bidPercentage</b> for the ad in the payload of the request. Specify the campaign to associate the ads with using the <b>campaign_id</b> path parameter. Listing IDs are generated by eBay when a seller creates listings with the Trading API.</p><p>You can specify a maximum of <b>500 listings per call</b> and each campaign can have ads for a maximum of 50,000 items. Be aware when using this call that each variation in a multiple-variation listing creates an individual ad.</p><p>For Promoted Listings Advanced (PLA) campaigns using the Cost Per Click (CPC) funding model, an ad group must be created first. If no ad group has been created for the campaign, ads cannot be created.</p><p>For the ad group specified in the request, this method associates the ad with the specified ad group.</p><p>To create an ad for an ad group, specify the name of the ad group plus the <b>defaultBid</b> for the ad in the payload of the request. Specify the campaign to associate the ads with using the <b>campaign_id</b> path parameter. Ad groups are generated using the <a href="/api-docs/sell/marketing/resources/adgroup/methods/createAdGroup">createAdGroup</a>  method.</p> <p>You can specify one or more ad groups per campaign.</p><p>Use <a href="/api-docs/sell/marketing/resources/campaign/methods/createCampaign">createCampaign</a> to create a new campaign and use <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to get a list of existing campaigns.</p>',
      operationId: 'bulkCreateAdsByListingId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkAdResponseSchema)),
            },
          },
          description: 'Success',
        },
        '207': { description: 'Multi Status' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35007': {
                category: 'REQUEST',
                description:
                  "The 'bidPercentage' {bidPercentage} is not valid. The bid percentage should be a single precision value. Minimum value: {minBidPercent} , Maximum value:{maxBidPercent}.",
                domain: 'API_MARKETING',
              },
              '35010': {
                category: 'REQUEST',
                description:
                  'The bidPercentage should not be provided when selected adRateStrategy is DYNAMIC for the campaign.',
                domain: 'API_MARKETING',
              },
              '35013': {
                category: 'REQUEST',
                description: 'The listing ID {listingId} is not valid.',
                domain: 'API_MARKETING',
              },
              '35014': {
                category: 'REQUEST',
                description: 'The listing Id is required for this call.',
                domain: 'API_MARKETING',
              },
              '35018': {
                category: 'REQUEST',
                description:
                  'There are duplicate listing IDs or inventoryReference IDs in this request. You must remove the duplicate.',
                domain: 'API_MARKETING',
              },
              '35033': {
                category: 'REQUEST',
                description: 'At least one request is required for bulk requests.',
                domain: 'API_MARKETING',
              },
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35036': {
                category: 'REQUEST',
                description: 'An ad for listing ID {listingId} already exists.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '35048': {
                category: 'REQUEST',
                description: 'The listing ID {listingId} is invalid or has ended.',
                domain: 'API_MARKETING',
              },
              '35080': {
                category: 'REQUEST',
                description: "The 'bidPercentage' is not supported for CPC funding model.",
                domain: 'API_MARKETING',
              },
              '36106': {
                category: 'REQUEST',
                description: "The 'adGroupId' is not supported for CPS funding model.",
                domain: 'API_MARKETING',
              },
              '36108': {
                category: 'REQUEST',
                description: "The 'adGroupId' is required for CPC funding model.",
                domain: 'API_MARKETING',
              },
              '36210': {
                category: 'REQUEST',
                description: 'No ad group found for ad group id {ad_group_id}.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35052': {
                category: 'BUSINESS',
                description:
                  'The category {categoryId} is not supported by the Promoted Listing service for multi-quantity listings.',
                domain: 'API_MARKETING',
              },
              '35054': {
                category: 'BUSINESS',
                description:
                  'The listing ID {listingId} was created on a different marketplace than the campaign. The listing and campaign must reside on the same marketplace.',
                domain: 'API_MARKETING',
              },
              '35057': {
                category: 'BUSINESS',
                description:
                  'The listing ID {listingId} does not belong to the seller making this call.',
                domain: 'API_MARKETING',
              },
              '35058': {
                category: 'BUSINESS',
                description:
                  'The listing ID {listingId} is not a fixed price item. This is a requirement for a promoted listing.',
                domain: 'API_MARKETING',
              },
              '35059': {
                category: 'BUSINESS',
                description:
                  'The listing ID {listingId} is not a multi-quantity item. This is a requirement for a promoted listing.',
                domain: 'API_MARKETING',
              },
              '35061': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is being synced to match the specifications of the campaign. Please wait a few minutes and try the call again.",
                domain: 'API_MARKETING',
              },
              '35063': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is ending soon. No update operations are allowed on this campaign until it ends.",
                domain: 'API_MARKETING',
              },
              '35071': {
                category: 'BUSINESS',
                description:
                  'You have exceeded the maximum number of listing IDs or inventory reference IDs. Only {maxSupportedNumber} IDs are supported per call.',
                domain: 'API_MARKETING',
              },
              '35075': {
                category: 'BUSINESS',
                description:
                  'The category {categoryId} is not supported by the Promoted Listing service for single-quantity listings.',
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use Promoted Listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35078': {
                category: 'BUSINESS',
                description:
                  'To gain access to Promoted Listings, you must be in good standing with recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
              '36152': {
                category: 'BUSINESS',
                description: "The 'bidPercentage' is not supported for CPC funding model.",
                domain: 'API_MARKETING',
              },
              '36221': {
                category: 'BUSINESS',
                description:
                  'You have exceeded the maximum number of ads supported in a ad group with this request. Only {maxItemsLimit} ads are allowed per ad group.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['ad'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BulkCreateAdRequestSchema.annotate({
          description:
            'The container for the bulk request to create ads for eBay listing IDs. eBay listing IDs are generated by the Trading API and Inventory API when the listing is created on eBay.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_create_keyword',
    describeRoute({
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method adds keywords, in bulk, to an existing PLA ad group in a campaign that uses the Cost Per Click (CPC) funding model.<br /><br />This method also sets the CPC rate for each keyword.<br /><br />In the request, supply the <b>campaign_id</b> as a path parameter.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a specified seller.',
      operationId: 'bulkCreateKeyword',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkCreateKeywordResponseSchema)),
            },
          },
          description: 'Success',
        },
        '207': { description: 'Multi Status' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35033': {
                category: 'REQUEST',
                description: 'At least one request is required for bulk requests.',
                domain: 'API_MARKETING',
              },
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '36210': {
                category: 'REQUEST',
                description: 'No ad group found for ad group id {ad_group_id}.',
                domain: 'API_MARKETING',
              },
              '36219': {
                category: 'REQUEST',
                description: 'The ad group with ad group id {ad_group_id} has been archived.',
                domain: 'API_MARKETING',
              },
              '36301': {
                category: 'REQUEST',
                description:
                  'The keyword match type {matchType} is not supported. Valid values are: {matchTypeValues}.',
                domain: 'API_MARKETING',
              },
              '36303': {
                category: 'REQUEST',
                description:
                  'A keyword with text {keywordText} and match type {matchType} already exists for this Ad Group.',
                domain: 'API_MARKETING',
              },
              '36304': {
                category: 'REQUEST',
                description:
                  'The keywordText {keywordText} cannot be more than {maxKeywordTextLength} characters.',
                domain: 'API_MARKETING',
              },
              '36305': {
                category: 'REQUEST',
                description:
                  "The 'bid' value {bidValue} is not valid. The default bid value should be a double precision value.",
                domain: 'API_MARKETING',
              },
              '36306': {
                category: 'REQUEST',
                description: "The 'bid' value {bidValue} is below floor value {bidFloorValue}.",
                domain: 'API_MARKETING',
              },
              '36307': {
                category: 'REQUEST',
                description: "The 'bid' value {bidValue} is above max value {bidMaxValue}.",
                domain: 'API_MARKETING',
              },
              '36308': {
                category: 'REQUEST',
                description: "The 'bid' currency {bidCurrency} is not valid or missing.",
                domain: 'API_MARKETING',
              },
              '36309': {
                category: 'REQUEST',
                description:
                  "The 'bid' currency {bidCurrency} should be the same as the daily budget.",
                domain: 'API_MARKETING',
              },
              '36311': {
                category: 'REQUEST',
                description: 'The keywordText cannot be null or empty.',
                domain: 'API_MARKETING',
              },
              '36312': {
                category: 'REQUEST',
                description: 'The keywordText contains invalid characters {invalidCharacters}',
                domain: 'API_MARKETING',
              },
              '36313': {
                category: 'REQUEST',
                description:
                  "The 'bid' value {bidValue} is more than maximum daily budget {maxDailyBudget}.",
                domain: 'API_MARKETING',
              },
              '36315': {
                category: 'REQUEST',
                description:
                  'There are duplicate KeywordText and matchType combination in this request. You must remove the duplicate.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Business error',
          'x-response-codes': {
            errors: {
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
              '36316': {
                category: 'BUSINESS',
                description:
                  'You have exceeded the maximum number of Keyword requests in a bulk request. Only {maxSupportedRequestNumberInBulk} Ids are supported per call.',
                domain: 'API_MARKETING',
              },
              '36319': {
                category: 'BUSINESS',
                description:
                  'You have exceeded the maximum number of create Keyword for an Ad Group. Only {maxSupportedNumber} Ids are supported per Ad Group.',
                domain: 'API_MARKETING',
              },
              '36320': {
                category: 'BUSINESS',
                description:
                  'The keywordText {keywordText} cannot have total number of words more than {maxWordsInKeyword} words.',
                domain: 'API_MARKETING',
              },
              '36322': {
                category: 'BUSINESS',
                description:
                  'Total keyword requests exceed the current AdGroup keyword capacity, which is {maxSupportedRequestNumber}.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['keyword'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BulkCreateKeywordRequestSchema.annotate({
          description: 'A type that defines the fields for the bulk request to create keywords.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_delete_ads_by_inventory_reference',
    describeRoute({
      description:
        'This method works with listings created with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>.<br /><br />The method deletes a set of ads, as specified by a list of inventory reference IDs, from the specified campaign. <i>Inventory reference IDs</i> are seller-defined IDs that are used with the Inventory API</a>.<br /><br />Pass the <b>campaign_id</b> as a path parameter and populate the payload with a list of <b>inventoryReferenceId</b> and <b>inventoryReferenceType</b> pairs that you want to delete.<br /><br />Get the campaign IDs for a seller by calling <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> and call <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a> to get a list of the seller\'s inventory reference IDs.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
      operationId: 'bulkDeleteAdsByInventoryReference',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BulkDeleteAdsByInventoryReferenceResponseSchema),
              ),
            },
          },
          description: 'Success',
        },
        '207': { description: 'Multi Status' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35007': {
                category: 'REQUEST',
                description:
                  "The 'bidPercentage' {bidPercentage} is not valid. The bid percentage should be a single precision value. Minimum value: {minBidPercent} , Maximum value:{maxBidPercent}.",
                domain: 'API_MARKETING',
              },
              '35012': {
                category: 'REQUEST',
                description: 'The inventory reference ID {inventoryReferenceId} is not valid.',
                domain: 'API_MARKETING',
              },
              '35018': {
                category: 'REQUEST',
                description:
                  'There are duplicate listing IDs or inventoryReference IDs in this request. You must remove the duplicate.',
                domain: 'API_MARKETING',
              },
              '35033': {
                category: 'REQUEST',
                description: 'At least one request is required for bulk requests.',
                domain: 'API_MARKETING',
              },
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35040': {
                category: 'REQUEST',
                description:
                  'The inventory reference type is not valid. Valid values are: {inventoryReferenceTypeValues}.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '36101': {
                category: 'REQUEST',
                description: 'This functionality is not supported for the CPC funding model.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35061': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is being synced to match the specifications of the campaign. Please wait a few minutes and try the call again.",
                domain: 'API_MARKETING',
              },
              '35063': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is ending soon. No update operations are allowed on this campaign until it ends.",
                domain: 'API_MARKETING',
              },
              '35064': {
                category: 'BUSINESS',
                description: 'This operation is only supported for key based campaigns.',
                domain: 'API_MARKETING',
              },
              '35071': {
                category: 'BUSINESS',
                description:
                  'You have exceeded the maximum number of listing IDs or inventory reference IDs. Only {maxSupportedNumber} IDs are supported per call.',
                domain: 'API_MARKETING',
              },
              '35072': {
                category: 'BUSINESS',
                description:
                  "InventoryReferenceId {inventoryReferenceId} is not eligible for Promoted Listings because it is a variation and variations can only be promoted using the parent ID to which it belongs. Replace this ID with the InventoryReferenceId of the parent and set 'inventoryReferenceType' to 'INVENTORY_ITEM_GROUP'",
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use Promoted Listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35078': {
                category: 'BUSINESS',
                description:
                  'To gain access to Promoted Listings, you must be in good standing with recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['ad'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BulkDeleteAdsByInventoryReferenceRequestSchema.annotate({
          description:
            'This request works with listings created via the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a>.<br /><br />The request is to delete a set of ads in bulk, as specified by a list of inventory reference IDs from the specified campaign.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_delete_ads_by_listing_id',
    describeRoute({
      description:
        'This method works with listing IDs created with either the <a href="/Devzone/XML/docs/Reference/eBay/index.html" title="Trading API Reference">Trading API</a> or the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>.<br /><br />The method deletes a set of ads, as specified by a list of <b>listingID</b> values from a Promoted Listings campaign. A listing ID value is generated by eBay when a seller creates a listing with either the Trading API and Inventory API.<br /><br />Pass the <b>campaign_id</b> as a path parameter and populate the payload with the set of listing IDs that you want to delete.<br /><br />Get the campaign IDs for a seller by calling <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> and call <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a> to get a list of the seller\'s inventory reference IDs.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span><br /><br />When using the CPC funding model, use the <a href="/api-docs/sell/marketing/resources/ad/methods/bulkUpdateAdsStatusByListingId">bulkUpdateAdsStatusByListingId</a> method to change the status of ads to ARCHIVED.',
      operationId: 'bulkDeleteAdsByListingId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkDeleteAdResponseSchema)),
            },
          },
          description: 'Success',
        },
        '207': { description: 'Multi Status' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35013': {
                category: 'REQUEST',
                description: 'The listing ID {listingId} is not valid.',
                domain: 'API_MARKETING',
              },
              '35014': {
                category: 'REQUEST',
                description: 'The listing ID is required for this call.',
                domain: 'API_MARKETING',
              },
              '35018': {
                category: 'REQUEST',
                description:
                  'There are duplicate listing IDs or inventoryReference IDs in this request. You must remove the duplicate.',
                domain: 'API_MARKETING',
              },
              '35033': {
                category: 'REQUEST',
                description: 'At least one request is required for bulk requests.',
                domain: 'API_MARKETING',
              },
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35040': {
                category: 'REQUEST',
                description:
                  'The inventory reference type is not valid. Valid values are: {inventoryReferenceTypeValues}.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '36101': {
                category: 'REQUEST',
                description: 'This functionality is not supported for the CPC funding model.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35061': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is being synced to match the specifications of the campaign. Please wait a few minutes and try the call again.",
                domain: 'API_MARKETING',
              },
              '35063': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is ending soon. No update operations are allowed on this campaign until it ends.",
                domain: 'API_MARKETING',
              },
              '35064': {
                category: 'BUSINESS',
                description: 'This operation is only supported for key based campaigns.',
                domain: 'API_MARKETING',
              },
              '35071': {
                category: 'BUSINESS',
                description:
                  'You have exceeded the maximum number of listing IDs or inventory reference IDs. Only {maxSupportedNumber} IDs are supported per call.',
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use promoted listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35078': {
                category: 'BUSINESS',
                description:
                  'To gain access to Promoted Listings, you must be in good standing with recent sales activity.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['ad'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BulkDeleteAdRequestSchema.annotate({
          description:
            'This request object defines the fields for the <b>bulkDeleteAdsByListingId</b> request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_bid_by_inventory_reference',
    describeRoute({
      description:
        'This method works with listings created with either the <a href="/Devzone/XML/docs/Reference/eBay/index.html" title="Trading API Reference">Trading API</a> or the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>.  <p>The method updates the <b>bidPercentage</b> values for a set of ads associated with the specified campaign.</p>  <p>Specify the <b>campaign_id</b> as a path parameter and supply a set of listing IDs with their associated updated <b>bidPercentage</b> values in the request body. An eBay listing ID is generated when a listing is created with the Trading API.</p>  <p>Get the campaign IDs for a seller by calling <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> and call <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a> to get a list of the seller\'s inventory reference IDs.</p><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
      operationId: 'bulkUpdateAdsBidByInventoryReference',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BulkUpdateAdsByInventoryReferenceResponseSchema),
              ),
            },
          },
          description: 'Success',
        },
        '207': { description: 'Multi Status' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35007': {
                category: 'REQUEST',
                description:
                  "The 'bidPercentage' {bidPercentage} is not valid. The bid percentage should be a single precision value. Minimum value: {minBidPercent} , Maximum value:{maxBidPercent}.",
                domain: 'API_MARKETING',
              },
              '35012': {
                category: 'REQUEST',
                description: 'The inventory reference ID {inventoryReferenceId} is not valid.',
                domain: 'API_MARKETING',
              },
              '35018': {
                category: 'REQUEST',
                description:
                  'There are duplicate listing IDs or inventoryReference IDs in this request. You must remove the duplicate.',
                domain: 'API_MARKETING',
              },
              '35033': {
                category: 'REQUEST',
                description: 'At least one request is required for bulk requests.',
                domain: 'API_MARKETING',
              },
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35040': {
                category: 'REQUEST',
                description:
                  'The inventory reference type is not valid. Valid values are: {inventoryReferenceTypeValues}.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '36101': {
                category: 'REQUEST',
                description: 'This functionality is not supported for the CPC funding model.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35061': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is being synced to match the specifications of the campaign. Please wait a few minutes and try the call again.",
                domain: 'API_MARKETING',
              },
              '35063': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is ending soon. No update operations are allowed on this campaign until it ends.",
                domain: 'API_MARKETING',
              },
              '35064': {
                category: 'BUSINESS',
                description: 'This operation is only supported for key based campaigns.',
                domain: 'API_MARKETING',
              },
              '35071': {
                category: 'BUSINESS',
                description:
                  'You have exceeded the maximum number of listing IDs or inventory reference IDs. Only {maxSupportedNumber} IDs are supported per call.',
                domain: 'API_MARKETING',
              },
              '35072': {
                category: 'BUSINESS',
                description:
                  "InventoryReferenceId {inventoryReferenceId} is not eligible for Promoted Listings because it is a variation and variations can only be promoted using the parent ID to which it belongs. Replace this ID with the InventoryReferenceId of the parent and set 'inventoryReferenceType' to 'INVENTORY_ITEM_GROUP'",
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use Promoted Listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35078': {
                category: 'BUSINESS',
                description:
                  'To gain access to Promoted Listings, you must be in good standing with recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
              '35113': {
                category: 'BUSINESS',
                description:
                  'This operation is not supported when selected adRateStratergy is DYNAMIC for the campaign.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['ad'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BulkCreateAdsByInventoryReferenceRequestSchema.annotate({
          description:
            'This request object defines the fields for the <b>BulkCreateAdsByInventoryReference</b> request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_bid_by_listing_id',
    describeRoute({
      description:
        'This method works with listings created with either the <a href="/Devzone/XML/docs/Reference/eBay/index.html" title="Trading API Reference">Trading API</a> or the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>.  <p>The method updates the <b>bidPercentage</b> values for a set of ads associated with the specified campaign.</p>  <p>Specify the <b>campaign_id</b> as a path parameter and supply a set of listing IDs with their associated updated <b>bidPercentage</b> values in the request body. An eBay listing ID is generated when a listing is created with the Trading API.</p>  <p>Get the campaign IDs for a seller by calling <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> and call <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a> to get a list of the seller\'s inventory reference IDs.</p><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
      operationId: 'bulkUpdateAdsBidByListingId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkAdUpdateResponseSchema)),
            },
          },
          description: 'Success',
        },
        '207': { description: 'Multi Status' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35007': {
                category: 'REQUEST',
                description:
                  "The 'bidPercentage' {bidPercentage} is not valid. The bid percentage should be a single precision value. Minimum value: {minBidPercent} , Maximum value:{maxBidPercent}.",
                domain: 'API_MARKETING',
              },
              '35013': {
                category: 'REQUEST',
                description: 'The listing ID {listingId} is not valid.',
                domain: 'API_MARKETING',
              },
              '35014': {
                category: 'REQUEST',
                description: 'The listing Id is required for this call.',
                domain: 'API_MARKETING',
              },
              '35018': {
                category: 'REQUEST',
                description:
                  'There are duplicate listing IDs or inventoryReference IDs in this request. You must remove the duplicate.',
                domain: 'API_MARKETING',
              },
              '35033': {
                category: 'REQUEST',
                description: 'At least one request is required for bulk requests.',
                domain: 'API_MARKETING',
              },
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35044': {
                category: 'REQUEST',
                description:
                  "No Ad found for 'ad_id' {ad_id}. Please correct the 'ad_id' and try again.",
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '35048': {
                category: 'REQUEST',
                description: 'The listing ID {listingId} is invalid or has ended.',
                domain: 'API_MARKETING',
              },
              '36101': {
                category: 'REQUEST',
                description: 'This functionality is not supported for the CPC funding model.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Business error',
          'x-response-codes': {
            errors: {
              '35052': {
                category: 'BUSINESS',
                description:
                  'The category {categoryId}  is not supported by the Promoted Listing service for multi-quantity listings.',
                domain: 'API_MARKETING',
              },
              '35058': {
                category: 'BUSINESS',
                description:
                  'The listing ID {listingId} is not a fixed price item. This is a requirement for a promoted listing.',
                domain: 'API_MARKETING',
              },
              '35059': {
                category: 'BUSINESS',
                description:
                  'The listing ID {listingId} is not a multi-quantity item. This is a requirement for a promoted listing.',
                domain: 'API_MARKETING',
              },
              '35061': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is being synced to match the specifications of the campaign. Please wait a few minutes and try the call again.",
                domain: 'API_MARKETING',
              },
              '35063': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is ending soon. No update operations are allowed on this campaign until it ends.",
                domain: 'API_MARKETING',
              },
              '35064': {
                category: 'BUSINESS',
                description: 'This operation is only supported for key based campaigns.',
                domain: 'API_MARKETING',
              },
              '35071': {
                category: 'BUSINESS',
                description:
                  'You have exceeded the maximum number of listing IDs or inventory reference IDs. Only {maxSupportedNumber} IDs are supported per call.',
                domain: 'API_MARKETING',
              },
              '35075': {
                category: 'BUSINESS',
                description:
                  'The category {categoryId} is not supported by the Promoted Listing service for single-quantity listings.',
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use Promoted Listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35078': {
                category: 'BUSINESS',
                description:
                  'To gain access to Promoted Listings, you must be in good standing with recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
              '35113': {
                category: 'BUSINESS',
                description:
                  'This operation is not supported when selected adRateStratergy is DYNAMIC for the campaign.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['ad'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BulkCreateAdRequestSchema.annotate({
          description:
            'This request object defines the fields for the <b>BulkCreateAdsByListingId</b> request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_status',
    describeRoute({
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method works with listings created with either the <a href= "/Devzone/XML/docs/Reference/eBay/index.html">Trading API</a> or the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a>.<br /><br />This method updates the status of ads in bulk.<br /><br />Specify the <b>campaign_id</b> you want to update as a URI parameter, and configure the <b>adGroupStatus</b> in the request payload.',
      operationId: 'bulkUpdateAdsStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkAdUpdateStatusResponseSchema)),
            },
          },
          description: 'Success',
        },
        '207': { description: 'Multi Status' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35033': {
                category: 'REQUEST',
                description: 'At least one request is required for bulk requests.',
                domain: 'API_MARKETING',
              },
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35044': {
                category: 'REQUEST',
                description:
                  "No Ad found for 'ad_id' {ad_id}. Please correct the 'ad_id' and try again.",
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '35083': {
                category: 'REQUEST',
                description: "The requested 'adStatus' is not valid.",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35052': {
                category: 'BUSINESS',
                description:
                  'The category {categoryId}  is not supported by the Promoted Listing service for multi-quantity listings.',
                domain: 'API_MARKETING',
              },
              '35061': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is being synced to match the specifications of the campaign. Please wait a few minutes and try the call again.",
                domain: 'API_MARKETING',
              },
              '35063': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is ending soon. No update operations are allowed on this campaign until it ends.",
                domain: 'API_MARKETING',
              },
              '35064': {
                category: 'BUSINESS',
                description: 'This operation is only supported for key based campaigns.',
                domain: 'API_MARKETING',
              },
              '35071': {
                category: 'BUSINESS',
                description:
                  'You have exceeded the maximum number of listing Ids or inventory reference Ids. Only {maxSupportedNumber} Ids are supported per call.',
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use promoted listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35078': {
                category: 'BUSINESS',
                description:
                  'To gain access to Promoted Listings, you must be in good standing with recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
              '36160': {
                category: 'BUSINESS',
                description: 'This functionality is only supported for CPC funding model.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['ad'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BulkUpdateAdStatusRequestSchema.annotate({
          description: 'The bulk request to update the ads.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_status_by_listing_id',
    describeRoute({
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method works with listings created with either the <a href="/Devzone/XML/docs/Reference/eBay/index.html">Trading API</a> or the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a>.<br /><br />The method updates the status of ads in bulk, based on listing ID values.<br /><br />Specify the <b>campaign_id</b> as a path parameter and supply a set of listing IDs with their updated <b>adStatus</b> values in the request body. An eBay listing ID is generated when a listing is created with the Trading API.<br /><br />Get the campaign IDs for a seller by calling <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> and call <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a> to retrieve a list of seller inventory reference IDs.',
      operationId: 'bulkUpdateAdsStatusByListingId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BulkAdUpdateStatusByListingIdResponseSchema),
              ),
            },
          },
          description: 'Success',
        },
        '207': { description: 'Multi Status' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35013': {
                category: 'REQUEST',
                description: 'The listing Id {listingId} is not valid.',
                domain: 'API_MARKETING',
              },
              '35014': {
                category: 'REQUEST',
                description: 'The listing Id is required for this call.',
                domain: 'API_MARKETING',
              },
              '35018': {
                category: 'REQUEST',
                description:
                  'There are duplicate listing Ids or inventoryReference Ids in this request. You must remove the duplicate.',
                domain: 'API_MARKETING',
              },
              '35033': {
                category: 'REQUEST',
                description: 'At least one request is required for bulk requests.',
                domain: 'API_MARKETING',
              },
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '35048': {
                category: 'REQUEST',
                description: 'The listing Id {listingId} is invalid or has ended.',
                domain: 'API_MARKETING',
              },
              '35083': {
                category: 'REQUEST',
                description: "The requested 'adStatus' is not valid.",
                domain: 'API_MARKETING',
              },
              '36210': {
                category: 'REQUEST',
                description: 'No ad group found for ad group id {ad_group_id}.',
                domain: 'API_MARKETING',
              },
              '36219': {
                category: 'REQUEST',
                description: 'The ad group with ad group id {ad_group_id} has been archived.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35052': {
                category: 'BUSINESS',
                description:
                  'The category {categoryId}  is not supported by the Promoted Listing service for multi-quantity listings.',
                domain: 'API_MARKETING',
              },
              '35058': {
                category: 'BUSINESS',
                description:
                  'The listing Id {listingId} is not a fixed price item. This is a requirement for a promoted listing.',
                domain: 'API_MARKETING',
              },
              '35059': {
                category: 'BUSINESS',
                description:
                  'The listing Id {listingId} is not a multi-quantity item. This is a requirement for a promoted listing.',
                domain: 'API_MARKETING',
              },
              '35061': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is being synced to match the specifications of the campaign. Please wait a few minutes and try the call again.",
                domain: 'API_MARKETING',
              },
              '35063': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is ending soon. No update operations are allowed on this campaign until it ends.",
                domain: 'API_MARKETING',
              },
              '35064': {
                category: 'BUSINESS',
                description: 'This operation is only supported for key based campaigns.',
                domain: 'API_MARKETING',
              },
              '35071': {
                category: 'BUSINESS',
                description:
                  'You have exceeded the maximum number of listing Ids or inventory reference Ids. Only {maxSupportedNumber} Ids are supported per call.',
                domain: 'API_MARKETING',
              },
              '35075': {
                category: 'BUSINESS',
                description:
                  'The category {categoryId} is not supported by the Promoted Listing service for single-quantity listings.',
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use promoted listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35078': {
                category: 'BUSINESS',
                description:
                  'To gain access to Promoted Listings, you must be in good standing with recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35084': {
                category: 'BUSINESS',
                description: 'The Ad associated with listing Id {listingId} is archived.',
                domain: 'API_MARKETING',
              },
              '35085': {
                category: 'BUSINESS',
                description:
                  "The 'adGroupId' {ad_group_id} does not exist under campaign {campaign_id}.",
                domain: 'API_MARKETING',
              },
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['ad'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BulkUpdateAdStatusByListingIdRequestSchema.annotate({
          description: 'The bulk request to update ads.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_keyword',
    describeRoute({
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method updates the bids and statuses of keywords, in bulk, for an existing PLA campaign.<br /><br />In the request, supply the <b>campaign_id</b> as a path parameter.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a specified seller.',
      operationId: 'bulkUpdateKeyword',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkUpdateKeywordResponseSchema)),
            },
          },
          description: 'Success',
        },
        '207': { description: 'Multi Status' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '36305': {
                category: 'REQUEST',
                description:
                  "The 'bid' value {bidValue} is not valid. The default bid value should be a double precision value.",
                domain: 'API_MARKETING',
              },
              '36306': {
                category: 'REQUEST',
                description: "The 'bid' value {bidValue} is below floor value {bidFloorValue}.",
                domain: 'API_MARKETING',
              },
              '36307': {
                category: 'REQUEST',
                description: "The 'bid' value {bidValue} is above max value {bidMaxValue}.",
                domain: 'API_MARKETING',
              },
              '36308': {
                category: 'REQUEST',
                description: "The 'bid' currency {bidCurrency} is not valid or missing.",
                domain: 'API_MARKETING',
              },
              '36309': {
                category: 'REQUEST',
                description:
                  "The 'bid' currency {bidCurrency} should be the same as the daily budget.",
                domain: 'API_MARKETING',
              },
              '36310': {
                category: 'REQUEST',
                description: 'No keyword found for keyword id {keyword_id}.',
                domain: 'API_MARKETING',
              },
              '36313': {
                category: 'REQUEST',
                description:
                  "The 'bid' value {bidValue} is more than maximum daily budget {maxDailyBudget}.",
                domain: 'API_MARKETING',
              },
              '36317': {
                category: 'REQUEST',
                description:
                  "The 'bid' or 'keywordStatus' is missing, either one is required for update.",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
              '36316': {
                category: 'BUSINESS',
                description:
                  'You have exceeded the maximum number of Keyword requests in a bulk. Only {maxSupportedNumberInBulk} Ids are supported per call.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['keyword'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BulkUpdateKeywordRequestSchema.annotate({
          description: 'A type that defines the fields for the bulk request to update keywords.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/clone',
    describeRoute({
      description:
        'This method clones (makes a copy of) the specified campaign\'s <b>campaign criterion</b>. The <b>campaign criterion</b> is a container for the fields that define the criteria for a rule-based campaign.<p>To clone a campaign, supply the <b>campaign_id</b> as a path parameter in your call. There is no request payload.</p>  <p>The ID of the newly-cloned campaign is returned in the <b>Location</b> response header.</p><p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a seller\'s current campaign IDs.</p>  <p><b>Requirement: </b>In order to clone a campaign, the <b>campaignStatus</b> must be <code>ENDED</code> and the campaign must define a set of selection rules (it must be a rules-based campaign).</p><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
      operationId: 'cloneCampaign',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'Success',
          headers: {
            Location: {
              schema: {
                description:
                  'The <b>location</b> response header contains the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaign">getCampaign</a> URI to the retrieve the newly created campaign.',
                type: 'string',
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35006': {
                category: 'REQUEST',
                description: "'fundingStrategy' is required for this call.",
                domain: 'API_MARKETING',
              },
              '35007': {
                category: 'REQUEST',
                description:
                  "The 'bidPercentage' {bidPercentage} is not valid. The bid percentage should be a single precision value. Minimum value: {minBidPercent} , Maximum value:{maxBidPercent}.",
                domain: 'API_MARKETING',
              },
              '35019': {
                category: 'REQUEST',
                description: 'Campaign name is required for this call.',
                domain: 'API_MARKETING',
              },
              '35020': {
                category: 'REQUEST',
                description:
                  'The campaign name cannot be more than {maxCampaignNameLength} characters.',
                domain: 'API_MARKETING',
              },
              '35021': {
                category: 'REQUEST',
                description:
                  'A campaign with the name of {campaignName} already exists. Please provide a different name.',
                domain: 'API_MARKETING',
              },
              '35023': {
                category: 'REQUEST',
                description:
                  'The request contains invalid characters. {notAllowedCharacters} are not allowed.',
                domain: 'API_MARKETING',
              },
              '35024': {
                category: 'REQUEST',
                description:
                  'The campaign start date {startDate} cannot be after the end date {endDate}.',
                domain: 'API_MARKETING',
              },
              '35025': {
                category: 'REQUEST',
                description: 'A campaign start date is required.',
                domain: 'API_MARKETING',
              },
              '35026': {
                category: 'REQUEST',
                description: 'A campaign start or end date {date} cannot be in the past.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '36101': {
                category: 'REQUEST',
                description: 'This functionality is not supported for the CPC funding model.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35062': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} has not ended yet. cloneCampaign is supported only for criterion based campaigns that have ended.",
                domain: 'API_MARKETING',
              },
              '35065': {
                category: 'BUSINESS',
                description: 'This operation is only supported for criterion based campaigns.',
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use Promoted Listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35078': {
                category: 'BUSINESS',
                description:
                  'To gain access to Promoted Listings, you must be in good standing with recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
              '35106': {
                category: 'BUSINESS',
                description:
                  "'BidPercentage' should be provided when selected 'adRateStrategy' is 'FIXED'.",
                domain: 'API_MARKETING',
              },
              '35107': {
                category: 'BUSINESS',
                description:
                  "'dynamicAdRatePreferences' can be provided only when selected 'adRateStrategy' is 'DYNAMIC'.",
                domain: 'API_MARKETING',
              },
              '35108': {
                category: 'BUSINESS',
                description:
                  "The 'adRateAdjustmentPercent' {adRateAdjustmentPercent} is not valid. Please set 'adRateAdjustmentPercent' {adRateAdjustmentPercent} between {minAllowedAdRateAdjustmentPercent}% - {maxAllowedAdRateAdjustmentPercent}%.",
                domain: 'API_MARKETING',
              },
              '35109': {
                category: 'BUSINESS',
                description:
                  "The 'adRateCapPercent' {adRateCapPercent} is not valid. Please set 'adRateCapPercent' between {minAllowedAdRateCapPercent}% - {maxAllowedAdRateCapPercent}%.",
                domain: 'API_MARKETING',
              },
              '35110': {
                category: 'BUSINESS',
                description: "The 'adRateStrategy' is not supported for CPC funding model.",
                domain: 'API_MARKETING',
              },
              '35111': {
                category: 'BUSINESS',
                description:
                  "The 'dynamicAdRatePreferences' is not supported for CPC funding model.",
                domain: 'API_MARKETING',
              },
              '35112': {
                category: 'BUSINESS',
                description:
                  "The 'adRateStrategy' is currently only supported for criterion based campaign with 'autoselectFutureInventory' as True.",
                domain: 'API_MARKETING',
              },
              '35113': {
                category: 'BUSINESS',
                description:
                  "The 'dynamicAdRatePreferences' is currently only supported for criterion based campaign with 'autoselectFutureInventory' as True.",
                domain: 'API_MARKETING',
              },
              '35114': {
                category: 'BUSINESS',
                description:
                  "The 'dynamicAdRatePreferences' list currently can only support one element containing dynamicAdRatePreference. Please remove additional elements and try again.",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['campaign'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        CloneCampaignRequestSchema.annotate({
          description: 'This type defines the fields for a clone campaign request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/create_ads_by_inventory_reference',
    describeRoute({
      description:
        'This method adds a listing that is managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a> to an existing Promoted Listings campaign.<br /><br />For Promoted Listings Standard (PLS) campaigns using the Cost Per Sale (CPS) funding model, an ad may be directly created for the listing.<br /><br />For each listing specified in the request, this method:<br /><ul><li>Creates an ad for the listing.</li> <li>Sets the bid percentage (also known as the <i>ad rate</i>) for the ads created.</li> <li>Associates the created ad with the specified campaign.</li></ul><br />To create an ad for a listing, specify its <b>inventoryReferenceId</b> and <b>inventoryReferenceType</b>, plus the <b>bidPercentage</b> for the ad in the payload of the request. Specify the campaign to associate the ad with using the <b>campaign_id</b> path parameter.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span><br /><br />Use <a href="/api-docs/sell/marketing/resources/campaign/methods/createCampaign">createCampaign</a> to create a new campaign and use <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to get a list of existing campaigns.',
      operationId: 'createAdsByInventoryReference',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AdReferencesSchema)) },
          },
          description: 'Created',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35007': {
                category: 'REQUEST',
                description:
                  "The 'bidPercentage' {bidPercentage} is not valid. The bid percentage should be a single precision value. Minimum value: {minBidPercent} , Maximum value:{maxBidPercent}.",
                domain: 'API_MARKETING',
              },
              '35010': {
                category: 'REQUEST',
                description:
                  'The bidPercentage should not be provided when selected adRateStrategy is DYNAMIC for the campaign.',
                domain: 'API_MARKETING',
              },
              '35012': {
                category: 'REQUEST',
                description: 'The inventory reference ID {inventoryReferenceId} is not valid.',
                domain: 'API_MARKETING',
              },
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35040': {
                category: 'REQUEST',
                description:
                  'The inventory reference type is not valid. Valid values are: {inventoryReferenceTypeValues}.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '35080': {
                category: 'REQUEST',
                description: "The 'bidPercentage' is not supported for CPC funding model",
                domain: 'API_MARKETING',
              },
              '36106': {
                category: 'REQUEST',
                description: "The 'adGroupId' is not supported for CPS funding model.",
                domain: 'API_MARKETING',
              },
              '36210': {
                category: 'REQUEST',
                description: 'No ad group found for ad group id {ad_group_id}.',
                domain: 'API_MARKETING',
              },
              '36219': {
                category: 'REQUEST',
                description: 'The ad group with ad group id {ad_group_id} has been archived.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35061': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is being synced to match the specifications of the campaign. Please wait a few minutes and try the call again.",
                domain: 'API_MARKETING',
              },
              '35063': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is ending soon. No update operations are allowed on this campaign until it ends.",
                domain: 'API_MARKETING',
              },
              '35064': {
                category: 'BUSINESS',
                description: 'This operation is only supported for key based campaigns.',
                domain: 'API_MARKETING',
              },
              '35072': {
                category: 'BUSINESS',
                description:
                  "InventoryReferenceId {inventoryReferenceId} is not eligible for Promoted Listings because it is a variation and variations can only be promoted using the parent ID to which it belongs. Replace this ID with the InventoryReferenceId of the parent and set 'inventoryReferenceType' to 'INVENTORY_ITEM_GROUP'",
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use Promoted Listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35078': {
                category: 'BUSINESS',
                description:
                  'To gain access to Promoted Listings, you must be in good standing with recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['ad'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        CreateAdsByInventoryReferenceRequestSchema.annotate({
          description:
            'This request object defines the fields used in the <b>createAdsByInventoryReference</b> request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/delete_ads_by_inventory_reference',
    describeRoute({
      description:
        'This method works with listings that are managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>.  <p>The method deletes ads using a list of seller-defined inventory reference IDs, used with the Inventory API, that are associated with the specified campaign ID.</p> <p>Specify the campaign ID (as a path parameter) and a list of <b>inventoryReferenceId</b> and <b>inventoryReferenceType</b> pairs to be deleted.</p>  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to get a list of the seller\'s current campaign IDs.</p><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span><br /><br />When using the CPC funding model, use the bulkUpdateAdsStatusByInventoryReference method to change the status of ads to ARCHIVED.',
      operationId: 'deleteAdsByInventoryReference',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AdIdsSchema)) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35012': {
                category: 'REQUEST',
                description: 'The inventory reference ID {inventoryReferenceId} is not valid.',
                domain: 'API_MARKETING',
              },
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35040': {
                category: 'REQUEST',
                description:
                  'The inventory reference type is not valid. Valid values are: {inventoryReferenceTypeValues}.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '36101': {
                category: 'REQUEST',
                description: 'This functionality is not supported for the CPC funding model.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35061': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is being synced to match the specifications of the campaign. Please wait a few minutes and try the call again.",
                domain: 'API_MARKETING',
              },
              '35063': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is ending soon. No update operations are allowed on this campaign until it ends.",
                domain: 'API_MARKETING',
              },
              '35064': {
                category: 'BUSINESS',
                description: 'This operation is only supported for key based campaigns.',
                domain: 'API_MARKETING',
              },
              '35072': {
                category: 'BUSINESS',
                description:
                  "InventoryReferenceId {inventoryReferenceId} is not eligible for Promoted Listings because it is a variation and variations can only be promoted using the parent ID to which it belongs. Replace this ID with the inventoryReferenceId of the parent and set 'inventoryReferenceType' to 'INVENTORY_ITEM_GROUP'",
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use Promoted Listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35078': {
                category: 'BUSINESS',
                description:
                  'To gain access to Promoted Listings, you must be in good standing with recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['ad'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        DeleteAdsByInventoryReferenceRequestSchema.annotate({
          description:
            'This request object defines the fields for the <b>deleteAdsByInventoryReference</b> request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/end',
    describeRoute({
      description:
        'This method ends an active (<code>RUNNING</code>) or paused campaign. Specify the campaign you want to end by supplying its campaign ID in a query parameter.  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve the <b>campaign_id</b> and the campaign status (<code>RUNNING</code>, <code>PAUSED</code>, <code>ENDED</code>, and so on) for all the seller\'s campaigns.</p>',
      operationId: 'endCampaign',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Business error',
          'x-response-codes': {
            errors: {
              '35056': {
                category: 'BUSINESS',
                description: 'The state of the campaign cannot be changed as requested.',
                domain: 'API_MARKETING',
              },
              '35061': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is being synced to match the specifications of the campaign. Please wait a few minutes and try the call again.",
                domain: 'API_MARKETING',
              },
              '35063': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is ending soon. No update operations are allowed on this campaign until it ends.",
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use Promoted Listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35078': {
                category: 'BUSINESS',
                description:
                  'To gain access to Promoted Listings, you must be in good standing with recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['campaign'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/get_ads_by_inventory_reference',
    describeRoute({
      description:
        'This method retrieves Promoted Listings ads associated with listings that are managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a> from the specified campaign.<br /><br />Supply the <b>campaign_id</b> as a path parameter and use query parameters to specify the <b>inventory_reference_id</b> and <b>inventory_reference_type</b> pairs.<br /><br />In the Inventory API, an <i>inventory reference ID</i> is either a seller-defined <b>SKU</b> value or an <b>inventoryItemGroupKey</b> (a seller-defined ID for an inventory item group, which is an entity that\'s used in the Inventory API to create a multiple-variation listing). To indicate a listing managed by the Inventory API, you must always specify both an <b>inventory_reference_id</b> and the associated <b>inventory_reference_type</b>.<br /><br />Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve all of the seller\'s the current campaign IDs.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
      operationId: 'getAdsByInventoryReference',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AdsSchema)) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35012': {
                category: 'REQUEST',
                description: 'The inventory reference ID {inventoryReferenceId} is not valid.',
                domain: 'API_MARKETING',
              },
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35040': {
                category: 'REQUEST',
                description:
                  'The inventory reference type is not valid. Valid values are: {inventoryReferenceTypeValues}.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '36106': {
                category: 'REQUEST',
                description: "The 'adGroupId' is not supported for CPS funding model.",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Business error',
          'x-response-codes': {
            errors: {
              '35064': {
                category: 'BUSINESS',
                description: 'This operation is only supported for key based campaigns.',
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use promoted listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
      tags: ['ad'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inventory_reference_id: Schema.String,
          inventory_reference_type: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/keyword',
    describeRoute({
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method can be used to retrieve all of the keywords for ad groups in PLA campaigns that use the Cost Per Click (CPC) funding model.<br /><br />In the request, specify the <b>campaign_id</b> as a path parameter. If one or more <b>ad_group_ids</b> are passed in the request body, the keywords for those ad groups will be returned. If <b>ad_group_ids</b> are not passed in the response body, the call will return all the keywords in the campaign.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a seller.',
      operationId: 'getKeywords',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KeywordPagedCollectionResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35029': {
                category: 'REQUEST',
                description:
                  "The 'limit' has to be greater than zero and less than {maxLimitValue}.",
                domain: 'API_MARKETING',
              },
              '35030': {
                category: 'REQUEST',
                description: "The 'offset' cannot be less than zero.",
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '36314': {
                category: 'REQUEST',
                description: 'Ad Group Ids should be delimited by {adGroupIdsDelimiter}',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': { description: 'Business error' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
      tags: ['keyword'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_group_ids: Schema.optionalKey(Schema.String),
          keyword_status: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/keyword',
    describeRoute({
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method creates keywords using a specified campaign ID for an existing PLA campaign.<br /><br />In the request, supply the <b>campaign_id</b> as a path parameter.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/suggestKeywords">suggestKeywords</a> method to retrieve a list of keyword ideas to be targeted for PLA campaigns, and call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a seller.',
      operationId: 'createKeyword',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'Created',
          headers: {
            Location: {
              schema: {
                description:
                  'The <b>location</b> response header contains the getKeyword URI of the newly created keyword.  The URI includes the newly created <code>keywordId</code>, which you can use to reference the keyword.',
                type: 'string',
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '36210': {
                category: 'REQUEST',
                description: 'No ad group found for ad group id {ad_group_id}.',
                domain: 'API_MARKETING',
              },
              '36219': {
                category: 'REQUEST',
                description: 'The ad group with ad group id {ad_group_id} has been archived.',
                domain: 'API_MARKETING',
              },
              '36301': {
                category: 'REQUEST',
                description:
                  'The keyword match type {matchType} is not supported. Valid values are: {matchTypeValues}.',
                domain: 'API_MARKETING',
              },
              '36303': {
                category: 'REQUEST',
                description:
                  'A keyword with text {keywordText} and match type {matchType} already exists for this Ad Group.',
                domain: 'API_MARKETING',
              },
              '36304': {
                category: 'REQUEST',
                description:
                  'The keywordText {keywordText} cannot be more than {maxKeywordTextLength} characters.',
                domain: 'API_MARKETING',
              },
              '36305': {
                category: 'REQUEST',
                description:
                  "The 'bid' value {bidValue} is not valid. The default bid value should be a double precision value.",
                domain: 'API_MARKETING',
              },
              '36306': {
                category: 'REQUEST',
                description: "The 'bid' value {bidValue} is below floor value {bidFloorValue}.",
                domain: 'API_MARKETING',
              },
              '36307': {
                category: 'REQUEST',
                description: "The 'bid' value {bidValue} is above max value {bidMaxValue}.",
                domain: 'API_MARKETING',
              },
              '36308': {
                category: 'REQUEST',
                description: "The 'bid' currency {bidCurrency} is not valid or missing.",
                domain: 'API_MARKETING',
              },
              '36309': {
                category: 'REQUEST',
                description:
                  "The 'bid' currency {bidCurrency} should be the same as the daily budget.",
                domain: 'API_MARKETING',
              },
              '36311': {
                category: 'REQUEST',
                description: 'The keywordText cannot be null or empty.',
                domain: 'API_MARKETING',
              },
              '36312': {
                category: 'REQUEST',
                description: 'The keywordText contains invalid characters {invalidCharacters}',
                domain: 'API_MARKETING',
              },
              '36313': {
                category: 'REQUEST',
                description:
                  "The 'bid' value {bidValue} is more than maximum daily budget {maxDailyBudget}.",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Business error',
          'x-response-codes': {
            errors: {
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
              '36319': {
                category: 'BUSINESS',
                description:
                  'You have exceeded the maximum number of create Keyword for an Ad Group. Only {maxSupportedNumber} Ids are supported per Ad Group.',
                domain: 'API_MARKETING',
              },
              '36320': {
                category: 'BUSINESS',
                description:
                  'The keywordText {keywordText} cannot have total number of words more than {maxWordsInKeyword} words.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['keyword'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        CreateKeywordRequestSchema.annotate({
          description: 'A type that defines the fields for the request to create a keyword.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/keyword/:keyword_id',
    describeRoute({
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method retrieves details on a specific keyword from an ad group within a PLA campaign that uses the Cost Per Click (CPC) funding model.<br /><br />In the request, specify the <b>campaign_id</b> and <b>keyword_id</b> as path parameters.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a seller and call the <a href="/api-docs/sell/marketing/resources/keyword/methods/getKeywords">getKeywords</a> method to retrieve their keyword IDs.',
      operationId: 'getKeyword',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(KeywordSchema)) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '36310': {
                category: 'REQUEST',
                description: 'No keyword found for keyword id {keyword_id}.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': { description: 'Business error' },
        '500': {
          description: 'Internal Server error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
      tags: ['keyword'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaign_id: Schema.String, keyword_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ad_campaign/:campaign_id/keyword/:keyword_id',
    describeRoute({
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method updates keywords using a campaign ID and keyword ID for an existing PLA campaign.<br /><br />In the request, specify the <b>campaign_id</b> and <b>keyword_id</b> as path parameters.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a seller and call the <a href="/api-docs/sell/marketing/resources/keyword/methods/getKeywords">getKeywords</a> method to retrieve their keyword IDs.',
      operationId: 'updateKeyword',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '36305': {
                category: 'REQUEST',
                description:
                  "The 'bid' value {bidValue} is not valid. The default bid value should be a double precision value.",
                domain: 'API_MARKETING',
              },
              '36306': {
                category: 'REQUEST',
                description: "The 'bid' value {bidValue} is below floor value {bidFloorValue}.",
                domain: 'API_MARKETING',
              },
              '36307': {
                category: 'REQUEST',
                description: "The 'bid' value {bidValue} is above max value {bidMaxValue}.",
                domain: 'API_MARKETING',
              },
              '36308': {
                category: 'REQUEST',
                description: "The 'bid' currency {bidCurrency} is not valid or missing.",
                domain: 'API_MARKETING',
              },
              '36309': {
                category: 'REQUEST',
                description:
                  "The 'bid' currency {bidCurrency} should be the same as the daily budget.",
                domain: 'API_MARKETING',
              },
              '36310': {
                category: 'REQUEST',
                description: 'No keyword found for keyword id {keyword_id}.',
                domain: 'API_MARKETING',
              },
              '36313': {
                category: 'REQUEST',
                description:
                  "The 'bid' value {bidValue} is more than maximum daily budget {maxDailyBudget}.",
                domain: 'API_MARKETING',
              },
              '36317': {
                category: 'REQUEST',
                description:
                  "The 'bid' or 'keywordStatus' is missing, either one is required for update.",
                domain: 'API_MARKETING',
              },
              '36318': {
                category: 'REQUEST',
                description:
                  "The keyword with 'keyword_id' {keyword_Id} is already archived and cannot be updated.",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['keyword'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaign_id: Schema.String, keyword_id: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        UpdateKeywordRequestSchema.annotate({
          description: 'A type that defines the fields for the request to update a keyword.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/pause',
    describeRoute({
      description:
        'This method pauses an active (RUNNING) campaign.  <p>You can restart the campaign by calling <a href="/api-docs/sell/marketing/resources/campaign/methods/resumeCampaign">resumeCampaign</a>, as long as the campaign\'s end date is in the future.</p>  <p><b>Note: </b> The listings associated with a paused campaign cannot be added into another campaign.</p>  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve the <b>campaign_id</b> and the campaign status (<code>RUNNING</code>, <code>PAUSED</code>, <code>ENDED</code>, and so on) for all the seller\'s campaigns.</p>',
      operationId: 'pauseCampaign',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35056': {
                category: 'BUSINESS',
                description: 'The state of the campaign cannot be changed as requested.',
                domain: 'API_MARKETING',
              },
              '35061': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is being synced to match the specifications of the campaign. Please wait a few minutes and try the call again.",
                domain: 'API_MARKETING',
              },
              '35063': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is ending soon. No update operations are allowed on this campaign until it ends.",
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use Promoted Listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35078': {
                category: 'BUSINESS',
                description:
                  'To gain access to Promoted Listings, you must be in good standing with recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['campaign'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/resume',
    describeRoute({
      description:
        'This method resumes a paused campaign, as long as its end date is in the future. Supply the <b>campaign_id</b> for the campaign you want to restart as a query parameter in the request.  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve the <b>campaign_id</b> and the campaign status (<code>RUNNING</code>, <code>PAUSED</code>, <code>ENDED</code>, and so on) for all the seller\'s campaigns.</p>',
      operationId: 'resumeCampaign',
      responses: {
        '204': { description: 'No content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Business error',
          'x-response-codes': {
            errors: {
              '35056': {
                category: 'BUSINESS',
                description: 'The state of the campaign cannot be changed as requested.',
                domain: 'API_MARKETING',
              },
              '35061': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is being synced to match the specifications of the campaign. Please wait a few minutes and try the call again.",
                domain: 'API_MARKETING',
              },
              '35063': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is ending soon. No update operations are allowed on this campaign until it ends.",
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use Promoted Listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35078': {
                category: 'BUSINESS',
                description:
                  'To gain access to Promoted Listings, you must be in good standing with recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['campaign'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/suggest_items',
    describeRoute({
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method allows sellers to obtain ideas for listings, which can be targeted for Promoted Listings campaigns.',
      operationId: 'suggestItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TargetedAdsPagedCollectionSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35008': {
                category: 'REQUEST',
                description: 'The category Id {categoryId} is not valid.',
                domain: 'API_MARKETING',
              },
              '35029': {
                category: 'REQUEST',
                description:
                  "The 'limit' has to be greater than zero and less than {maxLimitValue}.",
                domain: 'API_MARKETING',
              },
              '35030': {
                category: 'REQUEST',
                description: "The 'offset' cannot be less than zero.",
                domain: 'API_MARKETING',
              },
              '35041': {
                category: 'REQUEST',
                description: "The 'marketplaceId' is required.",
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '35090': {
                category: 'REQUEST',
                description:
                  'Category ID limit exceeded. You can pass up to a maximum of {maxCategoryLimit} category IDs per request.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Business error',
          'x-response-codes': {
            errors: {
              '35051': {
                category: 'BUSINESS',
                description:
                  "'marketplaceId' {marketplaceId} is not supported. Promoted Listings is supported only on these marketplaces: {supportedMarketplaces}.",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['campaign'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category_ids: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/update_ad_rate_strategy',
    describeRoute({
      description:
        'This method updates the ad rate strategy for an existing Promoted Listings Standard (PLS) rules-based ad campaign that uses the Cost Per Sale (CPS) funding model.<br /><br />Specify the <b>campaign_id</b> as a path parameter. You can retrieve the campaign IDs for a seller by calling the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the CPS funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
      operationId: 'updateAdRateStrategy',
      responses: {
        '204': { description: 'No content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35007': {
                category: 'REQUEST',
                description:
                  "The 'bidPercentage' {bidPercentage} is not valid. The bid percentage should be a single precision value. Minimum value: {minBidPercent} , Maximum value:{maxBidPercent}.",
                domain: 'API_MARKETING',
              },
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35043': {
                category: 'REQUEST',
                description:
                  'The campaign status of {campaignStatus} is either invalid or not supported for this operation.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35061': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is being synced to match the specifications of the campaign. Please wait a few minutes and try the call again.",
                domain: 'API_MARKETING',
              },
              '35063': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is ending soon. No update operations are allowed on this campaign until it ends.",
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use promoted listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35078': {
                category: 'BUSINESS',
                description:
                  'To gain access to Promoted Listings, you must be in good standing with recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35106': {
                category: 'BUSINESS',
                description:
                  "'BidPercentage' should be provided when selected 'adRateStrategy' is 'FIXED'.",
                domain: 'API_MARKETING',
              },
              '35107': {
                category: 'BUSINESS',
                description:
                  "'dynamicAdRatePreferences' can be provided only when selected 'adRateStrategy' is 'DYNAMIC'.",
                domain: 'API_MARKETING',
              },
              '35108': {
                category: 'BUSINESS',
                description:
                  "The 'adRateAdjustmentPercent' {adRateAdjustmentPercent} is not valid. Please set 'adRateAdjustmentPercent' {adRateAdjustmentPercent} between {minAllowedAdRateAdjustmentPercent}% - {maxAllowedAdRateAdjustmentPercent}%.",
                domain: 'API_MARKETING',
              },
              '35109': {
                category: 'BUSINESS',
                description:
                  "The 'adRateCapPercent' {adRateCapPercent} is not valid. Please set 'adRateCapPercent' between {minAllowedAdRateCapPercent}% - {maxAllowedAdRateCapPercent}%.",
                domain: 'API_MARKETING',
              },
              '35110': {
                category: 'BUSINESS',
                description: "The 'adRateStrategy' is not supported for CPC funding model.",
                domain: 'API_MARKETING',
              },
              '35111': {
                category: 'BUSINESS',
                description:
                  "The 'dynamicAdRatePreferences' is not supported for CPC funding model.",
                domain: 'API_MARKETING',
              },
              '35112': {
                category: 'BUSINESS',
                description:
                  "The 'adRateStrategy' is currently only supported for criterion based campaign with 'autoselectFutureInventory' as True.",
                domain: 'API_MARKETING',
              },
              '35113': {
                category: 'BUSINESS',
                description:
                  'This operation is currently only supported for criterion based campaigns.',
                domain: 'API_MARKETING',
              },
              '35114': {
                category: 'BUSINESS',
                description:
                  "The 'dynamicAdRatePreferences' list currently can only support one element containing dynamicAdRatePreference. Please remove additional elements and try again.",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['campaign'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        UpdateAdrateStrategyRequestSchema.annotate({
          description:
            'This type defines the request fields for the ad rate strategy that shall be updated.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/update_campaign_budget',
    describeRoute({
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method updates the daily budget for a PLA campaign that uses the Cost Per Click (CPC) funding model.<br /><br />A click occurs when an eBay user finds and clicks on the seller’s listing (within the search results) after using a keyword that the seller has created for the campaign. For each ad in an ad group in the campaign, each click triggers a cost, which gets subtracted from the campaign’s daily budget. If the cost of the clicks exceeds the daily budget, the Promoted Listings campaign will be paused until the next day.<br /><br />Specify the <b>campaign_id</b> as a path parameter. You can retrieve the campaign IDs for a seller by calling the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method.',
      operationId: 'updateCampaignBudget',
      responses: {
        '204': { description: 'No content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
              '36100': {
                category: 'REQUEST',
                description: 'This functionality is not supported for CPS funding model.',
                domain: 'API_MARKETING',
              },
              '36101': {
                category: 'REQUEST',
                description: 'The daily budget value format is a maximum of two decimal points.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use promoted listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
              '36153': {
                category: 'BUSINESS',
                description:
                  'The daily budget currency {currency} is not supported for {fieldName}. The supported currency for the {marketplaceId} marketplace is {supportedCurrencyCode}.',
                domain: 'API_MARKETING',
              },
              '36154': {
                category: 'BUSINESS',
                description: 'The daily budget below minimum allowed {minAllowed}.',
                domain: 'API_MARKETING',
              },
              '36155': {
                category: 'BUSINESS',
                description: 'The daily budget above maximum allowed {maxAllowed}.',
                domain: 'API_MARKETING',
              },
              '36156': {
                category: 'BUSINESS',
                description: 'campaignBudget is not supported for CPS funding model.',
                domain: 'API_MARKETING',
              },
              '36157': {
                category: 'BUSINESS',
                description: 'The daily budget is required for campaigns with CPC funding model.',
                domain: 'API_MARKETING',
              },
              '36158': {
                category: 'BUSINESS',
                description:
                  'The daily budget value format {dailyBudgetValue} cannot have more than 2 decimal places.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['campaign'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        UpdateCampaignBudgetRequestSchema.annotate({
          description:
            'This type defines the request fields for the budget details that shall be updated.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/update_campaign_identification',
    describeRoute({
      description:
        'This method can be used to change the name of a campaign, as well as modify the start or end dates. <p>Specify the <b>campaign_id</b> you want to update as a URI parameter, and configure the <b>campaignName</b> and <b>startDate</b> in the request payload.  <p>If you want to change only the end date of the campaign, specify the current campaign name, set <b>endDate</b> as desired, and set <b>startDate</b> to the actual start date of the campaign. This applies if the campaign status is <code>RUNNING</code> or <code>PAUSED</code>. You can retrieve the <b>startDate</b> using the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaign#response.startDate">getCampaign</a> method.</p> <p>Note that if you do not set a new end date in this call, any current <b>endDate</b> value will be set to <code>null</code>. To preserve the currently-set end date, you must specify the value again in your request.</p>  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a seller\'s campaign details, including the campaign ID, campaign name, and the start and end dates of the campaign.',
      operationId: 'updateCampaignIdentification',
      responses: {
        '204': { description: 'No content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35019': {
                category: 'REQUEST',
                description: 'Campaign name is required for this call.',
                domain: 'API_MARKETING',
              },
              '35020': {
                category: 'REQUEST',
                description:
                  'The campaign name cannot be more than {maxCampaignNameLength} characters.',
                domain: 'API_MARKETING',
              },
              '35021': {
                category: 'REQUEST',
                description:
                  'A campaign with the name of {campaignName} already exists. Please provide a different name.',
                domain: 'API_MARKETING',
              },
              '35023': {
                category: 'REQUEST',
                description:
                  'The request contains invalid characters. {notAllowedCharacters} are not allowed.',
                domain: 'API_MARKETING',
              },
              '35024': {
                category: 'REQUEST',
                description:
                  'The campaign start date {startDate} cannot be after the end date {endDate}.',
                domain: 'API_MARKETING',
              },
              '35025': {
                category: 'REQUEST',
                description: 'A campaign start date is required.',
                domain: 'API_MARKETING',
              },
              '35026': {
                category: 'REQUEST',
                description: 'A campaign start or end date {date} cannot be in the past.',
                domain: 'API_MARKETING',
              },
              '35035': {
                category: 'REQUEST',
                description: 'The campaign with campaign id {campaign_id} has ended.',
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for campaign id {campaign_id}.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35055': {
                category: 'BUSINESS',
                description: 'The start date cannot be modified for an active campaign.',
                domain: 'API_MARKETING',
              },
              '35061': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is being synced to match the specifications of the campaign. Please wait a few minutes and try the call again.",
                domain: 'API_MARKETING',
              },
              '35063': {
                category: 'BUSINESS',
                description:
                  "The campaign with 'campaign_id' {campaign_id} is ending soon. No update operations are allowed on this campaign until it ends.",
                domain: 'API_MARKETING',
              },
              '35077': {
                category: 'BUSINESS',
                description:
                  'To use Promoted Listings, you need to improve your seller level to Top Rated or Above Standard and have enough recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35078': {
                category: 'BUSINESS',
                description:
                  'To gain access to Promoted Listings, you must be in good standing with recent sales activity.',
                domain: 'API_MARKETING',
              },
              '35089': {
                category: 'BUSINESS',
                description:
                  'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
              '35002': {
                category: 'APPLICATION',
                description: 'Internal error. Please wait a few minutes and try the call again.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['campaign'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        UpdateCampaignIdentificationRequestSchema.annotate({
          description:
            'This type defines the fields to update the campaign name and start and end dates.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
