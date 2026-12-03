import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AspectSchema = type({
  'key?': type('string').describe(
    "The type of the aspect. For example, <code>MINIMUM_REQUIRED</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AspectKeyEnum'>eBay API documentation</a>",
  ),
  'value?': type('string').describe(
    "The value of the aspect. For example, if the aspect is a percentage, a value of '2.0' would equal 2%.",
  ),
}).describe('A type that contains the aspect fields.')

export type Aspect = typeof AspectSchema.infer

export const AlertDimensionSchema = type({
  'key?': type('string').describe(
    "The key field of the applied dimension. For example, the marketplace Id. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:DimensionKeyEnum'>eBay API documentation</a>",
  ),
  'value?': type('string').describe(
    "The value field of the applied dimension. For example, if the key is a <code>MARKETPLACE_ID</code>, the value would be from <a href='/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>MarketplaceIdEnum</a>.",
  ),
}).describe('A type that contains the dimension fields.')

export type AlertDimension = typeof AlertDimensionSchema.infer

export const AlertDetailsSchema = type({
  'aspect?': AspectSchema.describe(
    'The aspect information of the alert including keys and values.',
  ),
  'dimension?': AlertDimensionSchema.describe(
    'The dimension information of the alert including keys and values.',
  ),
}).describe('A type that contains the alert detail fields.')

export type AlertDetails = typeof AlertDetailsSchema.infer

export const AlertSchema = type({
  'alertType?': type('string').describe(
    "The type of alert message. For example, an invalid bid percentage. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AlertTypeEnum'>eBay API documentation</a>",
  ),
  'details?': type(AlertDetailsSchema)
    .array()
    .describe('A description of the alert including dimensions and aspects.'),
}).describe('A type that contains the alert message fields for the ad.')

export type Alert = typeof AlertSchema.infer

export const AdSchema = type({
  'adGroupId?': type('string').describe(
    'A unique eBay-assigned ID for an ad group in a campaign that uses the Cost Per Click (CPC) funding model. This ID is created after a successful <a href="/api-docs/sell/marketing/resources/adgroup/methods/createAdGroup">createAdGroup</a> call, and all ad groups must be associated with a CPC campaign.',
  ),
  'adId?': type('string').describe(
    'A unique eBay-assigned ID that is generated when the ad is created.',
  ),
  'adStatus?': type('string').describe(
    'The current status of the CPC ad.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul><span class="tablenote"><b>Note:</b> This type only applies to the Cost Per Click (CPC) funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdStatusEnum\'>eBay API documentation</a>',
  ),
  'alerts?': type(AlertSchema).array().describe('An array containing alert messages for the ad.'),
  'bidPercentage?': type('string').describe(
    'The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.  <br><br>The value specified here is also used to calculate the Promoted Listings fee. This percentage value is multiplied by the final sales price to determine the fee. <br><br>The Promoted Listings fee is determined at the time the transaction completes and the seller is assessed the fee only when an item sells through a Promoted Listings ad campaign. <br><br>The <b>bidPercentage</b> is a single precision value that is guided by the following rules: <ul><li>These values are <b>valid</b>:<br>&nbsp;&nbsp;&nbsp;<code>4.1</code>, &nbsp;&nbsp;&nbsp;<code>5.0</code>, &nbsp;&nbsp;&nbsp;<code>5.5</code>, ...</li>  <li>These values are <b>not valid</b>:<br /> &nbsp;&nbsp;&nbsp;<code>0.01</code>, &nbsp;&nbsp;&nbsp;<code>10.75</code>, &nbsp;&nbsp;&nbsp;<code>99.99</code>,<br /> &nbsp;&nbsp;&nbsp;and so on.</li></ul>This is default bid percentage for the campaigns using the Cost Per Sale (CPS) funding model, and this value will be overridden by any ads in the campaign that have their own set bid percentages.<br /><br />If a bid percentage is not provided for an ad, eBay uses the default bid percentage of the associated campaign.<br /><br /><span class="tablenote"><b>Note:</b>This field will always be returned for campaigns that use the Cost Per Sale (CPS) funding model. It will not be returned for campaigns that use the Cost Per Click (CPC) funding model.</span><br /><b>Minimum value:</b> 2.0 <br><b>Maximum value:</b> 100.0',
  ),
  'inventoryReferenceId?': type('string').describe(
    'An ID that identifies a single-item listing or multiple-variation listing that is managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>. <p>The <i>inventory reference ID</i> is a seller-defined value that can be either an <b>SKU</b> for a single-item listing or an <b>inventoryItemGroupKey</b> for a multiple-value listing.</p>  <p>An <i>inventoryItemGroupKey</i> is a value that the seller defines to indicate a listing that\'s the parent of an inventory item group (a multiple-variation listing, such as a listing for a shirt that\'s available in multiple sizes and colors).</p><p>This field is only returned if the ad is associated with a SKU or an inventory item group value.</p>',
  ),
  'inventoryReferenceType?': type('string').describe(
    "The enumeration value returned here indicates the type of listing the inventoryReferenceId references. The value returned here will be <code>INVENTORY_ITEM</code> for a single-variation listing, or <code>INVENTORY_ITEM_GROUP</code> for a multiple-variation listing. <p>This field is only returned if the ad is associated with a SKU or an inventory item group value.</p> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
  ),
  'listingId?': type('string').describe(
    'A unique eBay-assigned ID that is generated when a listing is created.',
  ),
}).describe('A type that defines the fields for an ad.')

export type Ad = typeof AdSchema.infer

export const AmountSchema = type({
  'currency?': type('string').describe(
    'The base currency applied to the <b>value</b> field to establish a monetary amount.  <br><br>The currency is represented as a 3-letter <a href="https://www.iso.org/iso-4217-currency-codes.html " title="https://www.iso.org " target="_blank">ISO 4217</a> currency code. For example, the code for the Canadian Dollar is <code>CAD</code>.  <br><br><b>Default:</b> The default currency of the eBay marketplace that hosts the listing. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/ba:CurrencyCodeEnum\'>eBay API documentation</a>',
  ),
  'value?': type('string').describe(
    'The monetary amount in the specified <b>currency</b>.  <br><br><i>Required in</i> the <b>amount</b> type.',
  ),
}).describe(
  'A complex type that describes the value of a monetary amount as represented by a global currency.',
)

export type Amount = typeof AmountSchema.infer

export const AdGroupSchema = type({
  'adGroupId?': type('string').describe(
    'A unique eBay-assigned ID for an ad group in a campaign that uses the Cost Per Click (CPC) funding model.',
  ),
  'adGroupStatus?': type('string').describe(
    "An enumeration value representing the current status of the ad group.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdGroupStatusEnum'>eBay API documentation</a>",
  ),
  'defaultBid?': AmountSchema.describe(
    'A bid amount that applies to all of the keywords in an ad group that do not have individual bids. For all keywords without individual bids, the default bid is the amount that the seller will pay per click for the listings in the ad group in the promoted listings campaign.<br><br><b>Valid Values</b>: 0.5, 0.75',
  ),
  'name?': type('string').describe('The seller-defined name of the ad group.'),
}).describe(
  'A container for the details of an existing ad group.<br /><br />An ad group can be added to a campaign that uses the Cost Per Click (CPC) funding model. A campaign may have multiple ad groups. All listings that are promoted in the campaign are included in the ad group.<br /><br /><span class="tablenote"><b>Note:</b> This type only applies to the CPC funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span>',
)

export type AdGroup = typeof AdGroupSchema.infer

export const AdGroupPagedCollectionResponseSchema = type({
  'adGroups?': type(AdGroupSchema)
    .array()
    .describe(
      'The details of existing ad groups, such as the name, ID, and status of the ad groups.',
    ),
  'href?': type('string').describe('The URI of the current page of results from the result set.'),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
  ),
  'next?': type('string').describe(
    'The call URI that can be used to retrieve the next page in the result set. This value is returned only if there is an additional page of results to display from the result set.',
  ),
  'offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p><b>Default:</b> 0</p><br><span class="tablenote"><b>Note: </b>The items in a paginated result set use a zero-based list, where the first item in the list has an offset of <code>0</code>.</span>',
  ),
  'prev?': type('string').describe(
    'The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results.',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of items retrieved in the result set.<br /><br /><span class="tablenote"><b>Note: </b>If no items are found, this field is returned with a value of <code>0</code>.</span>',
  ),
}).describe(
  'A container for the details of a paged collection of ad groups.<br /><br /><span class="tablenote"><b>Note:</b> This type only applies to the Cost Per Click (CPC) funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span>',
)

export type AdGroupPagedCollectionResponse = typeof AdGroupPagedCollectionResponseSchema.infer

export const AdIdsSchema = type({
  'adIds?': type('string[]').describe(
    'A list of ad IDs. Only one ad can be deleted per operation and only one adId value will be returned.',
  ),
}).describe('This type is a container for a list of ad IDs.')

export type AdIds = typeof AdIdsSchema.infer

export const AdPagedCollectionResponseSchema = type({
  'ads?': type(AdSchema).array().describe('The list of ads that matched the request criteria.'),
  'href?': type('string').describe('The URI of the current page of results from the result set.'),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.<p><b>Default</b>: <code>10</code>',
  ),
  'next?': type('string').describe(
    'The call URI that can be used to retrieve the next page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be increased to retrieve the next page of results. <br><br><b>Max length</b>: 2048',
  ),
  'offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of results skipped in the result set before listing the first result on the current page. This value can be set in the request with the <b>offset</b> query parameter. If the <b>offset</b> value is not set, it defaults to zero.<p><b>Default</b>: <code>0</code></p><p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
  ),
  'prev?': type('string').describe(
    'The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results. <br><br><b>Max length</b>: 2048',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of items retrieved in the result set.  <br><br>If no items are found, this field is returned with a value of <code>0</code>.',
  ),
}).describe(
  'This type defines the fields that paginate the ads returned by the request. The entire <i>result set</i> consists of 0 or more sequenced <i>response pages</i>, where each page consists of 0 or more items from the complete result set.',
)

export type AdPagedCollectionResponse = typeof AdPagedCollectionResponseSchema.infer

export const AdReferenceSchema = type({
  'adId?': type('string').describe(
    'A unique eBay-assigned ID for an ad. This ID is generated when an ad is created.',
  ),
  'href?': type('string').describe(
    'The getAd URI of an ad. You can use this URI to retrieve the ad.',
  ),
}).describe('This type defines the fields for an ad ID and its associated URL.')

export type AdReference = typeof AdReferenceSchema.infer

export const AdReferencesSchema = type({
  'ads?': type(AdReferenceSchema)
    .array()
    .describe(
      'A list of ad IDs. An ad ID is generated for each successfully created ad. Only one ad can be created per operation.',
    ),
}).describe('This type is a container for a list of ad IDs and their associated URIs.')

export type AdReferences = typeof AdReferencesSchema.infer

export const ErrorParameterSchema = type({
  'name?': type('string').describe('Name of the entity that threw the error.'),
  'value?': type('string').describe('A description of the error.'),
}).describe('Container for a error parameter.')

export type ErrorParameter = typeof ErrorParameterSchema.infer

export const ErrorSchema = type({
  'category?': type('string').describe(
    'The category type for this error or warning. It takes an ErrorCategory object which can have one of three values:<ul><li><code>Application</code>: Indicates an exception or error occurred in the application code or at runtime. Examples include catching an exception in a service\'s business logic, system failures, or request errors from a dependency.</li><li><code>Business</code>: Used when your service or a dependent service refused to continue processing on the resource because of a business rule violation such as "Seller does not ship item to Antarctica" or "Buyer ineligible to purchase an alcoholic item". Business errors are not syntactical input errors.</li><li><code>Request</code>: Used when there is anything wrong with the request, such as authentication, syntactical errors, rate limiting or missing headers, bad HTTP header values, and so on.</li></ul>',
  ),
  'domain?': type('string').describe('Name of the domain containing the service or application.'),
  'errorId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A positive integer that uniquely identifies the specific error condition that occurred. Your application can use error codes as identifiers in your customized error-handling algorithms.',
  ),
  'inputRefIds?': type('string[]').describe(
    "Identifies specific request elements associated with the error, if any. inputRefId's response is format specific. For JSON, use <i>JSONPath</i> notation.",
  ),
  'longMessage?': type('string').describe(
    'An expanded version of message that should be around 100-200 characters long, but is not required to be such.',
  ),
  'message?': type('string').describe(
    "An end user and app developer friendly device agnostic message. It explains what the error or warning is, and how to fix it (in a general sense). Its value is at most 50 characters long. If applicable, the value is localized in the end user's requested locale.",
  ),
  'outputRefIds?': type('string[]').describe(
    'Identifies specific response elements associated with the error, if any. Path format is the same as <code>inputRefId</code>.',
  ),
  'parameters?': type(ErrorParameterSchema)
    .array()
    .describe(
      'This optional complex field type contains a list of one or more context-specific <code>ErrorParameter</code> objects, with each item in the list entry being a parameter (or input field name) that caused an error condition. Each <code>ErrorParameter</code> object consists of two fields, a <code>name</code> and a <code>value</code>.',
    ),
  'subdomain?': type('string').describe(
    "Name of the domain's subsystem or subdivision. For example, checkout is a subdomain in the buying domain.",
  ),
}).describe('A container that defines the elements of error and warning messages.')

export type Error = typeof ErrorSchema.infer

export const AdResponseSchema = type({
  'adGroupId?': type('string').describe(
    'A unique eBay-assigned ID for an ad group in a Promoted Listings Advanced (PLA) campaign that uses the Cost Per Click (CPC) funding model.<span class="tablenote"><b>Note:</b> This field will always be returned for  campaigns that use the CPC funding model. It will not be returned for campaigns that use the Cost Per Sale (CPS) funding model.</span>',
  ),
  'adId?': type('string').describe(
    'A unique eBay-assigned ID for an ad. This ID is generated when an ad is created.<span class="tablenote"><b>Note:</b>This field is only returned when an ad is successfully created for the corresponding listing.</span>',
  ),
  'errors?': type(ErrorSchema).array().describe('An array of errors associated with the request.'),
  'href?': type('string').describe(
    'The getAd URI that points to the ad.<span class="tablenote"><b>Note:</b>This field is only returned when an ad is successfully created for the corresponding listing.</span>',
  ),
  'listingId?': type('string').describe(
    'A unique eBay-assigned ID for a listing that is generated when the listing is created.',
  ),
  'statusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An HTTP status code indicating if the corresponding ad was successfully created or not. <code>200 Successful</code> should be returned for successfully created ads.<span class="tablenote"><b>Note:</b>A status code is returned for each ad that the seller creates, or attempts to create.</span>',
  ),
}).describe('This type defines the fields returned in an ad response.')

export type AdResponse = typeof AdResponseSchema.infer

export const AdUpdateResponseSchema = type({
  'adId?': type('string').describe(
    'A unique eBay-assigned ID that is generated when the ad is created.',
  ),
  'errors?': type(ErrorSchema)
    .array()
    .describe('A list of errors associated with the specified listing ID.'),
  'href?': type('string').describe('The URI for the ad, which can be used to retrieve the ad.'),
  'listingId?': type('string').describe(
    'A unique eBay-assigned ID that is generated when the listing is created.',
  ),
  'statusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An HTTP status code that indicates the response-status of the request.',
  ),
}).describe('A type that contains the fields for the ad update response.')

export type AdUpdateResponse = typeof AdUpdateResponseSchema.infer

export const AdUpdateStatusByListingIdResponseSchema = type({
  'adGroupId?': type('string').describe(
    'A unique eBay-assigned ID for an ad group in a campaign that uses the Cost Per Click (CPC) funding model.',
  ),
  'errors?': type(ErrorSchema)
    .array()
    .describe('A list of errors associated with the specified listing ID.'),
  'href?': type('string').describe('The URI for the ad, which can be used to retrieve the ad.'),
  'listingId?': type('string').describe(
    'A unique eBay-assigned ID that is generated when the listing is created.',
  ),
  'statusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An HTTP status code that indicates the response-status of the request.',
  ),
}).describe('A type that contains the fields for the ad update status by listing ID response.')

export type AdUpdateStatusByListingIdResponse = typeof AdUpdateStatusByListingIdResponseSchema.infer

export const AdUpdateStatusResponseSchema = type({
  'adId?': type('string').describe(
    'A unique eBay-assigned ID that is generated when the ad is created.',
  ),
  'errors?': type(ErrorSchema)
    .array()
    .describe('A list of errors associated with the specified listing ID.'),
  'href?': type('string').describe('The URI for the ad, which can be used to retrieve the ad.'),
  'statusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An HTTP status code that indicates the response-status of the request.',
  ),
}).describe('A type that contains the fields for the ad update status response.')

export type AdUpdateStatusResponse = typeof AdUpdateStatusResponseSchema.infer

export const AdditionalInfoDataSchema = type({
  'metricKey?': type('string').describe(
    "The metric used to provide additional information for the suggested keyword.<br /><br /><strong>Valid Values:</strong> <ul><li><code>ACTIVE_SELLER_COUNT</code></li><li><code>SEARCH_VOLUME</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MetricEnum'>eBay API documentation</a>",
  ),
  'value?': type('string').describe(
    'The data provided for the specified metric.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> All metric data is compiled for the marketplace associated with the specified campaign ID.</span>',
  ),
}).describe(
  'A type that defines the data produced for additional information about suggested keywords.',
)

export type AdditionalInfoData = typeof AdditionalInfoDataSchema.infer

export const AdditionalInfoSchema = type({
  'infoType?': type('string').describe(
    "The type of additional information provided for the suggested keyword.<br /><br /><strong>Valid Value:</strong> <code>KEYWORD_INSIGHTS</code> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdditionalInfoEnum'>eBay API documentation</a>",
  ),
  'metrics?': type(AdditionalInfoDataSchema)
    .array()
    .describe('A list of additional data provided for the suggested keyword.'),
}).describe('A type that provides additional information for suggested keywords.')

export type AdditionalInfo = typeof AdditionalInfoSchema.infer

export const AdsSchema = type({
  'ads?': type(AdSchema)
    .array()
    .describe('A list of ad IDs. An ad ID is generated for each successfully created ad.'),
}).describe('This type defines the container for an array of ads.')

export type Ads = typeof AdsSchema.infer

export const BaseResponseSchema = type({
  'warnings?': type(ErrorSchema)
    .array()
    .describe(
      'The container for any warning error messages generated by the request. Warnings are not fatal in that they do not prevent the call from running and returning a response, but they should be reviewed to ensure your requests are returning the responses you expect.',
    ),
}).describe('This type defines the fields for any warning error messages.')

export type BaseResponse = typeof BaseResponseSchema.infer

export const BudgetSchema = type({
  'amount?': AmountSchema.describe(
    'The allocated budget amount for a CPC Promoted Listings campaign.',
  ),
  'budgetStatus?': type('string').describe(
    "The budget status for a CPC Promoted Listings campaign. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:BudgetStatusEnum'>eBay API documentation</a>",
  ),
}).describe(
  'A container for the budget details of a Promoted Listings campaign that uses the Cost Per Click (CPC) funding model.<br /><br /><span class="tablenote"><b>Note:</b> This container will only be returned for campaigns using the CPC funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span>',
)

export type Budget = typeof BudgetSchema.infer

export const BudgetRequestSchema = type({
  'amount?': AmountSchema.describe(
    'The allocated budget amount for a CPC Promoted Listings campaign.',
  ),
}).describe(
  'A container for the budget details of a Promoted Listings campaign that uses the Cost Per Click (CPC) funding model.<br /><br /><span class="tablenote"><b>Note:</b> This container will only be returned for campaigns using the CPC funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span>',
)

export type BudgetRequest = typeof BudgetRequestSchema.infer

export const BulkAdResponseSchema = type({
  'responses?': type(AdResponseSchema)
    .array()
    .describe(
      'This array displays the list of ads that were successfully created. For any ads that were not created successfully, the errors array may provide more detail about why creation of one or more ads failed.',
    ),
}).describe('This type defines the fields for the create ads in bulk response.')

export type BulkAdResponse = typeof BulkAdResponseSchema.infer

export const BulkAdUpdateResponseSchema = type({
  'responses?': type(AdUpdateResponseSchema)
    .array()
    .describe('A set of ad listings processed by the call.'),
}).describe('A type that defines the fields for updated ads in the bulk response.')

export type BulkAdUpdateResponse = typeof BulkAdUpdateResponseSchema.infer

export const BulkAdUpdateStatusByListingIdResponseSchema = type({
  'responses?': type(AdUpdateStatusByListingIdResponseSchema)
    .array()
    .describe('An array of processed ad listings in bulk.'),
}).describe('A type that defines the fields for the updated ad status in the bulk response.')

export type BulkAdUpdateStatusByListingIdResponse =
  typeof BulkAdUpdateStatusByListingIdResponseSchema.infer

export const BulkAdUpdateStatusResponseSchema = type({
  'responses?': type(AdUpdateStatusResponseSchema)
    .array()
    .describe('An array of processed ad listings in bulk.'),
}).describe('A type that defines the fields for the updated ad status in the bulk response.')

export type BulkAdUpdateStatusResponse = typeof BulkAdUpdateStatusResponseSchema.infer

