import { Elysia, t } from 'elysia'
import {
  AdSchema,
  AdGroupSchema,
  AdGroupPagedCollectionResponseSchema,
  AdIdsSchema,
  AdPagedCollectionResponseSchema,
  AdReferenceSchema,
  AdReferencesSchema,
  AdResponseSchema,
  AdUpdateResponseSchema,
  AdUpdateStatusByListingIdResponseSchema,
  AdUpdateStatusResponseSchema,
  AdditionalInfoSchema,
  AdditionalInfoDataSchema,
  AdsSchema,
  AlertSchema,
  AlertDetailsSchema,
  AlertDimensionSchema,
  AmountSchema,
  AspectSchema,
  BudgetSchema,
  BudgetRequestSchema,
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
  CampaignBudgetSchema,
  CampaignBudgetRequestSchema,
  CampaignCriterionSchema,
  CampaignPagedCollectionResponseSchema,
  CampaignsSchema,
  CloneCampaignRequestSchema,
  CreateAdGroupRequestSchema,
  CreateAdRequestSchema,
  CreateAdsByInventoryReferenceRequestSchema,
  CreateAdsByInventoryReferenceResponseSchema,
  CreateCampaignRequestSchema,
  CreateKeywordRequestSchema,
  DeleteAdRequestSchema,
  DeleteAdResponseSchema,
  DeleteAdsByInventoryReferenceRequestSchema,
  DeleteAdsByInventoryReferenceResponseSchema,
  DynamicAdRatePreferenceSchema,
  ErrorSchema,
  ErrorParameterSchema,
  FundingStrategySchema,
  ItemBasisSchema,
  KeywordSchema,
  KeywordPagedCollectionResponseSchema,
  KeywordRequestSchema,
  KeywordResponseSchema,
  ProposedBidSchema,
  SelectionRuleSchema,
  SuggestedBidsSchema,
  SuggestedKeywordsSchema,
  TargetedAdsPagedCollectionSchema,
  TargetedBidRequestSchema,
  TargetedBidsPagedCollectionSchema,
  TargetedKeywordRequestSchema,
  TargetedKeywordsPagedCollectionSchema,
  TargetingItemsSchema,
  UpdateAdGroupRequestSchema,
  UpdateAdStatusByListingIdRequestSchema,
  UpdateAdStatusRequestSchema,
  UpdateAdrateStrategyRequestSchema,
  UpdateAdsByInventoryReferenceResponseSchema,
  UpdateBidPercentageRequestSchema,
  UpdateCampaignBudgetRequestSchema,
  UpdateCampaignIdentificationRequestSchema,
  UpdateKeywordByKeywordIdRequestSchema,
  UpdateKeywordRequestSchema,
  UpdateKeywordResponseSchema,
} from '../../components/schemas'
import { AdCampaignModel } from './model'