export const CreateAdRequestSchema = type({
  'adGroupId?': type('string').describe(
    'A unique eBay-assigned ID for an ad group in a campaign that uses the Cost Per Click (CPC) funding model. <p><i>Required if</i> the campaign\'s funding model is Cost Per Click (CPC).</p><p>Create an ad group using the <a href="/api-docs/sell/marketing/resources/adgroup/methods/createAdGroup">createAdGroup</a> method.</p><p>Specify the campaign to associate the ad group with using the <b>campaign_id</b> path parameter. </p><span class="tablenote"><b>Note:</b> You can call the  <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to retrieve the ad group IDs for a seller.</span>',
  ),
  'bidPercentage?': type('string').describe(
    "The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.<br><br><i>Required if</i> the campaign's funding model is Cost Per Sale (CPS).  <br><br>The value specified here is also used to calculate the Promoted Listings fee. This percentage value is multiplied by the final sales price to determine the fee. <br><br>The Promoted Listings fee is determined at the time the transaction completes and the seller is assessed the fee only when an item sells through a Promoted Listings ad campaign. <br><br>The <b>bidPercentage</b> is a single precision value that is guided by the following rules: <ul><li>These values are <b>valid</b>:<br>&nbsp;&nbsp;&nbsp;<code>4.1</code>,&nbsp;&nbsp;&nbsp;<code>5.0</code>, &nbsp;&nbsp;&nbsp;<code>5.5</code>, ...</li>  <li>These values are <b>not valid</b>:<br /> &nbsp;&nbsp;&nbsp;<code>0.01</code>, &nbsp;&nbsp;&nbsp;<code>10.75</code>, &nbsp;&nbsp;&nbsp;<code>99.99</code>,<br /> &nbsp;&nbsp;&nbsp;and so on.</li></ul>This is default bid percentage for the campaigns using the Cost Per Sale (CPS) funding model, and this value will be overridden by any ads in the campaign that have their own set bid percentages.<br /><br />If a bid percentage is not provided for an ad, eBay uses the default bid percentage of the associated campaign.<br /><br /><b>Minimum value:</b> 2.0 <br><b>Maximum value:</b> 100.0",
  ),
  'listingId?': type('string').describe(
    'A unique eBay-assigned ID for a listing that is generated when the listing is created.  <p class="tablenote"><b>Note:</b> This field accepts listing IDs, as generated by the Inventory API, and item IDs, as used in the eBay Traditional API set (e.g., the Trading and Finding APIs).</p>',
  ),
}).describe('This type defines the fields for the create ad request.')

export type CreateAdRequest = typeof CreateAdRequestSchema.infer

export const BulkCreateAdRequestSchema = type({
  'requests?': type(CreateAdRequestSchema)
    .array()
    .describe(
      'An array of listing IDs and their associated bid percentages, which the request uses to create ads in bulk. This request accepts both listing IDs, as generated by the Inventory API, and an item IDs, as used in the eBay Traditional API set (e.g., the Trading and Finding APIs).  <br><br><b>Maximum: </b> 500 IDs per call',
    ),
}).describe('This type defines the fields for the create ads in bulk by listing IDs.')

export type BulkCreateAdRequest = typeof BulkCreateAdRequestSchema.infer

export const CreateAdsByInventoryReferenceRequestSchema = type({
  'adGroupId?': type('string').describe(
    '<span class="tablenote"><b>Note:</b> This field is not currently in use. Ad groups are only applicable to Promoted Listings Advanced (PLA) ad campaigns that use the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
  ),
  'bidPercentage?': type('string').describe(
    "The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.<br /><br /><i>Required if</i> the campaign's funding model is Cost Per Sale (CPS).<br /><br />The value specified here is also used to calculate the Promoted Listings fee. This percentage value is multiplied by the final sales price to determine the fee.<br /><br />The Promoted Listings fee is determined at the time the transaction completes and the seller is assessed the fee only when an item sells through a Promoted Listings ad campaign.<br /><br />The <b>bidPercentage</b> is a single precision value that is guided by the following rules: <ul><li>These values are <b>valid</b>:<br>&nbsp;&nbsp;&nbsp;<code>4.1</code>, &nbsp;&nbsp;&nbsp;<code>5.0</code>,&nbsp;&nbsp;&nbsp;<code>5.5</code>, ...</li>  <li>These values are <b>not valid</b>:<br /> &nbsp;&nbsp;&nbsp;<code>0.01</code>, &nbsp;&nbsp;&nbsp;<code>10.75</code>, &nbsp;&nbsp;&nbsp;<code>99.99</code>,<br /> &nbsp;&nbsp;&nbsp;and so on.</li></ul>This is default bid percentage for the campaigns using the Cost Per Sale (CPS) funding model, and this value will be overridden by any ads in the campaign that have their own set bid percentages.<br /><br />If a bid percentage is not provided for an ad, eBay uses the default bid percentage of the associated campaign.<br /><br /><b>Minimum value:</b> 2.0 <br><b>Maximum value:</b> 100.0",
  ),
  'inventoryReferenceId?': type('string').describe(
    'An ID that identifies a single-item listing or multiple-variation listing that is managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>. <p>The <i>inventory reference ID</i> is a seller-defined value that can be either an <b>SKU</b> for a single-item listing or an <b>inventoryItemGroupKey</b> for a multiple-value listing.</p>  <p>An <i>inventoryItemGroupKey</i> is a value that the seller defines to indicate a listing that\'s the parent of an inventory item group (a multiple-variation listing, such as a listing for a shirt that\'s available in multiple sizes and colors).</p>  <p>You must always specify both an <b>inventoryReferenceId</b> and an <b>inventoryReferenceType</b> to indicate an item that\'s managed with the Inventory API.</p>',
  ),
  'inventoryReferenceType?': type('string').describe(
    "Indicates the type of item the <b>inventoryReferenceId</b> references. The item can be either an <code>INVENTORY_ITEM</code> or <code>INVENTORY_ITEM_GROUP</code>. <p>You must always pair an <b>inventoryReferenceId</b> with and <b>inventoryReferenceType</b>.</p> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
  ),
}).describe('This type defines the fields needed to create ads by inventory reference ID request.')

export type CreateAdsByInventoryReferenceRequest =
  typeof CreateAdsByInventoryReferenceRequestSchema.infer

export const BulkCreateAdsByInventoryReferenceRequestSchema = type({
  'requests?': type(CreateAdsByInventoryReferenceRequestSchema)
    .array()
    .describe(
      'A list of inventory reference ID and inventory reference type pairs, and the bid percentage, which the call uses to create ads in bulk.',
    ),
}).describe('This type defines the fields used to create ads in bulk by inventory reference IDs.')

export type BulkCreateAdsByInventoryReferenceRequest =
  typeof BulkCreateAdsByInventoryReferenceRequestSchema.infer

export const CreateAdsByInventoryReferenceResponseSchema = type({
  'adGroupId?': type('string').describe(
    'A unique eBay-assigned ID for an ad group in a Promoted Listings Advanced (PLA) campaign that uses the Cost Per Click (CPC) funding model.<span class="tablenote"><b>Note:</b> This field will always be returned for campaigns that use the CPC funding model. It will not be returned for campaigns that use the Cost Per Sale (CPS) funding model.</span>',
  ),
  'ads?': type(AdReferenceSchema)
    .array()
    .describe('A list of ad IDs. An ad ID is generated for each successfully created ad.'),
  'errors?': type(ErrorSchema)
    .array()
    .describe('An array of errors or warnings associated with the create-ads request.'),
  'inventoryReferenceId?': type('string').describe(
    'An ID that identifies a single-item listing or multiple-variation listing that is managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>. <p>The <i>inventory reference ID</i> is a seller-defined value that can be either an <b>SKU</b> for a single-item listing or an <b>inventoryItemGroupKey</b> for a multiple-value listing.</p>',
  ),
  'inventoryReferenceType?': type('string').describe(
    "Indicates the type of item the <b>inventoryReferenceId</b> references. The item can be either an <code>INVENTORY_ITEM</code> or <code>INVENTORY_ITEM_GROUP</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
  ),
  'statusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An HTTP status code that indicates the response-status of the request. Check this code to see if the ads were successfuly created.',
  ),
}).describe(
  'This type defines the fields returned when you create an ad by inventory reference ID.',
)

export type CreateAdsByInventoryReferenceResponse =
  typeof CreateAdsByInventoryReferenceResponseSchema.infer

export const BulkCreateAdsByInventoryReferenceResponseSchema = type({
  'responses?': type(CreateAdsByInventoryReferenceResponseSchema)
    .array()
    .describe(
      'This array displays the list of ads that were successfully created. For any ads that were not created successfully, the errors array may provide more detail about why creation of one or more ads failed.',
    ),
}).describe(
  'This type defines the response fields used by the <b>bulkCreateAdsByInventoryReference</b> method.',
)

export type BulkCreateAdsByInventoryReferenceResponse =
  typeof BulkCreateAdsByInventoryReferenceResponseSchema.infer

export const CreateKeywordRequestSchema = type({
  'adGroupId?': type('string').describe(
    'This adGroupId is created when an ad group is first created and associated with a campaign. This is the ad group that the corresponding keyword will be added to. This ad group must be a part of the campaign that is specified in the call URI.<br /><br /><span class="tablenote"><b>Note:</b> You can call the  <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to retrieve the ad group IDs for a seller, and <a href="/api-docs/sell/marketing/resources/keywords/methods/getKeywords">getKeywords</a> to retrieve the keyword IDs for a seller\'s keywords.</span>',
  ),
  'bid?': AmountSchema.describe(
    'This container is used to set the bid for the keyword. Each time a listing is retrieved in search results using this keyword and clicked on, the seller will be charged this amount. Each click goes toward the daily budget set up for the CPC campaign. If the bid is not provided, then the default bid associated with the ad group is used.<br /><br /><span class="tablenote"><b>Note:</b> You can call the  <a href="/api-docs/sell/marketing/resources/adgroup/methods/suggestBids">suggestBids</a> method to retrieve the suggested bids for keywords.</span>',
  ),
  'keywordText?': type('string').describe('Input the keyword into this field.'),
  'matchType?': type('string').describe(
    "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
  ),
}).describe('A type that defines the fields for the <b>CreateKeyword</b> request.')

export type CreateKeywordRequest = typeof CreateKeywordRequestSchema.infer

export const BulkCreateKeywordRequestSchema = type({
  'requests?': type(CreateKeywordRequestSchema)
    .array()
    .describe(
      'This array is used to pass in multiple keywords for one or more ad groups that belong to a campaign that uses the Cost Per Click (CPC) funding model. Up to {max value} keywords can be created with one call.',
    ),
}).describe('A type that contains the fields for the bulk request to create keywords.')

export type BulkCreateKeywordRequest = typeof BulkCreateKeywordRequestSchema.infer

export const KeywordResponseSchema = type({
  'adGroupId?': type('string').describe(
    'The identifier of the ad group that the keyword was added to.',
  ),
  'errors?': type(ErrorSchema)
    .array()
    .describe(
      'This container will be returned if there is an issue creating the corresponding keyword and/or adding that keyword to the corresponding ad group.',
    ),
  'href?': type('string').describe(
    'The getKeyword URI for the keyword, which is used to retrieve the keyword. This URI will be returned for each successfully created keyword.',
  ),
  'keywordId?': type('string').describe(
    'A unique eBay-assigned ID for a keyword that is generated for an ad group. This keyword ID will be generated for each successfully created keyword.',
  ),
  'keywordText?': type('string').describe('The text of the keyword.'),
  'matchType?': type('string').describe(
    "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
  ),
  'statusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An HTTP status code is returned for each keyword to indicate the success or failure of adding that keyword to the ad group.',
  ),
}).describe('A type that defines the response fields used by the <b>Keyword</b> method.')

export type KeywordResponse = typeof KeywordResponseSchema.infer

export const BulkCreateKeywordResponseSchema = type({
  'responses?': type(KeywordResponseSchema)
    .array()
    .describe('A list of keywords that have been processed by the request.'),
}).describe('A type that contains the response fields for the bulk request to create keywords.')

export type BulkCreateKeywordResponse = typeof BulkCreateKeywordResponseSchema.infer

export const CreateNegativeKeywordRequestSchema = type({
  'adGroupId?': type('string').describe(
    'This adGroupId is created when an ad group is first created and associated with a campaign. This is the ad group to which the corresponding negative keyword will be added.<br /><br /><span class="tablenote"><b>Note:</b> You can call the  <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to retrieve the ad group IDs for a seller.</span><br /><br /><i>Required if</i> the negative keyword is being created at the ad group level.',
  ),
  'campaignId?': type('string').describe(
    'A unique eBay-assigned ID for a campaign. This ID is generated when a campaign is created.<br /><br /><i>Required if</i> the negative keyword is being created at the ad group level.',
  ),
  'negativeKeywordMatchType?': type('string').describe(
    'A field that defines the match type for the negative keyword.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Broad matching of negative keywords is not currently supported.</span><br /><b>Valid Values:</b><ul><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordMatchTypeEnum\'>eBay API documentation</a>',
  ),
  'negativeKeywordText?': type('string').describe('The negative keyword text.'),
}).describe('A type that defines the fields for the <b>CreateNegativeKeyword</b> request.')

export type CreateNegativeKeywordRequest = typeof CreateNegativeKeywordRequestSchema.infer

export const BulkCreateNegativeKeywordRequestSchema = type({
  'requests?': type(CreateNegativeKeywordRequestSchema)
    .array()
    .describe(
      'This array is used to pass in multiple negative keywords for one or more ad groups that belong to a campaign that uses the Cost Per Click (CPC) funding model.',
    ),
}).describe('A type that contains the fields for the bulk request to create negative keywords.')

export type BulkCreateNegativeKeywordRequest = typeof BulkCreateNegativeKeywordRequestSchema.infer

export const NegativeKeywordResponseSchema = type({
  'adGroupId?': type('string').describe(
    'A unique identifier for an ad group that is generated when an ad group is first created and associated with a campaign.',
  ),
  'campaignId?': type('string').describe(
    'A unique eBay-assigned ID for a campaign. This ID is generated when a campaign is created.',
  ),
  'errors?': type(ErrorSchema)
    .array()
    .describe(
      'This container will be returned if there is an issue creating the corresponding negative keyword.',
    ),
  'href?': type('string').describe(
    'The URI for the negative keyword, which is used to retrieve the negative keyword. This URI will be returned for each successfully created negative keyword.',
  ),
  'negativeKeywordId?': type('string').describe(
    'A unique eBay-assigned ID for a negative keyword. This negative keyword ID will be generated for each successfully created negative keyword.',
  ),
  'negativeKeywordMatchType?': type('string').describe(
    'The match type for the negative keyword.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Broad matching of negative keywords is not currently supported.</span><br /><b>Valid Values:</b><ul><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordMatchTypeEnum\'>eBay API documentation</a>',
  ),
  'negativeKeywordText?': type('string').describe('The text for the negative keyword.'),
  'statusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status of the request to create a negative keyword. This field indicates whether the process was successful or not.',
  ),
}).describe('A type that defines the negative keyword response.')

export type NegativeKeywordResponse = typeof NegativeKeywordResponseSchema.infer

export const BulkCreateNegativeKeywordResponseSchema = type({
  'responses?': type(NegativeKeywordResponseSchema)
    .array()
    .describe('A list of negative keywords that have been processed by the request.'),
}).describe(
  'A type that contains the response fields for the bulk request to create negative keywords.',
)

export type BulkCreateNegativeKeywordResponse = typeof BulkCreateNegativeKeywordResponseSchema.infer

export const DeleteAdRequestSchema = type({
  'listingId?': type('string').describe(
    'A unique eBay-assigned ID for a listing that is generated when the listing is created.  <p class="tablenote"><b>Note:</b> This request accepts both listing IDs, as generated by the Inventory API, and an item IDs, as used in the eBay Traditional API set (e.g., the Trading and Finding APIs).</p>',
  ),
}).describe('This type defines the fields used in a delete-ad request.')

export type DeleteAdRequest = typeof DeleteAdRequestSchema.infer

export const BulkDeleteAdRequestSchema = type({
  'requests?': type(DeleteAdRequestSchema)
    .array()
    .describe('An array of the listing IDs that identify the ads to remove.'),
}).describe('This type defines the fields that the call uses to remove ads in bulk.')

export type BulkDeleteAdRequest = typeof BulkDeleteAdRequestSchema.infer

export const DeleteAdResponseSchema = type({
  'adId?': type('string').describe(
    'The unique identifier of the ad that was deleted, or the ad that the seller attempted to delete.',
  ),
  'errors?': type(ErrorSchema)
    .array()
    .describe('An array of the errors or warnings associated with the request.'),
  'listingId?': type('string').describe(
    'A unique eBay-assigned ID for a listing that is generated when the listing is created.',
  ),
  'statusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An HTTP status code that indicates the response-status of the request. Check this code to see if the ad was successfully deleted.<span class="tablenote"><b>Note:</b>A status code is returned for each ad that the seller deletes, or attempts to delete.</span>',
  ),
}).describe('This type defines the fields returned in a delete-ad response.')

export type DeleteAdResponse = typeof DeleteAdResponseSchema.infer

export const BulkDeleteAdResponseSchema = type({
  'responses?': type(DeleteAdResponseSchema)
    .array()
    .describe(
      'An array of the ads that were deleted by the <b>bulkDeleteAdsByListingId</b> request, including information associated with each individual delete request.',
    ),
}).describe(
  'This type defines a container that lists the ads that <b>bulkDeleteAdsByListingId</b> deleted.',
)

export type BulkDeleteAdResponse = typeof BulkDeleteAdResponseSchema.infer

export const DeleteAdsByInventoryReferenceRequestSchema = type({
  'inventoryReferenceId?': type('string').describe(
    'The inventory reference ID is a seller-defined SKU value for a single-item listing, or a seller-defined identifier for an inventory item group. Both of these values are defined when using the Inventory API, and an inventory item group is used to create a multiple-variation listing.',
  ),
  'inventoryReferenceType?': type('string').describe(
    "The enumeration value passed into this field indicates the type of value used for the corresponding <b>inventoryReferenceId</b> value. The enumeration value used here will either be <code>INVENTORY_ITEM</code> (to delete the ad for a single SKU listing) or <code>INVENTORY_ITEM_GROUP</code> (to delete the ad for a multiple-variation listing). For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
  ),
}).describe(
  'This type defines the fields needed to delete an ad by its inventory reference ID.  You must always supply both <b>inventory_reference_id</b> and <b>inventory_reference_type</b>.',
)

export type DeleteAdsByInventoryReferenceRequest =
  typeof DeleteAdsByInventoryReferenceRequestSchema.infer

export const BulkDeleteAdsByInventoryReferenceRequestSchema = type({
  'requests?': type(DeleteAdsByInventoryReferenceRequestSchema)
    .array()
    .describe(
      'A list of inventory referenceID and inventory reference type pairs that specify the set of ads to remove in bulk.',
    ),
}).describe(
  'This type defines the request fields that <b>bulkDeleteAdsByInventoryReference</b> uses to delete ads in bulk.',
)

export type BulkDeleteAdsByInventoryReferenceRequest =
  typeof BulkDeleteAdsByInventoryReferenceRequestSchema.infer

export const DeleteAdsByInventoryReferenceResponseSchema = type({
  'adIds?': type('string[]').describe(
    'The unique identifier of the ad that was deleted, or the ad that the seller attempted to delete.<span class="tablenote"><b>Note:</b>Although the field name is plural and it is an array, only one ad ID will be returned here since there can be only one ad per listing.</span>',
  ),
  'errors?': type(ErrorSchema)
    .array()
    .describe('The container for the errors associated with the request.'),
  'inventoryReferenceId?': type('string').describe(
    'The inventory reference ID is a seller-defined SKU value for a single-item listing, or a seller-defined identifier for an inventory item group. Both of these values are defined when using the Inventory API, and an inventory item group is used to create a multiple-variation listing.',
  ),
  'inventoryReferenceType?': type('string').describe(
    "The enumeration value returned here indicates if the ad was for a single-variation listing or a multiple-variation listing. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
  ),
  'statusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An HTTP status code indicating if the corresponding ad was successfully deleted or not. <code>200 Successful</code> should be returned for successfully deleted ads. <span class="tablenote"><b>Note:</b>A status code is returned for each ad that the seller deletes, or attempts to delete.</span>',
  ),
}).describe(
  'This type defines the fields returned by request to delete a set of ads by inventory reference ID.',
)

export type DeleteAdsByInventoryReferenceResponse =
  typeof DeleteAdsByInventoryReferenceResponseSchema.infer

export const BulkDeleteAdsByInventoryReferenceResponseSchema = type({
  'responses?': type(DeleteAdsByInventoryReferenceResponseSchema)
    .array()
    .describe(
      'An array of the ads that were deleted by the <b>bulkDeleteAdsByInventoryReference</b> request, including information associated with each individual delete request.',
    ),
}).describe(
  'This type defines a container that lists the ads that <b>bulkDeleteAdsByInventoryReference</b> deleted.',
)

export type BulkDeleteAdsByInventoryReferenceResponse =
  typeof BulkDeleteAdsByInventoryReferenceResponseSchema.infer

export const UpdateAdStatusByListingIdRequestSchema = type({
  'adGroupId?': type('string').describe(
    'A unique eBay-assigned ID for an ad group in a campaign that uses the Cost Per Click (CPC) funding model.<br /><br /><span class="tablenote"><b>Note:</b> You can call the  <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to retrieve the ad group IDs for a seller.</span>',
  ),
  'adStatus?': type('string').describe(
    "An enumeration value representing the current status of the ad.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdStatusEnum'>eBay API documentation</a>",
  ),
  'listingId?': type('string').describe(
    'A unique eBay-assigned ID for a listing that is generated when the listing is created.<br /><br /><span class="tablenote"><b>Note:</b> This field accepts both listing IDs (as generated by the Inventory API), and item IDs (as used in the eBay Traditional API set, such as the Trading and Finding APIs).</span>',
  ),
}).describe('A type that contains the fields for the <b>UpdateAdStatusByListingId</b> request.')

export type UpdateAdStatusByListingIdRequest = typeof UpdateAdStatusByListingIdRequestSchema.infer

export const BulkUpdateAdStatusByListingIdRequestSchema = type({
  'requests?': type(UpdateAdStatusByListingIdRequestSchema)
    .array()
    .describe('An array of listing IDs and bid percentages.'),
}).describe('A type that defines the fields for the <b>BulkUpdateAdStatusByListingId</b> request.')

export type BulkUpdateAdStatusByListingIdRequest =
  typeof BulkUpdateAdStatusByListingIdRequestSchema.infer

export const UpdateAdStatusRequestSchema = type({
  'adId?': type('string').describe(
    'A unique eBay-assigned ID that is generated when the ad is created.',
  ),
  'adStatus?': type('string').describe(
    "An enumeration value representing the current status of the ad.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdStatusEnum'>eBay API documentation</a>",
  ),
}).describe('A type that contains the fields for the <b>UpdateAdStatus</b> request.')

export type UpdateAdStatusRequest = typeof UpdateAdStatusRequestSchema.infer

export const BulkUpdateAdStatusRequestSchema = type({
  'requests?': type(UpdateAdStatusRequestSchema)
    .array()
    .describe('An array of listing IDs and bid percentages.'),
}).describe('A type that defines the fields for the <b>BulkUpdateAdStatus</b> request.')

export type BulkUpdateAdStatusRequest = typeof BulkUpdateAdStatusRequestSchema.infer

export const UpdateAdsByInventoryReferenceResponseSchema = type({
  'ads?': type(AdReferenceSchema).array().describe('A list of ad IDs and links to retrieve them.'),
  'errors?': type(ErrorSchema)
    .array()
    .describe(
      'A container for all of the errors associated with the specified inventory reference ID.',
    ),
  'inventoryReferenceId?': type('string').describe(
    'The reference ID associated with the ad. The reference ID could be a SKU number or Inventory Item Group, depending on value of <code>inventoryReferenceType</code>.',
  ),
  'inventoryReferenceType?': type('string').describe(
    "The inventory reference type associated with the ad. The inventory reference type could be a SKU number or Inventory Item Group. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
  ),
  'statusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An HTTP status code that indicates whether or not the CPS ad was successfully updated.',
  ),
}).describe(
  'A type that contains the response fields used by the <b>UpdateAdsByInventoryReference</b> method.',
)

export type UpdateAdsByInventoryReferenceResponse =
  typeof UpdateAdsByInventoryReferenceResponseSchema.infer

export const BulkUpdateAdsByInventoryReferenceResponseSchema = type({
  'responses?': type(UpdateAdsByInventoryReferenceResponseSchema)
    .array()
    .describe('A list of inventory references that were processed from the request.'),
}).describe(
  'A type that defines the fields for the <b>BulkUpdateAdStatusByInventoryReference</b> response.',
)

export type BulkUpdateAdsByInventoryReferenceResponse =
  typeof BulkUpdateAdsByInventoryReferenceResponseSchema.infer

export const UpdateKeywordByKeywordIdRequestSchema = type({
  'bid?': AmountSchema.describe(
    'This container is used to set or change the bid percentage for the keyword. Each time a listing is retrieved in search results using this keyword and clicked on, the seller will be charged this amount. Each click goes toward the daily budget set up for the Cost Per Click (CPC) campaign.',
  ),
  'keywordId?': type('string').describe(
    'This field is used to identify the keyword to be updated. The <a href="/api-docs/sell/marketing/resources/keyword/methods/getKeyword">getKeyword</a> method can be used to retrieve keywordId values.',
  ),
  'keywordStatus?': type('string').describe(
    "Include this field if you wish to change the status of the keyword. The status value specified here must be different than the keyword's current status. To confirm the current status of a keyword, you can use the <a href=\"/api-docs/sell/marketing/resources/keyword/methods/getKeyword\">getKeyword</a> method.</p><p>If the status of the ad is currently <code>ACTIVE</code>, you can change status to <code>PAUSED</code> or <code>ARCHIVED</code>. If ad group is currently in <code>PAUSED</code> status, you can change the status back to <code>ACTIVE</code>. Ads that are currently in <code>ARCHIVED</code> status cannot be made <code>ACTIVE</code> again. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:KeywordStatusEnum'>eBay API documentation</a>",
  ),
}).describe('A type that contains the fields for the <b>UpdateKeywordByKeywordId</b> request.')

export type UpdateKeywordByKeywordIdRequest = typeof UpdateKeywordByKeywordIdRequestSchema.infer

export const BulkUpdateKeywordRequestSchema = type({
  'requests?': type(UpdateKeywordByKeywordIdRequestSchema)
    .array()
    .describe(
      'Use this array to update the bid values and/or statuses of one or more existing keywords.',
    ),
}).describe('A type that defines the fields for the <b>BulkUpdateKeyword</b> request.')

export type BulkUpdateKeywordRequest = typeof BulkUpdateKeywordRequestSchema.infer

export const UpdateKeywordResponseSchema = type({
  'errors?': type(ErrorSchema)
    .array()
    .describe(
      'This container will be returned if there are one or more issues associated with modifying the corresponding keyword.',
    ),
  'keywordId?': type('string').describe(
    'This field identifies the keyword that the seller updated, or attempted to update.',
  ),
  'statusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An HTTP status code is returned for each keyword to indicate the success or failure of updating that keyword.',
  ),
}).describe('A type that contains the fields for the <b>UpdateKeyword</b> response.')

export type UpdateKeywordResponse = typeof UpdateKeywordResponseSchema.infer

export const BulkUpdateKeywordResponseSchema = type({
  'responses?': type(UpdateKeywordResponseSchema)
    .array()
    .describe('A list of keywords that have been processed from the bulk request.'),
}).describe('A type that defines the fields for the <b>BulkUpdateKeyword</b> response.')

export type BulkUpdateKeywordResponse = typeof BulkUpdateKeywordResponseSchema.infer

export const UpdateNegativeKeywordIdRequestSchema = type({
  'negativeKeywordId?': type('string').describe(
    'A unique eBay-assigned ID for a negative keyword. This keyword ID will be generated for each successfully created negative keyword.',
  ),
  'negativeKeywordStatus?': type('string').describe(
    "A field that defines the status of the negative keyword. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordStatusEnum'>eBay API documentation</a>",
  ),
}).describe('A type that defines the fields used to update a negative keyword.')

export type UpdateNegativeKeywordIdRequest = typeof UpdateNegativeKeywordIdRequestSchema.infer

export const BulkUpdateNegativeKeywordRequestSchema = type({
  'requests?': type(UpdateNegativeKeywordIdRequestSchema)
    .array()
    .describe('An array to update the statuses of one or more existing negative keywords.'),
}).describe('A type that defines the fields for the <b>BulkUpdateNegativeKeyword</b> request.')

export type BulkUpdateNegativeKeywordRequest = typeof BulkUpdateNegativeKeywordRequestSchema.infer

export const UpdateNegativeKeywordResponseSchema = type({
  'errors?': type(ErrorSchema)
    .array()
    .describe(
      'A container that will be returned if there are one or more issues associated with modifying the corresponding negative keyword.',
    ),
  'negativeKeywordId?': type('string').describe(
    'A unique eBay-assigned ID for a negative keyword. This keyword ID will be generated for each successfully created negative keyword.',
  ),
  'statusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An HTTP status code that indicates the success or failure of updating that negative keyword.',
  ),
}).describe('A type that contains the fields for the <b>UpdateNegativeKeyword</b> response.')

export type UpdateNegativeKeywordResponse = typeof UpdateNegativeKeywordResponseSchema.infer

export const BulkUpdateNegativeKeywordResponseSchema = type({
  'responses?': type(UpdateNegativeKeywordResponseSchema)
    .array()
    .describe('A list of negative keywords that have been processed from the bulk request.'),
}).describe('A type that defines the fields for the <b>BulkUpdateNegativeKeyword</b> response.')

export type BulkUpdateNegativeKeywordResponse = typeof BulkUpdateNegativeKeywordResponseSchema.infer

export const CampaignBudgetSchema = type({
  'daily?': BudgetSchema.describe(
    "The daily budget limit for the Cost Per Click (CPC) Promoted Listings campaign.<br /><br /><i>Required if</i> the campaign's funding model is CPC.<br /><br />This will be a dollar value. All clicks using the keywords defined for the campaign will go towards expending the daily budget. Once the daily budget is exceeded for the campaign, all Promoted Listings under the campaign will be turned off until the next day.<br /><br /><b>Valid Values</b>:<ul><li><code>50.00</code></li><li><code>100.00</code></li></ul>",
  ),
}).describe(
  'A type that defines the budget details for a Cost Per Click (CPC) Promoted Listings campaign.',
)

export type CampaignBudget = typeof CampaignBudgetSchema.infer

export const SelectionRuleSchema = type({
  'brands?': type('string[]').describe(
    'An array of product brands. For more details, see <a href="/api-docs/sell/static/marketing/using-the-selectionrules-container.html ">Using the selectionRules container</a>.',
  ),
  'categoryIds?': type('string[]').describe(
    'This field contains an array of the associated category ID(s).<br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Promotio ">Item promotions</a>, a single-item array containing the category ID associated with the promotion. Required when used in an Item promotion and either specifying a <b>selectionRules</b> container or when <b>inventoryCriterionType</b> is set to <code>INVENTORY_BY_RULE</code>.<br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Campaign ">Promoted Listing campaigns</a>, an array of category ID(s) associated with the campaign. <br><br>For information on how to get category IDs, see <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#eBay ">eBay Marketplace category IDs</a> and <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Seller ">Seller store category IDs</a>',
  ),
  'categoryScope?': type('string').describe(
    'This enumerated value indicates if the category ID for the item is an identifier for eBay categories or for a seller\'s eBay store categories. <br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Campaign ">Promoted Listing campaigns</a>, this field includes the type of the category ID for the item(s) to be included in the campaign.<br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Promotio ">Item promotions</a>, this field identifies the scope for the corresponding array as eBay categories or for a seller\'s eBay store categories. Required when used in an Item promotion and <b>inventoryCriterionType</b> is set to <code>INVENTORY_BY_RULE</code>.  For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/pls:CategoryScopeEnum\'>eBay API documentation</a>',
  ),
  'listingConditionIds?': type('string[]').describe(
    'A comma-separated list of unique identifiers for the conditions of listings to be included<br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Campaign ">Promoted Listing campaigns</a>, refer to <a href= "/api-docs/sell/static/marketing/pl-campaign-flow-pls.html#add-by-rule ">Add items to the PLS campaign</a>. Up to four IDs can be specified.<br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Promotio ">Item promotions</a>, refer to <a href= "/api-docs/sell/static/metadata/condition-id-values.html ">Item condition ID and name values</a>.',
  ),
  'maxPrice?': AmountSchema.describe(
    'This container sets the maximum price threshold. For more details, see <a href= "/api-docs/sell/marketing/resources/using-the-selectionrules-container.html ">Using the selectionRules container</a>.',
  ),
  'minPrice?': AmountSchema.describe(
    'This container sets the minimum price threshold. For more details, see <a href= "/api-docs/sell/marketing/resources/using-the-selectionrules-container.html ">Using the selectionRules container</a>.',
  ),
}).describe(
  'This type defines all rules/inclusion filters used to add listings to campaigns or promotions. Use of the specific fields is different for campaigns or promotions. See <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html ">Using the selectionRules container</a>.',
)

export type SelectionRule = typeof SelectionRuleSchema.infer

export const CampaignCriterionSchema = type({
  'autoSelectFutureInventory?': type('boolean').describe(
    "A field used to indicate whether listings shall be automatically added to, or removed from, a Promoted Listings campaign based on the rules that have been configured for the campaign.<br /><br />If set to <code>true</code>, eBay adds all listings matching the campaign criterion to the campaign, including any new listings created from the items in a seller's inventory.<br /><br /><b>Default:</b> <code>false</code>",
  ),
  'criterionType?': type('string').describe(
    "This enum defines the criterion (selection rule) types. Currently, the only criterion type supported is <code>INVENTORY_PARTITION</code>, and you must specify this value if you manage your items with the Inventory API and you want to include items based on their inventory reference IDs.  <br><br>Do not include this field if you manage your listings with Trading API/legacy model. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:CriterionTypeEnum'>eBay API documentation</a>",
  ),
  'selectionRules?': type(SelectionRuleSchema)
    .array()
    .describe(
      'This container shows all of the rules/inclusion filters used to add listings to the campaign. For information on using the contained fields, see <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Campaign ">Promoted Listing campaigns</a>.',
    ),
}).describe(
  'This type defines the fields for specifying the criterion (selection rule) settings of an ad campaign. If you populate the campaignCriterion object in your <b>createCampaign</b> request, ads for the campaign are created by rule for the listings that meet the criteria you specify, and these ads are associated with the newly created campaign.',
)

export type CampaignCriterion = typeof CampaignCriterionSchema.infer

export const DynamicAdRatePreferenceSchema = type({
  'adRateAdjustmentPercent?': type('string').describe(
    'The percentage above or below (-) the eBay suggested ad rate that a seller is willing to pay.<br /><br />This specifies the maximum and minimum values to which an ad rate can be dynamically adjusted.',
  ),
  'adRateCapPercent?': type('string').describe(
    'The maximum value (specified as a percentage) to which the eBay suggested ad rate can be adjusted. The adjusted ad rate will never exceed this percentage.',
  ),
}).describe(
  'A type that defines the ad rate details for a Promoted Listings Standard (PLS) ad campaign.',
)

export type DynamicAdRatePreference = typeof DynamicAdRatePreferenceSchema.infer

export const FundingStrategySchema = type({
  'adRateStrategy?': type('string').describe(
    "The ad rate strategy that shall be applied to the campaign. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdRateStrategyEnum'>eBay API documentation</a>",
  ),
  'bidPercentage?': type('string').describe(
    'The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.  <br><br>The value specified here is also used to calculate the Promoted Listings fee. This percentage value is multiplied by the final sales price to determine the fee. <br><br>The Promoted Listings fee is determined at the time the transaction completes and the seller is assessed the fee only when an item sells through a Promoted Listings ad campaign. <br><br>The <b>bidPercentage</b> is a single precision value that is guided by the following rules: <ul><li>These values are <b>valid</b>:<br>&nbsp;&nbsp;&nbsp;<code>4.1</code>, &nbsp;&nbsp;&nbsp;<code>5.0</code>, &nbsp;&nbsp;&nbsp;<code>5.5</code>, ...</li>  <li>These values are <b>not valid</b>:<br /> &nbsp;&nbsp;&nbsp;<code>0.01</code>, &nbsp;&nbsp;&nbsp;<code>10.75</code>, &nbsp;&nbsp;&nbsp;<code>99.99</code>,<br /> &nbsp;&nbsp;&nbsp;and so on.</li></ul>This is the default bid percentage for the campaigns using the Cost Per Sale (CPS) funding model, and this value will be overridden by any ads in the campaign that have their own set bid percentages.<br /><br />If a bid percentage is not provided for an ad, eBay uses the default bid percentage of the associated campaign.<br /><br /><span class="tablenote"><b>Note:</b>This field is only relevant for campaigns that use the CPS funding model and a fixed ad rate. It is not used for campaigns that use the Cost Per Click (CPC) funding model and should not be provided when the selected adRateStrategy for the campaign is dynamic.</span><br /><b>Minimum value:</b> 2.0 <br><b>Maximum value:</b> 100.0',
  ),
  'dynamicAdRatePreferences?': type(DynamicAdRatePreferenceSchema)
    .array()
    .describe(
      'A field that indicates whether a single, user-defined bid percentage (also known as the <i>ad rate</i>) should be used, or whether eBay should automatically adjust listings to maintain the daily suggested bid percentage.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Dynamic adjustment is only applicable when the <b>adRateStrategy</b> is set to <code>DYNAMIC</code>.</span><br /><b>Default:</b> <code>FIXED</code>',
    ),
  'fundingModel?': type('string').describe(
    "Indicates the model that eBay uses to calculate the Promoted Listings fee. <p>For a description of the funding model types, refer to <b>FundingModelTypeEnum</b>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:FundingModelEnum'>eBay API documentation</a>",
  ),
}).describe(
  'This type defines how the Promoted Listings fee is calculated for a Promoted Listings ad campaign.',
)

export type FundingStrategy = typeof FundingStrategySchema.infer

export const CampaignSchema = type({
  'alerts?': type(AlertSchema)
    .array()
    .describe('This array contains alert messages for the campaign.'),
  'budget?': CampaignBudgetSchema.describe(
    'The allocated budget for the Cost Per Click (CPC) Promoted Listings campaign.<span class="tablenote"><b>Note:</b> This field will only be returned for campaigns using the CPC funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span>',
  ),
  'campaignCriterion?': CampaignCriterionSchema.describe(
    'The selection rules (criterion) used to select the listings for a campaign. If you populate the <b>campaignCriterion</b> object in your <b>createCampaign</b> request, ads for the campaign are created by rule for the listings that meet the criteria you specify, and these ads are associated with the campaign.<span class="tablenote"><b>Note:</b> This container is only returned for rules-based campaigns using the Cost Per Sale (CPS) funding model.</span>',
  ),
  'campaignId?': type('string').describe(
    'A unique eBay-assigned ID for a campaign. This ID is generated when a campaign is created.',
  ),
  'campaignName?': type('string').describe(
    'A seller-defined name for the campaign. This value must be unique for the seller. <p>You can use any alphanumeric characters in the name, except the less than (&lt;) or greater than (&gt;) characters.</p><b>Max length: </b>80 characters',
  ),
  'campaignStatus?': type('string').describe(
    "Indicates the status of the campaign, such as <code>RUNNING</code>, <code>PAUSED</code>, and <code>ENDED</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:CampaignStatusEnum'>eBay API documentation</a>",
  ),
  'endDate?': type('string').describe(
    'The date and time the campaign ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). If this field is omitted, the campaign will have no defined end date, and will not end until the seller makes a decision to end the campaign with an <a href="/api-docs/sell/marketing/resources/campaign/methods/endCampaign">endCampaign</a> call, or if they update the campaign at a later time with an end date.',
  ),
  'fundingStrategy?': FundingStrategySchema.describe(
    'This container shows the funding model used for the campaign, and the default bid percentage for a campaign that uses the Cost Per Sale (CPS) funding model. <p>Currently, the supported funding models are <code>COST_PER_SALE</code> and <code>COST_PER_CLICK</code>.',
  ),
  'marketplaceId?': type('string').describe(
    "The ID of the eBay marketplace where the campaign is hosted. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
  ),
  'startDate?': type('string').describe(
    'The date and time the campaign starts, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.  <p>On the date specified, the service derives the keywords for each listing in the campaign, creates an ad for each listing, and associates each new ad with the campaign. The campaign starts after this process is completed. The amount of time it takes the service to start the campaign depends on the number of listings in the campaign. Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaign">getCampaign</a> to check the status of the campaign.</p>',
  ),
}).describe('This type defines the fields that describe an ad campaign.')

export type Campaign = typeof CampaignSchema.infer

export const CampaignBudgetRequestSchema = type({
  'daily?': BudgetRequestSchema.describe(
    'The daily budget limit for a CPC Promoted Listings campaign.',
  ),
}).describe(
  'A container for the details of a Promoted Listings campaign that uses the Cost Per Click (CPC) funding model.',
)

export type CampaignBudgetRequest = typeof CampaignBudgetRequestSchema.infer

export const CampaignPagedCollectionResponseSchema = type({
  'campaigns?': type(CampaignSchema)
    .array()
    .describe("This array contains all of the seller's campaign that match the request criteria."),
  'href?': type('string').describe('The URI of the current page of results from the result set.'),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
  ),
  'next?': type('string').describe(
    'The call URI that can be used to retrieve the next page in the result set. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048',
  ),
  'offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
  ),
  'prev?': type('string').describe(
    'The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results. <br><br><b>Max length</b>: 2048',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of campaigns retrieved in the result set.  <br><br>If no campaigns are found, this field is returned with a value of <code>0</code>.',
  ),
}).describe(
  'This type defines the fields that paginate the campaigns returned by the request. The entire <i>result set</i> consists of 0 or more sequenced <i>response pages</i>, where each page consists of 0 or more items from the complete result set.',
)

export type CampaignPagedCollectionResponse = typeof CampaignPagedCollectionResponseSchema.infer

export const CampaignsSchema = type({
  'campaigns?': type(CampaignSchema)
    .array()
    .describe(
      'This is an array of one or campaigns that match the listing or inventory item group specified in the request.',
    ),
}).describe('This type contains a list of campaigns.')

export type Campaigns = typeof CampaignsSchema.infer

export const CloneCampaignRequestSchema = type({
  'campaignName?': type('string').describe(
    'A seller-defined name for the newly-cloned campaign. This value must be unique for the seller. <p>You can use any alphanumeric characters in the name, except the less than (&lt;) or greater than (&gt;) characters.</p><b>Max length: </b>80 characters',
  ),
  'endDate?': type('string').describe(
    'The date and time the campaign ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). If this field is omitted, the campaign will have no defined end date, and will not end until the seller makes a decision to end the campaign with an <a href="/api-docs/sell/marketing/resources/campaign/methods/endCampaign">endCampaign</a> call, or if they update the campaign at a later time with an end date.',
  ),
  'fundingStrategy?': FundingStrategySchema.describe(
    'This container is used to set the funding model and default bid percentage for the campaign to be cloned.',
  ),
  'startDate?': type('string').describe(
    'The date and time the cloned campaign starts, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.  <p>On the date specified, the service derives the keywords for each listing in the campaign, creates an ad for each listing, and associates each new ad with the campaign. The campaign starts after this process is completed. The amount of time it takes the service to start the campaign depends on the number of listings in the campaign. Call <b>getCampaign</b> to check the status of the campaign.</p>',
  ),
}).describe('This type defines the fields needed for a clone-campaign request.')

export type CloneCampaignRequest = typeof CloneCampaignRequestSchema.infer