export const adCampaign = new Elysia()
  .model({
    Ad: AdSchema,
    AdGroup: AdGroupSchema,
    AdGroupPagedCollectionResponse: AdGroupPagedCollectionResponseSchema,
    AdIds: AdIdsSchema,
    AdPagedCollectionResponse: AdPagedCollectionResponseSchema,
    AdReference: AdReferenceSchema,
    AdReferences: AdReferencesSchema,
    AdResponse: AdResponseSchema,
    AdUpdateResponse: AdUpdateResponseSchema,
    AdUpdateStatusByListingIdResponse: AdUpdateStatusByListingIdResponseSchema,
    AdUpdateStatusResponse: AdUpdateStatusResponseSchema,
    AdditionalInfo: AdditionalInfoSchema,
    AdditionalInfoData: AdditionalInfoDataSchema,
    Ads: AdsSchema,
    Alert: AlertSchema,
    AlertDetails: AlertDetailsSchema,
    AlertDimension: AlertDimensionSchema,
    Amount: AmountSchema,
    Aspect: AspectSchema,
    Budget: BudgetSchema,
    BudgetRequest: BudgetRequestSchema,
    BulkAdResponse: BulkAdResponseSchema,
    BulkAdUpdateResponse: BulkAdUpdateResponseSchema,
    BulkAdUpdateStatusByListingIdResponse: BulkAdUpdateStatusByListingIdResponseSchema,
    BulkAdUpdateStatusResponse: BulkAdUpdateStatusResponseSchema,
    BulkCreateAdRequest: BulkCreateAdRequestSchema,
    BulkCreateAdsByInventoryReferenceRequest: BulkCreateAdsByInventoryReferenceRequestSchema,
    BulkCreateAdsByInventoryReferenceResponse: BulkCreateAdsByInventoryReferenceResponseSchema,
    BulkCreateKeywordRequest: BulkCreateKeywordRequestSchema,
    BulkCreateKeywordResponse: BulkCreateKeywordResponseSchema,
    BulkDeleteAdRequest: BulkDeleteAdRequestSchema,
    BulkDeleteAdResponse: BulkDeleteAdResponseSchema,
    BulkDeleteAdsByInventoryReferenceRequest: BulkDeleteAdsByInventoryReferenceRequestSchema,
    BulkDeleteAdsByInventoryReferenceResponse: BulkDeleteAdsByInventoryReferenceResponseSchema,
    BulkUpdateAdStatusByListingIdRequest: BulkUpdateAdStatusByListingIdRequestSchema,
    BulkUpdateAdStatusRequest: BulkUpdateAdStatusRequestSchema,
    BulkUpdateAdsByInventoryReferenceResponse: BulkUpdateAdsByInventoryReferenceResponseSchema,
    BulkUpdateKeywordRequest: BulkUpdateKeywordRequestSchema,
    BulkUpdateKeywordResponse: BulkUpdateKeywordResponseSchema,
    Campaign: CampaignSchema,
    CampaignBudget: CampaignBudgetSchema,
    CampaignBudgetRequest: CampaignBudgetRequestSchema,
    CampaignCriterion: CampaignCriterionSchema,
    CampaignPagedCollectionResponse: CampaignPagedCollectionResponseSchema,
    Campaigns: CampaignsSchema,
    CloneCampaignRequest: CloneCampaignRequestSchema,
    CreateAdGroupRequest: CreateAdGroupRequestSchema,
    CreateAdRequest: CreateAdRequestSchema,
    CreateAdsByInventoryReferenceRequest: CreateAdsByInventoryReferenceRequestSchema,
    CreateAdsByInventoryReferenceResponse: CreateAdsByInventoryReferenceResponseSchema,
    CreateCampaignRequest: CreateCampaignRequestSchema,
    CreateKeywordRequest: CreateKeywordRequestSchema,
    DeleteAdRequest: DeleteAdRequestSchema,
    DeleteAdResponse: DeleteAdResponseSchema,
    DeleteAdsByInventoryReferenceRequest: DeleteAdsByInventoryReferenceRequestSchema,
    DeleteAdsByInventoryReferenceResponse: DeleteAdsByInventoryReferenceResponseSchema,
    DynamicAdRatePreference: DynamicAdRatePreferenceSchema,
    Error: ErrorSchema,
    ErrorParameter: ErrorParameterSchema,
    FundingStrategy: FundingStrategySchema,
    ItemBasis: ItemBasisSchema,
    Keyword: KeywordSchema,
    KeywordPagedCollectionResponse: KeywordPagedCollectionResponseSchema,
    KeywordRequest: KeywordRequestSchema,
    KeywordResponse: KeywordResponseSchema,
    ProposedBid: ProposedBidSchema,
    SelectionRule: SelectionRuleSchema,
    SuggestedBids: SuggestedBidsSchema,
    SuggestedKeywords: SuggestedKeywordsSchema,
    TargetedAdsPagedCollection: TargetedAdsPagedCollectionSchema,
    TargetedBidRequest: TargetedBidRequestSchema,
    TargetedBidsPagedCollection: TargetedBidsPagedCollectionSchema,
    TargetedKeywordRequest: TargetedKeywordRequestSchema,
    TargetedKeywordsPagedCollection: TargetedKeywordsPagedCollectionSchema,
    TargetingItems: TargetingItemsSchema,
    UpdateAdGroupRequest: UpdateAdGroupRequestSchema,
    UpdateAdStatusByListingIdRequest: UpdateAdStatusByListingIdRequestSchema,
    UpdateAdStatusRequest: UpdateAdStatusRequestSchema,
    UpdateAdrateStrategyRequest: UpdateAdrateStrategyRequestSchema,
    UpdateAdsByInventoryReferenceResponse: UpdateAdsByInventoryReferenceResponseSchema,
    UpdateBidPercentageRequest: UpdateBidPercentageRequestSchema,
    UpdateCampaignBudgetRequest: UpdateCampaignBudgetRequestSchema,
    UpdateCampaignIdentificationRequest: UpdateCampaignIdentificationRequestSchema,
    UpdateKeywordByKeywordIdRequest: UpdateKeywordByKeywordIdRequestSchema,
    UpdateKeywordRequest: UpdateKeywordRequestSchema,
    UpdateKeywordResponse: UpdateKeywordResponseSchema,
  })
  .get('/ad_campaign', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdCampaignModel.getCampaignsQuery,
    response: {
      200: 'CampaignPagedCollectionResponse',
      400: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['campaign'],
      description:
        "This method retrieves the details for all of the seller's defined campaigns. Request parameters can be used to retrieve a specific campaign, such as the campaign's name, the start and end date, the status, and the funding model (Cost Per Sale (CPS) or Cost Per Click (CPC). <p>You can filter the result set by a campaign name, end date range, start date range, or campaign status. You can also paginate the records returned from the result set using the <b>limit</b> query parameter, and control which records to return using the  <b>offset</b> parameter.</p>",
      operationId: 'getCampaigns',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
    },
  })
  .post('/ad_campaign', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateCampaignRequest',
    response: {
      201: AdCampaignModel.createCampaignResponse201,
      400: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['campaign'],
      description:
        'This method creates a Promoted Listings ad campaign. <p>A Promoted Listings <i>campaign</i> is the structure into which you place the ads or ad group for the listings you want to promote.</p>  <p>Identify the items you want to place into a campaign either by "key" or by "rule" as follows:</p> <ul><li><b>Rules-based campaigns</b> &ndash; A rules-based campaign adds items to the campaign according to the <i>criteria</i> you specify in your call to <b>createCampaign</b>. You can set the <b>autoSelectFutureInventory</b> request field to <code>true</code> so that after your campaign launches, eBay will regularly assess your new, revised, or newly-eligible listings to determine whether any should be added or removed from your campaign according to the rules you set. If there are, eBay will add or remove them automatically on a daily basis.</li> <li><b>Key-based campaigns</b> &ndash; Add items to an existing campaign using either listing ID values or Inventory Reference values: <ul><li>Add <b>listingId</b> values to an existing campaign by calling either <b>createAdByListingID</b> or <b>bulkCreateAdsByListingId</b>.</li>  <li>Add <b>inventoryReference</b> values to an existing campaign by calling either <b>createAdByInventoryReference</b> or <b>bulkCreateAdsByInventoryReference</b>.</li><li>Add an <b>ad group</b> to an existing campaign by calling <b>createAdGroup</b>.</li></ul><p class="tablenote"><b>Note:</b> No matter how you add items to a Promoted Listings campaign, each campaign can contain ads for a maximum of 50,000 items. <br><br>If a rules-based campaign identifies more than 50,000 items, ads are created for only the first 50,000 items identified by the specified criteria, and ads are not created for the remaining items.</p>  <p><b>Creating a campaign</b></p> <p>To create a basic campaign, supply:</p>  <ul><li>The user-defined campaign name</li> <li>The start date (and optionally the end date) of the campaign</li> <li>The eBay marketplace on which the campaign is hosted</li> <li>Details on the campaign funding model</li></ul>  <p>The campaign funding model specifies how the Promoted Listings fee is calculated. Currently, the supported funding models are <code>COST_PER_SALE</code> and <code>COST_PER_CLICK</code>. For complete information on how the fee is calculated and when it applies, see <a href="/api-docs/sell/static/marketing/pl-overview.html#pl-fees">Promoted Listings fees</a>.</p>   <p>If you populate the <b>campaignCriterion</b> object in your <b>createCampaign</b> request, campaign "ads" are created by "rule" for the listings that meet the criteria you specify, and these ads are associated with the newly created campaign.</p>  <p>For details on creating Promoted Listings campaigns and how to select the items to be included in your campaigns, see <a href="/api-docs/sell/static/marketing/pl-create-campaign.html">Promoted Listings campaign creation</a>.</p>  <p>For recommendations on which listings are prime for a Promoted Listings ad campaign and to get guidance on how to set the <b>bidPercentage</b> field, see <a href="/api-docs/sell/static/marketing/pl-reco-api.html">Using the Recommendation API to help configure campaigns</a>.</p>  <p class="tablenote"><b>Tip:</b> See <a href="/api-docs/sell/marketing/static/overview.html#PL-requirements">Promoted Listings requirements and restrictions</a> for the details on the marketplaces that support Promoted Listings via the API. See <a href="/api-docs/sell/static/marketing/pl-restrictions">Promoted Listings restrictions</a> for details about campaign limitations and restrictions.</p>',
      operationId: 'createCampaign',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .get('/ad_campaign/find_campaign_by_ad_reference', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdCampaignModel.findCampaignByAdReferenceQuery,
    response: { 200: 'Campaigns', 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['campaign'],
      description:
        'This method retrieves the campaigns containing the listing that is specified using either a listing ID, or an inventory reference ID and inventory reference type pair. The request accepts either a <b>listing_id</b>, <i>or</i> an <b>inventory_reference_id</b> and <b>inventory_reference_type</b> pair, as used in the Inventory API.<br /><br />eBay <i>listing IDs</i> are generated by either the <a href="/Devzone/XML/docs/Reference/eBay/index.html" title="Trading API Reference">Trading API</a> or the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a> when you create a listing.<br /><br />An <i>inventory reference ID</i> can be either a seller-defined <b>SKU</b> or <b>inventoryItemGroupKey</b>, as specified in the Inventory API.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
      operationId: 'findCampaignByAdReference',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
    },
  })
  .get('/ad_campaign/get_campaign_by_name', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdCampaignModel.getCampaignByNameQuery,
    response: { 200: 'Campaign', 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['campaign'],
      description:
        'This method retrieves the details of a single campaign, as specified with the <b>campaign_name</b> query parameter. Note that the campaign name you specify must be an exact, case-sensitive match of the name of the campaign you want to retrieve.</p><p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a list of the seller\'s campaign names.</p>',
      operationId: 'getCampaignByName',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
    },
  })
  .get('/ad_campaign/:campaign_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.getCampaignParams,
    response: { 200: 'Campaign', 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['campaign'],
      description:
        'This method retrieves the details of a single campaign, as specified with the <b>campaign_id</b> query parameter.  <p>This method returns all the details of a campaign (including the campaign\'s the selection rules), except the for the listing IDs or inventory reference IDs included in the campaign. These IDs are returned by <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a>.</p>  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a list of the seller\'s campaign IDs.</p>',
      operationId: 'getCampaign',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
    },
  })
  .delete('/ad_campaign/:campaign_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.deleteCampaignParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['campaign'],
      description:
        'This method deletes the campaign specified by the <code>campaign_id</code> query parameter.<br /><br /><span class="tablenote"><b>Note: </b> You can only delete campaigns that have ended.</span><br /><br />Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve the <b>campaign_id</b> and the campaign status (<code>RUNNING</code>, <code>PAUSED</code>, <code>ENDED</code>, and so on) for all the seller\'s campaigns.',
      operationId: 'deleteCampaign',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .get('/ad_campaign/:campaign_id/ad', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.getAdsParams,
    query: AdCampaignModel.getAdsQuery,
    response: {
      200: 'AdPagedCollectionResponse',
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ad'],
      description:
        'This method retrieves Promoted Listings ads that are associated with listings created with either the <a href="/Devzone/XML/docs/Reference/eBay/index.html" title="Trading API Reference">Trading API</a> or the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>. <p>The method retrieves ads related to the specified campaign. Specify the Promoted Listings campaign to target with the <b>campaign_id</b> path parameter.</p>  <p>Because of the large number of possible results, you can use query parameters to paginate the result set by specifying a <b>limit</b>, which dictates how many ads to return on each page of the response. You can also specify how many ads to skip in the result set before returning the first result using the <b>offset</b> path parameter.</p>  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve the current campaign IDs for the seller.</p>',
      operationId: 'getAds',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
    },
  })
  .post('/ad_campaign/:campaign_id/ad', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.createAdByListingIdParams,
    body: 'CreateAdRequest',
    response: {
      201: AdCampaignModel.createAdByListingIdResponse201,
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ad'],
      description:
        'This method adds a listing to an existing Promoted Listings campaign using a <b>listingId</b> value generated by the <a href="/Devzone/XML/docs/Reference/eBay/index.html" title="Trading API Reference">Trading API</a> or <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>, or using a value generated by an ad group ID. <p>For Promoted Listings Standard (PLS) campaigns using the Cost Per Sale (CPS) funding model, an ad may be directly created for the listing.</p><p>For the listing ID specified in the request, this method:</p>  <ul><li>Creates an ad for the listing.</li> <li>Sets the bid percentage (also known as the <i>ad rate</i>) for the ad.</li> <li>Associates the ad with the specified campaign.</li></ul>  <p>To create an ad for a listing, specify its <b>listingId</b>, plus the <b>bidPercentage</b> for the ad in the payload of the request. Specify the campaign to associate the ad with using the <b>campaign_id</b> path parameter. Listing IDs are generated by eBay when a seller creates listings with the Trading API.</p><p>For Promoted Listings Advanced (PLA) campaigns using the Cost Per Click (CPC) funding model, an ad group must be created first. If no ad group has been created for the campaign, an ad cannot be created.</p><p>For the ad group specified in the request, this method associates the ad with the specified ad group.</p><p>To create an ad for an ad group, specify the name of the ad group in the payload of the request. Specify the campaign to associate the ads with using the <b>campaign_id</b> path parameter. Ad groups are generated using the <a href="/api-docs/sell/marketing/resources/adgroup/methods/createAdGroup">createAdGroup</a> method.</p> <p>You can specify one or more ad groups per campaign.</p><p>Use <a href="/api-docs/sell/marketing/resources/campaign/methods/createCampaign">createCampaign</a> to create a new campaign and use <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to get a list of existing campaigns.</p><p>This call has no response payload. If the ad is successfully created, a <code>201 Created</code> HTTP status code and the <a href="/api-docs/sell/marketing/resources/ad/methods/getAd">getAd</a> URI of the ad are returned in the location header.</p>',
      operationId: 'createAdByListingId',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .get('/ad_campaign/:campaign_id/ad/:ad_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.getAdParams,
    response: { 200: 'Ad', 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['ad'],
      description:
        'This method retrieves the specified ad from the specified campaign.  <p>In the request, supply the <b>campaign_id</b> and <b>ad_id</b> as path parameters.</p> <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a list of the seller\'s current campaign IDs and call <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a> to retrieve their current ad IDs.</p>',
      operationId: 'getAd',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
    },
  })
  .delete('/ad_campaign/:campaign_id/ad/:ad_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.deleteAdParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['ad'],
      description:
        'This method removes the specified ad from the specified campaign.<br /><br />Pass the ID of the ad to delete with the ID of the campaign associated with the ad as path parameters to the call.<br /><br />Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to get the current list of the seller\'s campaign IDs.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span><br /><br />When using the CPC funding model, use the <b>bulkUpdateAdsStatusByListingId</b> method to change the status of ads to ARCHIVED.',
      operationId: 'deleteAd',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .post('/ad_campaign/:campaign_id/ad/:ad_id/update_bid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.updateBidParams,
    body: 'UpdateBidPercentageRequest',
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['ad'],
      description:
        'This method updates the bid percentage (also known as the "ad rate") for the specified ad in the specified campaign. <p>In the request, supply the <b>campaign_id</b> and <b>ad_id</b> as path parameters, and supply the new <b>bidPercentage</b> value in the payload of the call.</p>  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a seller\'s current campaign IDs and call <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a> to get their ad IDs.</p><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
      operationId: 'updateBid',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .get('/ad_campaign/:campaign_id/ad_group', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.getAdGroupsParams,
    query: AdCampaignModel.getAdGroupsQuery,
    response: {
      200: 'AdGroupPagedCollectionResponse',
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ad_group'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method retrieves ad groups for the specified campaigns.<br /><br />Each campaign can only have <b>one</b> ad group.<br /><br />In the request, supply the <b>campaign_ids</b> as path parameters.<br /><br />Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a list of the current campaign IDs for a seller.',
      operationId: 'getAdGroups',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
    },
  })
  .post('/ad_campaign/:campaign_id/ad_group', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.createAdGroupParams,
    body: 'CreateAdGroupRequest',
    response: {
      201: AdCampaignModel.createAdGroupResponse201,
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ad_group'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method adds an ad group to an existing PLA campaign that uses the Cost Per Click (CPC) funding model.<br /><br />To create an ad group for a campaign, specify the <b>defaultBid</b> for the ad group in the payload of the request. Then specify the campaign to which the ad group should be associated using the <b>campaign_id</b> path parameter.<br /><br />Each campaign can have one or more associated ad groups.',
      operationId: 'createAdGroup',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .get('/ad_campaign/:campaign_id/ad_group/:ad_group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.getAdGroupParams,
    response: { 200: 'AdGroup', 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['ad_group'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method retrieves the details of a specified ad group, such as the ad group’s default bid and status.<br /><br />In the request, specify the <b>campaign_id</b> and <b>ad_group_id</b> as path parameters.<br /><br />Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a list of the current campaign IDs for a seller and call <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> for the ad group ID of the ad group you wish to retrieve.',
      operationId: 'getAdGroup',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
    },
  })
  .put('/ad_campaign/:campaign_id/ad_group/:ad_group_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.updateAdGroupParams,
    body: 'UpdateAdGroupRequest',
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['ad_group'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method updates the ad group associated with a campaign.<br /><br />With this method, you can modify the <b>default bid</b> for the ad group, change the state of the ad group, or change the name of the ad group. Pass the <b>ad_group_id</b> you want to update as a URI parameter, and configure the <b>adGroupStatus</b> and <b>defaultBid</b> in the request payload.<br /><br />Call <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroup">getAdGroup</a> to retrieve the current default bid and status of the ad group that you would like to update.',
      operationId: 'updateAdGroup',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .post('/ad_campaign/:campaign_id/ad_group/:ad_group_id/suggest_bids', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.suggestBidsParams,
    body: 'TargetedBidRequest',
    response: {
      200: 'TargetedBidsPagedCollection',
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ad_group'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method allows sellers to retrieve the suggested bids for input keywords and match type.',
      operationId: 'suggestBids',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .post(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id/suggest_keywords',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdCampaignModel.suggestKeywordsParams,
      body: 'TargetedKeywordRequest',
      response: {
        200: 'TargetedKeywordsPagedCollection',
        400: t.Void(),
        404: t.Void(),
        409: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['ad_group'],
        description:
          '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method allows sellers to retrieve a list of keyword ideas to be targeted for Promoted Listings campaigns.',
        operationId: 'suggestKeywords',
        security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      },
    },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_create_ads_by_inventory_reference',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdCampaignModel.bulkCreateAdsByInventoryReferenceParams,
      body: 'BulkCreateAdsByInventoryReferenceRequest',
      response: {
        200: 'BulkCreateAdsByInventoryReferenceResponse',
        207: t.Void(),
        400: t.Void(),
        404: t.Void(),
        409: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['ad'],
        description:
          'This method adds multiple listings that are managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a> to an existing Promoted Listings campaign.<br /><br />For Promoted Listings Standard (PLS) campaigns using the Cost Per Sale (CPS) model, bulk ads may be directly created for the listing.<br /><br />For each listing specified in the request, this method:<br /><ul><li>Creates an ad for the listing.</li> <li>Sets the bid percentage (also known as the <i>ad rate</i>) for the ads created.</li> <li>Associates the ads created with the specified campaign.</li></ul><br />To create ads for a listing, specify their <b>inventoryReferenceId</b> and <b>inventoryReferenceType</b>, plus the <b>bidPercentage</b> for the ad in the payload of the request. Specify the campaign to which you want to associate the ads using the <b>campaign_id</b> path parameter.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span><br /><br />Use <a href="/api-docs/sell/marketing/resources/campaign/methods/createCampaign">createCampaign</a> to create a new campaign and use <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to get a list of existing campaigns.',
        operationId: 'bulkCreateAdsByInventoryReference',
        security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      },
    },
  )
  .post('/ad_campaign/:campaign_id/bulk_create_ads_by_listing_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.bulkCreateAdsByListingIdParams,
    body: 'BulkCreateAdRequest',
    response: {
      200: 'BulkAdResponse',
      207: t.Void(),
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ad'],
      description:
        'This method adds multiple listings to an existing Promoted Listings campaign using <b>listingId</b> values generated by the <a href="/Devzone/XML/docs/Reference/eBay/index.html" title="Trading API Reference">Trading API</a> or <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>, or using values generated by an ad group ID.<p>For Promoted Listings Standard (PLS) campaigns using the Cost Per Sale (CPS) funding model, bulk ads may be directly created for the listing.</p><p>For each listing ID specified in the request, this method:</p>  <ul><li>Creates an ad for the listing.</li> <li>Sets the bid percentage (also known as the <i>ad rate</i>) for the ad.</li> <li>Associates the ad with the specified campaign.</li></ul><p>To create an ad for a listing, specify its <b>listingId</b>, plus the <b>bidPercentage</b> for the ad in the payload of the request. Specify the campaign to associate the ads with using the <b>campaign_id</b> path parameter. Listing IDs are generated by eBay when a seller creates listings with the Trading API.</p><p>You can specify a maximum of <b>500 listings per call</b> and each campaign can have ads for a maximum of 50,000 items. Be aware when using this call that each variation in a multiple-variation listing creates an individual ad.</p><p>For Promoted Listings Advanced (PLA) campaigns using the Cost Per Click (CPC) funding model, an ad group must be created first. If no ad group has been created for the campaign, ads cannot be created.</p><p>For the ad group specified in the request, this method associates the ad with the specified ad group.</p><p>To create an ad for an ad group, specify the name of the ad group plus the <b>defaultBid</b> for the ad in the payload of the request. Specify the campaign to associate the ads with using the <b>campaign_id</b> path parameter. Ad groups are generated using the <a href="/api-docs/sell/marketing/resources/adgroup/methods/createAdGroup">createAdGroup</a>  method.</p> <p>You can specify one or more ad groups per campaign.</p><p>Use <a href="/api-docs/sell/marketing/resources/campaign/methods/createCampaign">createCampaign</a> to create a new campaign and use <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to get a list of existing campaigns.</p>',
      operationId: 'bulkCreateAdsByListingId',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .post('/ad_campaign/:campaign_id/bulk_create_keyword', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.bulkCreateKeywordParams,
    body: 'BulkCreateKeywordRequest',
    response: {
      200: 'BulkCreateKeywordResponse',
      207: t.Void(),
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['keyword'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method adds keywords, in bulk, to an existing PLA ad group in a campaign that uses the Cost Per Click (CPC) funding model.<br /><br />This method also sets the CPC rate for each keyword.<br /><br />In the request, supply the <b>campaign_id</b> as a path parameter.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a specified seller.',
      operationId: 'bulkCreateKeyword',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .post(
    '/ad_campaign/:campaign_id/bulk_delete_ads_by_inventory_reference',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdCampaignModel.bulkDeleteAdsByInventoryReferenceParams,
      body: 'BulkDeleteAdsByInventoryReferenceRequest',
      response: {
        200: 'BulkDeleteAdsByInventoryReferenceResponse',
        207: t.Void(),
        400: t.Void(),
        404: t.Void(),
        409: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['ad'],
        description:
          'This method works with listings created with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>.<br /><br />The method deletes a set of ads, as specified by a list of inventory reference IDs, from the specified campaign. <i>Inventory reference IDs</i> are seller-defined IDs that are used with the Inventory API</a>.<br /><br />Pass the <b>campaign_id</b> as a path parameter and populate the payload with a list of <b>inventoryReferenceId</b> and <b>inventoryReferenceType</b> pairs that you want to delete.<br /><br />Get the campaign IDs for a seller by calling <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> and call <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a> to get a list of the seller\'s inventory reference IDs.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
        operationId: 'bulkDeleteAdsByInventoryReference',
        security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      },
    },
  )
  .post('/ad_campaign/:campaign_id/bulk_delete_ads_by_listing_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.bulkDeleteAdsByListingIdParams,
    body: 'BulkDeleteAdRequest',
    response: {
      200: 'BulkDeleteAdResponse',
      207: t.Void(),
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ad'],
      description:
        'This method works with listing IDs created with either the <a href="/Devzone/XML/docs/Reference/eBay/index.html" title="Trading API Reference">Trading API</a> or the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>.<br /><br />The method deletes a set of ads, as specified by a list of <b>listingID</b> values from a Promoted Listings campaign. A listing ID value is generated by eBay when a seller creates a listing with either the Trading API and Inventory API.<br /><br />Pass the <b>campaign_id</b> as a path parameter and populate the payload with the set of listing IDs that you want to delete.<br /><br />Get the campaign IDs for a seller by calling <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> and call <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a> to get a list of the seller\'s inventory reference IDs.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span><br /><br />When using the CPC funding model, use the <a href="/api-docs/sell/marketing/resources/ad/methods/bulkUpdateAdsStatusByListingId">bulkUpdateAdsStatusByListingId</a> method to change the status of ads to ARCHIVED.',
      operationId: 'bulkDeleteAdsByListingId',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_bid_by_inventory_reference',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdCampaignModel.bulkUpdateAdsBidByInventoryReferenceParams,
      body: 'BulkCreateAdsByInventoryReferenceRequest',
      response: {
        200: 'BulkUpdateAdsByInventoryReferenceResponse',
        207: t.Void(),
        400: t.Void(),
        404: t.Void(),
        409: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['ad'],
        description:
          'This method works with listings created with either the <a href="/Devzone/XML/docs/Reference/eBay/index.html" title="Trading API Reference">Trading API</a> or the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>.  <p>The method updates the <b>bidPercentage</b> values for a set of ads associated with the specified campaign.</p>  <p>Specify the <b>campaign_id</b> as a path parameter and supply a set of listing IDs with their associated updated <b>bidPercentage</b> values in the request body. An eBay listing ID is generated when a listing is created with the Trading API.</p>  <p>Get the campaign IDs for a seller by calling <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> and call <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a> to get a list of the seller\'s inventory reference IDs.</p><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
        operationId: 'bulkUpdateAdsBidByInventoryReference',
        security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      },
    },
  )
  .post('/ad_campaign/:campaign_id/bulk_update_ads_bid_by_listing_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.bulkUpdateAdsBidByListingIdParams,
    body: 'BulkCreateAdRequest',
    response: {
      200: 'BulkAdUpdateResponse',
      207: t.Void(),
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ad'],
      description:
        'This method works with listings created with either the <a href="/Devzone/XML/docs/Reference/eBay/index.html" title="Trading API Reference">Trading API</a> or the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>.  <p>The method updates the <b>bidPercentage</b> values for a set of ads associated with the specified campaign.</p>  <p>Specify the <b>campaign_id</b> as a path parameter and supply a set of listing IDs with their associated updated <b>bidPercentage</b> values in the request body. An eBay listing ID is generated when a listing is created with the Trading API.</p>  <p>Get the campaign IDs for a seller by calling <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> and call <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a> to get a list of the seller\'s inventory reference IDs.</p><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
      operationId: 'bulkUpdateAdsBidByListingId',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .post('/ad_campaign/:campaign_id/bulk_update_ads_status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.bulkUpdateAdsStatusParams,
    body: 'BulkUpdateAdStatusRequest',
    response: {
      200: 'BulkAdUpdateStatusResponse',
      207: t.Void(),
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ad'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method works with listings created with either the <a href= "/Devzone/XML/docs/Reference/eBay/index.html">Trading API</a> or the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a>.<br /><br />This method updates the status of ads in bulk.<br /><br />Specify the <b>campaign_id</b> you want to update as a URI parameter, and configure the <b>adGroupStatus</b> in the request payload.',
      operationId: 'bulkUpdateAdsStatus',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_status_by_listing_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdCampaignModel.bulkUpdateAdsStatusByListingIdParams,
      body: 'BulkUpdateAdStatusByListingIdRequest',
      response: {
        200: 'BulkAdUpdateStatusByListingIdResponse',
        207: t.Void(),
        400: t.Void(),
        404: t.Void(),
        409: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['ad'],
        description:
          '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method works with listings created with either the <a href="/Devzone/XML/docs/Reference/eBay/index.html">Trading API</a> or the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a>.<br /><br />The method updates the status of ads in bulk, based on listing ID values.<br /><br />Specify the <b>campaign_id</b> as a path parameter and supply a set of listing IDs with their updated <b>adStatus</b> values in the request body. An eBay listing ID is generated when a listing is created with the Trading API.<br /><br />Get the campaign IDs for a seller by calling <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> and call <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a> to retrieve a list of seller inventory reference IDs.',
        operationId: 'bulkUpdateAdsStatusByListingId',
        security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      },
    },
  )
  .post('/ad_campaign/:campaign_id/bulk_update_keyword', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.bulkUpdateKeywordParams,
    body: 'BulkUpdateKeywordRequest',
    response: {
      200: 'BulkUpdateKeywordResponse',
      207: t.Void(),
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['keyword'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method updates the bids and statuses of keywords, in bulk, for an existing PLA campaign.<br /><br />In the request, supply the <b>campaign_id</b> as a path parameter.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a specified seller.',
      operationId: 'bulkUpdateKeyword',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .post('/ad_campaign/:campaign_id/clone', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.cloneCampaignParams,
    body: 'CloneCampaignRequest',
    response: {
      201: AdCampaignModel.cloneCampaignResponse201,
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['campaign'],
      description:
        'This method clones (makes a copy of) the specified campaign\'s <b>campaign criterion</b>. The <b>campaign criterion</b> is a container for the fields that define the criteria for a rule-based campaign.<p>To clone a campaign, supply the <b>campaign_id</b> as a path parameter in your call. There is no request payload.</p>  <p>The ID of the newly-cloned campaign is returned in the <b>Location</b> response header.</p><p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a seller\'s current campaign IDs.</p>  <p><b>Requirement: </b>In order to clone a campaign, the <b>campaignStatus</b> must be <code>ENDED</code> and the campaign must define a set of selection rules (it must be a rules-based campaign).</p><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
      operationId: 'cloneCampaign',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .post('/ad_campaign/:campaign_id/create_ads_by_inventory_reference', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.createAdsByInventoryReferenceParams,
    body: 'CreateAdsByInventoryReferenceRequest',
    response: { 201: 'AdReferences', 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['ad'],
      description:
        'This method adds a listing that is managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a> to an existing Promoted Listings campaign.<br /><br />For Promoted Listings Standard (PLS) campaigns using the Cost Per Sale (CPS) funding model, an ad may be directly created for the listing.<br /><br />For each listing specified in the request, this method:<br /><ul><li>Creates an ad for the listing.</li> <li>Sets the bid percentage (also known as the <i>ad rate</i>) for the ads created.</li> <li>Associates the created ad with the specified campaign.</li></ul><br />To create an ad for a listing, specify its <b>inventoryReferenceId</b> and <b>inventoryReferenceType</b>, plus the <b>bidPercentage</b> for the ad in the payload of the request. Specify the campaign to associate the ad with using the <b>campaign_id</b> path parameter.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span><br /><br />Use <a href="/api-docs/sell/marketing/resources/campaign/methods/createCampaign">createCampaign</a> to create a new campaign and use <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to get a list of existing campaigns.',
      operationId: 'createAdsByInventoryReference',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .post('/ad_campaign/:campaign_id/delete_ads_by_inventory_reference', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.deleteAdsByInventoryReferenceParams,
    body: 'DeleteAdsByInventoryReferenceRequest',
    response: { 200: 'AdIds', 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['ad'],
      description:
        'This method works with listings that are managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>.  <p>The method deletes ads using a list of seller-defined inventory reference IDs, used with the Inventory API, that are associated with the specified campaign ID.</p> <p>Specify the campaign ID (as a path parameter) and a list of <b>inventoryReferenceId</b> and <b>inventoryReferenceType</b> pairs to be deleted.</p>  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to get a list of the seller\'s current campaign IDs.</p><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span><br /><br />When using the CPC funding model, use the bulkUpdateAdsStatusByInventoryReference method to change the status of ads to ARCHIVED.',
      operationId: 'deleteAdsByInventoryReference',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .post('/ad_campaign/:campaign_id/end', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.endCampaignParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['campaign'],
      description:
        'This method ends an active (<code>RUNNING</code>) or paused campaign. Specify the campaign you want to end by supplying its campaign ID in a query parameter.  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve the <b>campaign_id</b> and the campaign status (<code>RUNNING</code>, <code>PAUSED</code>, <code>ENDED</code>, and so on) for all the seller\'s campaigns.</p>',
      operationId: 'endCampaign',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .get('/ad_campaign/:campaign_id/get_ads_by_inventory_reference', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.getAdsByInventoryReferenceParams,
    query: AdCampaignModel.getAdsByInventoryReferenceQuery,
    response: { 200: 'Ads', 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['ad'],
      description:
        'This method retrieves Promoted Listings ads associated with listings that are managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a> from the specified campaign.<br /><br />Supply the <b>campaign_id</b> as a path parameter and use query parameters to specify the <b>inventory_reference_id</b> and <b>inventory_reference_type</b> pairs.<br /><br />In the Inventory API, an <i>inventory reference ID</i> is either a seller-defined <b>SKU</b> value or an <b>inventoryItemGroupKey</b> (a seller-defined ID for an inventory item group, which is an entity that\'s used in the Inventory API to create a multiple-variation listing). To indicate a listing managed by the Inventory API, you must always specify both an <b>inventory_reference_id</b> and the associated <b>inventory_reference_type</b>.<br /><br />Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve all of the seller\'s the current campaign IDs.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the Cost Per Sale (CPS) funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
      operationId: 'getAdsByInventoryReference',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
    },
  })
  .get('/ad_campaign/:campaign_id/keyword', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.getKeywordsParams,
    query: AdCampaignModel.getKeywordsQuery,
    response: {
      200: 'KeywordPagedCollectionResponse',
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['keyword'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method can be used to retrieve all of the keywords for ad groups in PLA campaigns that use the Cost Per Click (CPC) funding model.<br /><br />In the request, specify the <b>campaign_id</b> as a path parameter. If one or more <b>ad_group_ids</b> are passed in the request body, the keywords for those ad groups will be returned. If <b>ad_group_ids</b> are not passed in the response body, the call will return all the keywords in the campaign.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a seller.',
      operationId: 'getKeywords',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
    },
  })
  .post('/ad_campaign/:campaign_id/keyword', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.createKeywordParams,
    body: 'CreateKeywordRequest',
    response: {
      201: AdCampaignModel.createKeywordResponse201,
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['keyword'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method creates keywords using a specified campaign ID for an existing PLA campaign.<br /><br />In the request, supply the <b>campaign_id</b> as a path parameter.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/suggestKeywords">suggestKeywords</a> method to retrieve a list of keyword ideas to be targeted for PLA campaigns, and call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a seller.',
      operationId: 'createKeyword',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .get('/ad_campaign/:campaign_id/keyword/:keyword_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.getKeywordParams,
    response: { 200: 'Keyword', 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['keyword'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method retrieves details on a specific keyword from an ad group within a PLA campaign that uses the Cost Per Click (CPC) funding model.<br /><br />In the request, specify the <b>campaign_id</b> and <b>keyword_id</b> as path parameters.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a seller and call the <a href="/api-docs/sell/marketing/resources/keyword/methods/getKeywords">getKeywords</a> method to retrieve their keyword IDs.',
      operationId: 'getKeyword',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
    },
  })
  .put('/ad_campaign/:campaign_id/keyword/:keyword_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.updateKeywordParams,
    body: 'UpdateKeywordRequest',
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['keyword'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method updates keywords using a campaign ID and keyword ID for an existing PLA campaign.<br /><br />In the request, specify the <b>campaign_id</b> and <b>keyword_id</b> as path parameters.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a seller and call the <a href="/api-docs/sell/marketing/resources/keyword/methods/getKeywords">getKeywords</a> method to retrieve their keyword IDs.',
      operationId: 'updateKeyword',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .post('/ad_campaign/:campaign_id/pause', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.pauseCampaignParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['campaign'],
      description:
        'This method pauses an active (RUNNING) campaign.  <p>You can restart the campaign by calling <a href="/api-docs/sell/marketing/resources/campaign/methods/resumeCampaign">resumeCampaign</a>, as long as the campaign\'s end date is in the future.</p>  <p><b>Note: </b> The listings associated with a paused campaign cannot be added into another campaign.</p>  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve the <b>campaign_id</b> and the campaign status (<code>RUNNING</code>, <code>PAUSED</code>, <code>ENDED</code>, and so on) for all the seller\'s campaigns.</p>',
      operationId: 'pauseCampaign',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .post('/ad_campaign/:campaign_id/resume', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.resumeCampaignParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['campaign'],
      description:
        'This method resumes a paused campaign, as long as its end date is in the future. Supply the <b>campaign_id</b> for the campaign you want to restart as a query parameter in the request.  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve the <b>campaign_id</b> and the campaign status (<code>RUNNING</code>, <code>PAUSED</code>, <code>ENDED</code>, and so on) for all the seller\'s campaigns.</p>',
      operationId: 'resumeCampaign',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .get('/ad_campaign/:campaign_id/suggest_items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.suggestItemsParams,
    query: AdCampaignModel.suggestItemsQuery,
    response: {
      200: 'TargetedAdsPagedCollection',
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['campaign'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method allows sellers to obtain ideas for listings, which can be targeted for Promoted Listings campaigns.',
      operationId: 'suggestItems',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .post('/ad_campaign/:campaign_id/update_ad_rate_strategy', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.updateAdRateStrategyParams,
    body: 'UpdateAdrateStrategyRequest',
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['campaign'],
      description:
        'This method updates the ad rate strategy for an existing Promoted Listings Standard (PLS) rules-based ad campaign that uses the Cost Per Sale (CPS) funding model.<br /><br />Specify the <b>campaign_id</b> as a path parameter. You can retrieve the campaign IDs for a seller by calling the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method.<br /><br /><span class="tablenote"><b>Note:</b> This method only applies to the CPS funding model; it does not apply to the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
      operationId: 'updateAdRateStrategy',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .post('/ad_campaign/:campaign_id/update_campaign_budget', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.updateCampaignBudgetParams,
    body: 'UpdateCampaignBudgetRequest',
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['campaign'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method updates the daily budget for a PLA campaign that uses the Cost Per Click (CPC) funding model.<br /><br />A click occurs when an eBay user finds and clicks on the seller’s listing (within the search results) after using a keyword that the seller has created for the campaign. For each ad in an ad group in the campaign, each click triggers a cost, which gets subtracted from the campaign’s daily budget. If the cost of the clicks exceeds the daily budget, the Promoted Listings campaign will be paused until the next day.<br /><br />Specify the <b>campaign_id</b> as a path parameter. You can retrieve the campaign IDs for a seller by calling the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method.',
      operationId: 'updateCampaignBudget',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .post('/ad_campaign/:campaign_id/update_campaign_identification', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdCampaignModel.updateCampaignIdentificationParams,
    body: 'UpdateCampaignIdentificationRequest',
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['campaign'],
      description:
        'This method can be used to change the name of a campaign, as well as modify the start or end dates. <p>Specify the <b>campaign_id</b> you want to update as a URI parameter, and configure the <b>campaignName</b> and <b>startDate</b> in the request payload.  <p>If you want to change only the end date of the campaign, specify the current campaign name, set <b>endDate</b> as desired, and set <b>startDate</b> to the actual start date of the campaign. This applies if the campaign status is <code>RUNNING</code> or <code>PAUSED</code>. You can retrieve the <b>startDate</b> using the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaign#response.startDate">getCampaign</a> method.</p> <p>Note that if you do not set a new end date in this call, any current <b>endDate</b> value will be set to <code>null</code>. To preserve the currently-set end date, you must specify the value again in your request.</p>  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve a seller\'s campaign details, including the campaign ID, campaign name, and the start and end dates of the campaign.',
      operationId: 'updateCampaignIdentification',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