export const CouponConfigurationSchema = type({
  'couponCode?': type('string').describe(
    'A unique code that buyers can use during checkout to receive a discount. The code must be unique across eBay. <br><br>The code must be from 8-15 alphanumeric characters and can contain no more than two dashes ( - ).<br><br>This is required when the promotion type is CODED_COUPON.',
  ),
  'couponType?': type('string').describe(
    "This indicates the type of Coded Coupon promotion, and is required when the promotion type is <b>CODED_COUPON</b>.<br><br>Supported types:<ul><li><b>PRIVATE_SINGLE_SELLER_COUPON:</b> Anyone can use and share the coupon code, but it isn't posted on eBay.</li><li><b>PUBLIC_SINGLE_SELLER_COUPON:</b> Anyone can find the coupon code on eBay and use it.</li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:CouponTypeEnum'>eBay API documentation</a>",
  ),
  'maxCouponRedemptionPerUser?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'This sets the limit on the number of times a buyer can use this coupon. The range of values is 1-10. If no value is provided, a buyer can use the coupon an unlimited number of times.',
  ),
}).describe(
  'This container defines a coded coupon promotion. It is required if the promotion type is CODED_COUPON.',
)

export type CouponConfiguration = typeof CouponConfigurationSchema.infer

export const CreateAdGroupRequestSchema = type({
  'defaultBid?': AmountSchema.describe(
    'A bid amount that applies to all of the keywords in an ad group that do not have individual bids.',
  ),
  'name?': type('string').describe('The seller-defined name of the ad group.'),
}).describe('A type that defines the fields for the <b>CreateAdGroup</b> request.')

export type CreateAdGroupRequest = typeof CreateAdGroupRequestSchema.infer

export const CreateCampaignRequestSchema = type({
  'budget?': CampaignBudgetRequestSchema.describe(
    'The allocated daily budget for the Cost Per Click (CPC) Promoted Listings campaign.<br /><br /><i>Required if</i> the campaign funding model is CPC.',
  ),
  'campaignCriterion?': CampaignCriterionSchema.describe(
    'This container is used if the seller wishes to create one or more rules for a rules-based campaign. If you populate the <b>campaignCriterion</b> object in your <b>createCampaign</b> request, ads for the campaign are created by rule for the listings that meet the criteria you specify, and these ads are associated with the campaign to be created.',
  ),
  'campaignName?': type('string').describe(
    'A seller-defined name for the campaign. This value must be unique for the seller. <p>You can use any alphanumeric characters in the name, except the less than (&lt;) or greater than (&gt;) characters.</p><b>Max length: </b>80 characters',
  ),
  'endDate?': type('string').describe(
    'The date and time the campaign ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). If this field is omitted, the campaign will have no defined end date, and will not end until the seller makes a decision to end the campaign with an <a href="/api-docs/sell/marketing/resources/campaign/methods/endCampaign">endCampaign</a> call, or if they update the campaign at a later time with an end date.',
  ),
  'fundingStrategy?': FundingStrategySchema.describe(
    'This container is used to set the funding model and default bid percentage for a Cost Per Sale (CPS) campaign.',
  ),
  'marketplaceId?': type('string').describe(
    "The ID of the eBay marketplace where the campaign is hosted. See the <b>MarketplaceIdEnum</b> type to get the appropriate enumeration value for the listing marketplace. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
  ),
  'startDate?': type('string').describe(
    'The date and time the campaign starts, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.  <p>On the date specified, the service derives the keywords for each listing in the campaign, creates an ad for each listing, and associates each new ad with the campaign. The campaign starts after this process is completed. The amount of time it takes the service to start the campaign depends on the number of listings in the campaign. Call <b>getCampaign</b> to check the status of the campaign.</p>',
  ),
}).describe(
  'This type defines the fields needed to create a campaign. To create a campaign, you need to specify a name, start and end dates, funding, marketplace, and optionally the criterion (selection rules).',
)

export type CreateCampaignRequest = typeof CreateCampaignRequestSchema.infer

export const DimensionSchema = type({
  'annotationKeys?': type('string[]').describe(
    'A list of annotations associated with the dimension of the report.',
  ),
  'dimensionKey?': type('string').describe(
    'The name of the dimension on which the report is based. <p>A dimension is an attribute to which the report data applies.</p>',
  ),
}).describe(
  'This type defines the annotation and dimension key used by the report. For information on how to set these values, see <a href="/api-docs/sell/static/marketing/pl-reports.html">Promoted Listings reporting</a>.',
)

export type Dimension = typeof DimensionSchema.infer

export const InventoryReferenceSchema = type({
  'inventoryReferenceId?': type('string').describe(
    "The seller's inventory reference ID for an item that is managed with the Inventory API.  <br><br>An inventory reference is either the ID of a single listing or the ID of the parent of an item group listing (a multi-variation listing, such as a shirt that is available in multiple sizes and colors).  <br><br><i>Required if </i> if you supply an <b>inventoryReferenceType</b>.",
  ),
  'inventoryReferenceType?': type('string').describe(
    "Indicates the type of item indicated by the <b>inventoryReferenceId</b>.  <br><br>This value can be set to either <code>INVENTORY_ITEM</code> or <code>INVENTORY_ITEM_GROUP</code> (if the ID points to a multi-variation listing). <br><br><i>Required if </i> if you supply an <b>inventoryReferenceId</b>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
  ),
}).describe(
  'This complex type is used to identify an item that is managed by the Inventory API. The type defines the fields contained in an inventory reference ID.',
)

export type InventoryReference = typeof InventoryReferenceSchema.infer

export const CreateReportTaskSchema = type({
  'additionalRecords?': type(
    type('string').describe(
      " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:AdditionalRecordEnum'>eBay API documentation</a>",
    ),
  )
    .array()
    .describe(
      'A list of additional records that shall be included in the report, such as non-performing data.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Additional records are only applicable to Promoted Listings Advanced (PLA) campaigns that use the Cost Per Click (CPC) funding model.</span><br /><b>Valid Value:</b> <code>NON_PERFORMING_DATA</code>',
    ),
  'campaignIds?': type('string[]').describe(
    'A list of campaign IDs to be included in the report task. Call <b>getCampaigns</b> to get a list of the current campaign IDs for a seller.<br /><br />For Promoted Listings Standard (PLS) sellers, this field is required if the <b>reportType</b> is set to <code>CAMPAIGN_PERFORMANCE_REPORT</code> or <code>CAMPAIGN_PERFORMANCE_SUMMARY_REPORT</code>.<br /><br />For Promoted Listings Advanced (PLA) sellers, leave this request field blank to retrieve the details for all campaigns associated with your account, or specify the campaign IDs for which you would like to retrieve the campaign-specific details.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> There is a maximum data limit that cannot be exceeded when generating reports. If this threshold is exceeded, the report will fail. Refer to <a href="/api-docs/sell/static/marketing/pl-reports.html#creation">Promoted Listings reporting</a> in the Selling Integration Guide for details.</span><br /><br /><b>Maximum:</b><ul><li>25 IDs for PLS</li><li>1,000 IDs for PLA</li></ul>',
  ),
  'dateFrom?': type('string').describe(
    'The date defining the start of the timespan covered by the report.<br /><br />Format the timestamp as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> string, which is based on the 24-hour Coordinated Universal Time (UTC) clock with local offset.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> The date specified cannot be a future date.</span><br /><br /><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code><br /><br /><b>Example:</b> <code>2021-03-15T13:00:00-07:00</code>',
  ),
  'dateTo?': type('string').describe(
    'The date defining the end of the timespan covered by the report.<br /><br />As with the <b>dateFrom</b> field, format the timestamp as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> string.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> The date specified cannot be a future date. Additionally, the time specified must be a later time than that specified in the <b>dateFrom</b> field.</span><br /><br /><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code><br /><br /><b>Example:</b> <code>2021-03-17T13:00:00-07:00</code>',
  ),
  'dimensions?': type(DimensionSchema)
    .array()
    .describe(
      'The list of the dimensions applied to the report.  <p>A dimension is an attribute to which the report data applies. For example, if you set <b>dimensionKey</b> to <code>campaign_id</code> in a Campaign Performance Report, the data will apply to the entire ad campaign. For information on the dimensions and how to specify them, see <a href="/api-docs/sell/static/marketing/pl-reports.html">Promoted Listings reporting</a>.</p>',
    ),
  'fundingModels?': type(
    type('string').describe(
      " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:FundingModelEnum'>eBay API documentation</a>",
    ),
  )
    .array()
    .describe(
      'The funding model for the campaign that shall be included in the report.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> The default funding model for Promoted Listings reports is <code>COST_PER_SALE</code>.</span><br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Multiple value support for the <b>fundingModels</b> array has been deprecated. See <a href ="/develop/apis/api-deprecation-status ">API&nbsp;Deprecation&nbsp;Status</a> for information.</span><br /><br /><b>Valid Values:</b><ul><li><code>COST_PER_SALE</code></li><li><code>COST_PER_CLICK</code></li></ul><i>Required if</i> the campaign funding model is Cost Per Click (CPC).',
    ),
  'inventoryReferences?': type(InventoryReferenceSchema)
    .array()
    .describe(
      'You can use this field to supply an array of items to include in the report if you manage your inventory with the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a>.  <br><br>This field is mutually exclusive with the <b>listingIds</b> field; if you populate this field, <i>do not</i> populate the <b>listingIds</b> field.  <br><br>An inventory reference identifies an item in your inventory using a pair of values, where the <b>inventoryReferenceId</b> can be either a seller-defined <b>SKU</b> value or an <b>inventoryItemGroupKey</b>, where an <b>inventoryItemGroupKey</b> is seller-defined ID for an inventory item group (a multiple-variation listing). <br><br>Couple the <b>inventoryReferenceId</b> with an <b>inventoryReferenceType</b> identifier to fully identify an item in your inventory.  <br><br><b>Maximum: </b> 500 items <br><br><i>Required if </i> you do not supply an array of <b>listingId</b> values or if you set <b>reportType</b> to <code>INVENTORY_PERFORMANCE_REPORT</code>.',
    ),
  'listingIds?': type('string[]').describe(
    'Use this field to supply an array of listing IDs you want to include in the report.<br><br>A listing ID is the eBay listing identifier that is generated when the listing is created. This field accepts listing ID values generated with both the Inventory API and the eBay Traditional APIs, such as the Trading and Finding APIs.<br><br><span class="tablenote"><span style="color:#FF0000"><strong>Important:</strong></span> This field is mutually exclusive with the <b>inventoryReferences</b> field; if you populate this field, <i>do not</i> populate the <b>inventoryReferences</b> field.</span><br /><br />For Promoted Listings Standard (PLS) sellers, this field is required if you do not supply an array of <b>inventoryReferences</b> values or if you set the <b>reportType</b> to <code>LISTING_PERFORMANCE_REPORT</code>.<br /><br />For Promoted Listings Advanced (PLA) sellers, leave this field blank to retrieve the details for all listings associated with the specified campaign IDs (or all campaigns associated with your account, if no campaign IDs are specified), or specify the listing IDs for which you would like to retrieve the listing-specific details.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> There is a maximum data limit that cannot be exceeded when generating reports. If this threshold is exceeded, the report will fail. Refer to <a href="/api-docs/sell/static/marketing/pl-reports.html#creation">Promoted Listings reporting</a> in the Selling Integration Guide for details.</span><br /><br /><b>Maximum:</b> 500 listings',
  ),
  'marketplaceId?': type('string').describe(
    "The ID for the eBay marketplace on which the report is based.<br /><br /><b>Maximum: </b> 1 For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
  ),
  'metricKeys?': type('string[]').describe(
    'The list of metrics to be included in the report.  <p>Metrics are the quantitative measurements compiled into the report and the data returned is based on the specified dimension of the report. For example, if the dimension is <code>campaign</code>, the metrics for <b>number of sales</b> would be the number of sales in the campaign. However, if the dimension is <code>listing</code>, the <b>number of sales</b> represents the number of items sold in that listing.</p>  <p>For information on metric keys and how to set them, see <a href="/api-docs/sell/static/marketing/pl-reports.html">Promoted Listings reporting</a>.</p><b>Minimum: </b> 1',
  ),
  'reportFormat?': type('string').describe(
    "The file format of the report. Currently, the only supported format is <code>TSV_GZIP</code>, which is a gzip file with tab separated values. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:ReportFormatEnum'>eBay API documentation</a>",
  ),
  'reportType?': type('string').describe(
    'The type of report to be generated, such as <code>ACCOUNT_PERFORMANCE_REPORT</code> or <code>CAMPAIGN_PERFORMANCE_REPORT</code>.<br/><br/><span class="tablenote"><b>Note:</b> INVENTORY_PERFORMANCE_REPORT is not currently available; availability date is pending.</span><br /><br /><b>Maximum:</b> 1 For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/plr:ReportTypeEnum\'>eBay API documentation</a>',
  ),
}).describe(
  'This type defines the rules that govern the generation of a report task and the criteria that\'s used to create the report. The report-generation rules include the starting and ending dates for the report. Report-task criteria includes the report dimensions, metrics, listings covered in the report, and so on. For information on the required and optional fields for each report type, see <a href="/api-docs/sell/static/marketing/pl-reports.html">Promoted Listings reporting</a>.',
)

export type CreateReportTask = typeof CreateReportTaskSchema.infer

export const DimensionKeyAnnotationSchema = type({
  'annotationKey?': type('string').describe('An annotation key associated with the dimension.'),
  'dataType?': type('string').describe(
    "The data type of the annotation key value. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:DataTypeEnum'>eBay API documentation</a>",
  ),
}).describe(
  'This type defines the annotation values associated with a dimension. Annotations are metadata of the dimension. For example, annotations for a listing ID could be <code>listing_title</code> or <code>listing_quantity_sold</code>.',
)

export type DimensionKeyAnnotation = typeof DimensionKeyAnnotationSchema.infer

export const DimensionMetadataSchema = type({
  'dataType?': type('string').describe(
    "The data type of the dimension value used to create the report. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:DataTypeEnum'>eBay API documentation</a>",
  ),
  'dimensionKey?': type('string').describe('The name of the dimension used to create the report.'),
  'dimensionKeyAnnotations?': type(DimensionKeyAnnotationSchema)
    .array()
    .describe('An list of annotation keys associated with the specified dimension of the report.'),
}).describe(
  'This type defines the dimension used to create the report and the annotation keys associated with that dimension.',
)

export type DimensionMetadata = typeof DimensionMetadataSchema.infer

export const DiscountBenefitSchema = type({
  'amountOffItem?': AmountSchema.describe(
    'The monetary amount that is discounted off an item (or items) when the promotion criteria is met.  <br><br>For <b>threshold promotions</b>, where the buyer triggers the discount, the valid values for this field are:  <br><code> &nbsp; 5, 6, 7, 8, 9, 10, 15, 20, 25, <br> &nbsp; 30, 35, 40, 45, 50, 55, 60, 65, <br> &nbsp; 70, 75, 80, 85, 90, 95, 100, 110, <br> &nbsp; 120, 125, 150, 200, 250</code>  <br><br>For <b>markdown</b> promotions, the range is greater, as outlined below and detailed more precisely <a href="/api-docs/sell/static/marketing/pm-amountoffitems-values.html" target="_blank">here</a>: <ul><li>$1 increments from $5 to $100</li><li>$5 increments from $105 to $1,000</li><li>$100 increments from $1,100 to $15,000</li></ul>',
  ),
  'amountOffOrder?': AmountSchema.describe(
    "Used for threshold promotions, this is the monetary amount that is discounted off an order when the promotion criteria is met. Because this field is valid only for orders, it's not a valid combination to use with markdown promotions.  <br><br><b>Valid values</b> for the associated <code>amountOffOrder.</code><b>value</b> field:  <br><code> &nbsp; 5, 6, 7, 8, 9, 10, 15, 20, 25, <br> &nbsp; 30, 35, 40, 45, 50, 55, 60, 65, <br> &nbsp; 70, 75, 80, 85, 90, 95, 100, 110, <br> &nbsp; 120, 125, 150, 200, 250</code>",
  ),
  'percentageOffItem?': type('string').describe(
    'The percentage applied to the sales price that is discounted off the promoted item (or items) when the promotion criteria is met.  <br><br>Valid integer values for percentage off: &nbsp;&nbsp;<b>Min:</b> <code>5</code> &nbsp;&nbsp;<b>Max:</b> <code>80</code>',
  ),
  'percentageOffOrder?': type('string').describe(
    'Used for threshold promotions, this is the percentage of the order price that is discounted off the order when the promotion criteria is met. This field is not value for markdown promotions.  <br><br>Valid integer values for ORDER_DISCOUNT promotions: &nbsp;&nbsp;<b>Min:</b> <code>5</code> &nbsp;&nbsp;<b>Max:</b> <code>80</code>  <br><br>For VOLUME_DISCOUNT promotions: Must be set to <code>0</code> for the first discount rule.',
  ),
}).describe(
  'This container defines the promotional discount as either a monetary amount or a percentage of the sales price.  <p class="tablenote"><b>Important!:</b> You must populate one and only one of the fields in this container: <ul><li><b>amountOffItem</b></li> <li><b>amountOffOrder</b></li> <li><b>percentageOffItem</b></li> <li><b>percentageOffOrder</b></li></ul></p>  <p class="tablenote"><b>Tip:</b> Refer to <a href="/api-docs/sell/static/marketing/pm-specifying-discounts.html">Configuring discounts for threshold promotions</a> for information and examples on how to combine <b>discountBenefit</b> and <b>discountSpecification</b> values to create different types of promotions.</p>',
)

export type DiscountBenefit = typeof DiscountBenefitSchema.infer

export const DiscountSpecificationSchema = type({
  'forEachAmount?': AmountSchema.describe(
    'The monetary amount that must be spent on promoted items before the promotional discount is applied.  <br><br><b>Valid values</b> for the associated <code>forEachAmount.</code><b>value</b> field: <br><code> &nbsp; 5, 10, 15, 20, 25, 30, 35, 40, 45, 49, <br> &nbsp; 50, 55, 59, 60, 65, 69, 70, 75, 79, 80, <br> &nbsp; 85, 89, 90, 95, 99, 100, 110, 120, 125, <br> &nbsp; 149, 150, 175, 199, 200, 249, 250, 299, <br> &nbsp; 300, 350, 399, 400, 450, 499, 500</code>',
  ),
  'forEachQuantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items that must be purchased in order to qualify for the discount.  <br><br><b>Valid values:</b> <br><code> &nbsp; 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, <br> &nbsp; 12, 13, 14, 15, 16, 17, 18, 19 <br> &nbsp; 20, 25, 50, 75, 100</code>',
  ),
  'minAmount?': AmountSchema.describe(
    'Known as the "threshold amount", the minimum dollar amount that needs to be spent on promoted items in order to qualify for the promotion\'s discount.  <br><br><b>Valid values</b> for the associated <code>minAmount.</code><b>value</b> field: <br><code> &nbsp; 5, 10, 15, 20, 25, 30, 35, 40, 45, 49, <br> &nbsp; 50, 55, 59, 60, 65, 69, 70, 75, 79, 80, <br> &nbsp; 85, 89, 90, 95, 99, 100, 110, 120, <br> &nbsp; 125, 149, 150, 175, 199, 200, 249, 250, 299, <br> &nbsp; 300, 350, 399, 400, 450, 499, 500</code>',
  ),
  'minQuantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The minimum quantity of promoted items that needs to be bought in order to qualify for the promotion's discount.  <br><br><b>Valid values:</b> <br><code> &nbsp; 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, <br> &nbsp; 12, 13, 14, 15, 16, 17, 18, 19 <br> &nbsp; 20, 25, 50, 75, 100</code>",
  ),
  'numberOfDiscountedItems?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Use this field to configure "Buy One Get One" (or <b>BOGO</b>) promotions.  <br><br>You must couple this field with <b>forEachQuantity</b> and an <b>amountOffItem</b> or <b>percentOffItem</b> field to configure your BOGO promotion. This field is not valid with order-based promotions. <br><br>The value of this field represents the number of items to be discounted when other promotion criteria is met. For example, when the buyer adds the number of items identified by the <b>forEachQuantity</b> value to their cart, they are then eligible to receive the stated discount from an additional number of like items (the number of which is identified by this field) when they add those items to their cart. To receive the discount, the buyer must purchase the number of items indicated by  <b>forEachQuantity</b> <i>plus</i> the number indicated by this field.  <br><br><b>Valid values:</b> <br><code> &nbsp; 1, 2, 3, 4, 5, 6, 7, 8, 9, 10</code>',
  ),
}).describe(
  'This container defines the criteria for when the discounts of a promotion trigger, such as the minimum quantity the buyer must purchase before the promotion kicks in. The promotional discount is applied each time the criteria defined by this container is met.  <p><b>Note:</b> When configuring the rules that govern when the discounts are applied, populate just one of the following fields in the <b>discountSpecification</b> container:</p>  <ul><li><b>minAmount</b></li> <li><b>minQuantity</b></li> <li><b>forEachQuantity</b></li> <li><b>forEachAmount</b></li></ul> <p class="tablenote"><b>Tip:</b> Refer to <a href="/api-docs/sell/static/marketing/pm-specifying-discounts.html">Configuring discounts for threshold promotions</a> for information and examples on how to combine <b>discountBenefit</b> and <b>discountSpecification</b> to create different types of promotions.</p>',
)

export type DiscountSpecification = typeof DiscountSpecificationSchema.infer

export const DiscountRuleSchema = type({
  'discountBenefit?': DiscountBenefitSchema.describe(
    'This container defines the promotional discount as either a monetary amount or a percentage of the sales price.  <p><b>Note:</b> When configuring promotion benefits, populate just one of the following fields in the <b>discountBenefit</b> container:</p> <ul><li><b>amountOffItem</b></li> <li><b>amountOffOrder</b></li> <li><b>percentageOffItem</b></li> <li><b>percentageOffOrder</b></li></ul>  <p>For volume pricing, only <b>percentageOffOrder</b> is applicable as a <b>discountBenefit</b>. Also, the first <b>discountBenefit</b> container in a volume pricing configuration must set <b>percentageOffOrder</b> to <code>0</code>.</p>  <p class="tablenote"><b>Tip:</b> Refer to <a href="/api-docs/sell/static/marketing/pm-specifying-discounts.html">Configuring discounts for threshold promotions</a> for information and examples on how to combine <b>discountBenefit</b> and <b>discountSpecification</b> to create different types of promotions.</p>',
  ),
  'discountSpecification?': DiscountSpecificationSchema.describe(
    'This container defines the criteria for when the discounts of a promotion trigger, such as the minimum quantity that the buyer must purchase before the promotion kicks in. The promotional discount is applied each time the criteria defined by this container is met.  <p>When configuring the rules that govern when the discounts are applied, populate just one of the following fields in the <b>discountSpecification</b> container:</p>  <ul><li><b>minAmount</b></li> <li><b>minQuantity</b></li> <li><b>forEachQuantity</b></li> <li><b>forEachAmount</b></li></ul>  <p class="tablenote"><b>Important:</b> When configuring <i>volume pricing promotions</i>, only <b>minQuantity</b> is applicable as a <b>discountSpecification</b>. Also, the configuration for <b>minQuantity</b> in a volume pricing configuration is specific. In the first <b>discountSpecification</b> container, set <b>minQuantity</b> to <code>1</code>, and in the second, set <b>minQuantity</b> to <code>2</code>. If you include a third <b>discountRules</b> pair, <b>minQuantity</b> must be set to <code>3</code>, and in a fourth, it must be set to <code>4</code>. Also, you must set a <b>ruleOrder</b> value in each <b>discountRules</b> container. In the first container, <b>discountRules</b> must be set to <code>1</code>, and in each subsequent container, the value be be incremented by 1. For more, see <a href="/api-docs/sell/static/marketing/pm-volume-discounts.html" target="_blank">Configuring volume pricing discounts</a>.</p> <p class="tablenote"><b>Tip:</b> see <a href="/api-docs/sell/static/marketing/pm-specifying-discounts.html" target="_blank">Configuring discounts for threshold promotions</a> for information and examples on how to combine <b>discountBenefit</b> and <b>discountSpecification</b> to create different types of promotions.</p>',
  ),
  'maxDiscountAmount?': AmountSchema.describe(
    "The limit on how much a buyer can save using a <code>CODED_COUPON</code> promotion type. Permitted values are 1-1000. Supported currency codes include USD, GBP, EUR, and AUD. <p class=\"tablenote\"><b>Note:</b> The Currency Code for 'maxDiscountAmount' must be the same as the Currency Code for 'budget'.</p>",
  ),
  'ruleOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'This field indicates the order in which the <b>discountRules</b> are presented. The value specified for this field must equal the associated <b>minQuantity</b> value. <br><br><i>Required if </i> you are creating a volume pricing promotion.',
  ),
}).describe(
  'This complex type defines a promotion as being either a monetary amount or a percentage of a sales price that\'s subtracted from the price of an item or order. <p>Set the amount of the discount and the rules that govern when the discount triggers using the <b>discountBenefit</b> and <b>discountSpecification</b> fields.</p>  <p class="tablenote"><b>Note:</b> In <b>volume pricing promotions</b>, you must configure at least two <b>discountRule</b> containers and at most four.</p>',
)

export type DiscountRule = typeof DiscountRuleSchema.infer

export const InventoryItemSchema = type({
  'inventoryReferenceId?': type('string').describe(
    'The seller\'s inventory reference ID for a listing. Also known as the "SKU" or "custom label," an inventory reference ID is either the ID of the listing or, if the listing has variations (such as a shirt that\'s available in multiple sizes and colors), the ID of the parent listing.',
  ),
}).describe(
  'This type defines the fields for the seller inventory reference IDs (also known as an "SKU" or "custom label").',
)

export type InventoryItem = typeof InventoryItemSchema.infer

export const RuleCriteriaSchema = type({
  'excludeInventoryItems?': type(InventoryItemSchema)
    .array()
    .describe(
      'A list of seller inventory reference IDs to exclude from the promotion.  <br><br><p class="tablenote"><b>Note:</b> The request can have either <b>excludeInventoryItems</b> or <b>excludeListingIds</b> but not both.</p> <b>Maximum:</b> 100 parent items <br><b>Maximum SKU or custom label length:</b> 50 characters',
    ),
  'excludeListingIds?': type('string[]').describe(
    'A list of eBay listing IDs to exclude from the promotion.  <br><br><p class="tablenote"><b>Note:</b> The request can have either <b>excludeInventoryItems</b> or <b>excludeListingIds</b> but not both.</p> <b>Maximum:</b> 100 parent items <br><b>Maximum SKU or custom label length:</b> 50 characters',
  ),
  'markupInventoryItems?': type(InventoryItemSchema)
    .array()
    .describe(
      "A list of SKUs to remove from a markdown promotion. The listed SKUs are 'marked up' to their standard price after being part of the markdown promotion.",
    ),
  'markupListingIds?': type('string[]').describe(
    "A list of listing IDs to remove from a markdown promotion. The listed items are 'marked up' to their standard price after being part of the markdown promotion.",
  ),
  'selectionRules?': type(SelectionRuleSchema)
    .array()
    .describe(
      'The container for the rules that select the items to include in a promotion.  <br><br><i>Required if </i> <b>inventoryCriterionType</b> is set to <code>INVENTORY_BY_RULE</code>. <br><br>For information on using the contained fields, see <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Promotio ">Item promotions</a>.',
    ),
}).describe(
  'This type defines the fields for a set of inventory selection rules.  <br><br><b>Required:</b> When <b>inventoryCriterionType</b> is set to <code>INVENTORY_BY_RULE</code> or <code>INVENTORY_ANY</code>.',
)

export type RuleCriteria = typeof RuleCriteriaSchema.infer

export const InventoryCriterionSchema = type({
  'inventoryCriterionType?': type('string').describe(
    "Indicates how the items to include in the promotion are selected. You can include inventory by ID, using rules, or globally include all your inventory.  For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:InventoryCriterionEnum'>eBay API documentation</a>",
  ),
  'inventoryItems?': type(InventoryItemSchema)
    .array()
    .describe(
      'An array of containers for the seller\'s inventory reference IDs (also known as an "SKU" or "custom label") to be added to the promotion.  <p class="tablenote"><b>Note:</b> The request can have either <b>inventoryItems</b> or <b>listingIds</b>, but not both.</p>  <br><br><b>Required:</b> All listings in a promotion must offer an electronic payment method.  <br><b>Maximum:</b> 500 parent items  <br><b>Maximum SKU or custom label length:</b> 50 characters <br><br><i>Required if </i> <b>InventoryCriterionType</b> is set to <code>INVENTORY_BY_VALUE</code>, you must specify either <b>inventoryItems</b> or <b>listingIds</b>.',
    ),
  'listingIds?': type('string[]').describe(
    'An array of eBay listing IDs to be added to the promotion.  <p class="tablenote"><b>Note:</b> The request can have either <b>inventoryItems</b> or <b>listingIds</b>, but not both.</p>  <br><br><b>Required:</b> All listings in a promotion must offer an electronic payment method.  <br><b>Maximum:</b> 500 parent items  <br><b>Maximum SKU or custom label length:</b> 50 characters <br><br><i>Required if </i> <b>InventoryCriterionType</b> is set to <code>INVENTORY_BY_VALUE</code>, you must specify either <b>inventoryItems</b> or <b>listingIds</b>.',
  ),
  'ruleCriteria?': RuleCriteriaSchema.describe(
    'This container defines a set of inventory selection rules for a promotion.  <br><br>When defining rule criteria, you must limit item exclusions to 100 IDs when you choose from live inventory.  <br><br>Required if  <b>InventoryCriterionEnum</b> is set to <code>INVENTORY_BY_RULE</code> or <code>INVENTORY_ANY</code>.',
  ),
}).describe(
  'This type defines either the selections rules or the list of listing IDs for the promotion. The "listing IDs" are are either the seller\'s item IDs or the eBay listing IDs.',
)

export type InventoryCriterion = typeof InventoryCriterionSchema.infer

export const ItemBasisSchema = type({
  'estimatedValue?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The estimated value of the search impressions for items based on the provided dimensions. <br /><br /><b>Duration:</b> 17 days<br /><br /><b>Total slots:</b> 200 <br /><br /><b>Channel:</b> Dweb, Mweb, Native',
  ),
  'metric?': type('string').describe(
    "The basis of the statistics. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:TargetingMetricsEnum'>eBay API documentation</a>",
  ),
}).describe('A container for details regarding the basis for an item.')

export type ItemBasis = typeof ItemBasisSchema.infer

export const ItemMarkdownStatusSchema = type({
  'listingMarkdownStatus?': type('string').describe(
    "Indicates the state assigned to the markdown promotion using one of the <b>status</b> values. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:ItemMarkdownStatusEnum'>eBay API documentation</a>",
  ),
  'statusChangedDate?': type('string').describe(
    'Identifies the date the last time the state of the promotion changed. Both both markdown and markup events can trigger a status change.',
  ),
  'statusMessage?': type('string').describe(
    'An eBay-assigned text string that describes the status of the promotion.',
  ),
}).describe('This type defines the status of a markdown promotion.')

export type ItemMarkdownStatus = typeof ItemMarkdownStatusSchema.infer

export const SelectedInventoryDiscountSchema = type({
  'discountBenefit?': DiscountBenefitSchema.describe(
    'This container defines the promotional discount as either a monetary amount or a percentage applied to the sales price.',
  ),
  'discountId?': type('string').describe(
    'A unique, eBay-generated ID that you can use to identify the discount. This field is ignored in POST and PUT operations.',
  ),
  'inventoryCriterion?': InventoryCriterionSchema.describe(
    'A container that defines either the listing IDs or the selection rules that specify the items to include in the promotion. Listing IDs can be either eBay listing IDs or a list of the seller\'s inventory reference IDs (know as SKUs or custom labels). See the <b>selectionRules</b> container for the rule criteria you can use to select inventory.  <p class="tablenote"><b>Note:</b> All listings in Promotions Manager promotions must support an electronic payment method.</p>',
  ),
  'ruleOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'For markdown promotions, this field is reserved for future use. <!--This field specifies the precedence of this set of inventory criteria, which is taken into account if an item is selected for multiple discounts by different sets of criteria. The criteria with the highest priority (lowest ruleOrder value) takes precedence over criteria with a lower precedence.-->',
  ),
}).describe(
  'This type defines the fields that describe the discounts applied to a set of inventory items and the order in which the selection rules are applied.',
)

export type SelectedInventoryDiscount = typeof SelectedInventoryDiscountSchema.infer

export const ItemPriceMarkdownSchema = type({
  'applyFreeShipping?': type('boolean').describe(
    'If set to <code>true</code>, free shipping is applied to the first shipping service specified for the item. The first domestic shipping option is set to "free shipping," regardless if the shipping <b>optionType</b> for that service is set to <code>FLAT_RATE</code>, <code>CALCULATED</code>, or <code>NOT_SPECIFIED</code> (freight). This flag essentially adds free shipping as a promotional bonus. <br><br><b>Default:</b> <code>false</code>',
  ),
  'autoSelectFutureInventory?': type('boolean').describe(
    'If set to <code>true</code>, eBay will automatically add inventory items to the markdown promotion if they meet the <b>selectedInventoryDiscounts</b> criteria specified for the markdown promotion.  <br><br><b>Default:</b> <code>false</code>',
  ),
  'blockPriceIncreaseInItemRevision?': type('boolean').describe(
    "If set to <code>true</code>, price increases (including removing the free shipping flag) are blocked and an error message is returned if a seller attempts to adjust the price of an item that's partaking in this markdown promotion. If set to <code>false</code>, an item is dropped from the markdown promotion if the seller adjusts the price.  <br><br><b>Default:</b> <code>false</code>",
  ),
  'description?': type('string').describe(
    'This field is required if you are configuring an MARKDOWN_SALE promotion. <br><br>This is the seller-defined "tag line" for the offer, such as "Save on designer shoes." A tag line appears under the "offer-type text" that is generated for the promotion. The text is displayed on the offer tile that is shown on the seller\'s <b>All Offers</b> page and on the event page for the promotion.  <p class="tablenote"><b>Note:</b> Offer-type text is a teaser that\'s presented throughout the buyer\'s journey through the sales flow and is generated by eBay. This text is not editable by the seller&mdash;it\'s derived from the settings in the <b>discountRules</b> and <b>discountSpecification</b> fields&mdash;and can be, for example, "20% off".</p>  <br><b>Maximum length:</b> 50',
  ),
  'endDate?': type('string').describe(
    'The date and time the promotion ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). The value supplied for <b>endDate</b> must be at least 24 hours after the value supplied for the <b>startDate</b> of the markdown promotion.<br><br>For display purposes, convert this time into the local time of the seller.  <br><br><b>Max value:</b><ul><li><code>14</code> days for the AT, CH, DE, ES, FR, IE, IT, and UK, marketplaces.</li>  <li><code>45</code> days for all other marketplaces.</li></ul>',
  ),
  'marketplaceId?': type('string').describe(
    "The eBay marketplace ID of the site where the markdown promotion is hosted. Markdown promotions are supported on all eBay marketplaces. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
  ),
  'name?': type('string').describe(
    "The seller-defined name or 'title' of the promotion that the seller can use to identify a promotion. This label is not displayed in end-user flows.  <br><br><b>Maximum length:</b> 90",
  ),
  'priority?': type('string').describe(
    "This field is ignored in markdown promotions. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionPriorityEnum'>eBay API documentation</a>",
  ),
  'promotionImageUrl?': type('string').describe(
    "Required for CODED_COUPON, MARKDOWN_SALE, and ORDER_DISCOUNT promotions, populate this field with a URL that points to an image to be used with the promotion. This image is displayed on the seller's <b>All Offers</b> page. The URL must point to either JPEG or PNG image and it must be a minimum of 500x500 pixels in dimension and cannot exceed 12Mb in size.",
  ),
  'promotionStatus?': type('string').describe(
    "The current status of the promotion. When creating a new promotion, you must set this value to either <code>DRAFT</code> or <code>SCHEDULED</code>.  <br><br>Note that you must set this value to <code>SCHEDULED</code> when you update a <b>RUNNING</b> promotion. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionStatusEnum'>eBay API documentation</a>",
  ),
  'selectedInventoryDiscounts?': type(SelectedInventoryDiscountSchema)
    .array()
    .describe(
      'A list that defines the sets of selected items for the markdown promotion and the discount specified for promotion.',
    ),
  'startDate?': type('string').describe(
    'The date and time the promotion starts in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.',
  ),
}).describe('This type defines the fields used to describe an item price markdown promotion.')

export type ItemPriceMarkdown = typeof ItemPriceMarkdownSchema.infer

export const ItemPromotionSchema = type({
  'applyDiscountToSingleItemOnly?': type('boolean').describe(
    'This flag is relevant in only when <b>promotionType</b> is set to <code>VOLUME_DISCOUNT</code>. For details on volume pricing promotions, see <a href="/api-docs/sell/static/marketing/pm-volume-discounts.html">Configuring volume pricing discounts</a>.  <br><br>If set to <code>true</code>, the discount is applied only when the buyer purchases multiple quantities of a single item in the promotion. Otherwise, the promotional discount applies to multiple quantities of any items in the promotion. Different variations of a multi-variation item are considered to be the same item. Note that this flag is not relevant if the <b>inventoryCriterion</b> container identifies a single listing ID for the promotion.',
  ),
  'budget?': AmountSchema.describe(
    'This sets the budget for the <code>CODED_COUPON</code> promotion type. Supported values range from 100-1000000. Supported currency codes include USD, GBP, EUR, and AUD. <p class="tablenote"><b>Note:</b> The budget value for an active or paused promotion can not be decreased.</p> <p class="tablenote"><b>Note:</b> The Currency Code for \'budget\' must be the same as the Currency Code for \'maxDiscountAmount\'.</p>',
  ),
  'couponConfiguration?': CouponConfigurationSchema.describe(
    'The configuration of a coded coupon promotion.',
  ),
  'description?': type('string').describe(
    'This is the seller-defined "tag line" for the offer, such as "Save on designer shoes."  <br><br>The tag line appears under the "offer-type text" that is generated for the promotion and is displayed on the offer tile that\'s shown on the seller\'s <b>All Offers</b> page, and on the event page for the promotion.  <p class="tablenote"><b>Note:</b> Offer-type text is a teaser that\'s presented throughout the buyer\'s journey through the sales flow and is generated by eBay. The offer-type text is not editable by the seller&mdash;it\'s derived from the settings in the <b>discountRules</b> and <b>discountSpecification</b> fields&mdash;and can be, for example, "Extra 20% off when you buy 3+".</p>  <br><b>Maximum length:</b> 50 <br><br><i>Required if</i> you are configuring CODED_COUPON, ORDER_DISCOUNT, or MARKDOWN_SALE promotions (and not valid for VOLUME_DISCOUNT promotions).',
  ),
  'discountRules?': type(DiscountRuleSchema)
    .array()
    .describe(
      'This container defines a promotion using the following two required fields: <ul><li><b>discountBenefit</b> &ndash; Defines a discount as either a monetary amount or a percentage that is subtracted from the sales price of an item, a set of items, or an order.</li>  <li><b>discountSpecification</b> &ndash; Defines a set of rules that determine when the promotion is applied.</li></ul> <p class="tablenote"><b>Note:</b> For volume pricing, you must specify at least two and not more than four <b>discountBenefit</b>/<b>discountSpecification</b> pairs. In addition, you must define each set of rules with a <b>ruleOrder</b> value that corresponds with the order of volume discounts you present.</p>  <p><b>Tip:</b> Refer to <a href="/api-docs/sell/static/marketing/pm-specifying-discounts.html">Specifying item promotion discounts</a> for information and examples on how to combine <b>discountBenefit</b> and <b>discountSpecification</b> to create different types of promotions.</p>',
    ),
  'endDate?': type('string').describe(
    'The date and time the promotion ends in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.',
  ),
  'inventoryCriterion?': InventoryCriterionSchema.describe(
    'A container that defines either the listing IDs or the selection rules that specify the items to include in the promotion. Listing IDs can be either eBay listing IDs or a list of the seller\'s inventory reference IDs (know as SKUs or custom labels). See the <b>selectionRules</b> container for the rule criteria you can use to select inventory.  <p class="tablenote"><b>Note:</b> All listings in Promotions Manager promotions must support an electronic payment method.</p>',
  ),
  'marketplaceId?': type('string').describe(
    "The eBay marketplace ID of the site where the threshold promotion is hosted. Threshold promotions are currently supported on a limited number of eBay marketplaces.  <p><b>Valid values:</b></p>  <ul><li><code>EBAY_AU</code> = Australia</li> <li><code>EBAY_DE</code> = Germany</li> <li><code>EBAY_ES</code> = Spain</li> <li><code>EBAY_FR</code> = France</li> <li><code>EBAY_GB</code> = Great Britain</li> <li><code>EBAY_IT</code> = Italy</li> <li><code>EBAY_US</code> = United States</li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
  ),
  'name?': type('string').describe(
    'The seller-defined name or "title" of the promotion that the seller can use to identify a promotion. This label is not displayed in end-user flows.  <br><br><b>Maximum length:</b> 90',
  ),
  'priority?': type('string').describe(
    "Applicable for only <b>ORDER_DISCOUNT</b> promotions, this field indicates the precedence of the promotion, which is used to determine the position of a promotion on the seller's <b>All Offers</b> page. If an item is associated with multiple promotions, the promotion with the higher priority takes precedence. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionPriorityEnum'>eBay API documentation</a>",
  ),
  'promotionImageUrl?': type('string').describe(
    "Required for CODED_COUPON, MARKDOWN_SALE, and ORDER_DISCOUNT promotions, and not valid for VOLUME_DISCOUNT promotions.  <br><br>Populate this field with a URL that points to an image to be used with the promotion. This image is displayed on the seller's <b>All Offers</b> page. The URL must point to either JPEG or PNG image and it must be a minimum of 500x500 pixels in dimension and cannot exceed 12Mb in size.",
  ),
  'promotionStatus?': type('string').describe(
    "The current status of the promotion. When creating a new promotion, this value must be set to either <code>DRAFT</code> or <code>SCHEDULED</code>.  <br><br>Note that you must set this value to <code>SCHEDULED</code> when you update a <b>RUNNING</b> promotion. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionStatusEnum'>eBay API documentation</a>",
  ),
  'promotionType?': type('string').describe(
    'Use this field to specify the type of the promotion you are creating. <p>The supported types are:</p> <ul><li><code>CODED_COUPON</code> &ndash; A coupon code promotion set with <b>createItemPromotion</b>.</li> <li><code>MARKDOWN_SALE</code> &ndash; A markdown promotion set with <b>createItemPriceMarkdownPromotion</b>.</li> <li><code>ORDER_DISCOUNT</code> &ndash; A threshold promotion set with <b>createItemPromotion</b>.</li> <li><code>VOLUME_DISCOUNT</code> &ndash; A volume pricing promotion set with <b>createItemPromotion</b>.</li></ul> <p>See the <a href="/api-docs/sell/static/marketing/promotions-manager.html" target="_blank">Promotions Manager</a> documentation for details.</p> <p><i>Required if </i> you are creating a volume pricing promotion (<code>VOLUME_DISCOUNT</code>).</p> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionTypeEnum\'>eBay API documentation</a>',
  ),
  'startDate?': type('string').describe(
    'The date and time the promotion starts in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.',
  ),
}).describe(
  'This type defines the fields that describe a threshold promotion and includes the promotional discount, the items included in the promotion, and the rules that specify when the promotion is applied.',
)

export type ItemPromotion = typeof ItemPromotionSchema.infer

export const ItemPromotionResponseSchema = type({
  'applyDiscountToSingleItemOnly?': type('boolean').describe(
    'If set to <code>true</code>, the discount is applied only when the buyer purchases multiple quantities of a single item in the promotion. Otherwise, the promotional discount applies to multiple quantities of any items in the promotion. Different variations of a multi-variation item are considered to be the same item. Note that this flag is not relevant if the <b>inventoryCriterion</b> container identifies a single listing ID for the promotion.',
  ),
  'budget?': AmountSchema.describe(
    'This sets the budget for the <code>CODED_COUPON</code> promotion type. Supported values range from 100-1000000. Supported currency codes include USD, GBP, EUR, and AUD. <p class="tablenote"><b>Note:</b> The budget value for an active or paused promotion can not be decreased.</p> <p class="tablenote"><b>Note:</b> The Currency Code for \'budget\' must be the same as the Currency Code for \'maxDiscountAmount\'.</p>',
  ),
  'couponConfiguration?': CouponConfigurationSchema.describe(
    'The configuration of a coded coupon promotion.',
  ),
  'description?': type('string').describe(
    'Required for CODED_COUPON promotions, this is the seller-defined "tag line" for the offer, such as "Save on designer shoes." The tag line appears under the "offer-type text" that is generated for the promotion and is displayed under the offer tile that is shown on the seller\'s <b>All Offers</b> page and on the event page for the promotion.  This tag line is not used with volume pricing promotions. <p class="tablenote"><b>Note:</b> Offer-type text is a teaser that\'s presented throughout the buyer\'s journey through the sales flow and is generated by eBay. This text is not editable by the seller&mdash;it\'s derived from the settings in the <b>discountRules</b> and <b>discountSpecification</b> fields&mdash;and can be, for example, "Extra 20% off when you buy 3+".</p>  <br><b>Maximum length:</b> 50',
  ),
  'discountRules?': type(DiscountRuleSchema)
    .array()
    .describe(
      'A list containing the promotion benefits (<b>discountRule</b>) and the rules that define when the benefit is applied (<b>discountSpecification</b>).',
    ),
  'endDate?': type('string').describe(
    'The date and time the promotion ends in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.',
  ),
  'inventoryCriterion?': InventoryCriterionSchema.describe(
    "Returns either an array of listing IDs or the selection rules used to specify the items included in the promotion. Listing IDs can be either eBay listing IDs or an array of seller's inventory reference IDs (know as SKUs or custom labels). See the <b>selectionRules</b> container for the rule criteria you can use to select inventory.",
  ),
  'marketplaceId?': type('string').describe(
    'The eBay marketplace ID of the site where the threshold promotion is hosted. Threshold promotions are currently supported on a limited number of eBay marketplaces.  <p><b>Valid values:</b></p>  <ul class="compact"><li><code>EBAY_AU</code> = Australia</li> <li><code>EBAY_DE</code> = Germany</li> <li><code>EBAY_ES</code> = Spain</li> <li><code>EBAY_FR</code> = France</li> <li><code>EBAY_GB</code> = Great Britain</li> <li><code>EBAY_IT</code> = Italy</li> <li><code>EBAY_US</code> = United States</li></ul> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum\'>eBay API documentation</a>',
  ),
  'name?': type('string').describe(
    'The seller-defined name or "title" of the promotion that the seller can use to identify a promotion. This label is not displayed in end-user flows.  <br><br><b>Maximum length:</b> 90',
  ),
  'priority?': type('string').describe(
    "Applicable for only <b>ORDER_DISCOUNT</b> promotions, this field indicates the precedence of the promotion, which eBay uses to determine the position of a promotion on the seller's <b>All Offers</b> page. If an item is associated with multiple promotions, the promotion with the higher priority takes precedence. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionPriorityEnum'>eBay API documentation</a>",
  ),
  'promotionId?': type('string').describe(
    "A unique eBay-assigned ID for the promotion that's generated when the promotion is created.",
  ),
  'promotionImageUrl?': type('string').describe(
    "Required for CODED_COUPON, MARKDOWN_SALE, and ORDER_DISCOUNT promotions, and not applicable for <b>VOLUME_DISCOUNT</b> promotions, this field is a URL that points to an image for the promotion. This image is displayed on the seller's <b>All Offers</b> page. The URL must point to either JPEG or PNG image and it must be a minimum of 500x500 pixels in dimension and cannot exceed 12Mb in size.",
  ),
  'promotionStatus?': type('string').describe(
    "The current status of the promotion. When creating a new promotion, this value must be set to either <code>DRAFT</code> or <code>SCHEDULED</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionStatusEnum'>eBay API documentation</a>",
  ),
  'promotionType?': type('string').describe(
    "Indicates the type of the promotion, either <code>CODED_COUPON</code>, <code>MARKDOWN_SALE</code>, <code>ORDER_DISCOUNT</code>, or <code>VOLUME_DISCOUNT</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionTypeEnum'>eBay API documentation</a>",
  ),
  'startDate?': type('string').describe(
    'The date and time the promotion starts in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.',
  ),
}).describe('This complex type defines the fields returned for an item (threshold) promotion.')

export type ItemPromotionResponse = typeof ItemPromotionResponseSchema.infer

export const ListingDetailSchema = type({
  'currentPrice?': AmountSchema.describe(
    'The container that returns the current price of the listing.',
  ),
  'freeShipping?': type('boolean').describe(
    'If set to <code>true</code>, the seller pays for the shipping (or that the item is marked for local pickup only) In this case, the listing does not have an associated shipping cost for the first listed domestic-shipping option (even if the first domestic-shipping option specifies a flat-rate or calculated shipping option). If <code>false</code>, the buyer is required to pay for a flat-rate or calculated cost shipping service.',
  ),
  'inventoryReferenceId?': type('string').describe(
    'The seller\'s inventory reference ID for a listing. Also known as the "SKU" or "custom label," an inventory reference ID is either the ID of the listing or, if the listing has variations (such as a shirt that\'s available in multiple sizes and colors), the ID of the parent listing.',
  ),
  'inventoryReferenceType?': type('string').describe(
    'Indicates the type of the <b>inventoryReferenceId</b>, which can be either a single-SKU or a multi-SKU listing (<code>INVENTORY_ITEM</code> and <code>INVENTORY_ITEM_GROUP</code>, respectively).  <br><br><b>Note:</b> This value is not currently returned in the response.',
  ),
  'listingCategoryId?': type('string').describe(
    'The ID of the category that listing belongs to. The ID is a numeric and unique identifier for the category that is assigned by eBay.',
  ),
  'listingCondition?': type('string').describe(
    'An eBay-assigned value that indicates condition of the associated item. For more information, see <a href="/api-docs/sell/static/metadata/condition-id-values.html">Item condition ID and name values</a>.',
  ),
  'listingConditionId?': type('string').describe(
    'The ID of the condition associated with the item. For more information, see <a href="/api-docs/sell/static/metadata/condition-id-values.html">Item condition ID and name values</a>.<br /><br /><span class="tablenote"><b>Note: </b> This value is not currently returned in the response.</span>',
  ),
  'listingId?': type('string').describe(
    'A unique eBay-assigned ID that is generated when the item is listed.',
  ),
  'listingPromotionStatuses?': type(ItemMarkdownStatusSchema)
    .array()
    .describe(
      'A list of the status values assigned to the item and the date that each new status was assigned.',
    ),
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items being sold in the listing.',
  ),
  'storeCategoryId?': type('string').describe(
    'Store CategoryId (if any) that to which the listing belongs. This field is blank if there is no seller Store category ID.',
  ),
  'title?': type('string').describe(
    'The seller-defined title of the listing that a seller can use to identify the item.  This label is not displayed in end-user flows.',
  ),
}).describe('This type defines the fields that describe a listing that is in a promotion.')

export type ListingDetail = typeof ListingDetailSchema.infer

export const ItemsPagedCollectionSchema = type({
  'href?': type('string').describe('The URI of the current page of results from the result set.'),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
  ),
  'listings?': type(ListingDetailSchema)
    .array()
    .describe('An array of the listings associated with a promotion.'),
  'next?': type('string').describe(
    'The URI for the following page of results. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048',
  ),
  'offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
  ),
  'prev?': type('string').describe(
    'The URI for the preceding page of results. This value is returned only if there is a previous page of results to display from the result set. <br><br><b>Max length</b>: 2048',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of items retrieved in the result set.  <br><br>If no items are found, this field is returned with a value of <code>0</code>.',
  ),
  'warnings?': type(ErrorSchema)
    .array()
    .describe(
      'A list of warnings that were generated by the request. Warning do not stop processing, but should be checked to ensure that the response contains the correct information.',
    ),
}).describe(
  'This type defines the fields for a paginated result set of promotions. The response consists of 0 or more sequenced pages that are returned from the complete <i>result set</i>, where each page consists of 0 or more items.',
)

export type ItemsPagedCollection = typeof ItemsPagedCollectionSchema.infer

export const KeywordSchema = type({
  'adGroupId?': type('string').describe(
    'This field identifies the ad group that the keyword is associated with.',
  ),
  'bid?': AmountSchema.describe(
    'The bid associated with the keyword. This container will not be returned if the keyword does not have a defined bid value.',
  ),
  'keywordId?': type('string').describe('The unique identifier of a keyword.'),
  'keywordStatus?': type('string').describe(
    "The status of the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:KeywordStatusEnum'>eBay API documentation</a>",
  ),
  'keywordText?': type('string').describe('The text of the keyword.'),
  'matchType?': type('string').describe(
    "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
  ),
}).describe(
  'A type that contains the details for keywords that are associated with an ad group.<br /><br /><span class="tablenote"><b>Note:</b> This type only applies to the Cost Per Click (CPC) funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span>',
)

export type Keyword = typeof KeywordSchema.infer

export const KeywordPagedCollectionResponseSchema = type({
  'href?': type('string').describe('The URI of the current page of results from the result set.'),
  'keywords?': type(KeywordSchema)
    .array()
    .describe(
      'This array contains all of the keywords that match the request criteria. Keywords will be sorted by adGroupId, regardless of whether you searched for keywords across the entire campaign, or if you searched for keywords within one or specific ad groups.',
    ),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of keywords returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
  ),
  'next?': type('string').describe(
    'The call URI that can be used to retrieve the next page in the result set. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048',
  ),
  'offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
  ),
  'prev?': type('string').describe(
    'The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results. <br><br><b>Max length</b>: 2048',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of keywords retrieved in the result set.  <br><br>If no keywords are found, this field is returned with a value of <code>0</code>.',
  ),
}).describe('A type that defines the keywords of the paged collection.')

export type KeywordPagedCollectionResponse = typeof KeywordPagedCollectionResponseSchema.infer

export const KeywordRequestSchema = type({
  'keywordText?': type('string').describe(
    'The text of the keyword. Keywords are not case sensitive and compound words can be used without additional encoding (for example, tennis ball).<br /><br /><b>Maximum number of characters: </b>100 <br /><br /><b>Maximum number of words: </b>10 ',
  ),
  'matchType?': type('string').describe(
    "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
  ),
}).describe('A type that defines the fields used by the <b>Keyword</b> method.')

export type KeywordRequest = typeof KeywordRequestSchema.infer

export const MetricMetadataSchema = type({
  'dataType?': type('string').describe(
    "The data type of the returned metric value. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:DataTypeEnum'>eBay API documentation</a>",
  ),
  'metricKey?': type('string').describe('The name of the metric.'),
}).describe('This type defines the name and data type of a metric.')

export type MetricMetadata = typeof MetricMetadataSchema.infer

export const NegativeKeywordSchema = type({
  'adGroupId?': type('string').describe(
    'An ad group ID that is generated when an ad group is first created and associated with a campaign.<br /><br /><span class="tablenote"><b>Note:</b> You can call the  <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to retrieve the ad group IDs for a seller.</span>',
  ),
  'campaignId?': type('string').describe(
    'A unique eBay-assigned ID for a campaign. This ID is generated when a campaign is created.',
  ),
  'negativeKeywordId?': type('string').describe(
    'A unique eBay-assigned ID for a negative keyword. This keyword ID will be generated for each successfully created negative keyword.',
  ),
  'negativeKeywordMatchType?': type('string').describe(
    'A field that defines the match type for the negative keyword.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Broad matching of negative keywords is not currently supported.</span><br /><b>Valid Values:</b><ul><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordMatchTypeEnum\'>eBay API documentation</a>',
  ),
  'negativeKeywordStatus?': type('string').describe(
    "A field that defines the status of the negative keyword. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordStatusEnum'>eBay API documentation</a>",
  ),
  'negativeKeywordText?': type('string').describe('The text for the negative keyword.'),
}).describe('A type that defines the fields for a negative keyword.')

export type NegativeKeyword = typeof NegativeKeywordSchema.infer

export const NegativeKeywordPagedCollectionResponseSchema = type({
  'href?': type('string').describe('The URI of the current page of results from the result set.'),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
  ),
  'negativeKeywords?': type(NegativeKeywordSchema)
    .array()
    .describe('A list of negative keywords returned in the paginated collection.'),
  'next?': type('string').describe(
    'The call URI that can be used to retrieve the next page in the result set. This value is returned only if there is an additional page of results to display from the result set.',
  ),
  'offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter.<br /><br /><b>Default:</b> <code>0</code><br /><br /><span class="tablenote"><b>Note: </b>The items in a paginated result set use a zero-based list, where the first item in the list has an offset of <code>0</code>.</span>',
  ),
  'prev?': type('string').describe(
    'The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results.',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of result sets in the paginated collection.',
  ),
}).describe('A type that defines the negative keywords, returned in a paged collection.')

export type NegativeKeywordPagedCollectionResponse =
  typeof NegativeKeywordPagedCollectionResponseSchema.infer

export const PromotionDetailSchema = type({
  'couponCode?': type('string').describe(
    'A unique code that buyers can use during checkout to receive a discount. The code must be unique across eBay.',
  ),
  'description?': type('string').describe(
    'This is the seller-defined "tag line" for the offer, such as "Save on designer shoes." Tag lines appear under the "offer-type text" that is generated for a promotion and displayed under the offer tile that is shown on the seller\'s <b>All Offers</b> page and on the promotion\'s event page.  <p class="tablenote"><b>Note:</b> Offer-type text is a teaser that\'s presented throughout the buyer\'s journey through the sales flow and is generated by eBay. This text is not editable by the seller&mdash;it\'s derived from the settings in the <b>discountRules</b> and <b>discountSpecification</b> fields&mdash;and can be, for example, "Extra 20% off when you buy 3+".</p>  <br><b>Maximum length:</b> 50 <br><br><i>Required if</i> you are configuring ORDER_DISCOUNT or MARKDOWN_SALE promotions (and not valid for VOLUME_DISCOUNT promotions).',
  ),
  'endDate?': type('string').describe(
    'The date and time the promotion ends in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.',
  ),
  'marketplaceId?': type('string').describe(
    'The eBay marketplace ID of the site where the promotion is hosted. Threshold promotions are supported on a select set of marketplaces while markdown promotions are supported on all eBay marketplaces. <p><b>Valid values for threshold promotions are as follows:</b></p>  <ul class="compact"><li><code>EBAY_AU</code> = Australia</li> <li><code>EBAY_DE</code> = Germany</li> <li><code>EBAY_ES</code> = Spain</li> <li><code>EBAY_FR</code> = France</li> <li><code>EBAY_GB</code> = Great Britain</li> <li><code>EBAY_IT</code> = Italy</li> <li><code>EBAY_US</code> = United States</li></ul> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum\'>eBay API documentation</a>',
  ),
  'name?': type('string').describe(
    'The seller-defined name or "title" of the promotion, such as "Buy 1 Get 1", that the seller can use to identify a promotion. This label is not displayed in end-user flows.  <br><br><b>Maximum length:</b> 90',
  ),
  'priority?': type('string').describe(
    "Applicable for only <b>ORDER_DISCOUNT</b> promotions, this field indicates the precedence of the promotion, which is used to determine the position of a promotion on the seller's <b>All Offers</b> page. If an item is associated with multiple promotions, the promotion with the higher priority takes precedence. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionPriorityEnum'>eBay API documentation</a>",
  ),
  'promotionHref?': type('string').describe('The URI of the promotion details.'),
  'promotionId?': type('string').describe(
    "A unique eBay-assigned ID for the promotion that's generated when the promotion is created.",
  ),
  'promotionImageUrl?': type('string').describe(
    "Required for CODED_COUPON, MARKDOWN_SALE, and ORDER_DISCOUNT promotions, and not applicable for <b>VOLUME_DISCOUNT</b> promotions, this field is a URL that points to an image for the promotion. This image is displayed on the seller's <b>All Offers</b> page. The URL must point to either JPEG or PNG image and it must be a minimum of 500x500 pixels in dimension and cannot exceed 12Mb in size.",
  ),
  'promotionStatus?': type('string').describe(
    "The current status of the promotion. When creating a new promotion, you must set this value to either <code>DRAFT</code> or <code>SCHEDULED</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionStatusEnum'>eBay API documentation</a>",
  ),
  'promotionType?': type('string').describe(
    "Indicates type of the promotion, either <code>CODED_COUPON</code>, <code>MARKDOWN_SALE</code>, <code>ORDER_DISCOUNT</code>, or <code>VOLUME_DISCOUNT</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionTypeEnum'>eBay API documentation</a>",
  ),
  'startDate?': type('string').describe(
    'The date and time the promotion starts in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.',
  ),
}).describe(
  'This type defines the fields that describe a promotion. This includes all the information about a promotion except for the listings that are a part of the promotion.',
)

export type PromotionDetail = typeof PromotionDetailSchema.infer

export const PromotionReportDetailSchema = type({
  'averageItemDiscount?': AmountSchema.describe(
    'The <i>average item discount</i> is the average discount that has been applied to each item in a promotion. This value is calculated as follows:  <br><br><b>totalDiscount</b> / <b>itemsSoldQuantity</b> = <b>averageItemDiscount</b>',
  ),
  'averageItemRevenue?': AmountSchema.describe(
    'The <i>average item revenue</i> is the average revenue that has been received for each item in a promotion. This value is calculated as follows:  <br><br><b>totalSales</b> / <b>itemsSoldQuantity</b> = <b>averageItemRevenue</b>',
  ),
  'averageOrderDiscount?': AmountSchema.describe(
    'The <i>average order discount</i> is the average discount that has been applied to each order in a promotion. This value is calculated as follows:  <br><br><b>totalDiscount</b> / <b>numberOfOrdersSold</b> = <b>averageOrderDiscount</b>',
  ),
  'averageOrderRevenue?': AmountSchema.describe(
    'The <i>average order revenue</i> is the average revenue that has been received for each order in a promotion. This value is calculated as follows:  <br><br><b>totalSales</b> / <b>numberOfOrdersSold</b> = <b>averageOrderRevenue</b>',
  ),
  'averageOrderSize?': type('string').describe(
    'The <i>average order size</i> is the average number of items that each order contained in a promotion. This value is calculated as follows:  <br><br><b>itemsSoldQuantity</b> / <b>numberOfOrdersSold</b> = <b>averageOrderSize</b> ',
  ),
  'baseSale?': AmountSchema.describe(
    'This is the monetary amount of items purchased in a promotion where the threshold <i>wasn\'t met</i>, so the discount was not applied.  <br><br>For example, suppose you\'re running a "Buy 1, get 1 at 50%" promotion on $5 socks. One buyer purchased only one pair of socks, so they pay the full price of $5. Here, your <b>baseSale</b> amount would be $5.',
  ),
  'itemsSoldQuantity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'This is the quantity of items purchased in a threshold promotion where the threshold <i>has been met</i> and the discount was applied. <br><br>For example, suppose you\'re running a "Buy 1, get 1 at 50%" promotion on $5 socks. One buyer purchases two pairs of socks, so they pay $7.50 for both pairs (rather than the full price of $10). Your number of items sold (<b>itemsSoldQuantity</b>) would be 2 and you number of orders sold (<b>numberOfOrdersSold</b>) would be 1.',
  ),
  'numberOfOrdersSold?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'This is the number of orders sold in a threshold promotion where the threshold <i>has been met</i> and the discount was applied. <br><br>For example, suppose you\'re running a "Buy 1, get 1 at 50%" promotion on $5 socks. One buyer purchases two pairs of socks, so they pay $7.50 for both pairs (rather than the full price of $10). Your <b>numberOfOrdersSold</b> would be 1 and your <b>itemsSoldQuantity</b> would be 2.',
  ),
  'percentageSalesLift?': type('string').describe(
    'The <i>percentage sales lift</i> is the total dollar amount gained due to promotions. This value is calculated as follows:  <br><br> <b>promotionSale</b> / <b>totalSale</b> =  <b>percentageSalesLift</b> ',
  ),
  'promotionHref?': type('string').describe('The URI of the promotion report.'),
  'promotionId?': type('string').describe(
    "A unique eBay-assigned ID for the promotion that's generated when the promotion is created.",
  ),
  'promotionReportId?': type('string').describe(
    'The unique eBay-assigned ID of the promotion report that is generated when the report is created.',
  ),
  'promotionSale?': AmountSchema.describe(
    'This is the monetary amount of the items sold in a threshold promotion where the threshold <i>has been met</i> and the discount was applied.  <br><br>For example, suppose you\'re running a "Buy 1, get 1 at 50%" promotion on $5 socks. One buyer purchases two pairs of socks, so they pay $7.50 for both pairs (rather than the full price of $10). Your <b>promotionSale</b> amount would be $7.50.',
  ),
  'promotionType?': type('string').describe(
    "Indicates the type of the promotion, either <code>CODED_COUPON</code>, <code>MARKDOWN_SALE</code>, <code>ORDER_DISCOUNT</code>, or <code>VOLUME_DISCOUNT</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionTypeEnum'>eBay API documentation</a>",
  ),
  'totalDiscount?': AmountSchema.describe(
    'This is the monetary discount amount applied to the sale of items in a threshold promotion where the threshold <i>has been met</i> and the discount was applied.  <br><br>For example, suppose you\'re running a "Buy 1, get 1 at 50%" promotion on $5 socks. One buyer purchases two pairs of socks, so they pay $7.50 for both pairs (rather than the full price of $10). Your <b>totalDiscount</b> amount would be $2.50.',
  ),
  'totalSale?': AmountSchema.describe(
    'This is the total monetary sales amount of all items sold in a promotion. <br><br>For example, suppose you\'re running a "Buy 1, get 1 at 50%" promotion on $5 socks. You make one sale where the buyer purchases only one pair of socks and they pay the full price of $5 (<b>baseSale</b>). You make a second sale where the buyer purchases two pairs of socks and they pay $7.50, for both pairs (<b>promotionSale</b>). Your <b>totalSale</b> would be $12.50. This value is calculated as follows:  <br><br><b>baseSale</b> + <b>promotionSale</b> = <b>totalSale</b>',
  ),
}).describe('This type defines the fields in a promotion-level report.')

export type PromotionReportDetail = typeof PromotionReportDetailSchema.infer

export const PromotionsPagedCollectionSchema = type({
  'href?': type('string').describe('The URI of the current page of results from the result set.'),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
  ),
  'next?': type('string').describe(
    'The URI for the following page of results. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048',
  ),
  'offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
  ),
  'prev?': type('string').describe(
    'The URI for the preceding page of results. This value is returned only if there is a previous page of results to display from the result set. <br><br><b>Max length</b>: 2048',
  ),
  'promotions?': type(PromotionDetailSchema)
    .array()
    .describe(
      'A list containing the details of each returned promotion. This includes all the information about the promotions except for the listings that are part of the promotions.',
    ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of items retrieved in the result set.  <br><br>If no items are found, this field is returned with a value of <code>0</code>.',
  ),
}).describe(
  'This type defines the fields in a paginated result set of seller promotions. The response consists of 0 or more sequenced pages that are returned from the complete <i>result set</i>, where each page consists of 0 or more items.',
)

export type PromotionsPagedCollection = typeof PromotionsPagedCollectionSchema.infer

export const PromotionsReportPagedCollectionSchema = type({
  'href?': type('string').describe('The URI of the current page of results from the result set.'),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
  ),
  'next?': type('string').describe(
    'The URI for the following page of results. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048',
  ),
  'offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
  ),
  'prev?': type('string').describe(
    'The URI for the preceding page of results. This value is returned only if there is a previous page of results to display from the result set. <br><br><b>Max length</b>: 2048',
  ),
  'promotionReports?': type(PromotionReportDetailSchema)
    .array()
    .describe('A list of <b>promotionReports</b> contained in the paginated result set.'),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of items retrieved in the result set.  <br><br>If no items are found, this field is returned with a value of <code>0</code>.',
  ),
}).describe(
  'This type defines the fields in a paginated result set of promotion-level reports. The response consists of 0 or more sequenced pages that are returned from the complete <i>result set</i>, where each page consists of 0 or more items.',
)

export type PromotionsReportPagedCollection = typeof PromotionsReportPagedCollectionSchema.infer

export const ProposedBidSchema = type({
  'currency?': type('string').describe(
    'The base currency applied to the <b>value</b> field to establish a monetary amount.  <br><br>The currency is represented as a 3-letter <a href="https://www.iso.org/iso-4217-currency-codes.html " title="https://www.iso.org " target="_blank">ISO 4217</a> currency code. For example, the code for the Canadian Dollar is <code>CAD</code>.  <br><br><b>Default:</b> The default currency of the eBay marketplace that hosts the listing. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/ba:CurrencyCodeEnum\'>eBay API documentation</a>',
  ),
  'rangeEnd?': type('string').describe('The end of the range specified for the bid.'),
  'rangeStart?': type('string').describe('The start of the range specified for the bid.'),
  'value?': type('string').describe('The value of the proposed bid.'),
}).describe('A type that defines the data for a payment amount, such as the sale price.')

export type ProposedBid = typeof ProposedBidSchema.infer

export const ReportMetadataSchema = type({
  'dimensionMetadata?': type(DimensionMetadataSchema)
    .array()
    .describe('A list containing the metadata for the dimension used in the report.'),
  'maxNumberOfDimensionsToRequest?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The maximum number of dimensions that can be requested for the specified report type.',
  ),
  'maxNumberOfMetricsToRequest?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The maximum number of metrics that can be requested for the specified report type.'),
  'metricMetadata?': type(MetricMetadataSchema)
    .array()
    .describe('A list containing the metadata for the metrics in the report.'),
  'reportType?': type('string').describe(
    'The <b>report_type</b>, as specified in the request to create the report task.<br/><br/><span class="tablenote"><b>Note:</b> INVENTORY_PERFORMANCE_REPORT is not currently available; availability date is pending.</span> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/plr:ReportTypeEnum\'>eBay API documentation</a>',
  ),
}).describe('This type defines the fields included in the report.')

export type ReportMetadata = typeof ReportMetadataSchema.infer

export const ReportMetadatasSchema = type({
  'reportMetadata?': type(ReportMetadataSchema)
    .array()
    .describe('A list of the metadata for the associated report type.'),
}).describe('This type defines the metadata used by the all report types.')

export type ReportMetadatas = typeof ReportMetadatasSchema.infer

export const ReportTaskSchema = type({
  'campaignIds?': type('string[]').describe(
    "A list of IDs for the campaigns that are included in the report. A campaign ID is a unique eBay-assigned identifier of the campaign that's generated when the campaign is created.<br /><br />Call <b>getCampaigns</b> to return the current campaign IDs for a seller.",
  ),
  'dateFrom?': type('string').describe(
    'The date defining the start of the timespan covered by the report, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html " title="https://www.iso.org " target="_blank">ISO 8601</a> timestamp.',
  ),
  'dateTo?': type('string').describe(
    'The date defining the end of the timespan covered by the report, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html " title="https://www.iso.org " target="_blank">ISO 8601</a> timestamp.',
  ),
  'dimensions?': type(DimensionSchema)
    .array()
    .describe('A list containing the dimension in the report.'),
  'fundingModels?': type(
    type('string').describe(
      " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:FundingModelEnum'>eBay API documentation</a>",
    ),
  )
    .array()
    .describe(
      'The funding model for the campaign that shall be included in the report.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> The default funding model for Promoted Listings reports is <code>COST_PER_SALE</code>.</span><br /><br /><b>Valid Values:</b><ul><li><code>COST_PER_SALE</code></li><li><code>COST_PER_CLICK</code></li></ul>',
    ),
  'inventoryReferences?': type(InventoryReferenceSchema)
    .array()
    .describe(
      'If supplied in the request, this field returns a list of the seller\'s inventory reference IDs included in the report.  <p>Each item is referenced by a pair of <b>inventoryRefernceID</b> and <b>inventoryReferenceType</b> values, where an inventory reference ID can be either a seller-defined <b>SKU</b> value or an <b>inventoryItemGroupKey</b>. An <b>inventoryItemGroupKey</b> is seller-defined ID for an inventory item group (a multiple-variation listing), and is created and used by the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a>.</p>',
    ),
  'listingIds?': type('string[]').describe(
    "If supplied in the request, this field returns a list of the listing IDs included in the report. A listing ID is an eBay-assigned ID that's generated when a listing is created.",
  ),
  'marketplaceId?': type('string').describe(
    "The ID of the eBay marketplace used by the report task. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
  ),
  'metricKeys?': type('string[]').describe('A list of metrics for the report task.'),
  'reportExpirationDate?': type('string').describe(
    'The date after which the report is no longer be available. Reports are available for 30 days and you cannot download a report after it has expired.  <br><br><b>Format (UTC): </b> yyyy-MM-ddThh:mm:ss.sssZ',
  ),
  'reportFormat?': type('string').describe(
    "Indicates the format of the report. Currently, only <code>TSV_GZIP</code> is supported. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:ReportFormatEnum'>eBay API documentation</a>",
  ),
  'reportHref?': type('string').describe(
    'The URL of the generated report, which can be used to download the report once it has been generated.',
  ),
  'reportId?': type('string').describe('A unique eBay-assigned ID for the report.'),
  'reportName?': type('string').describe(
    "An eBay-assigned name for the report that's created by the <b>createReportTask</b> call. This name is unique for the seller.",
  ),
  'reportTaskCompletionDate?': type('string').describe(
    'The date the report task completed the report generation.  <br><br><b>Format (UTC): </b> yyyy-MM-ddThh:mm:ss.sssZ',
  ),
  'reportTaskCreationDate?': type('string').describe(
    'The date the report task was created.  <br><br><b>Format (UTC): </b> yyyy-MM-ddThh:mm:ss.sssZ',
  ),
  'reportTaskExpectedCompletionDate?': type('string').describe(
    'The date the report task is expected to complete the report generation.  <br><br><b>Format (UTC): </b> yyyy-MM-ddThh:mm:ss.sssZ',
  ),
  'reportTaskId?': type('string').describe(
    'The unique eBay-assigned ID of the report task. This value is generated when the report task is created with a call to <b>createReportTask</b>.',
  ),
  'reportTaskStatus?': type('string').describe(
    "Indicates the current state of the report task. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:TaskStatusEnum'>eBay API documentation</a>",
  ),
  'reportTaskStatusMessage?': type('string').describe(
    'A status message with additional information about the report task.',
  ),
  'reportType?': type('string').describe(
    'Indicates type of report associated with the report task.<br/><br/><span class="tablenote"><b>Note:</b> INVENTORY_PERFORMANCE_REPORT is not currently available; availability date is pending.</span> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/plr:ReportTypeEnum\'>eBay API documentation</a>',
  ),
}).describe('This type defines the fields in a report task.')

export type ReportTask = typeof ReportTaskSchema.infer

export const ReportTaskPagedCollectionSchema = type({
  'href?': type('string').describe('The URI of the current page of results from the result set.'),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
  ),
  'next?': type('string').describe(
    'The URI for the following page of results. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048',
  ),
  'offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</span>',
  ),
  'prev?': type('string').describe(
    'The URI for the preceding page of results. This value is returned only if there is a previous page of results to display from the result set. <br><br><b>Max length</b>: 2048',
  ),
  'reportTasks?': type(ReportTaskSchema)
    .array()
    .describe('A list of report tasks contained on this page from the paginated response.'),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of items retrieved in the result set.  <br><br>If no items are found, this field is returned with a value of <code>0</code>.',
  ),
}).describe(
  'This type defines the fields that paginate the reports tasks returned by the request. The entire <i>result set</i> consists of 0 or more sequenced <i>response pages</i>, where each page consists of 0 or more items from the complete result set.',
)

export type ReportTaskPagedCollection = typeof ReportTaskPagedCollectionSchema.infer

export const SuggestedBidsSchema = type({
  'keywordText?': type('string').describe('The text for the keyword.'),
  'matchType?': type('string').describe(
    "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
  ),
  'proposedBid?': ProposedBidSchema.describe('The suggested bid associated with the keyword. '),
}).describe('The suggested bid rate for the item.')

export type SuggestedBids = typeof SuggestedBidsSchema.infer

export const SuggestedKeywordsSchema = type({
  'additionalInfo?': type(AdditionalInfoSchema)
    .array()
    .describe(
      'A container for the additional information and compiled insight data for suggested keywords. ',
    ),
  'keywordText?': type('string').describe('The text for the keyword.'),
  'matchType?': type('string').describe(
    "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
  ),
}).describe('The suggested keywords for the item.')

export type SuggestedKeywords = typeof SuggestedKeywordsSchema.infer

export const SummaryReportResponseSchema = type({
  'baseSale?': AmountSchema.describe(
    'The total revenue from all the purchased items that were part of a promotion but <i>did not trigger</i> a discount during the promotion period.',
  ),
  'lastUpdated?': type('string').describe('The date the report was generated.'),
  'percentageSalesLift?': type('string').describe(
    'The percentage of the total dollar amount gained due to promotions. This value is calculated as follows:  <br><br><b>precentageSalesLift</b> = <b>promotionSale</b> / (<b>baseSale</b> + <b>promotionSale</b>)',
  ),
  'promotionSale?': AmountSchema.describe(
    'The total revenue from all the purchased items that were part of a promotion and their purchase <i>did trigger</i> a discount during the promotion period.',
  ),
  'totalSale?': AmountSchema.describe(
    "Total dollar sales amount of all the seller's listings, current to the date the report was generated.",
  ),
}).describe(
  'This type defines the fields in an Promotions Manager Summary report. Reports are formatted in JSON. For more details, see <a href="/api-docs/sell/static/marketing/pm-summary-reports.html">Reading item promotion Summary reports</a>.',
)

export type SummaryReportResponse = typeof SummaryReportResponseSchema.infer

export const TargetingItemsSchema = type({
  'bases?': type(ItemBasisSchema)
    .array()
    .describe('The metrics and additional information for the items.'),
  'listingId?': type('string').describe('The listing ID of the targeted item.'),
}).describe('A type that defines the targeted items.')

export type TargetingItems = typeof TargetingItemsSchema.infer

export const TargetedAdsPagedCollectionSchema = type({
  'href?': type('string').describe('The URI of the current page of results from the result set.'),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
  ),
  'next?': type('string').describe(
    'The call URI that can be used to retrieve the next page in the result set. This value is returned only if there is an additional page of results to display from the result set.',
  ),
  'offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p><b>Default:</b> 0</p><br><span class="tablenote"><b>Note: </b>The items in a paginated result set use a zero-based list, where the first item in the list has an offset of <code>0</code>.</span>',
  ),
  'prev?': type('string').describe(
    'The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results.',
  ),
  'suggestedItems?': type(TargetingItemsSchema)
    .array()
    .describe('A list of suggested items in the paginated collection.'),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of items retrieved in the result set.<br /><br /><span class="tablenote"><b>Note: </b>If no items are found, this field is returned with a value of <code>0</code>.</span>',
  ),
}).describe('A type that defines the keywords of the paged collection.')

export type TargetedAdsPagedCollection = typeof TargetedAdsPagedCollectionSchema.infer

export const TargetedBidRequestSchema = type({
  'keywords?': type(KeywordRequestSchema)
    .array()
    .describe(
      'A list of keywords in the paginated collection. <br /><br /><b>Maximum number of keywords: </b>500',
    ),
}).describe('A type that defines the targeted bid.')

export type TargetedBidRequest = typeof TargetedBidRequestSchema.infer

export const TargetedBidsPagedCollectionSchema = type({
  'suggestedBids?': type(SuggestedBidsSchema)
    .array()
    .describe('A list of bids in the paginated collection.'),
}).describe('A type that defines the keywords of the paged collection.')

export type TargetedBidsPagedCollection = typeof TargetedBidsPagedCollectionSchema.infer

export const TargetedKeywordRequestSchema = type({
  'additionalInfo?': type(
    type('string').describe(
      " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdditionalInfoEnum'>eBay API documentation</a>",
    ),
  )
    .array()
    .describe(
      'A field used to indicate whether additional information and insight data shall be provided for suggested keywords.<br /><br /><strong>Valid Value:</strong> <code>KEYWORD_INSIGHTS</code>',
    ),
  'exclusions?': type(
    type('string').describe(
      " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:ExclusionsEnum'>eBay API documentation</a>",
    ),
  )
    .array()
    .describe(
      'A field used to indicate that the keywords already selected by sellers for the specified listing IDs should be filtered out of the response, and only new and unique keyword recommendations shall be returned.<br /><br /><strong>Valid Value:</strong> <code>ADOPTED_KEYWORDS</code>',
    ),
  'listingIds?': type('string[]').describe(
    'A set of comma-separated listing IDs in the paginated collection. <br /><br /><b>Maximum number of listings requested: </b>300',
  ),
  'matchType?': type('string').describe(
    "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
  ),
}).describe('A type that provides details for the targeted keywords.')

export type TargetedKeywordRequest = typeof TargetedKeywordRequestSchema.infer

export const TargetedKeywordsPagedCollectionSchema = type({
  'suggestedKeywords?': type(SuggestedKeywordsSchema)
    .array()
    .describe(
      'A list of suggested keywords in the paged collection. <p> <span class="tablenote"><strong>Note:</strong> A relevancy check with items already present in the ad-group is performed even if item IDs associated with the ad-group are not explicitly passed in the request.</span></p> ',
    ),
}).describe('A type that defines the keywords of the paged collection.')

export type TargetedKeywordsPagedCollection = typeof TargetedKeywordsPagedCollectionSchema.infer

export const UpdateAdGroupRequestSchema = type({
  'adGroupStatus?': type('string').describe(
    "An enumeration value representing the current status of the ad group.<p>If the status of the ad is currently <code>ACTIVE</code>, you can change status to <code>PAUSED</code> or <code>ARCHIVED</code>. If ad group is currently in <code>PAUSED</code> status, you can change the status back to <code>ACTIVE</code>. Ads that are currently in <code>ARCHIVED</code> status cannot be made <code>ACTIVE</code> again.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdGroupStatusEnum'>eBay API documentation</a>",
  ),
  'defaultBid?': AmountSchema.describe(
    'A bid amount that applies to all of the keywords in an ad group that do not have individual bids.',
  ),
  'name?': type('string').describe('The updated name for the specified ad group.'),
}).describe('A type that contains the fields used by the <b>UpdateAdGroup</b> request.')

export type UpdateAdGroupRequest = typeof UpdateAdGroupRequestSchema.infer

export const UpdateAdrateStrategyRequestSchema = type({
  'adRateStrategy?': type('string').describe(
    "The ad rate strategy that shall be applied to the campaign. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdRateStrategyEnum'>eBay API documentation</a>",
  ),
  'bidPercentage?': type('string').describe(
    'The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.  <br><br>The value specified here is also used to calculate the Promoted Listings fee. This percentage value is multiplied by the final sales price to determine the fee. <br><br>The Promoted Listings fee is determined at the time the transaction completes and the seller is assessed the fee only when an item sells through a Promoted Listings ad campaign. <br><br>The <b>bidPercentage</b> is a single precision value that is guided by the following rules: <ul><li>These values are <b>valid</b>:<br>&nbsp;&nbsp;&nbsp;<code>4.1</code>, &nbsp;&nbsp;&nbsp;<code>5.0</code>, &nbsp;&nbsp;&nbsp;<code>5.5</code>, ...</li>  <li>These values are <b>not valid</b>:<br /> &nbsp;&nbsp;&nbsp;<code>0.01</code>, &nbsp;&nbsp;&nbsp;<code>10.75</code>, &nbsp;&nbsp;&nbsp;<code>99.99</code>,<br /> &nbsp;&nbsp;&nbsp;and so on.</li></ul>This is the default bid percentage for the campaigns using the Cost Per Sale (CPS) funding model, and this value will be overridden by any ads in the campaign that have their own set bid percentages.<br /><br />If a bid percentage is not provided for an ad, eBay uses the default bid percentage of the associated campaign.<br /><br /><b>Minimum value:</b> 2.0 <br><b>Maximum value:</b> 100.0',
  ),
  'dynamicAdRatePreferences?': type(DynamicAdRatePreferenceSchema)
    .array()
    .describe(
      'A field that indicates whether a single, user-defined bid percentage (also known as the <i>ad rate</i>) should be used, or whether eBay should automatically adjust listings to maintain the daily suggested bid percentage.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Dynamic adjustment is only applicable when the <b>adRateStrategy</b> is set to <code>DYNAMIC</code>.</span><br /><b>Default:</b> <code>FIXED</code>',
    ),
}).describe(
  'A type that defines the request fields used to update the ad rate strategy for a Promoted Listings ad campaign.',
)

export type UpdateAdrateStrategyRequest = typeof UpdateAdrateStrategyRequestSchema.infer

export const UpdateBidPercentageRequestSchema = type({
  'bidPercentage?': type('string').describe(
    'The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.  <br><br>The value specified here is also used to calculate the Promoted Listings fee. This percentage value is multiplied by the final sales price to determine the fee. <br><br>The Promoted Listings fee is determined at the time the transaction completes and the seller is assessed the fee only when an item sells through a Promoted Listings ad campaign. <br><br>The <b>bidPercentage</b> is a single precision value that is guided by the following rules: <ul><li>These values are <b>valid</b>:<br>&nbsp;&nbsp;&nbsp;<code>4.1</code>, &nbsp;&nbsp;&nbsp;<code>5.0</code>, &nbsp;&nbsp;&nbsp;<code>5.5</code>, ...</li>  <li>These values are <b>not valid</b>:<br /> &nbsp;&nbsp;&nbsp;<code>0.01</code>, &nbsp;&nbsp;&nbsp;<code>10.75</code>, &nbsp;&nbsp;&nbsp;<code>99.99</code>,<br /> &nbsp;&nbsp;&nbsp;and so on.</li></ul>This is default bid percentage for the campaigns using the Cost Per Sale (CPS) funding model, and this value will be overridden by any ads in the campaign that have their own set bid percentages.<br /><br />If a bid percentage is not provided for an ad, eBay uses the default bid percentage of the associated campaign.<br /><br /><b>Minimum value:</b> 2.0 <br><b>Maximum value:</b> 100.0',
  ),
}).describe('This type specifies the bid percentage for an ad campaign.')

export type UpdateBidPercentageRequest = typeof UpdateBidPercentageRequestSchema.infer

export const UpdateCampaignBudgetRequestSchema = type({
  'daily?': BudgetRequestSchema.describe(
    'The daily budget limit for the Cost Per Click (CPC) Promoted Listings campaign. This will be a dollar value. All clicks using the keywords defined for the campaign will go towards expending the daily budget. Once the daily budget is exceeded for the campaign, all Promoted Listings under the campaign will be turned off until the next day.<br /><br /><b>Valid Values</b>:<ul><li><code>50.00</code></li><li><code>100.00</code></li></ul>',
  ),
}).describe('A type that contains the fields for the <b>UpdateCampaignBudget</b> request.')

export type UpdateCampaignBudgetRequest = typeof UpdateCampaignBudgetRequestSchema.infer

export const UpdateCampaignIdentificationRequestSchema = type({
  'campaignName?': type('string').describe(
    "The new seller-defined name for the campaign. This value must be unique for the seller. <p>If you don't want to change the name of the campaign, specify the current campaign name in this field.<p>You can use any alphanumeric characters in the name, except the less than (&lt;) or greater than (&gt;) characters.</p><b>Max length: </b>80 characters.",
  ),
  'endDate?': type('string').describe(
    'The date and time the campaign ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). If this field is omitted, the campaign will have no defined end date, and will not end until the seller makes a decision to end the campaign with an <a href="/api-docs/sell/marketing/resources/campaign/methods/endCampaign">endCampaign</a> call, or if they update the campaign at a later time with an end date.<p>If you want to change only the end date of the campaign, you must specify the current campaign name, set the <b>endDate</b> as desired, and set the <b>startDate</b> to the actual start date of the campaign. This applies if the campaign status is <code>RUNNING</code> or <code>PAUSED</code>. You can retrieve the <b>startDate</b> using the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaign#response.startDate">getCampaign</a> method.</p> <p>Note that if you do not set a new end date in this call, any current endDate value will be set to null. To preserve the currently-set end date, you must specify the value again in your request.</p>',
  ),
  'startDate?': type('string').describe(
    'The new start date for the campaign, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>).<p>If the campaign status is <code>RUNNING</code> or <code>PAUSED</code>, the <b>startDate</b> must be specified and must be the actual start date of the campaign, even if you are only changing the <b>endDate</b>. You can retrieve the campaign\'s <b>startDate</b> using the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaign#response.startDate">getCampaign</a> method.</p><p>On the date specified, the service derives the keywords for each listing in the campaign, creates an ad for each listing, and associates each new ad with the campaign. The campaign starts after this process is completed. The amount of time it takes the service to start the campaign depends on the number of listings in the campaign.</p>  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve the <b>campaign_id</b> and the campaign status (<code>RUNNING</code>, <code>PAUSED</code>, <code>ENDED</code>, and so on) for all the seller\'s campaigns.</p>',
  ),
}).describe(
  'This type specifies the updated name, and start and end dates for an update-campaign request.',
)

export type UpdateCampaignIdentificationRequest =
  typeof UpdateCampaignIdentificationRequestSchema.infer

export const UpdateKeywordRequestSchema = type({
  'bid?': AmountSchema.describe(
    'This container is used to set or change the bid for the keyword. Each time a listing is retrieved in search results using this keyword and clicked on, the seller will be charged this amount. Each click goes toward the daily budget set up for the CPC campaign. If the bid is not provided, then the default bid associated with the ad group is used.',
  ),
  'keywordStatus?': type('string').describe(
    "Include this field if you wish to change the status of the keyword. The status value specified here must be different than the keyword's current status. To confirm the current status of a keyword, you can use the <a href=\"/api-docs/sell/marketing/resources/keyword/methods/getKeyword\">getKeyword</a> method.</p><p>If the status of the ad is currently <code>ACTIVE</code>, you can change status to <code>PAUSED</code> or <code>ARCHIVED</code>. If ad group is currently in <code>PAUSED</code> status, you can change the status back to <code>ACTIVE</code>. Ads that are currently in <code>ARCHIVED</code> status cannot be made <code>ACTIVE</code> again. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:KeywordStatusEnum'>eBay API documentation</a>",
  ),
}).describe('A type that contains the fields for the <b>UpdateKeyword</b> request.')

export type UpdateKeywordRequest = typeof UpdateKeywordRequestSchema.infer

export const UpdateNegativeKeywordRequestSchema = type({
  'negativeKeywordStatus?': type('string').describe(
    "A field that defines the status of the negative keyword. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordStatusEnum'>eBay API documentation</a>",
  ),
}).describe('A type that contains the fields for the <b>UpdateNegativeKeyword</b> request.')

export type UpdateNegativeKeywordRequest = typeof UpdateNegativeKeywordRequestSchema.infer

export const ApiAuthSecurityScheme = {
  description:
    'The security definitions for this API. Please check individual operations for applicable scopes.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://auth.ebay.com/oauth2/authorize',
      scopes: {
        'https://api.ebay.com/oauth/api_scope/sell.marketing':
          'View and manage your eBay marketing activities, such as ad campaigns and listing promotions',
        'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly':
          'View your eBay marketing activities, such as ad campaigns and listing promotions',
      },
      tokenUrl: 'https://api.ebay.com/identity/v1/oauth2/token',
    },
    clientCredentials: {
      scopes: { 'https://api.ebay.com/oauth/api_scope': 'View public data from eBay' },
      tokenUrl: 'https://api.ebay.com/identity/v1/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getAdCampaignHandler = defineHandler({
  query: {
    '~standard': type({
      'campaign_name?': 'string',
      'campaign_status?': 'string',
      'end_date_range?': 'string',
      'funding_strategy?': 'string',
      'limit?': 'string',
      'offset?': 'string',
      'start_date_range?': 'string',
    })['~standard'],
  },
  response: { '~standard': CampaignPagedCollectionResponseSchema['~standard'] },
})

export const postAdCampaignHandler = defineHandler({
  json: {
    '~standard': CreateCampaignRequestSchema.describe(
      'This type defines the fields for the create campaign request.',
    )['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getAdCampaignFindCampaignByAdReferenceHandler = defineHandler({
  query: {
    '~standard': type({
      'inventory_reference_id?': 'string',
      'inventory_reference_type?': 'string',
      'listing_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': CampaignsSchema['~standard'] },
})

export const getAdCampaignGetCampaignByNameHandler = defineHandler({
  query: { '~standard': type({ campaign_name: 'string' })['~standard'] },
  response: { '~standard': CampaignSchema['~standard'] },
})

export const getAdCampaignCampaignIdHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  response: { '~standard': CampaignSchema['~standard'] },
})

export const deleteAdCampaignCampaignIdHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
})

export const getAdCampaignCampaignIdAdHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ad_group_ids?': 'string',
      'ad_status?': 'string',
      'limit?': 'string',
      'listing_ids?': 'string',
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': AdPagedCollectionResponseSchema['~standard'] },
})

export const postAdCampaignCampaignIdAdHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': CreateAdRequestSchema.describe(
      'This request object defines the fields used in the <b>createAdByListingId</b> request.',
    )['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getAdCampaignCampaignIdAdAdIdHandler = defineHandler({
  param: { '~standard': type({ ad_id: 'string', campaign_id: 'string' })['~standard'] },
  response: { '~standard': AdSchema['~standard'] },
})

export const deleteAdCampaignCampaignIdAdAdIdHandler = defineHandler({
  param: { '~standard': type({ ad_id: 'string', campaign_id: 'string' })['~standard'] },
})

export const postAdCampaignCampaignIdAdAdIdUpdateBidHandler = defineHandler({
  param: { '~standard': type({ ad_id: 'string', campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': UpdateBidPercentageRequestSchema.describe(
      'This type defines the fields for the <b>updateBid</b> request.',
    )['~standard'],
  },
})

export const getAdCampaignCampaignIdAdGroupHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'ad_group_status?': 'string', 'limit?': 'string', 'offset?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': AdGroupPagedCollectionResponseSchema['~standard'] },
})

export const postAdCampaignCampaignIdAdGroupHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': CreateAdGroupRequestSchema.describe(
      'This type defines the fields for the <b>createAdGroup</b> request.',
    )['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getAdCampaignCampaignIdAdGroupAdGroupIdHandler = defineHandler({
  param: { '~standard': type({ ad_group_id: 'string', campaign_id: 'string' })['~standard'] },
  response: { '~standard': AdGroupSchema['~standard'] },
})

export const putAdCampaignCampaignIdAdGroupAdGroupIdHandler = defineHandler({
  param: { '~standard': type({ ad_group_id: 'string', campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': UpdateAdGroupRequestSchema.describe(
      'This type defines the fields for the <b>UpdateAdGroup</b> request.',
    )['~standard'],
  },
})

export const postAdCampaignCampaignIdAdGroupAdGroupIdSuggestBidsHandler = defineHandler({
  param: { '~standard': type({ ad_group_id: 'string', campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': TargetedBidRequestSchema.describe(
      'The data requested to retrieve the suggested bids.',
    )['~standard'],
  },
  response: { '~standard': TargetedBidsPagedCollectionSchema['~standard'] },
})

export const postAdCampaignCampaignIdAdGroupAdGroupIdSuggestKeywordsHandler = defineHandler({
  param: { '~standard': type({ ad_group_id: 'string', campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': TargetedKeywordRequestSchema.describe(
      'The required data to retrieve suggested keywords.',
    )['~standard'],
  },
  response: { '~standard': TargetedKeywordsPagedCollectionSchema['~standard'] },
})

export const postAdCampaignCampaignIdBulkCreateAdsByInventoryReferenceHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': BulkCreateAdsByInventoryReferenceRequestSchema.describe(
      'The container for the bulk request to create ads for eBay inventory reference IDs. eBay inventory reference IDs are seller-defined IDs used by theInventory API.',
    )['~standard'],
  },
  response: { '~standard': BulkCreateAdsByInventoryReferenceResponseSchema['~standard'] },
})

export const postAdCampaignCampaignIdBulkCreateAdsByListingIdHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': BulkCreateAdRequestSchema.describe(
      'The container for the bulk request to create ads for eBay listing IDs. eBay listing IDs are generated by the Trading API and Inventory API when the listing is created on eBay.',
    )['~standard'],
  },
  response: { '~standard': BulkAdResponseSchema['~standard'] },
})

export const postAdCampaignCampaignIdBulkCreateKeywordHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': BulkCreateKeywordRequestSchema.describe(
      'A type that defines the fields for the bulk request to create keywords.',
    )['~standard'],
  },
  response: { '~standard': BulkCreateKeywordResponseSchema['~standard'] },
})

export const postAdCampaignCampaignIdBulkDeleteAdsByInventoryReferenceHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': BulkDeleteAdsByInventoryReferenceRequestSchema.describe(
      'This request works with listings created via the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a>.<br /><br />The request is to delete a set of ads in bulk, as specified by a list of inventory reference IDs from the specified campaign.',
    )['~standard'],
  },
  response: { '~standard': BulkDeleteAdsByInventoryReferenceResponseSchema['~standard'] },
})

export const postAdCampaignCampaignIdBulkDeleteAdsByListingIdHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': BulkDeleteAdRequestSchema.describe(
      'This request object defines the fields for the <b>bulkDeleteAdsByListingId</b> request.',
    )['~standard'],
  },
  response: { '~standard': BulkDeleteAdResponseSchema['~standard'] },
})

export const postAdCampaignCampaignIdBulkUpdateAdsBidByInventoryReferenceHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': BulkCreateAdsByInventoryReferenceRequestSchema.describe(
      'This request object defines the fields for the <b>BulkCreateAdsByInventoryReference</b> request.',
    )['~standard'],
  },
  response: { '~standard': BulkUpdateAdsByInventoryReferenceResponseSchema['~standard'] },
})

export const postAdCampaignCampaignIdBulkUpdateAdsBidByListingIdHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': BulkCreateAdRequestSchema.describe(
      'This request object defines the fields for the <b>BulkCreateAdsByListingId</b> request.',
    )['~standard'],
  },
  response: { '~standard': BulkAdUpdateResponseSchema['~standard'] },
})

export const postAdCampaignCampaignIdBulkUpdateAdsStatusHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': BulkUpdateAdStatusRequestSchema.describe('The bulk request to update the ads.')[
      '~standard'
    ],
  },
  response: { '~standard': BulkAdUpdateStatusResponseSchema['~standard'] },
})

export const postAdCampaignCampaignIdBulkUpdateAdsStatusByListingIdHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': BulkUpdateAdStatusByListingIdRequestSchema.describe(
      'The bulk request to update ads.',
    )['~standard'],
  },
  response: { '~standard': BulkAdUpdateStatusByListingIdResponseSchema['~standard'] },
})

export const postAdCampaignCampaignIdBulkUpdateKeywordHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': BulkUpdateKeywordRequestSchema.describe(
      'A type that defines the fields for the bulk request to update keywords.',
    )['~standard'],
  },
  response: { '~standard': BulkUpdateKeywordResponseSchema['~standard'] },
})

export const postAdCampaignCampaignIdCloneHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': CloneCampaignRequestSchema.describe(
      'This type defines the fields for a clone campaign request.',
    )['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postAdCampaignCampaignIdCreateAdsByInventoryReferenceHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': CreateAdsByInventoryReferenceRequestSchema.describe(
      'This request object defines the fields used in the <b>createAdsByInventoryReference</b> request.',
    )['~standard'],
  },
  response: { '~standard': AdReferencesSchema['~standard'] },
})

export const postAdCampaignCampaignIdDeleteAdsByInventoryReferenceHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': DeleteAdsByInventoryReferenceRequestSchema.describe(
      'This request object defines the fields for the <b>deleteAdsByInventoryReference</b> request.',
    )['~standard'],
  },
  response: { '~standard': AdIdsSchema['~standard'] },
})

export const postAdCampaignCampaignIdEndHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
})

export const getAdCampaignCampaignIdGetAdsByInventoryReferenceHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  query: {
    '~standard': type({ inventory_reference_id: 'string', inventory_reference_type: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': AdsSchema['~standard'] },
})

export const getAdCampaignCampaignIdKeywordHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ad_group_ids?': 'string',
      'keyword_status?': 'string',
      'limit?': 'string',
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': KeywordPagedCollectionResponseSchema['~standard'] },
})

export const postAdCampaignCampaignIdKeywordHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': CreateKeywordRequestSchema.describe(
      'A type that defines the fields for the request to create a keyword.',
    )['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getAdCampaignCampaignIdKeywordKeywordIdHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string', keyword_id: 'string' })['~standard'] },
  response: { '~standard': KeywordSchema['~standard'] },
})

export const putAdCampaignCampaignIdKeywordKeywordIdHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string', keyword_id: 'string' })['~standard'] },
  json: {
    '~standard': UpdateKeywordRequestSchema.describe(
      'A type that defines the fields for the request to update a keyword.',
    )['~standard'],
  },
})

export const postAdCampaignCampaignIdPauseHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
})

export const postAdCampaignCampaignIdResumeHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
})

export const getAdCampaignCampaignIdSuggestItemsHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'category_ids?': 'string', 'limit?': 'string', 'offset?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': TargetedAdsPagedCollectionSchema['~standard'] },
})

export const postAdCampaignCampaignIdUpdateAdRateStrategyHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': UpdateAdrateStrategyRequestSchema.describe(
      'This type defines the request fields for the ad rate strategy that shall be updated.',
    )['~standard'],
  },
})

export const postAdCampaignCampaignIdUpdateCampaignBudgetHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': UpdateCampaignBudgetRequestSchema.describe(
      'This type defines the request fields for the budget details that shall be updated.',
    )['~standard'],
  },
})

export const postAdCampaignCampaignIdUpdateCampaignIdentificationHandler = defineHandler({
  param: { '~standard': type({ campaign_id: 'string' })['~standard'] },
  json: {
    '~standard': UpdateCampaignIdentificationRequestSchema.describe(
      'This type defines the fields to update the campaign name and start and end dates.',
    )['~standard'],
  },
})

export const getAdReportReportIdHandler = defineHandler({
  param: { '~standard': type({ report_id: 'string' })['~standard'] },
})

export const getAdReportMetadataHandler = defineHandler({
  response: { '~standard': ReportMetadatasSchema['~standard'] },
})

export const getAdReportMetadataReportTypeHandler = defineHandler({
  param: { '~standard': type({ report_type: 'string' })['~standard'] },
  response: { '~standard': ReportMetadataSchema['~standard'] },
})

export const getAdReportTaskHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': 'string',
      'offset?': 'string',
      'report_task_statuses?': 'string',
    })['~standard'],
  },
  response: { '~standard': ReportTaskPagedCollectionSchema['~standard'] },
})

export const postAdReportTaskHandler = defineHandler({
  json: {
    '~standard': CreateReportTaskSchema.describe(
      'The container for the fields that define the report task.',
    )['~standard'],
  },
})

export const getAdReportTaskReportTaskIdHandler = defineHandler({
  param: { '~standard': type({ report_task_id: 'string' })['~standard'] },
  response: { '~standard': ReportTaskSchema['~standard'] },
})

export const deleteAdReportTaskReportTaskIdHandler = defineHandler({
  param: { '~standard': type({ report_task_id: 'string' })['~standard'] },
})

export const postBulkCreateNegativeKeywordHandler = defineHandler({
  json: {
    '~standard': BulkCreateNegativeKeywordRequestSchema.describe(
      'A type that defines the fields for the bulk request to create negative keywords.',
    )['~standard'],
  },
  response: { '~standard': BulkCreateNegativeKeywordResponseSchema['~standard'] },
})

export const postBulkUpdateNegativeKeywordHandler = defineHandler({
  json: {
    '~standard': BulkUpdateNegativeKeywordRequestSchema.describe(
      'A type that defines the fields for the bulk request to update negative keyword statuses.',
    )['~standard'],
  },
  response: { '~standard': BulkUpdateNegativeKeywordResponseSchema['~standard'] },
})

export const postItemPriceMarkdownHandler = defineHandler({
  json: {
    '~standard': ItemPriceMarkdownSchema.describe(
      'This type defines the fields that describe an item price markdown promotion.',
    )['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getItemPriceMarkdownPromotionIdHandler = defineHandler({
  param: { '~standard': type({ promotion_id: 'string' })['~standard'] },
  response: { '~standard': ItemPriceMarkdownSchema['~standard'] },
})

export const putItemPriceMarkdownPromotionIdHandler = defineHandler({
  param: { '~standard': type({ promotion_id: 'string' })['~standard'] },
  json: {
    '~standard': ItemPriceMarkdownSchema.describe(
      'This type defines the fields that describe an item price markdown promotion.',
    )['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteItemPriceMarkdownPromotionIdHandler = defineHandler({
  param: { '~standard': type({ promotion_id: 'string' })['~standard'] },
})

export const postItemPromotionHandler = defineHandler({
  json: {
    '~standard': ItemPromotionSchema.describe(
      'This type defines the fields that describe an item promotion.',
    )['~standard'],
  },
  response: { '~standard': BaseResponseSchema['~standard'] },
})

export const getItemPromotionPromotionIdHandler = defineHandler({
  param: { '~standard': type({ promotion_id: 'string' })['~standard'] },
  response: { '~standard': ItemPromotionResponseSchema['~standard'] },
})

export const putItemPromotionPromotionIdHandler = defineHandler({
  param: { '~standard': type({ promotion_id: 'string' })['~standard'] },
  json: {
    '~standard': ItemPromotionSchema.describe(
      'This type defines the fields that describe an item promotion.',
    )['~standard'],
  },
  response: { '~standard': BaseResponseSchema['~standard'] },
})

export const deleteItemPromotionPromotionIdHandler = defineHandler({
  param: { '~standard': type({ promotion_id: 'string' })['~standard'] },
})

export const getNegativeKeywordHandler = defineHandler({
  query: {
    '~standard': type({
      'ad_group_ids?': 'string',
      'campaign_ids?': 'string',
      'limit?': 'string',
      'negative_keyword_status?': 'string',
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': NegativeKeywordPagedCollectionResponseSchema['~standard'] },
})

export const postNegativeKeywordHandler = defineHandler({
  json: {
    '~standard': CreateNegativeKeywordRequestSchema.describe(
      'A type that defines the fields for the request to create a negative keyword.',
    )['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getNegativeKeywordNegativeKeywordIdHandler = defineHandler({
  param: { '~standard': type({ negative_keyword_id: 'string' })['~standard'] },
  response: { '~standard': NegativeKeywordSchema['~standard'] },
})

export const putNegativeKeywordNegativeKeywordIdHandler = defineHandler({
  param: { '~standard': type({ negative_keyword_id: 'string' })['~standard'] },
  json: {
    '~standard': UpdateNegativeKeywordRequestSchema.describe(
      'A type that defines the fields for the request to update a negative keyword.',
    )['~standard'],
  },
})

export const getPromotionHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': 'string',
      marketplace_id: 'string',
      'offset?': 'string',
      'promotion_status?': 'string',
      'promotion_type?': 'string',
      'q?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': PromotionsPagedCollectionSchema['~standard'] },
})

export const getPromotionPromotionIdGetListingSetHandler = defineHandler({
  param: { '~standard': type({ promotion_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': 'string',
      'offset?': 'string',
      'q?': 'string',
      'sort?': 'string',
      'status?': 'string',
    })['~standard'],
  },
  response: { '~standard': ItemsPagedCollectionSchema['~standard'] },
})

export const postPromotionPromotionIdPauseHandler = defineHandler({
  param: { '~standard': type({ promotion_id: 'string' })['~standard'] },
})

export const postPromotionPromotionIdResumeHandler = defineHandler({
  param: { '~standard': type({ promotion_id: 'string' })['~standard'] },
})

export const getPromotionReportHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': 'string',
      marketplace_id: 'string',
      'offset?': 'string',
      'promotion_status?': 'string',
      'promotion_type?': 'string',
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PromotionsReportPagedCollectionSchema['~standard'] },
})

export const getPromotionSummaryReportHandler = defineHandler({
  query: { '~standard': type({ marketplace_id: 'string' })['~standard'] },
  response: { '~standard': SummaryReportResponseSchema['~standard'] },
})
