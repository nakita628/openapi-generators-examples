import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const AspectSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of the aspect. For example, <code>MINIMUM_REQUIRED</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AspectKeyEnum'>eBay API documentation</a>",
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value of the aspect. For example, if the aspect is a percentage, a value of '2.0' would equal 2%.",
    }),
  ),
}).annotate({ description: 'A type that contains the aspect fields.' })

export type Aspect = Schema.Schema.Type<typeof AspectSchema>

export const AlertDimensionSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The key field of the applied dimension. For example, the marketplace Id. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:DimensionKeyEnum'>eBay API documentation</a>",
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value field of the applied dimension. For example, if the key is a <code>MARKETPLACE_ID</code>, the value would be from <a href='/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>MarketplaceIdEnum</a>.",
    }),
  ),
}).annotate({ description: 'A type that contains the dimension fields.' })

export type AlertDimension = Schema.Schema.Type<typeof AlertDimensionSchema>

export const AlertDetailsSchema = Schema.Struct({
  aspect: Schema.optionalKey(
    AspectSchema.annotate({
      description: 'The aspect information of the alert including keys and values.',
    }),
  ),
  dimension: Schema.optionalKey(
    AlertDimensionSchema.annotate({
      description: 'The dimension information of the alert including keys and values.',
    }),
  ),
}).annotate({ description: 'A type that contains the alert detail fields.' })

export type AlertDetails = Schema.Schema.Type<typeof AlertDetailsSchema>

export const AlertSchema = Schema.Struct({
  alertType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of alert message. For example, an invalid bid percentage. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AlertTypeEnum'>eBay API documentation</a>",
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(AlertDetailsSchema).annotate({
      description: 'A description of the alert including dimensions and aspects.',
    }),
  ),
}).annotate({ description: 'A type that contains the alert message fields for the ad.' })

export type Alert = Schema.Schema.Type<typeof AlertSchema>

export const AdSchema = Schema.Struct({
  adGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for an ad group in a campaign that uses the Cost Per Click (CPC) funding model. This ID is created after a successful <a href="/api-docs/sell/marketing/resources/adgroup/methods/createAdGroup">createAdGroup</a> call, and all ad groups must be associated with a CPC campaign.',
    }),
  ),
  adId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique eBay-assigned ID that is generated when the ad is created.',
    }),
  ),
  adStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The current status of the CPC ad.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul><span class="tablenote"><b>Note:</b> This type only applies to the Cost Per Click (CPC) funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdStatusEnum\'>eBay API documentation</a>',
    }),
  ),
  alerts: Schema.optionalKey(
    Schema.Array(AlertSchema).annotate({
      description: 'An array containing alert messages for the ad.',
    }),
  ),
  bidPercentage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.  <br><br>The value specified here is also used to calculate the Promoted Listings fee. This percentage value is multiplied by the final sales price to determine the fee. <br><br>The Promoted Listings fee is determined at the time the transaction completes and the seller is assessed the fee only when an item sells through a Promoted Listings ad campaign. <br><br>The <b>bidPercentage</b> is a single precision value that is guided by the following rules: <ul><li>These values are <b>valid</b>:<br>&nbsp;&nbsp;&nbsp;<code>4.1</code>, &nbsp;&nbsp;&nbsp;<code>5.0</code>, &nbsp;&nbsp;&nbsp;<code>5.5</code>, ...</li>  <li>These values are <b>not valid</b>:<br /> &nbsp;&nbsp;&nbsp;<code>0.01</code>, &nbsp;&nbsp;&nbsp;<code>10.75</code>, &nbsp;&nbsp;&nbsp;<code>99.99</code>,<br /> &nbsp;&nbsp;&nbsp;and so on.</li></ul>This is default bid percentage for the campaigns using the Cost Per Sale (CPS) funding model, and this value will be overridden by any ads in the campaign that have their own set bid percentages.<br /><br />If a bid percentage is not provided for an ad, eBay uses the default bid percentage of the associated campaign.<br /><br /><span class="tablenote"><b>Note:</b>This field will always be returned for campaigns that use the Cost Per Sale (CPS) funding model. It will not be returned for campaigns that use the Cost Per Click (CPC) funding model.</span><br /><b>Minimum value:</b> 2.0 <br><b>Maximum value:</b> 100.0',
    }),
  ),
  inventoryReferenceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An ID that identifies a single-item listing or multiple-variation listing that is managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>. <p>The <i>inventory reference ID</i> is a seller-defined value that can be either an <b>SKU</b> for a single-item listing or an <b>inventoryItemGroupKey</b> for a multiple-value listing.</p>  <p>An <i>inventoryItemGroupKey</i> is a value that the seller defines to indicate a listing that\'s the parent of an inventory item group (a multiple-variation listing, such as a listing for a shirt that\'s available in multiple sizes and colors).</p><p>This field is only returned if the ad is associated with a SKU or an inventory item group value.</p>',
    }),
  ),
  inventoryReferenceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The enumeration value returned here indicates the type of listing the inventoryReferenceId references. The value returned here will be <code>INVENTORY_ITEM</code> for a single-variation listing, or <code>INVENTORY_ITEM_GROUP</code> for a multiple-variation listing. <p>This field is only returned if the ad is associated with a SKU or an inventory item group value.</p> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
    }),
  ),
  listingId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique eBay-assigned ID that is generated when a listing is created.',
    }),
  ),
}).annotate({ description: 'A type that defines the fields for an ad.' })

export type Ad = Schema.Schema.Type<typeof AdSchema>

export const AmountSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The base currency applied to the <b>value</b> field to establish a monetary amount.  <br><br>The currency is represented as a 3-letter <a href="https://www.iso.org/iso-4217-currency-codes.html " title="https://www.iso.org " target="_blank">ISO 4217</a> currency code. For example, the code for the Canadian Dollar is <code>CAD</code>.  <br><br><b>Default:</b> The default currency of the eBay marketplace that hosts the listing. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/ba:CurrencyCodeEnum\'>eBay API documentation</a>',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The monetary amount in the specified <b>currency</b>.  <br><br><i>Required in</i> the <b>amount</b> type.',
    }),
  ),
}).annotate({
  description:
    'A complex type that describes the value of a monetary amount as represented by a global currency.',
})

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const AdGroupSchema = Schema.Struct({
  adGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for an ad group in a campaign that uses the Cost Per Click (CPC) funding model.',
    }),
  ),
  adGroupStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An enumeration value representing the current status of the ad group.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdGroupStatusEnum'>eBay API documentation</a>",
    }),
  ),
  defaultBid: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'A bid amount that applies to all of the keywords in an ad group that do not have individual bids. For all keywords without individual bids, the default bid is the amount that the seller will pay per click for the listings in the ad group in the promoted listings campaign.<br><br><b>Valid Values</b>: 0.5, 0.75',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The seller-defined name of the ad group.' }),
  ),
}).annotate({
  description:
    'A container for the details of an existing ad group.<br /><br />An ad group can be added to a campaign that uses the Cost Per Click (CPC) funding model. A campaign may have multiple ad groups. All listings that are promoted in the campaign are included in the ad group.<br /><br /><span class="tablenote"><b>Note:</b> This type only applies to the CPC funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span>',
})

export type AdGroup = Schema.Schema.Type<typeof AdGroupSchema>

export const AdGroupPagedCollectionResponseSchema = Schema.Struct({
  adGroups: Schema.optionalKey(
    Schema.Array(AdGroupSchema).annotate({
      description:
        'The details of existing ad groups, such as the name, ID, and status of the ad groups.',
    }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI of the current page of results from the result set.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The call URI that can be used to retrieve the next page in the result set. This value is returned only if there is an additional page of results to display from the result set.',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p><b>Default:</b> 0</p><br><span class="tablenote"><b>Note: </b>The items in a paginated result set use a zero-based list, where the first item in the list has an offset of <code>0</code>.</span>',
    }),
  ),
  prev: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results.',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of items retrieved in the result set.<br /><br /><span class="tablenote"><b>Note: </b>If no items are found, this field is returned with a value of <code>0</code>.</span>',
    }),
  ),
}).annotate({
  description:
    'A container for the details of a paged collection of ad groups.<br /><br /><span class="tablenote"><b>Note:</b> This type only applies to the Cost Per Click (CPC) funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span>',
})

export type AdGroupPagedCollectionResponse = Schema.Schema.Type<
  typeof AdGroupPagedCollectionResponseSchema
>

export const AdIdsSchema = Schema.Struct({
  adIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of ad IDs. Only one ad can be deleted per operation and only one adId value will be returned.',
    }),
  ),
}).annotate({ description: 'This type is a container for a list of ad IDs.' })

export type AdIds = Schema.Schema.Type<typeof AdIdsSchema>

export const AdPagedCollectionResponseSchema = Schema.Struct({
  ads: Schema.optionalKey(
    Schema.Array(AdSchema).annotate({
      description: 'The list of ads that matched the request criteria.',
    }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI of the current page of results from the result set.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.<p><b>Default</b>: <code>10</code>',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The call URI that can be used to retrieve the next page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be increased to retrieve the next page of results. <br><br><b>Max length</b>: 2048',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of results skipped in the result set before listing the first result on the current page. This value can be set in the request with the <b>offset</b> query parameter. If the <b>offset</b> value is not set, it defaults to zero.<p><b>Default</b>: <code>0</code></p><p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
    }),
  ),
  prev: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results. <br><br><b>Max length</b>: 2048',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of items retrieved in the result set.  <br><br>If no items are found, this field is returned with a value of <code>0</code>.',
    }),
  ),
}).annotate({
  description:
    'This type defines the fields that paginate the ads returned by the request. The entire <i>result set</i> consists of 0 or more sequenced <i>response pages</i>, where each page consists of 0 or more items from the complete result set.',
})

export type AdPagedCollectionResponse = Schema.Schema.Type<typeof AdPagedCollectionResponseSchema>

export const AdReferenceSchema = Schema.Struct({
  adId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for an ad. This ID is generated when an ad is created.',
    }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The getAd URI of an ad. You can use this URI to retrieve the ad.',
    }),
  ),
}).annotate({ description: 'This type defines the fields for an ad ID and its associated URL.' })

export type AdReference = Schema.Schema.Type<typeof AdReferenceSchema>

export const AdReferencesSchema = Schema.Struct({
  ads: Schema.optionalKey(
    Schema.Array(AdReferenceSchema).annotate({
      description:
        'A list of ad IDs. An ad ID is generated for each successfully created ad. Only one ad can be created per operation.',
    }),
  ),
}).annotate({
  description: 'This type is a container for a list of ad IDs and their associated URIs.',
})

export type AdReferences = Schema.Schema.Type<typeof AdReferencesSchema>

export const ErrorParameterSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the entity that threw the error.' }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'A description of the error.' })),
}).annotate({ description: 'Container for a error parameter.' })

export type ErrorParameter = Schema.Schema.Type<typeof ErrorParameterSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The category type for this error or warning. It takes an ErrorCategory object which can have one of three values:<ul><li><code>Application</code>: Indicates an exception or error occurred in the application code or at runtime. Examples include catching an exception in a service\'s business logic, system failures, or request errors from a dependency.</li><li><code>Business</code>: Used when your service or a dependent service refused to continue processing on the resource because of a business rule violation such as "Seller does not ship item to Antarctica" or "Buyer ineligible to purchase an alcoholic item". Business errors are not syntactical input errors.</li><li><code>Request</code>: Used when there is anything wrong with the request, such as authentication, syntactical errors, rate limiting or missing headers, bad HTTP header values, and so on.</li></ul>',
    }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the domain containing the service or application.',
    }),
  ),
  errorId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'A positive integer that uniquely identifies the specific error condition that occurred. Your application can use error codes as identifiers in your customized error-handling algorithms.',
    }),
  ),
  inputRefIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Identifies specific request elements associated with the error, if any. inputRefId's response is format specific. For JSON, use <i>JSONPath</i> notation.",
    }),
  ),
  longMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An expanded version of message that should be around 100-200 characters long, but is not required to be such.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An end user and app developer friendly device agnostic message. It explains what the error or warning is, and how to fix it (in a general sense). Its value is at most 50 characters long. If applicable, the value is localized in the end user's requested locale.",
    }),
  ),
  outputRefIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Identifies specific response elements associated with the error, if any. Path format is the same as <code>inputRefId</code>.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(ErrorParameterSchema).annotate({
      description:
        'This optional complex field type contains a list of one or more context-specific <code>ErrorParameter</code> objects, with each item in the list entry being a parameter (or input field name) that caused an error condition. Each <code>ErrorParameter</code> object consists of two fields, a <code>name</code> and a <code>value</code>.',
    }),
  ),
  subdomain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the domain's subsystem or subdivision. For example, checkout is a subdomain in the buying domain.",
    }),
  ),
}).annotate({ description: 'A container that defines the elements of error and warning messages.' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const AdResponseSchema = Schema.Struct({
  adGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for an ad group in a Promoted Listings Advanced (PLA) campaign that uses the Cost Per Click (CPC) funding model.<span class="tablenote"><b>Note:</b> This field will always be returned for  campaigns that use the CPC funding model. It will not be returned for campaigns that use the Cost Per Sale (CPS) funding model.</span>',
    }),
  ),
  adId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for an ad. This ID is generated when an ad is created.<span class="tablenote"><b>Note:</b>This field is only returned when an ad is successfully created for the corresponding listing.</span>',
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'An array of errors associated with the request.',
    }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The getAd URI that points to the ad.<span class="tablenote"><b>Note:</b>This field is only returned when an ad is successfully created for the corresponding listing.</span>',
    }),
  ),
  listingId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for a listing that is generated when the listing is created.',
    }),
  ),
  statusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An HTTP status code indicating if the corresponding ad was successfully created or not. <code>200 Successful</code> should be returned for successfully created ads.<span class="tablenote"><b>Note:</b>A status code is returned for each ad that the seller creates, or attempts to create.</span>',
    }),
  ),
}).annotate({ description: 'This type defines the fields returned in an ad response.' })

export type AdResponse = Schema.Schema.Type<typeof AdResponseSchema>

export const AdUpdateResponseSchema = Schema.Struct({
  adId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique eBay-assigned ID that is generated when the ad is created.',
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'A list of errors associated with the specified listing ID.',
    }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI for the ad, which can be used to retrieve the ad.',
    }),
  ),
  listingId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique eBay-assigned ID that is generated when the listing is created.',
    }),
  ),
  statusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An HTTP status code that indicates the response-status of the request.',
    }),
  ),
}).annotate({ description: 'A type that contains the fields for the ad update response.' })

export type AdUpdateResponse = Schema.Schema.Type<typeof AdUpdateResponseSchema>

export const AdUpdateStatusByListingIdResponseSchema = Schema.Struct({
  adGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for an ad group in a campaign that uses the Cost Per Click (CPC) funding model.',
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'A list of errors associated with the specified listing ID.',
    }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI for the ad, which can be used to retrieve the ad.',
    }),
  ),
  listingId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique eBay-assigned ID that is generated when the listing is created.',
    }),
  ),
  statusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An HTTP status code that indicates the response-status of the request.',
    }),
  ),
}).annotate({
  description: 'A type that contains the fields for the ad update status by listing ID response.',
})

export type AdUpdateStatusByListingIdResponse = Schema.Schema.Type<
  typeof AdUpdateStatusByListingIdResponseSchema
>

export const AdUpdateStatusResponseSchema = Schema.Struct({
  adId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique eBay-assigned ID that is generated when the ad is created.',
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'A list of errors associated with the specified listing ID.',
    }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI for the ad, which can be used to retrieve the ad.',
    }),
  ),
  statusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An HTTP status code that indicates the response-status of the request.',
    }),
  ),
}).annotate({ description: 'A type that contains the fields for the ad update status response.' })

export type AdUpdateStatusResponse = Schema.Schema.Type<typeof AdUpdateStatusResponseSchema>

export const AdditionalInfoDataSchema = Schema.Struct({
  metricKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The metric used to provide additional information for the suggested keyword.<br /><br /><strong>Valid Values:</strong> <ul><li><code>ACTIVE_SELLER_COUNT</code></li><li><code>SEARCH_VOLUME</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MetricEnum'>eBay API documentation</a>",
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The data provided for the specified metric.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> All metric data is compiled for the marketplace associated with the specified campaign ID.</span>',
    }),
  ),
}).annotate({
  description:
    'A type that defines the data produced for additional information about suggested keywords.',
})

export type AdditionalInfoData = Schema.Schema.Type<typeof AdditionalInfoDataSchema>

export const AdditionalInfoSchema = Schema.Struct({
  infoType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of additional information provided for the suggested keyword.<br /><br /><strong>Valid Value:</strong> <code>KEYWORD_INSIGHTS</code> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdditionalInfoEnum'>eBay API documentation</a>",
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(AdditionalInfoDataSchema).annotate({
      description: 'A list of additional data provided for the suggested keyword.',
    }),
  ),
}).annotate({ description: 'A type that provides additional information for suggested keywords.' })

export type AdditionalInfo = Schema.Schema.Type<typeof AdditionalInfoSchema>

export const AdsSchema = Schema.Struct({
  ads: Schema.optionalKey(
    Schema.Array(AdSchema).annotate({
      description: 'A list of ad IDs. An ad ID is generated for each successfully created ad.',
    }),
  ),
}).annotate({ description: 'This type defines the container for an array of ads.' })

export type Ads = Schema.Schema.Type<typeof AdsSchema>

export const BaseResponseSchema = Schema.Struct({
  warnings: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description:
        'The container for any warning error messages generated by the request. Warnings are not fatal in that they do not prevent the call from running and returning a response, but they should be reviewed to ensure your requests are returning the responses you expect.',
    }),
  ),
}).annotate({ description: 'This type defines the fields for any warning error messages.' })

export type BaseResponse = Schema.Schema.Type<typeof BaseResponseSchema>

export const BudgetSchema = Schema.Struct({
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The allocated budget amount for a CPC Promoted Listings campaign.',
    }),
  ),
  budgetStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The budget status for a CPC Promoted Listings campaign. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:BudgetStatusEnum'>eBay API documentation</a>",
    }),
  ),
}).annotate({
  description:
    'A container for the budget details of a Promoted Listings campaign that uses the Cost Per Click (CPC) funding model.<br /><br /><span class="tablenote"><b>Note:</b> This container will only be returned for campaigns using the CPC funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span>',
})

export type Budget = Schema.Schema.Type<typeof BudgetSchema>

export const BudgetRequestSchema = Schema.Struct({
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The allocated budget amount for a CPC Promoted Listings campaign.',
    }),
  ),
}).annotate({
  description:
    'A container for the budget details of a Promoted Listings campaign that uses the Cost Per Click (CPC) funding model.<br /><br /><span class="tablenote"><b>Note:</b> This container will only be returned for campaigns using the CPC funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span>',
})

export type BudgetRequest = Schema.Schema.Type<typeof BudgetRequestSchema>

export const BulkAdResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(AdResponseSchema).annotate({
      description:
        'This array displays the list of ads that were successfully created. For any ads that were not created successfully, the errors array may provide more detail about why creation of one or more ads failed.',
    }),
  ),
}).annotate({ description: 'This type defines the fields for the create ads in bulk response.' })

export type BulkAdResponse = Schema.Schema.Type<typeof BulkAdResponseSchema>

export const BulkAdUpdateResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(AdUpdateResponseSchema).annotate({
      description: 'A set of ad listings processed by the call.',
    }),
  ),
}).annotate({ description: 'A type that defines the fields for updated ads in the bulk response.' })

export type BulkAdUpdateResponse = Schema.Schema.Type<typeof BulkAdUpdateResponseSchema>

export const BulkAdUpdateStatusByListingIdResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(AdUpdateStatusByListingIdResponseSchema).annotate({
      description: 'An array of processed ad listings in bulk.',
    }),
  ),
}).annotate({
  description: 'A type that defines the fields for the updated ad status in the bulk response.',
})

export type BulkAdUpdateStatusByListingIdResponse = Schema.Schema.Type<
  typeof BulkAdUpdateStatusByListingIdResponseSchema
>

export const BulkAdUpdateStatusResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(AdUpdateStatusResponseSchema).annotate({
      description: 'An array of processed ad listings in bulk.',
    }),
  ),
}).annotate({
  description: 'A type that defines the fields for the updated ad status in the bulk response.',
})

export type BulkAdUpdateStatusResponse = Schema.Schema.Type<typeof BulkAdUpdateStatusResponseSchema>

export const CreateAdRequestSchema = Schema.Struct({
  adGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for an ad group in a campaign that uses the Cost Per Click (CPC) funding model. <p><i>Required if</i> the campaign\'s funding model is Cost Per Click (CPC).</p><p>Create an ad group using the <a href="/api-docs/sell/marketing/resources/adgroup/methods/createAdGroup">createAdGroup</a> method.</p><p>Specify the campaign to associate the ad group with using the <b>campaign_id</b> path parameter. </p><span class="tablenote"><b>Note:</b> You can call the  <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to retrieve the ad group IDs for a seller.</span>',
    }),
  ),
  bidPercentage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.<br><br><i>Required if</i> the campaign's funding model is Cost Per Sale (CPS).  <br><br>The value specified here is also used to calculate the Promoted Listings fee. This percentage value is multiplied by the final sales price to determine the fee. <br><br>The Promoted Listings fee is determined at the time the transaction completes and the seller is assessed the fee only when an item sells through a Promoted Listings ad campaign. <br><br>The <b>bidPercentage</b> is a single precision value that is guided by the following rules: <ul><li>These values are <b>valid</b>:<br>&nbsp;&nbsp;&nbsp;<code>4.1</code>,&nbsp;&nbsp;&nbsp;<code>5.0</code>, &nbsp;&nbsp;&nbsp;<code>5.5</code>, ...</li>  <li>These values are <b>not valid</b>:<br /> &nbsp;&nbsp;&nbsp;<code>0.01</code>, &nbsp;&nbsp;&nbsp;<code>10.75</code>, &nbsp;&nbsp;&nbsp;<code>99.99</code>,<br /> &nbsp;&nbsp;&nbsp;and so on.</li></ul>This is default bid percentage for the campaigns using the Cost Per Sale (CPS) funding model, and this value will be overridden by any ads in the campaign that have their own set bid percentages.<br /><br />If a bid percentage is not provided for an ad, eBay uses the default bid percentage of the associated campaign.<br /><br /><b>Minimum value:</b> 2.0 <br><b>Maximum value:</b> 100.0",
    }),
  ),
  listingId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for a listing that is generated when the listing is created.  <p class="tablenote"><b>Note:</b> This field accepts listing IDs, as generated by the Inventory API, and item IDs, as used in the eBay Traditional API set (e.g., the Trading and Finding APIs).</p>',
    }),
  ),
}).annotate({ description: 'This type defines the fields for the create ad request.' })

export type CreateAdRequest = Schema.Schema.Type<typeof CreateAdRequestSchema>

export const BulkCreateAdRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(CreateAdRequestSchema).annotate({
      description:
        'An array of listing IDs and their associated bid percentages, which the request uses to create ads in bulk. This request accepts both listing IDs, as generated by the Inventory API, and an item IDs, as used in the eBay Traditional API set (e.g., the Trading and Finding APIs).  <br><br><b>Maximum: </b> 500 IDs per call',
    }),
  ),
}).annotate({
  description: 'This type defines the fields for the create ads in bulk by listing IDs.',
})

export type BulkCreateAdRequest = Schema.Schema.Type<typeof BulkCreateAdRequestSchema>

export const CreateAdsByInventoryReferenceRequestSchema = Schema.Struct({
  adGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<span class="tablenote"><b>Note:</b> This field is not currently in use. Ad groups are only applicable to Promoted Listings Advanced (PLA) ad campaigns that use the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
    }),
  ),
  bidPercentage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.<br /><br /><i>Required if</i> the campaign's funding model is Cost Per Sale (CPS).<br /><br />The value specified here is also used to calculate the Promoted Listings fee. This percentage value is multiplied by the final sales price to determine the fee.<br /><br />The Promoted Listings fee is determined at the time the transaction completes and the seller is assessed the fee only when an item sells through a Promoted Listings ad campaign.<br /><br />The <b>bidPercentage</b> is a single precision value that is guided by the following rules: <ul><li>These values are <b>valid</b>:<br>&nbsp;&nbsp;&nbsp;<code>4.1</code>, &nbsp;&nbsp;&nbsp;<code>5.0</code>,&nbsp;&nbsp;&nbsp;<code>5.5</code>, ...</li>  <li>These values are <b>not valid</b>:<br /> &nbsp;&nbsp;&nbsp;<code>0.01</code>, &nbsp;&nbsp;&nbsp;<code>10.75</code>, &nbsp;&nbsp;&nbsp;<code>99.99</code>,<br /> &nbsp;&nbsp;&nbsp;and so on.</li></ul>This is default bid percentage for the campaigns using the Cost Per Sale (CPS) funding model, and this value will be overridden by any ads in the campaign that have their own set bid percentages.<br /><br />If a bid percentage is not provided for an ad, eBay uses the default bid percentage of the associated campaign.<br /><br /><b>Minimum value:</b> 2.0 <br><b>Maximum value:</b> 100.0",
    }),
  ),
  inventoryReferenceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An ID that identifies a single-item listing or multiple-variation listing that is managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>. <p>The <i>inventory reference ID</i> is a seller-defined value that can be either an <b>SKU</b> for a single-item listing or an <b>inventoryItemGroupKey</b> for a multiple-value listing.</p>  <p>An <i>inventoryItemGroupKey</i> is a value that the seller defines to indicate a listing that\'s the parent of an inventory item group (a multiple-variation listing, such as a listing for a shirt that\'s available in multiple sizes and colors).</p>  <p>You must always specify both an <b>inventoryReferenceId</b> and an <b>inventoryReferenceType</b> to indicate an item that\'s managed with the Inventory API.</p>',
    }),
  ),
  inventoryReferenceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates the type of item the <b>inventoryReferenceId</b> references. The item can be either an <code>INVENTORY_ITEM</code> or <code>INVENTORY_ITEM_GROUP</code>. <p>You must always pair an <b>inventoryReferenceId</b> with and <b>inventoryReferenceType</b>.</p> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
    }),
  ),
}).annotate({
  description:
    'This type defines the fields needed to create ads by inventory reference ID request.',
})

export type CreateAdsByInventoryReferenceRequest = Schema.Schema.Type<
  typeof CreateAdsByInventoryReferenceRequestSchema
>

export const BulkCreateAdsByInventoryReferenceRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(CreateAdsByInventoryReferenceRequestSchema).annotate({
      description:
        'A list of inventory reference ID and inventory reference type pairs, and the bid percentage, which the call uses to create ads in bulk.',
    }),
  ),
}).annotate({
  description:
    'This type defines the fields used to create ads in bulk by inventory reference IDs.',
})

export type BulkCreateAdsByInventoryReferenceRequest = Schema.Schema.Type<
  typeof BulkCreateAdsByInventoryReferenceRequestSchema
>

export const CreateAdsByInventoryReferenceResponseSchema = Schema.Struct({
  adGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for an ad group in a Promoted Listings Advanced (PLA) campaign that uses the Cost Per Click (CPC) funding model.<span class="tablenote"><b>Note:</b> This field will always be returned for campaigns that use the CPC funding model. It will not be returned for campaigns that use the Cost Per Sale (CPS) funding model.</span>',
    }),
  ),
  ads: Schema.optionalKey(
    Schema.Array(AdReferenceSchema).annotate({
      description: 'A list of ad IDs. An ad ID is generated for each successfully created ad.',
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'An array of errors or warnings associated with the create-ads request.',
    }),
  ),
  inventoryReferenceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An ID that identifies a single-item listing or multiple-variation listing that is managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>. <p>The <i>inventory reference ID</i> is a seller-defined value that can be either an <b>SKU</b> for a single-item listing or an <b>inventoryItemGroupKey</b> for a multiple-value listing.</p>',
    }),
  ),
  inventoryReferenceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates the type of item the <b>inventoryReferenceId</b> references. The item can be either an <code>INVENTORY_ITEM</code> or <code>INVENTORY_ITEM_GROUP</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
    }),
  ),
  statusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An HTTP status code that indicates the response-status of the request. Check this code to see if the ads were successfuly created.',
    }),
  ),
}).annotate({
  description:
    'This type defines the fields returned when you create an ad by inventory reference ID.',
})

export type CreateAdsByInventoryReferenceResponse = Schema.Schema.Type<
  typeof CreateAdsByInventoryReferenceResponseSchema
>

export const BulkCreateAdsByInventoryReferenceResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(CreateAdsByInventoryReferenceResponseSchema).annotate({
      description:
        'This array displays the list of ads that were successfully created. For any ads that were not created successfully, the errors array may provide more detail about why creation of one or more ads failed.',
    }),
  ),
}).annotate({
  description:
    'This type defines the response fields used by the <b>bulkCreateAdsByInventoryReference</b> method.',
})

export type BulkCreateAdsByInventoryReferenceResponse = Schema.Schema.Type<
  typeof BulkCreateAdsByInventoryReferenceResponseSchema
>

export const CreateKeywordRequestSchema = Schema.Struct({
  adGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This adGroupId is created when an ad group is first created and associated with a campaign. This is the ad group that the corresponding keyword will be added to. This ad group must be a part of the campaign that is specified in the call URI.<br /><br /><span class="tablenote"><b>Note:</b> You can call the  <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to retrieve the ad group IDs for a seller, and <a href="/api-docs/sell/marketing/resources/keywords/methods/getKeywords">getKeywords</a> to retrieve the keyword IDs for a seller\'s keywords.</span>',
    }),
  ),
  bid: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'This container is used to set the bid for the keyword. Each time a listing is retrieved in search results using this keyword and clicked on, the seller will be charged this amount. Each click goes toward the daily budget set up for the CPC campaign. If the bid is not provided, then the default bid associated with the ad group is used.<br /><br /><span class="tablenote"><b>Note:</b> You can call the  <a href="/api-docs/sell/marketing/resources/adgroup/methods/suggestBids">suggestBids</a> method to retrieve the suggested bids for keywords.</span>',
    }),
  ),
  keywordText: Schema.optionalKey(
    Schema.String.annotate({ description: 'Input the keyword into this field.' }),
  ),
  matchType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
    }),
  ),
}).annotate({ description: 'A type that defines the fields for the <b>CreateKeyword</b> request.' })

export type CreateKeywordRequest = Schema.Schema.Type<typeof CreateKeywordRequestSchema>

export const BulkCreateKeywordRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(CreateKeywordRequestSchema).annotate({
      description:
        'This array is used to pass in multiple keywords for one or more ad groups that belong to a campaign that uses the Cost Per Click (CPC) funding model. Up to {max value} keywords can be created with one call.',
    }),
  ),
}).annotate({
  description: 'A type that contains the fields for the bulk request to create keywords.',
})

export type BulkCreateKeywordRequest = Schema.Schema.Type<typeof BulkCreateKeywordRequestSchema>

export const KeywordResponseSchema = Schema.Struct({
  adGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the ad group that the keyword was added to.',
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description:
        'This container will be returned if there is an issue creating the corresponding keyword and/or adding that keyword to the corresponding ad group.',
    }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The getKeyword URI for the keyword, which is used to retrieve the keyword. This URI will be returned for each successfully created keyword.',
    }),
  ),
  keywordId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for a keyword that is generated for an ad group. This keyword ID will be generated for each successfully created keyword.',
    }),
  ),
  keywordText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text of the keyword.' }),
  ),
  matchType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
    }),
  ),
  statusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An HTTP status code is returned for each keyword to indicate the success or failure of adding that keyword to the ad group.',
    }),
  ),
}).annotate({
  description: 'A type that defines the response fields used by the <b>Keyword</b> method.',
})

export type KeywordResponse = Schema.Schema.Type<typeof KeywordResponseSchema>

export const BulkCreateKeywordResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(KeywordResponseSchema).annotate({
      description: 'A list of keywords that have been processed by the request.',
    }),
  ),
}).annotate({
  description: 'A type that contains the response fields for the bulk request to create keywords.',
})

export type BulkCreateKeywordResponse = Schema.Schema.Type<typeof BulkCreateKeywordResponseSchema>

export const CreateNegativeKeywordRequestSchema = Schema.Struct({
  adGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This adGroupId is created when an ad group is first created and associated with a campaign. This is the ad group to which the corresponding negative keyword will be added.<br /><br /><span class="tablenote"><b>Note:</b> You can call the  <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to retrieve the ad group IDs for a seller.</span><br /><br /><i>Required if</i> the negative keyword is being created at the ad group level.',
    }),
  ),
  campaignId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for a campaign. This ID is generated when a campaign is created.<br /><br /><i>Required if</i> the negative keyword is being created at the ad group level.',
    }),
  ),
  negativeKeywordMatchType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A field that defines the match type for the negative keyword.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Broad matching of negative keywords is not currently supported.</span><br /><b>Valid Values:</b><ul><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordMatchTypeEnum\'>eBay API documentation</a>',
    }),
  ),
  negativeKeywordText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The negative keyword text.' }),
  ),
}).annotate({
  description: 'A type that defines the fields for the <b>CreateNegativeKeyword</b> request.',
})

export type CreateNegativeKeywordRequest = Schema.Schema.Type<
  typeof CreateNegativeKeywordRequestSchema
>

export const BulkCreateNegativeKeywordRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(CreateNegativeKeywordRequestSchema).annotate({
      description:
        'This array is used to pass in multiple negative keywords for one or more ad groups that belong to a campaign that uses the Cost Per Click (CPC) funding model.',
    }),
  ),
}).annotate({
  description: 'A type that contains the fields for the bulk request to create negative keywords.',
})

export type BulkCreateNegativeKeywordRequest = Schema.Schema.Type<
  typeof BulkCreateNegativeKeywordRequestSchema
>

export const NegativeKeywordResponseSchema = Schema.Struct({
  adGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier for an ad group that is generated when an ad group is first created and associated with a campaign.',
    }),
  ),
  campaignId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for a campaign. This ID is generated when a campaign is created.',
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description:
        'This container will be returned if there is an issue creating the corresponding negative keyword.',
    }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI for the negative keyword, which is used to retrieve the negative keyword. This URI will be returned for each successfully created negative keyword.',
    }),
  ),
  negativeKeywordId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for a negative keyword. This negative keyword ID will be generated for each successfully created negative keyword.',
    }),
  ),
  negativeKeywordMatchType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The match type for the negative keyword.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Broad matching of negative keywords is not currently supported.</span><br /><b>Valid Values:</b><ul><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordMatchTypeEnum\'>eBay API documentation</a>',
    }),
  ),
  negativeKeywordText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text for the negative keyword.' }),
  ),
  statusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The status of the request to create a negative keyword. This field indicates whether the process was successful or not.',
    }),
  ),
}).annotate({ description: 'A type that defines the negative keyword response.' })

export type NegativeKeywordResponse = Schema.Schema.Type<typeof NegativeKeywordResponseSchema>

export const BulkCreateNegativeKeywordResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(NegativeKeywordResponseSchema).annotate({
      description: 'A list of negative keywords that have been processed by the request.',
    }),
  ),
}).annotate({
  description:
    'A type that contains the response fields for the bulk request to create negative keywords.',
})

export type BulkCreateNegativeKeywordResponse = Schema.Schema.Type<
  typeof BulkCreateNegativeKeywordResponseSchema
>

export const DeleteAdRequestSchema = Schema.Struct({
  listingId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for a listing that is generated when the listing is created.  <p class="tablenote"><b>Note:</b> This request accepts both listing IDs, as generated by the Inventory API, and an item IDs, as used in the eBay Traditional API set (e.g., the Trading and Finding APIs).</p>',
    }),
  ),
}).annotate({ description: 'This type defines the fields used in a delete-ad request.' })

export type DeleteAdRequest = Schema.Schema.Type<typeof DeleteAdRequestSchema>

export const BulkDeleteAdRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(DeleteAdRequestSchema).annotate({
      description: 'An array of the listing IDs that identify the ads to remove.',
    }),
  ),
}).annotate({
  description: 'This type defines the fields that the call uses to remove ads in bulk.',
})

export type BulkDeleteAdRequest = Schema.Schema.Type<typeof BulkDeleteAdRequestSchema>

export const DeleteAdResponseSchema = Schema.Struct({
  adId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the ad that was deleted, or the ad that the seller attempted to delete.',
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'An array of the errors or warnings associated with the request.',
    }),
  ),
  listingId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for a listing that is generated when the listing is created.',
    }),
  ),
  statusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An HTTP status code that indicates the response-status of the request. Check this code to see if the ad was successfully deleted.<span class="tablenote"><b>Note:</b>A status code is returned for each ad that the seller deletes, or attempts to delete.</span>',
    }),
  ),
}).annotate({ description: 'This type defines the fields returned in a delete-ad response.' })

export type DeleteAdResponse = Schema.Schema.Type<typeof DeleteAdResponseSchema>

export const BulkDeleteAdResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(DeleteAdResponseSchema).annotate({
      description:
        'An array of the ads that were deleted by the <b>bulkDeleteAdsByListingId</b> request, including information associated with each individual delete request.',
    }),
  ),
}).annotate({
  description:
    'This type defines a container that lists the ads that <b>bulkDeleteAdsByListingId</b> deleted.',
})

export type BulkDeleteAdResponse = Schema.Schema.Type<typeof BulkDeleteAdResponseSchema>

export const DeleteAdsByInventoryReferenceRequestSchema = Schema.Struct({
  inventoryReferenceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The inventory reference ID is a seller-defined SKU value for a single-item listing, or a seller-defined identifier for an inventory item group. Both of these values are defined when using the Inventory API, and an inventory item group is used to create a multiple-variation listing.',
    }),
  ),
  inventoryReferenceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The enumeration value passed into this field indicates the type of value used for the corresponding <b>inventoryReferenceId</b> value. The enumeration value used here will either be <code>INVENTORY_ITEM</code> (to delete the ad for a single SKU listing) or <code>INVENTORY_ITEM_GROUP</code> (to delete the ad for a multiple-variation listing). For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
    }),
  ),
}).annotate({
  description:
    'This type defines the fields needed to delete an ad by its inventory reference ID.  You must always supply both <b>inventory_reference_id</b> and <b>inventory_reference_type</b>.',
})

export type DeleteAdsByInventoryReferenceRequest = Schema.Schema.Type<
  typeof DeleteAdsByInventoryReferenceRequestSchema
>

export const BulkDeleteAdsByInventoryReferenceRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(DeleteAdsByInventoryReferenceRequestSchema).annotate({
      description:
        'A list of inventory referenceID and inventory reference type pairs that specify the set of ads to remove in bulk.',
    }),
  ),
}).annotate({
  description:
    'This type defines the request fields that <b>bulkDeleteAdsByInventoryReference</b> uses to delete ads in bulk.',
})

export type BulkDeleteAdsByInventoryReferenceRequest = Schema.Schema.Type<
  typeof BulkDeleteAdsByInventoryReferenceRequestSchema
>

export const DeleteAdsByInventoryReferenceResponseSchema = Schema.Struct({
  adIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The unique identifier of the ad that was deleted, or the ad that the seller attempted to delete.<span class="tablenote"><b>Note:</b>Although the field name is plural and it is an array, only one ad ID will be returned here since there can be only one ad per listing.</span>',
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'The container for the errors associated with the request.',
    }),
  ),
  inventoryReferenceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The inventory reference ID is a seller-defined SKU value for a single-item listing, or a seller-defined identifier for an inventory item group. Both of these values are defined when using the Inventory API, and an inventory item group is used to create a multiple-variation listing.',
    }),
  ),
  inventoryReferenceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The enumeration value returned here indicates if the ad was for a single-variation listing or a multiple-variation listing. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
    }),
  ),
  statusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An HTTP status code indicating if the corresponding ad was successfully deleted or not. <code>200 Successful</code> should be returned for successfully deleted ads. <span class="tablenote"><b>Note:</b>A status code is returned for each ad that the seller deletes, or attempts to delete.</span>',
    }),
  ),
}).annotate({
  description:
    'This type defines the fields returned by request to delete a set of ads by inventory reference ID.',
})

export type DeleteAdsByInventoryReferenceResponse = Schema.Schema.Type<
  typeof DeleteAdsByInventoryReferenceResponseSchema
>

export const BulkDeleteAdsByInventoryReferenceResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(DeleteAdsByInventoryReferenceResponseSchema).annotate({
      description:
        'An array of the ads that were deleted by the <b>bulkDeleteAdsByInventoryReference</b> request, including information associated with each individual delete request.',
    }),
  ),
}).annotate({
  description:
    'This type defines a container that lists the ads that <b>bulkDeleteAdsByInventoryReference</b> deleted.',
})

export type BulkDeleteAdsByInventoryReferenceResponse = Schema.Schema.Type<
  typeof BulkDeleteAdsByInventoryReferenceResponseSchema
>

export const UpdateAdStatusByListingIdRequestSchema = Schema.Struct({
  adGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for an ad group in a campaign that uses the Cost Per Click (CPC) funding model.<br /><br /><span class="tablenote"><b>Note:</b> You can call the  <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to retrieve the ad group IDs for a seller.</span>',
    }),
  ),
  adStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An enumeration value representing the current status of the ad.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdStatusEnum'>eBay API documentation</a>",
    }),
  ),
  listingId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for a listing that is generated when the listing is created.<br /><br /><span class="tablenote"><b>Note:</b> This field accepts both listing IDs (as generated by the Inventory API), and item IDs (as used in the eBay Traditional API set, such as the Trading and Finding APIs).</span>',
    }),
  ),
}).annotate({
  description: 'A type that contains the fields for the <b>UpdateAdStatusByListingId</b> request.',
})

export type UpdateAdStatusByListingIdRequest = Schema.Schema.Type<
  typeof UpdateAdStatusByListingIdRequestSchema
>

export const BulkUpdateAdStatusByListingIdRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(UpdateAdStatusByListingIdRequestSchema).annotate({
      description: 'An array of listing IDs and bid percentages.',
    }),
  ),
}).annotate({
  description:
    'A type that defines the fields for the <b>BulkUpdateAdStatusByListingId</b> request.',
})

export type BulkUpdateAdStatusByListingIdRequest = Schema.Schema.Type<
  typeof BulkUpdateAdStatusByListingIdRequestSchema
>

export const UpdateAdStatusRequestSchema = Schema.Struct({
  adId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique eBay-assigned ID that is generated when the ad is created.',
    }),
  ),
  adStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An enumeration value representing the current status of the ad.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdStatusEnum'>eBay API documentation</a>",
    }),
  ),
}).annotate({
  description: 'A type that contains the fields for the <b>UpdateAdStatus</b> request.',
})

export type UpdateAdStatusRequest = Schema.Schema.Type<typeof UpdateAdStatusRequestSchema>

export const BulkUpdateAdStatusRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(UpdateAdStatusRequestSchema).annotate({
      description: 'An array of listing IDs and bid percentages.',
    }),
  ),
}).annotate({
  description: 'A type that defines the fields for the <b>BulkUpdateAdStatus</b> request.',
})

export type BulkUpdateAdStatusRequest = Schema.Schema.Type<typeof BulkUpdateAdStatusRequestSchema>

export const UpdateAdsByInventoryReferenceResponseSchema = Schema.Struct({
  ads: Schema.optionalKey(
    Schema.Array(AdReferenceSchema).annotate({
      description: 'A list of ad IDs and links to retrieve them.',
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description:
        'A container for all of the errors associated with the specified inventory reference ID.',
    }),
  ),
  inventoryReferenceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reference ID associated with the ad. The reference ID could be a SKU number or Inventory Item Group, depending on value of <code>inventoryReferenceType</code>.',
    }),
  ),
  inventoryReferenceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The inventory reference type associated with the ad. The inventory reference type could be a SKU number or Inventory Item Group. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
    }),
  ),
  statusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An HTTP status code that indicates whether or not the CPS ad was successfully updated.',
    }),
  ),
}).annotate({
  description:
    'A type that contains the response fields used by the <b>UpdateAdsByInventoryReference</b> method.',
})

export type UpdateAdsByInventoryReferenceResponse = Schema.Schema.Type<
  typeof UpdateAdsByInventoryReferenceResponseSchema
>

export const BulkUpdateAdsByInventoryReferenceResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(UpdateAdsByInventoryReferenceResponseSchema).annotate({
      description: 'A list of inventory references that were processed from the request.',
    }),
  ),
}).annotate({
  description:
    'A type that defines the fields for the <b>BulkUpdateAdStatusByInventoryReference</b> response.',
})

export type BulkUpdateAdsByInventoryReferenceResponse = Schema.Schema.Type<
  typeof BulkUpdateAdsByInventoryReferenceResponseSchema
>

export const UpdateKeywordByKeywordIdRequestSchema = Schema.Struct({
  bid: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'This container is used to set or change the bid percentage for the keyword. Each time a listing is retrieved in search results using this keyword and clicked on, the seller will be charged this amount. Each click goes toward the daily budget set up for the Cost Per Click (CPC) campaign.',
    }),
  ),
  keywordId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field is used to identify the keyword to be updated. The <a href="/api-docs/sell/marketing/resources/keyword/methods/getKeyword">getKeyword</a> method can be used to retrieve keywordId values.',
    }),
  ),
  keywordStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Include this field if you wish to change the status of the keyword. The status value specified here must be different than the keyword's current status. To confirm the current status of a keyword, you can use the <a href=\"/api-docs/sell/marketing/resources/keyword/methods/getKeyword\">getKeyword</a> method.</p><p>If the status of the ad is currently <code>ACTIVE</code>, you can change status to <code>PAUSED</code> or <code>ARCHIVED</code>. If ad group is currently in <code>PAUSED</code> status, you can change the status back to <code>ACTIVE</code>. Ads that are currently in <code>ARCHIVED</code> status cannot be made <code>ACTIVE</code> again. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:KeywordStatusEnum'>eBay API documentation</a>",
    }),
  ),
}).annotate({
  description: 'A type that contains the fields for the <b>UpdateKeywordByKeywordId</b> request.',
})

export type UpdateKeywordByKeywordIdRequest = Schema.Schema.Type<
  typeof UpdateKeywordByKeywordIdRequestSchema
>

export const BulkUpdateKeywordRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(UpdateKeywordByKeywordIdRequestSchema).annotate({
      description:
        'Use this array to update the bid values and/or statuses of one or more existing keywords.',
    }),
  ),
}).annotate({
  description: 'A type that defines the fields for the <b>BulkUpdateKeyword</b> request.',
})

export type BulkUpdateKeywordRequest = Schema.Schema.Type<typeof BulkUpdateKeywordRequestSchema>

export const UpdateKeywordResponseSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description:
        'This container will be returned if there are one or more issues associated with modifying the corresponding keyword.',
    }),
  ),
  keywordId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field identifies the keyword that the seller updated, or attempted to update.',
    }),
  ),
  statusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An HTTP status code is returned for each keyword to indicate the success or failure of updating that keyword.',
    }),
  ),
}).annotate({
  description: 'A type that contains the fields for the <b>UpdateKeyword</b> response.',
})

export type UpdateKeywordResponse = Schema.Schema.Type<typeof UpdateKeywordResponseSchema>

export const BulkUpdateKeywordResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(UpdateKeywordResponseSchema).annotate({
      description: 'A list of keywords that have been processed from the bulk request.',
    }),
  ),
}).annotate({
  description: 'A type that defines the fields for the <b>BulkUpdateKeyword</b> response.',
})

export type BulkUpdateKeywordResponse = Schema.Schema.Type<typeof BulkUpdateKeywordResponseSchema>

export const UpdateNegativeKeywordIdRequestSchema = Schema.Struct({
  negativeKeywordId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for a negative keyword. This keyword ID will be generated for each successfully created negative keyword.',
    }),
  ),
  negativeKeywordStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A field that defines the status of the negative keyword. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordStatusEnum'>eBay API documentation</a>",
    }),
  ),
}).annotate({ description: 'A type that defines the fields used to update a negative keyword.' })

export type UpdateNegativeKeywordIdRequest = Schema.Schema.Type<
  typeof UpdateNegativeKeywordIdRequestSchema
>

export const BulkUpdateNegativeKeywordRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(UpdateNegativeKeywordIdRequestSchema).annotate({
      description: 'An array to update the statuses of one or more existing negative keywords.',
    }),
  ),
}).annotate({
  description: 'A type that defines the fields for the <b>BulkUpdateNegativeKeyword</b> request.',
})

export type BulkUpdateNegativeKeywordRequest = Schema.Schema.Type<
  typeof BulkUpdateNegativeKeywordRequestSchema
>

export const UpdateNegativeKeywordResponseSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description:
        'A container that will be returned if there are one or more issues associated with modifying the corresponding negative keyword.',
    }),
  ),
  negativeKeywordId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for a negative keyword. This keyword ID will be generated for each successfully created negative keyword.',
    }),
  ),
  statusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An HTTP status code that indicates the success or failure of updating that negative keyword.',
    }),
  ),
}).annotate({
  description: 'A type that contains the fields for the <b>UpdateNegativeKeyword</b> response.',
})

export type UpdateNegativeKeywordResponse = Schema.Schema.Type<
  typeof UpdateNegativeKeywordResponseSchema
>

export const BulkUpdateNegativeKeywordResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(UpdateNegativeKeywordResponseSchema).annotate({
      description: 'A list of negative keywords that have been processed from the bulk request.',
    }),
  ),
}).annotate({
  description: 'A type that defines the fields for the <b>BulkUpdateNegativeKeyword</b> response.',
})

export type BulkUpdateNegativeKeywordResponse = Schema.Schema.Type<
  typeof BulkUpdateNegativeKeywordResponseSchema
>

export const CampaignBudgetSchema = Schema.Struct({
  daily: Schema.optionalKey(
    BudgetSchema.annotate({
      description:
        "The daily budget limit for the Cost Per Click (CPC) Promoted Listings campaign.<br /><br /><i>Required if</i> the campaign's funding model is CPC.<br /><br />This will be a dollar value. All clicks using the keywords defined for the campaign will go towards expending the daily budget. Once the daily budget is exceeded for the campaign, all Promoted Listings under the campaign will be turned off until the next day.<br /><br /><b>Valid Values</b>:<ul><li><code>50.00</code></li><li><code>100.00</code></li></ul>",
    }),
  ),
}).annotate({
  description:
    'A type that defines the budget details for a Cost Per Click (CPC) Promoted Listings campaign.',
})

export type CampaignBudget = Schema.Schema.Type<typeof CampaignBudgetSchema>

export const SelectionRuleSchema = Schema.Struct({
  brands: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'An array of product brands. For more details, see <a href="/api-docs/sell/static/marketing/using-the-selectionrules-container.html ">Using the selectionRules container</a>.',
    }),
  ),
  categoryIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'This field contains an array of the associated category ID(s).<br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Promotio ">Item promotions</a>, a single-item array containing the category ID associated with the promotion. Required when used in an Item promotion and either specifying a <b>selectionRules</b> container or when <b>inventoryCriterionType</b> is set to <code>INVENTORY_BY_RULE</code>.<br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Campaign ">Promoted Listing campaigns</a>, an array of category ID(s) associated with the campaign. <br><br>For information on how to get category IDs, see <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#eBay ">eBay Marketplace category IDs</a> and <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Seller ">Seller store category IDs</a>',
    }),
  ),
  categoryScope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This enumerated value indicates if the category ID for the item is an identifier for eBay categories or for a seller\'s eBay store categories. <br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Campaign ">Promoted Listing campaigns</a>, this field includes the type of the category ID for the item(s) to be included in the campaign.<br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Promotio ">Item promotions</a>, this field identifies the scope for the corresponding array as eBay categories or for a seller\'s eBay store categories. Required when used in an Item promotion and <b>inventoryCriterionType</b> is set to <code>INVENTORY_BY_RULE</code>.  For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/pls:CategoryScopeEnum\'>eBay API documentation</a>',
    }),
  ),
  listingConditionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A comma-separated list of unique identifiers for the conditions of listings to be included<br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Campaign ">Promoted Listing campaigns</a>, refer to <a href= "/api-docs/sell/static/marketing/pl-campaign-flow-pls.html#add-by-rule ">Add items to the PLS campaign</a>. Up to four IDs can be specified.<br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Promotio ">Item promotions</a>, refer to <a href= "/api-docs/sell/static/metadata/condition-id-values.html ">Item condition ID and name values</a>.',
    }),
  ),
  maxPrice: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'This container sets the maximum price threshold. For more details, see <a href= "/api-docs/sell/marketing/resources/using-the-selectionrules-container.html ">Using the selectionRules container</a>.',
    }),
  ),
  minPrice: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'This container sets the minimum price threshold. For more details, see <a href= "/api-docs/sell/marketing/resources/using-the-selectionrules-container.html ">Using the selectionRules container</a>.',
    }),
  ),
}).annotate({
  description:
    'This type defines all rules/inclusion filters used to add listings to campaigns or promotions. Use of the specific fields is different for campaigns or promotions. See <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html ">Using the selectionRules container</a>.',
})

export type SelectionRule = Schema.Schema.Type<typeof SelectionRuleSchema>

export const CampaignCriterionSchema = Schema.Struct({
  autoSelectFutureInventory: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A field used to indicate whether listings shall be automatically added to, or removed from, a Promoted Listings campaign based on the rules that have been configured for the campaign.<br /><br />If set to <code>true</code>, eBay adds all listings matching the campaign criterion to the campaign, including any new listings created from the items in a seller's inventory.<br /><br /><b>Default:</b> <code>false</code>",
    }),
  ),
  criterionType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This enum defines the criterion (selection rule) types. Currently, the only criterion type supported is <code>INVENTORY_PARTITION</code>, and you must specify this value if you manage your items with the Inventory API and you want to include items based on their inventory reference IDs.  <br><br>Do not include this field if you manage your listings with Trading API/legacy model. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:CriterionTypeEnum'>eBay API documentation</a>",
    }),
  ),
  selectionRules: Schema.optionalKey(
    Schema.Array(SelectionRuleSchema).annotate({
      description:
        'This container shows all of the rules/inclusion filters used to add listings to the campaign. For information on using the contained fields, see <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Campaign ">Promoted Listing campaigns</a>.',
    }),
  ),
}).annotate({
  description:
    'This type defines the fields for specifying the criterion (selection rule) settings of an ad campaign. If you populate the campaignCriterion object in your <b>createCampaign</b> request, ads for the campaign are created by rule for the listings that meet the criteria you specify, and these ads are associated with the newly created campaign.',
})

export type CampaignCriterion = Schema.Schema.Type<typeof CampaignCriterionSchema>

export const DynamicAdRatePreferenceSchema = Schema.Struct({
  adRateAdjustmentPercent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The percentage above or below (-) the eBay suggested ad rate that a seller is willing to pay.<br /><br />This specifies the maximum and minimum values to which an ad rate can be dynamically adjusted.',
    }),
  ),
  adRateCapPercent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The maximum value (specified as a percentage) to which the eBay suggested ad rate can be adjusted. The adjusted ad rate will never exceed this percentage.',
    }),
  ),
}).annotate({
  description:
    'A type that defines the ad rate details for a Promoted Listings Standard (PLS) ad campaign.',
})

export type DynamicAdRatePreference = Schema.Schema.Type<typeof DynamicAdRatePreferenceSchema>

export const FundingStrategySchema = Schema.Struct({
  adRateStrategy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ad rate strategy that shall be applied to the campaign. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdRateStrategyEnum'>eBay API documentation</a>",
    }),
  ),
  bidPercentage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.  <br><br>The value specified here is also used to calculate the Promoted Listings fee. This percentage value is multiplied by the final sales price to determine the fee. <br><br>The Promoted Listings fee is determined at the time the transaction completes and the seller is assessed the fee only when an item sells through a Promoted Listings ad campaign. <br><br>The <b>bidPercentage</b> is a single precision value that is guided by the following rules: <ul><li>These values are <b>valid</b>:<br>&nbsp;&nbsp;&nbsp;<code>4.1</code>, &nbsp;&nbsp;&nbsp;<code>5.0</code>, &nbsp;&nbsp;&nbsp;<code>5.5</code>, ...</li>  <li>These values are <b>not valid</b>:<br /> &nbsp;&nbsp;&nbsp;<code>0.01</code>, &nbsp;&nbsp;&nbsp;<code>10.75</code>, &nbsp;&nbsp;&nbsp;<code>99.99</code>,<br /> &nbsp;&nbsp;&nbsp;and so on.</li></ul>This is the default bid percentage for the campaigns using the Cost Per Sale (CPS) funding model, and this value will be overridden by any ads in the campaign that have their own set bid percentages.<br /><br />If a bid percentage is not provided for an ad, eBay uses the default bid percentage of the associated campaign.<br /><br /><span class="tablenote"><b>Note:</b>This field is only relevant for campaigns that use the CPS funding model and a fixed ad rate. It is not used for campaigns that use the Cost Per Click (CPC) funding model and should not be provided when the selected adRateStrategy for the campaign is dynamic.</span><br /><b>Minimum value:</b> 2.0 <br><b>Maximum value:</b> 100.0',
    }),
  ),
  dynamicAdRatePreferences: Schema.optionalKey(
    Schema.Array(DynamicAdRatePreferenceSchema).annotate({
      description:
        'A field that indicates whether a single, user-defined bid percentage (also known as the <i>ad rate</i>) should be used, or whether eBay should automatically adjust listings to maintain the daily suggested bid percentage.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Dynamic adjustment is only applicable when the <b>adRateStrategy</b> is set to <code>DYNAMIC</code>.</span><br /><b>Default:</b> <code>FIXED</code>',
    }),
  ),
  fundingModel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates the model that eBay uses to calculate the Promoted Listings fee. <p>For a description of the funding model types, refer to <b>FundingModelTypeEnum</b>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:FundingModelEnum'>eBay API documentation</a>",
    }),
  ),
}).annotate({
  description:
    'This type defines how the Promoted Listings fee is calculated for a Promoted Listings ad campaign.',
})

export type FundingStrategy = Schema.Schema.Type<typeof FundingStrategySchema>

export const CampaignSchema = Schema.Struct({
  alerts: Schema.optionalKey(
    Schema.Array(AlertSchema).annotate({
      description: 'This array contains alert messages for the campaign.',
    }),
  ),
  budget: Schema.optionalKey(
    CampaignBudgetSchema.annotate({
      description:
        'The allocated budget for the Cost Per Click (CPC) Promoted Listings campaign.<span class="tablenote"><b>Note:</b> This field will only be returned for campaigns using the CPC funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span>',
    }),
  ),
  campaignCriterion: Schema.optionalKey(
    CampaignCriterionSchema.annotate({
      description:
        'The selection rules (criterion) used to select the listings for a campaign. If you populate the <b>campaignCriterion</b> object in your <b>createCampaign</b> request, ads for the campaign are created by rule for the listings that meet the criteria you specify, and these ads are associated with the campaign.<span class="tablenote"><b>Note:</b> This container is only returned for rules-based campaigns using the Cost Per Sale (CPS) funding model.</span>',
    }),
  ),
  campaignId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for a campaign. This ID is generated when a campaign is created.',
    }),
  ),
  campaignName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A seller-defined name for the campaign. This value must be unique for the seller. <p>You can use any alphanumeric characters in the name, except the less than (&lt;) or greater than (&gt;) characters.</p><b>Max length: </b>80 characters',
    }),
  ),
  campaignStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates the status of the campaign, such as <code>RUNNING</code>, <code>PAUSED</code>, and <code>ENDED</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:CampaignStatusEnum'>eBay API documentation</a>",
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the campaign ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). If this field is omitted, the campaign will have no defined end date, and will not end until the seller makes a decision to end the campaign with an <a href="/api-docs/sell/marketing/resources/campaign/methods/endCampaign">endCampaign</a> call, or if they update the campaign at a later time with an end date.',
    }),
  ),
  fundingStrategy: Schema.optionalKey(
    FundingStrategySchema.annotate({
      description:
        'This container shows the funding model used for the campaign, and the default bid percentage for a campaign that uses the Cost Per Sale (CPS) funding model. <p>Currently, the supported funding models are <code>COST_PER_SALE</code> and <code>COST_PER_CLICK</code>.',
    }),
  ),
  marketplaceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the eBay marketplace where the campaign is hosted. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the campaign starts, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.  <p>On the date specified, the service derives the keywords for each listing in the campaign, creates an ad for each listing, and associates each new ad with the campaign. The campaign starts after this process is completed. The amount of time it takes the service to start the campaign depends on the number of listings in the campaign. Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaign">getCampaign</a> to check the status of the campaign.</p>',
    }),
  ),
}).annotate({ description: 'This type defines the fields that describe an ad campaign.' })

export type Campaign = Schema.Schema.Type<typeof CampaignSchema>

export const CampaignBudgetRequestSchema = Schema.Struct({
  daily: Schema.optionalKey(
    BudgetRequestSchema.annotate({
      description: 'The daily budget limit for a CPC Promoted Listings campaign.',
    }),
  ),
}).annotate({
  description:
    'A container for the details of a Promoted Listings campaign that uses the Cost Per Click (CPC) funding model.',
})

export type CampaignBudgetRequest = Schema.Schema.Type<typeof CampaignBudgetRequestSchema>

export const CampaignPagedCollectionResponseSchema = Schema.Struct({
  campaigns: Schema.optionalKey(
    Schema.Array(CampaignSchema).annotate({
      description:
        "This array contains all of the seller's campaign that match the request criteria.",
    }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI of the current page of results from the result set.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The call URI that can be used to retrieve the next page in the result set. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
    }),
  ),
  prev: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results. <br><br><b>Max length</b>: 2048',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of campaigns retrieved in the result set.  <br><br>If no campaigns are found, this field is returned with a value of <code>0</code>.',
    }),
  ),
}).annotate({
  description:
    'This type defines the fields that paginate the campaigns returned by the request. The entire <i>result set</i> consists of 0 or more sequenced <i>response pages</i>, where each page consists of 0 or more items from the complete result set.',
})

export type CampaignPagedCollectionResponse = Schema.Schema.Type<
  typeof CampaignPagedCollectionResponseSchema
>

export const CampaignsSchema = Schema.Struct({
  campaigns: Schema.optionalKey(
    Schema.Array(CampaignSchema).annotate({
      description:
        'This is an array of one or campaigns that match the listing or inventory item group specified in the request.',
    }),
  ),
}).annotate({ description: 'This type contains a list of campaigns.' })

export type Campaigns = Schema.Schema.Type<typeof CampaignsSchema>

export const CloneCampaignRequestSchema = Schema.Struct({
  campaignName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A seller-defined name for the newly-cloned campaign. This value must be unique for the seller. <p>You can use any alphanumeric characters in the name, except the less than (&lt;) or greater than (&gt;) characters.</p><b>Max length: </b>80 characters',
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the campaign ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). If this field is omitted, the campaign will have no defined end date, and will not end until the seller makes a decision to end the campaign with an <a href="/api-docs/sell/marketing/resources/campaign/methods/endCampaign">endCampaign</a> call, or if they update the campaign at a later time with an end date.',
    }),
  ),
  fundingStrategy: Schema.optionalKey(
    FundingStrategySchema.annotate({
      description:
        'This container is used to set the funding model and default bid percentage for the campaign to be cloned.',
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the cloned campaign starts, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.  <p>On the date specified, the service derives the keywords for each listing in the campaign, creates an ad for each listing, and associates each new ad with the campaign. The campaign starts after this process is completed. The amount of time it takes the service to start the campaign depends on the number of listings in the campaign. Call <b>getCampaign</b> to check the status of the campaign.</p>',
    }),
  ),
}).annotate({ description: 'This type defines the fields needed for a clone-campaign request.' })

export type CloneCampaignRequest = Schema.Schema.Type<typeof CloneCampaignRequestSchema>

export const CouponConfigurationSchema = Schema.Struct({
  couponCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique code that buyers can use during checkout to receive a discount. The code must be unique across eBay. <br><br>The code must be from 8-15 alphanumeric characters and can contain no more than two dashes ( - ).<br><br>This is required when the promotion type is CODED_COUPON.',
    }),
  ),
  couponType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This indicates the type of Coded Coupon promotion, and is required when the promotion type is <b>CODED_COUPON</b>.<br><br>Supported types:<ul><li><b>PRIVATE_SINGLE_SELLER_COUPON:</b> Anyone can use and share the coupon code, but it isn't posted on eBay.</li><li><b>PUBLIC_SINGLE_SELLER_COUPON:</b> Anyone can find the coupon code on eBay and use it.</li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:CouponTypeEnum'>eBay API documentation</a>",
    }),
  ),
  maxCouponRedemptionPerUser: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'This sets the limit on the number of times a buyer can use this coupon. The range of values is 1-10. If no value is provided, a buyer can use the coupon an unlimited number of times.',
    }),
  ),
}).annotate({
  description:
    'This container defines a coded coupon promotion. It is required if the promotion type is CODED_COUPON.',
})

export type CouponConfiguration = Schema.Schema.Type<typeof CouponConfigurationSchema>

export const CreateAdGroupRequestSchema = Schema.Struct({
  defaultBid: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'A bid amount that applies to all of the keywords in an ad group that do not have individual bids.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The seller-defined name of the ad group.' }),
  ),
}).annotate({ description: 'A type that defines the fields for the <b>CreateAdGroup</b> request.' })

export type CreateAdGroupRequest = Schema.Schema.Type<typeof CreateAdGroupRequestSchema>

export const CreateCampaignRequestSchema = Schema.Struct({
  budget: Schema.optionalKey(
    CampaignBudgetRequestSchema.annotate({
      description:
        'The allocated daily budget for the Cost Per Click (CPC) Promoted Listings campaign.<br /><br /><i>Required if</i> the campaign funding model is CPC.',
    }),
  ),
  campaignCriterion: Schema.optionalKey(
    CampaignCriterionSchema.annotate({
      description:
        'This container is used if the seller wishes to create one or more rules for a rules-based campaign. If you populate the <b>campaignCriterion</b> object in your <b>createCampaign</b> request, ads for the campaign are created by rule for the listings that meet the criteria you specify, and these ads are associated with the campaign to be created.',
    }),
  ),
  campaignName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A seller-defined name for the campaign. This value must be unique for the seller. <p>You can use any alphanumeric characters in the name, except the less than (&lt;) or greater than (&gt;) characters.</p><b>Max length: </b>80 characters',
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the campaign ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). If this field is omitted, the campaign will have no defined end date, and will not end until the seller makes a decision to end the campaign with an <a href="/api-docs/sell/marketing/resources/campaign/methods/endCampaign">endCampaign</a> call, or if they update the campaign at a later time with an end date.',
    }),
  ),
  fundingStrategy: Schema.optionalKey(
    FundingStrategySchema.annotate({
      description:
        'This container is used to set the funding model and default bid percentage for a Cost Per Sale (CPS) campaign.',
    }),
  ),
  marketplaceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the eBay marketplace where the campaign is hosted. See the <b>MarketplaceIdEnum</b> type to get the appropriate enumeration value for the listing marketplace. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the campaign starts, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.  <p>On the date specified, the service derives the keywords for each listing in the campaign, creates an ad for each listing, and associates each new ad with the campaign. The campaign starts after this process is completed. The amount of time it takes the service to start the campaign depends on the number of listings in the campaign. Call <b>getCampaign</b> to check the status of the campaign.</p>',
    }),
  ),
}).annotate({
  description:
    'This type defines the fields needed to create a campaign. To create a campaign, you need to specify a name, start and end dates, funding, marketplace, and optionally the criterion (selection rules).',
})

export type CreateCampaignRequest = Schema.Schema.Type<typeof CreateCampaignRequestSchema>

export const DimensionSchema = Schema.Struct({
  annotationKeys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of annotations associated with the dimension of the report.',
    }),
  ),
  dimensionKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the dimension on which the report is based. <p>A dimension is an attribute to which the report data applies.</p>',
    }),
  ),
}).annotate({
  description:
    'This type defines the annotation and dimension key used by the report. For information on how to set these values, see <a href="/api-docs/sell/static/marketing/pl-reports.html">Promoted Listings reporting</a>.',
})

export type Dimension = Schema.Schema.Type<typeof DimensionSchema>

export const InventoryReferenceSchema = Schema.Struct({
  inventoryReferenceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The seller's inventory reference ID for an item that is managed with the Inventory API.  <br><br>An inventory reference is either the ID of a single listing or the ID of the parent of an item group listing (a multi-variation listing, such as a shirt that is available in multiple sizes and colors).  <br><br><i>Required if </i> if you supply an <b>inventoryReferenceType</b>.",
    }),
  ),
  inventoryReferenceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates the type of item indicated by the <b>inventoryReferenceId</b>.  <br><br>This value can be set to either <code>INVENTORY_ITEM</code> or <code>INVENTORY_ITEM_GROUP</code> (if the ID points to a multi-variation listing). <br><br><i>Required if </i> if you supply an <b>inventoryReferenceId</b>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
    }),
  ),
}).annotate({
  description:
    'This complex type is used to identify an item that is managed by the Inventory API. The type defines the fields contained in an inventory reference ID.',
})

export type InventoryReference = Schema.Schema.Type<typeof InventoryReferenceSchema>

export const CreateReportTaskSchema = Schema.Struct({
  additionalRecords: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:AdditionalRecordEnum'>eBay API documentation</a>",
      }),
    ).annotate({
      description:
        'A list of additional records that shall be included in the report, such as non-performing data.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Additional records are only applicable to Promoted Listings Advanced (PLA) campaigns that use the Cost Per Click (CPC) funding model.</span><br /><b>Valid Value:</b> <code>NON_PERFORMING_DATA</code>',
    }),
  ),
  campaignIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of campaign IDs to be included in the report task. Call <b>getCampaigns</b> to get a list of the current campaign IDs for a seller.<br /><br />For Promoted Listings Standard (PLS) sellers, this field is required if the <b>reportType</b> is set to <code>CAMPAIGN_PERFORMANCE_REPORT</code> or <code>CAMPAIGN_PERFORMANCE_SUMMARY_REPORT</code>.<br /><br />For Promoted Listings Advanced (PLA) sellers, leave this request field blank to retrieve the details for all campaigns associated with your account, or specify the campaign IDs for which you would like to retrieve the campaign-specific details.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> There is a maximum data limit that cannot be exceeded when generating reports. If this threshold is exceeded, the report will fail. Refer to <a href="/api-docs/sell/static/marketing/pl-reports.html#creation">Promoted Listings reporting</a> in the Selling Integration Guide for details.</span><br /><br /><b>Maximum:</b><ul><li>25 IDs for PLS</li><li>1,000 IDs for PLA</li></ul>',
    }),
  ),
  dateFrom: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date defining the start of the timespan covered by the report.<br /><br />Format the timestamp as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> string, which is based on the 24-hour Coordinated Universal Time (UTC) clock with local offset.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> The date specified cannot be a future date.</span><br /><br /><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code><br /><br /><b>Example:</b> <code>2021-03-15T13:00:00-07:00</code>',
    }),
  ),
  dateTo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date defining the end of the timespan covered by the report.<br /><br />As with the <b>dateFrom</b> field, format the timestamp as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> string.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> The date specified cannot be a future date. Additionally, the time specified must be a later time than that specified in the <b>dateFrom</b> field.</span><br /><br /><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code><br /><br /><b>Example:</b> <code>2021-03-17T13:00:00-07:00</code>',
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description:
        'The list of the dimensions applied to the report.  <p>A dimension is an attribute to which the report data applies. For example, if you set <b>dimensionKey</b> to <code>campaign_id</code> in a Campaign Performance Report, the data will apply to the entire ad campaign. For information on the dimensions and how to specify them, see <a href="/api-docs/sell/static/marketing/pl-reports.html">Promoted Listings reporting</a>.</p>',
    }),
  ),
  fundingModels: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:FundingModelEnum'>eBay API documentation</a>",
      }),
    ).annotate({
      description:
        'The funding model for the campaign that shall be included in the report.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> The default funding model for Promoted Listings reports is <code>COST_PER_SALE</code>.</span><br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Multiple value support for the <b>fundingModels</b> array has been deprecated. See <a href ="/develop/apis/api-deprecation-status ">API&nbsp;Deprecation&nbsp;Status</a> for information.</span><br /><br /><b>Valid Values:</b><ul><li><code>COST_PER_SALE</code></li><li><code>COST_PER_CLICK</code></li></ul><i>Required if</i> the campaign funding model is Cost Per Click (CPC).',
    }),
  ),
  inventoryReferences: Schema.optionalKey(
    Schema.Array(InventoryReferenceSchema).annotate({
      description:
        'You can use this field to supply an array of items to include in the report if you manage your inventory with the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a>.  <br><br>This field is mutually exclusive with the <b>listingIds</b> field; if you populate this field, <i>do not</i> populate the <b>listingIds</b> field.  <br><br>An inventory reference identifies an item in your inventory using a pair of values, where the <b>inventoryReferenceId</b> can be either a seller-defined <b>SKU</b> value or an <b>inventoryItemGroupKey</b>, where an <b>inventoryItemGroupKey</b> is seller-defined ID for an inventory item group (a multiple-variation listing). <br><br>Couple the <b>inventoryReferenceId</b> with an <b>inventoryReferenceType</b> identifier to fully identify an item in your inventory.  <br><br><b>Maximum: </b> 500 items <br><br><i>Required if </i> you do not supply an array of <b>listingId</b> values or if you set <b>reportType</b> to <code>INVENTORY_PERFORMANCE_REPORT</code>.',
    }),
  ),
  listingIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use this field to supply an array of listing IDs you want to include in the report.<br><br>A listing ID is the eBay listing identifier that is generated when the listing is created. This field accepts listing ID values generated with both the Inventory API and the eBay Traditional APIs, such as the Trading and Finding APIs.<br><br><span class="tablenote"><span style="color:#FF0000"><strong>Important:</strong></span> This field is mutually exclusive with the <b>inventoryReferences</b> field; if you populate this field, <i>do not</i> populate the <b>inventoryReferences</b> field.</span><br /><br />For Promoted Listings Standard (PLS) sellers, this field is required if you do not supply an array of <b>inventoryReferences</b> values or if you set the <b>reportType</b> to <code>LISTING_PERFORMANCE_REPORT</code>.<br /><br />For Promoted Listings Advanced (PLA) sellers, leave this field blank to retrieve the details for all listings associated with the specified campaign IDs (or all campaigns associated with your account, if no campaign IDs are specified), or specify the listing IDs for which you would like to retrieve the listing-specific details.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> There is a maximum data limit that cannot be exceeded when generating reports. If this threshold is exceeded, the report will fail. Refer to <a href="/api-docs/sell/static/marketing/pl-reports.html#creation">Promoted Listings reporting</a> in the Selling Integration Guide for details.</span><br /><br /><b>Maximum:</b> 500 listings',
    }),
  ),
  marketplaceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID for the eBay marketplace on which the report is based.<br /><br /><b>Maximum: </b> 1 For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
    }),
  ),
  metricKeys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of metrics to be included in the report.  <p>Metrics are the quantitative measurements compiled into the report and the data returned is based on the specified dimension of the report. For example, if the dimension is <code>campaign</code>, the metrics for <b>number of sales</b> would be the number of sales in the campaign. However, if the dimension is <code>listing</code>, the <b>number of sales</b> represents the number of items sold in that listing.</p>  <p>For information on metric keys and how to set them, see <a href="/api-docs/sell/static/marketing/pl-reports.html">Promoted Listings reporting</a>.</p><b>Minimum: </b> 1',
    }),
  ),
  reportFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The file format of the report. Currently, the only supported format is <code>TSV_GZIP</code>, which is a gzip file with tab separated values. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:ReportFormatEnum'>eBay API documentation</a>",
    }),
  ),
  reportType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of report to be generated, such as <code>ACCOUNT_PERFORMANCE_REPORT</code> or <code>CAMPAIGN_PERFORMANCE_REPORT</code>.<br/><br/><span class="tablenote"><b>Note:</b> INVENTORY_PERFORMANCE_REPORT is not currently available; availability date is pending.</span><br /><br /><b>Maximum:</b> 1 For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/plr:ReportTypeEnum\'>eBay API documentation</a>',
    }),
  ),
}).annotate({
  description:
    'This type defines the rules that govern the generation of a report task and the criteria that\'s used to create the report. The report-generation rules include the starting and ending dates for the report. Report-task criteria includes the report dimensions, metrics, listings covered in the report, and so on. For information on the required and optional fields for each report type, see <a href="/api-docs/sell/static/marketing/pl-reports.html">Promoted Listings reporting</a>.',
})

export type CreateReportTask = Schema.Schema.Type<typeof CreateReportTaskSchema>

export const DimensionKeyAnnotationSchema = Schema.Struct({
  annotationKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'An annotation key associated with the dimension.' }),
  ),
  dataType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The data type of the annotation key value. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:DataTypeEnum'>eBay API documentation</a>",
    }),
  ),
}).annotate({
  description:
    'This type defines the annotation values associated with a dimension. Annotations are metadata of the dimension. For example, annotations for a listing ID could be <code>listing_title</code> or <code>listing_quantity_sold</code>.',
})

export type DimensionKeyAnnotation = Schema.Schema.Type<typeof DimensionKeyAnnotationSchema>

export const DimensionMetadataSchema = Schema.Struct({
  dataType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The data type of the dimension value used to create the report. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:DataTypeEnum'>eBay API documentation</a>",
    }),
  ),
  dimensionKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the dimension used to create the report.' }),
  ),
  dimensionKeyAnnotations: Schema.optionalKey(
    Schema.Array(DimensionKeyAnnotationSchema).annotate({
      description:
        'An list of annotation keys associated with the specified dimension of the report.',
    }),
  ),
}).annotate({
  description:
    'This type defines the dimension used to create the report and the annotation keys associated with that dimension.',
})

export type DimensionMetadata = Schema.Schema.Type<typeof DimensionMetadataSchema>

export const DiscountBenefitSchema = Schema.Struct({
  amountOffItem: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The monetary amount that is discounted off an item (or items) when the promotion criteria is met.  <br><br>For <b>threshold promotions</b>, where the buyer triggers the discount, the valid values for this field are:  <br><code> &nbsp; 5, 6, 7, 8, 9, 10, 15, 20, 25, <br> &nbsp; 30, 35, 40, 45, 50, 55, 60, 65, <br> &nbsp; 70, 75, 80, 85, 90, 95, 100, 110, <br> &nbsp; 120, 125, 150, 200, 250</code>  <br><br>For <b>markdown</b> promotions, the range is greater, as outlined below and detailed more precisely <a href="/api-docs/sell/static/marketing/pm-amountoffitems-values.html" target="_blank">here</a>: <ul><li>$1 increments from $5 to $100</li><li>$5 increments from $105 to $1,000</li><li>$100 increments from $1,100 to $15,000</li></ul>',
    }),
  ),
  amountOffOrder: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        "Used for threshold promotions, this is the monetary amount that is discounted off an order when the promotion criteria is met. Because this field is valid only for orders, it's not a valid combination to use with markdown promotions.  <br><br><b>Valid values</b> for the associated <code>amountOffOrder.</code><b>value</b> field:  <br><code> &nbsp; 5, 6, 7, 8, 9, 10, 15, 20, 25, <br> &nbsp; 30, 35, 40, 45, 50, 55, 60, 65, <br> &nbsp; 70, 75, 80, 85, 90, 95, 100, 110, <br> &nbsp; 120, 125, 150, 200, 250</code>",
    }),
  ),
  percentageOffItem: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The percentage applied to the sales price that is discounted off the promoted item (or items) when the promotion criteria is met.  <br><br>Valid integer values for percentage off: &nbsp;&nbsp;<b>Min:</b> <code>5</code> &nbsp;&nbsp;<b>Max:</b> <code>80</code>',
    }),
  ),
  percentageOffOrder: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used for threshold promotions, this is the percentage of the order price that is discounted off the order when the promotion criteria is met. This field is not value for markdown promotions.  <br><br>Valid integer values for ORDER_DISCOUNT promotions: &nbsp;&nbsp;<b>Min:</b> <code>5</code> &nbsp;&nbsp;<b>Max:</b> <code>80</code>  <br><br>For VOLUME_DISCOUNT promotions: Must be set to <code>0</code> for the first discount rule.',
    }),
  ),
}).annotate({
  description:
    'This container defines the promotional discount as either a monetary amount or a percentage of the sales price.  <p class="tablenote"><b>Important!:</b> You must populate one and only one of the fields in this container: <ul><li><b>amountOffItem</b></li> <li><b>amountOffOrder</b></li> <li><b>percentageOffItem</b></li> <li><b>percentageOffOrder</b></li></ul></p>  <p class="tablenote"><b>Tip:</b> Refer to <a href="/api-docs/sell/static/marketing/pm-specifying-discounts.html">Configuring discounts for threshold promotions</a> for information and examples on how to combine <b>discountBenefit</b> and <b>discountSpecification</b> values to create different types of promotions.</p>',
})

export type DiscountBenefit = Schema.Schema.Type<typeof DiscountBenefitSchema>

export const DiscountSpecificationSchema = Schema.Struct({
  forEachAmount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The monetary amount that must be spent on promoted items before the promotional discount is applied.  <br><br><b>Valid values</b> for the associated <code>forEachAmount.</code><b>value</b> field: <br><code> &nbsp; 5, 10, 15, 20, 25, 30, 35, 40, 45, 49, <br> &nbsp; 50, 55, 59, 60, 65, 69, 70, 75, 79, 80, <br> &nbsp; 85, 89, 90, 95, 99, 100, 110, 120, 125, <br> &nbsp; 149, 150, 175, 199, 200, 249, 250, 299, <br> &nbsp; 300, 350, 399, 400, 450, 499, 500</code>',
    }),
  ),
  forEachQuantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of items that must be purchased in order to qualify for the discount.  <br><br><b>Valid values:</b> <br><code> &nbsp; 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, <br> &nbsp; 12, 13, 14, 15, 16, 17, 18, 19 <br> &nbsp; 20, 25, 50, 75, 100</code>',
    }),
  ),
  minAmount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'Known as the "threshold amount", the minimum dollar amount that needs to be spent on promoted items in order to qualify for the promotion\'s discount.  <br><br><b>Valid values</b> for the associated <code>minAmount.</code><b>value</b> field: <br><code> &nbsp; 5, 10, 15, 20, 25, 30, 35, 40, 45, 49, <br> &nbsp; 50, 55, 59, 60, 65, 69, 70, 75, 79, 80, <br> &nbsp; 85, 89, 90, 95, 99, 100, 110, 120, <br> &nbsp; 125, 149, 150, 175, 199, 200, 249, 250, 299, <br> &nbsp; 300, 350, 399, 400, 450, 499, 500</code>',
    }),
  ),
  minQuantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The minimum quantity of promoted items that needs to be bought in order to qualify for the promotion's discount.  <br><br><b>Valid values:</b> <br><code> &nbsp; 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, <br> &nbsp; 12, 13, 14, 15, 16, 17, 18, 19 <br> &nbsp; 20, 25, 50, 75, 100</code>",
    }),
  ),
  numberOfDiscountedItems: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Use this field to configure "Buy One Get One" (or <b>BOGO</b>) promotions.  <br><br>You must couple this field with <b>forEachQuantity</b> and an <b>amountOffItem</b> or <b>percentOffItem</b> field to configure your BOGO promotion. This field is not valid with order-based promotions. <br><br>The value of this field represents the number of items to be discounted when other promotion criteria is met. For example, when the buyer adds the number of items identified by the <b>forEachQuantity</b> value to their cart, they are then eligible to receive the stated discount from an additional number of like items (the number of which is identified by this field) when they add those items to their cart. To receive the discount, the buyer must purchase the number of items indicated by  <b>forEachQuantity</b> <i>plus</i> the number indicated by this field.  <br><br><b>Valid values:</b> <br><code> &nbsp; 1, 2, 3, 4, 5, 6, 7, 8, 9, 10</code>',
    }),
  ),
}).annotate({
  description:
    'This container defines the criteria for when the discounts of a promotion trigger, such as the minimum quantity the buyer must purchase before the promotion kicks in. The promotional discount is applied each time the criteria defined by this container is met.  <p><b>Note:</b> When configuring the rules that govern when the discounts are applied, populate just one of the following fields in the <b>discountSpecification</b> container:</p>  <ul><li><b>minAmount</b></li> <li><b>minQuantity</b></li> <li><b>forEachQuantity</b></li> <li><b>forEachAmount</b></li></ul> <p class="tablenote"><b>Tip:</b> Refer to <a href="/api-docs/sell/static/marketing/pm-specifying-discounts.html">Configuring discounts for threshold promotions</a> for information and examples on how to combine <b>discountBenefit</b> and <b>discountSpecification</b> to create different types of promotions.</p>',
})

export type DiscountSpecification = Schema.Schema.Type<typeof DiscountSpecificationSchema>

export const DiscountRuleSchema = Schema.Struct({
  discountBenefit: Schema.optionalKey(
    DiscountBenefitSchema.annotate({
      description:
        'This container defines the promotional discount as either a monetary amount or a percentage of the sales price.  <p><b>Note:</b> When configuring promotion benefits, populate just one of the following fields in the <b>discountBenefit</b> container:</p> <ul><li><b>amountOffItem</b></li> <li><b>amountOffOrder</b></li> <li><b>percentageOffItem</b></li> <li><b>percentageOffOrder</b></li></ul>  <p>For volume pricing, only <b>percentageOffOrder</b> is applicable as a <b>discountBenefit</b>. Also, the first <b>discountBenefit</b> container in a volume pricing configuration must set <b>percentageOffOrder</b> to <code>0</code>.</p>  <p class="tablenote"><b>Tip:</b> Refer to <a href="/api-docs/sell/static/marketing/pm-specifying-discounts.html">Configuring discounts for threshold promotions</a> for information and examples on how to combine <b>discountBenefit</b> and <b>discountSpecification</b> to create different types of promotions.</p>',
    }),
  ),
  discountSpecification: Schema.optionalKey(
    DiscountSpecificationSchema.annotate({
      description:
        'This container defines the criteria for when the discounts of a promotion trigger, such as the minimum quantity that the buyer must purchase before the promotion kicks in. The promotional discount is applied each time the criteria defined by this container is met.  <p>When configuring the rules that govern when the discounts are applied, populate just one of the following fields in the <b>discountSpecification</b> container:</p>  <ul><li><b>minAmount</b></li> <li><b>minQuantity</b></li> <li><b>forEachQuantity</b></li> <li><b>forEachAmount</b></li></ul>  <p class="tablenote"><b>Important:</b> When configuring <i>volume pricing promotions</i>, only <b>minQuantity</b> is applicable as a <b>discountSpecification</b>. Also, the configuration for <b>minQuantity</b> in a volume pricing configuration is specific. In the first <b>discountSpecification</b> container, set <b>minQuantity</b> to <code>1</code>, and in the second, set <b>minQuantity</b> to <code>2</code>. If you include a third <b>discountRules</b> pair, <b>minQuantity</b> must be set to <code>3</code>, and in a fourth, it must be set to <code>4</code>. Also, you must set a <b>ruleOrder</b> value in each <b>discountRules</b> container. In the first container, <b>discountRules</b> must be set to <code>1</code>, and in each subsequent container, the value be be incremented by 1. For more, see <a href="/api-docs/sell/static/marketing/pm-volume-discounts.html" target="_blank">Configuring volume pricing discounts</a>.</p> <p class="tablenote"><b>Tip:</b> see <a href="/api-docs/sell/static/marketing/pm-specifying-discounts.html" target="_blank">Configuring discounts for threshold promotions</a> for information and examples on how to combine <b>discountBenefit</b> and <b>discountSpecification</b> to create different types of promotions.</p>',
    }),
  ),
  maxDiscountAmount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        "The limit on how much a buyer can save using a <code>CODED_COUPON</code> promotion type. Permitted values are 1-1000. Supported currency codes include USD, GBP, EUR, and AUD. <p class=\"tablenote\"><b>Note:</b> The Currency Code for 'maxDiscountAmount' must be the same as the Currency Code for 'budget'.</p>",
    }),
  ),
  ruleOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'This field indicates the order in which the <b>discountRules</b> are presented. The value specified for this field must equal the associated <b>minQuantity</b> value. <br><br><i>Required if </i> you are creating a volume pricing promotion.',
    }),
  ),
}).annotate({
  description:
    'This complex type defines a promotion as being either a monetary amount or a percentage of a sales price that\'s subtracted from the price of an item or order. <p>Set the amount of the discount and the rules that govern when the discount triggers using the <b>discountBenefit</b> and <b>discountSpecification</b> fields.</p>  <p class="tablenote"><b>Note:</b> In <b>volume pricing promotions</b>, you must configure at least two <b>discountRule</b> containers and at most four.</p>',
})

export type DiscountRule = Schema.Schema.Type<typeof DiscountRuleSchema>

export const InventoryItemSchema = Schema.Struct({
  inventoryReferenceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The seller\'s inventory reference ID for a listing. Also known as the "SKU" or "custom label," an inventory reference ID is either the ID of the listing or, if the listing has variations (such as a shirt that\'s available in multiple sizes and colors), the ID of the parent listing.',
    }),
  ),
}).annotate({
  description:
    'This type defines the fields for the seller inventory reference IDs (also known as an "SKU" or "custom label").',
})

export type InventoryItem = Schema.Schema.Type<typeof InventoryItemSchema>

export const RuleCriteriaSchema = Schema.Struct({
  excludeInventoryItems: Schema.optionalKey(
    Schema.Array(InventoryItemSchema).annotate({
      description:
        'A list of seller inventory reference IDs to exclude from the promotion.  <br><br><p class="tablenote"><b>Note:</b> The request can have either <b>excludeInventoryItems</b> or <b>excludeListingIds</b> but not both.</p> <b>Maximum:</b> 100 parent items <br><b>Maximum SKU or custom label length:</b> 50 characters',
    }),
  ),
  excludeListingIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of eBay listing IDs to exclude from the promotion.  <br><br><p class="tablenote"><b>Note:</b> The request can have either <b>excludeInventoryItems</b> or <b>excludeListingIds</b> but not both.</p> <b>Maximum:</b> 100 parent items <br><b>Maximum SKU or custom label length:</b> 50 characters',
    }),
  ),
  markupInventoryItems: Schema.optionalKey(
    Schema.Array(InventoryItemSchema).annotate({
      description:
        "A list of SKUs to remove from a markdown promotion. The listed SKUs are 'marked up' to their standard price after being part of the markdown promotion.",
    }),
  ),
  markupListingIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of listing IDs to remove from a markdown promotion. The listed items are 'marked up' to their standard price after being part of the markdown promotion.",
    }),
  ),
  selectionRules: Schema.optionalKey(
    Schema.Array(SelectionRuleSchema).annotate({
      description:
        'The container for the rules that select the items to include in a promotion.  <br><br><i>Required if </i> <b>inventoryCriterionType</b> is set to <code>INVENTORY_BY_RULE</code>. <br><br>For information on using the contained fields, see <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Promotio ">Item promotions</a>.',
    }),
  ),
}).annotate({
  description:
    'This type defines the fields for a set of inventory selection rules.  <br><br><b>Required:</b> When <b>inventoryCriterionType</b> is set to <code>INVENTORY_BY_RULE</code> or <code>INVENTORY_ANY</code>.',
})

export type RuleCriteria = Schema.Schema.Type<typeof RuleCriteriaSchema>

export const InventoryCriterionSchema = Schema.Struct({
  inventoryCriterionType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates how the items to include in the promotion are selected. You can include inventory by ID, using rules, or globally include all your inventory.  For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:InventoryCriterionEnum'>eBay API documentation</a>",
    }),
  ),
  inventoryItems: Schema.optionalKey(
    Schema.Array(InventoryItemSchema).annotate({
      description:
        'An array of containers for the seller\'s inventory reference IDs (also known as an "SKU" or "custom label") to be added to the promotion.  <p class="tablenote"><b>Note:</b> The request can have either <b>inventoryItems</b> or <b>listingIds</b>, but not both.</p>  <br><br><b>Required:</b> All listings in a promotion must offer an electronic payment method.  <br><b>Maximum:</b> 500 parent items  <br><b>Maximum SKU or custom label length:</b> 50 characters <br><br><i>Required if </i> <b>InventoryCriterionType</b> is set to <code>INVENTORY_BY_VALUE</code>, you must specify either <b>inventoryItems</b> or <b>listingIds</b>.',
    }),
  ),
  listingIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'An array of eBay listing IDs to be added to the promotion.  <p class="tablenote"><b>Note:</b> The request can have either <b>inventoryItems</b> or <b>listingIds</b>, but not both.</p>  <br><br><b>Required:</b> All listings in a promotion must offer an electronic payment method.  <br><b>Maximum:</b> 500 parent items  <br><b>Maximum SKU or custom label length:</b> 50 characters <br><br><i>Required if </i> <b>InventoryCriterionType</b> is set to <code>INVENTORY_BY_VALUE</code>, you must specify either <b>inventoryItems</b> or <b>listingIds</b>.',
    }),
  ),
  ruleCriteria: Schema.optionalKey(
    RuleCriteriaSchema.annotate({
      description:
        'This container defines a set of inventory selection rules for a promotion.  <br><br>When defining rule criteria, you must limit item exclusions to 100 IDs when you choose from live inventory.  <br><br>Required if  <b>InventoryCriterionEnum</b> is set to <code>INVENTORY_BY_RULE</code> or <code>INVENTORY_ANY</code>.',
    }),
  ),
}).annotate({
  description:
    'This type defines either the selections rules or the list of listing IDs for the promotion. The "listing IDs" are are either the seller\'s item IDs or the eBay listing IDs.',
})

export type InventoryCriterion = Schema.Schema.Type<typeof InventoryCriterionSchema>

export const ItemBasisSchema = Schema.Struct({
  estimatedValue: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The estimated value of the search impressions for items based on the provided dimensions. <br /><br /><b>Duration:</b> 17 days<br /><br /><b>Total slots:</b> 200 <br /><br /><b>Channel:</b> Dweb, Mweb, Native',
    }),
  ),
  metric: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The basis of the statistics. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:TargetingMetricsEnum'>eBay API documentation</a>",
    }),
  ),
}).annotate({ description: 'A container for details regarding the basis for an item.' })

export type ItemBasis = Schema.Schema.Type<typeof ItemBasisSchema>

export const ItemMarkdownStatusSchema = Schema.Struct({
  listingMarkdownStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates the state assigned to the markdown promotion using one of the <b>status</b> values. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:ItemMarkdownStatusEnum'>eBay API documentation</a>",
    }),
  ),
  statusChangedDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies the date the last time the state of the promotion changed. Both both markdown and markup events can trigger a status change.',
    }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An eBay-assigned text string that describes the status of the promotion.',
    }),
  ),
}).annotate({ description: 'This type defines the status of a markdown promotion.' })

export type ItemMarkdownStatus = Schema.Schema.Type<typeof ItemMarkdownStatusSchema>

export const SelectedInventoryDiscountSchema = Schema.Struct({
  discountBenefit: Schema.optionalKey(
    DiscountBenefitSchema.annotate({
      description:
        'This container defines the promotional discount as either a monetary amount or a percentage applied to the sales price.',
    }),
  ),
  discountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique, eBay-generated ID that you can use to identify the discount. This field is ignored in POST and PUT operations.',
    }),
  ),
  inventoryCriterion: Schema.optionalKey(
    InventoryCriterionSchema.annotate({
      description:
        'A container that defines either the listing IDs or the selection rules that specify the items to include in the promotion. Listing IDs can be either eBay listing IDs or a list of the seller\'s inventory reference IDs (know as SKUs or custom labels). See the <b>selectionRules</b> container for the rule criteria you can use to select inventory.  <p class="tablenote"><b>Note:</b> All listings in Promotions Manager promotions must support an electronic payment method.</p>',
    }),
  ),
  ruleOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'For markdown promotions, this field is reserved for future use. <!--This field specifies the precedence of this set of inventory criteria, which is taken into account if an item is selected for multiple discounts by different sets of criteria. The criteria with the highest priority (lowest ruleOrder value) takes precedence over criteria with a lower precedence.-->',
    }),
  ),
}).annotate({
  description:
    'This type defines the fields that describe the discounts applied to a set of inventory items and the order in which the selection rules are applied.',
})

export type SelectedInventoryDiscount = Schema.Schema.Type<typeof SelectedInventoryDiscountSchema>

export const ItemPriceMarkdownSchema = Schema.Struct({
  applyFreeShipping: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to <code>true</code>, free shipping is applied to the first shipping service specified for the item. The first domestic shipping option is set to "free shipping," regardless if the shipping <b>optionType</b> for that service is set to <code>FLAT_RATE</code>, <code>CALCULATED</code>, or <code>NOT_SPECIFIED</code> (freight). This flag essentially adds free shipping as a promotional bonus. <br><br><b>Default:</b> <code>false</code>',
    }),
  ),
  autoSelectFutureInventory: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to <code>true</code>, eBay will automatically add inventory items to the markdown promotion if they meet the <b>selectedInventoryDiscounts</b> criteria specified for the markdown promotion.  <br><br><b>Default:</b> <code>false</code>',
    }),
  ),
  blockPriceIncreaseInItemRevision: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to <code>true</code>, price increases (including removing the free shipping flag) are blocked and an error message is returned if a seller attempts to adjust the price of an item that's partaking in this markdown promotion. If set to <code>false</code>, an item is dropped from the markdown promotion if the seller adjusts the price.  <br><br><b>Default:</b> <code>false</code>",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field is required if you are configuring an MARKDOWN_SALE promotion. <br><br>This is the seller-defined "tag line" for the offer, such as "Save on designer shoes." A tag line appears under the "offer-type text" that is generated for the promotion. The text is displayed on the offer tile that is shown on the seller\'s <b>All Offers</b> page and on the event page for the promotion.  <p class="tablenote"><b>Note:</b> Offer-type text is a teaser that\'s presented throughout the buyer\'s journey through the sales flow and is generated by eBay. This text is not editable by the seller&mdash;it\'s derived from the settings in the <b>discountRules</b> and <b>discountSpecification</b> fields&mdash;and can be, for example, "20% off".</p>  <br><b>Maximum length:</b> 50',
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the promotion ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). The value supplied for <b>endDate</b> must be at least 24 hours after the value supplied for the <b>startDate</b> of the markdown promotion.<br><br>For display purposes, convert this time into the local time of the seller.  <br><br><b>Max value:</b><ul><li><code>14</code> days for the AT, CH, DE, ES, FR, IE, IT, and UK, marketplaces.</li>  <li><code>45</code> days for all other marketplaces.</li></ul>',
    }),
  ),
  marketplaceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The eBay marketplace ID of the site where the markdown promotion is hosted. Markdown promotions are supported on all eBay marketplaces. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The seller-defined name or 'title' of the promotion that the seller can use to identify a promotion. This label is not displayed in end-user flows.  <br><br><b>Maximum length:</b> 90",
    }),
  ),
  priority: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This field is ignored in markdown promotions. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionPriorityEnum'>eBay API documentation</a>",
    }),
  ),
  promotionImageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required for CODED_COUPON, MARKDOWN_SALE, and ORDER_DISCOUNT promotions, populate this field with a URL that points to an image to be used with the promotion. This image is displayed on the seller's <b>All Offers</b> page. The URL must point to either JPEG or PNG image and it must be a minimum of 500x500 pixels in dimension and cannot exceed 12Mb in size.",
    }),
  ),
  promotionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The current status of the promotion. When creating a new promotion, you must set this value to either <code>DRAFT</code> or <code>SCHEDULED</code>.  <br><br>Note that you must set this value to <code>SCHEDULED</code> when you update a <b>RUNNING</b> promotion. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionStatusEnum'>eBay API documentation</a>",
    }),
  ),
  selectedInventoryDiscounts: Schema.optionalKey(
    Schema.Array(SelectedInventoryDiscountSchema).annotate({
      description:
        'A list that defines the sets of selected items for the markdown promotion and the discount specified for promotion.',
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the promotion starts in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.',
    }),
  ),
}).annotate({
  description: 'This type defines the fields used to describe an item price markdown promotion.',
})

export type ItemPriceMarkdown = Schema.Schema.Type<typeof ItemPriceMarkdownSchema>

export const ItemPromotionSchema = Schema.Struct({
  applyDiscountToSingleItemOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This flag is relevant in only when <b>promotionType</b> is set to <code>VOLUME_DISCOUNT</code>. For details on volume pricing promotions, see <a href="/api-docs/sell/static/marketing/pm-volume-discounts.html">Configuring volume pricing discounts</a>.  <br><br>If set to <code>true</code>, the discount is applied only when the buyer purchases multiple quantities of a single item in the promotion. Otherwise, the promotional discount applies to multiple quantities of any items in the promotion. Different variations of a multi-variation item are considered to be the same item. Note that this flag is not relevant if the <b>inventoryCriterion</b> container identifies a single listing ID for the promotion.',
    }),
  ),
  budget: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'This sets the budget for the <code>CODED_COUPON</code> promotion type. Supported values range from 100-1000000. Supported currency codes include USD, GBP, EUR, and AUD. <p class="tablenote"><b>Note:</b> The budget value for an active or paused promotion can not be decreased.</p> <p class="tablenote"><b>Note:</b> The Currency Code for \'budget\' must be the same as the Currency Code for \'maxDiscountAmount\'.</p>',
    }),
  ),
  couponConfiguration: Schema.optionalKey(
    CouponConfigurationSchema.annotate({
      description: 'The configuration of a coded coupon promotion.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is the seller-defined "tag line" for the offer, such as "Save on designer shoes."  <br><br>The tag line appears under the "offer-type text" that is generated for the promotion and is displayed on the offer tile that\'s shown on the seller\'s <b>All Offers</b> page, and on the event page for the promotion.  <p class="tablenote"><b>Note:</b> Offer-type text is a teaser that\'s presented throughout the buyer\'s journey through the sales flow and is generated by eBay. The offer-type text is not editable by the seller&mdash;it\'s derived from the settings in the <b>discountRules</b> and <b>discountSpecification</b> fields&mdash;and can be, for example, "Extra 20% off when you buy 3+".</p>  <br><b>Maximum length:</b> 50 <br><br><i>Required if</i> you are configuring CODED_COUPON, ORDER_DISCOUNT, or MARKDOWN_SALE promotions (and not valid for VOLUME_DISCOUNT promotions).',
    }),
  ),
  discountRules: Schema.optionalKey(
    Schema.Array(DiscountRuleSchema).annotate({
      description:
        'This container defines a promotion using the following two required fields: <ul><li><b>discountBenefit</b> &ndash; Defines a discount as either a monetary amount or a percentage that is subtracted from the sales price of an item, a set of items, or an order.</li>  <li><b>discountSpecification</b> &ndash; Defines a set of rules that determine when the promotion is applied.</li></ul> <p class="tablenote"><b>Note:</b> For volume pricing, you must specify at least two and not more than four <b>discountBenefit</b>/<b>discountSpecification</b> pairs. In addition, you must define each set of rules with a <b>ruleOrder</b> value that corresponds with the order of volume discounts you present.</p>  <p><b>Tip:</b> Refer to <a href="/api-docs/sell/static/marketing/pm-specifying-discounts.html">Specifying item promotion discounts</a> for information and examples on how to combine <b>discountBenefit</b> and <b>discountSpecification</b> to create different types of promotions.</p>',
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the promotion ends in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.',
    }),
  ),
  inventoryCriterion: Schema.optionalKey(
    InventoryCriterionSchema.annotate({
      description:
        'A container that defines either the listing IDs or the selection rules that specify the items to include in the promotion. Listing IDs can be either eBay listing IDs or a list of the seller\'s inventory reference IDs (know as SKUs or custom labels). See the <b>selectionRules</b> container for the rule criteria you can use to select inventory.  <p class="tablenote"><b>Note:</b> All listings in Promotions Manager promotions must support an electronic payment method.</p>',
    }),
  ),
  marketplaceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The eBay marketplace ID of the site where the threshold promotion is hosted. Threshold promotions are currently supported on a limited number of eBay marketplaces.  <p><b>Valid values:</b></p>  <ul><li><code>EBAY_AU</code> = Australia</li> <li><code>EBAY_DE</code> = Germany</li> <li><code>EBAY_ES</code> = Spain</li> <li><code>EBAY_FR</code> = France</li> <li><code>EBAY_GB</code> = Great Britain</li> <li><code>EBAY_IT</code> = Italy</li> <li><code>EBAY_US</code> = United States</li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The seller-defined name or "title" of the promotion that the seller can use to identify a promotion. This label is not displayed in end-user flows.  <br><br><b>Maximum length:</b> 90',
    }),
  ),
  priority: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Applicable for only <b>ORDER_DISCOUNT</b> promotions, this field indicates the precedence of the promotion, which is used to determine the position of a promotion on the seller's <b>All Offers</b> page. If an item is associated with multiple promotions, the promotion with the higher priority takes precedence. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionPriorityEnum'>eBay API documentation</a>",
    }),
  ),
  promotionImageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required for CODED_COUPON, MARKDOWN_SALE, and ORDER_DISCOUNT promotions, and not valid for VOLUME_DISCOUNT promotions.  <br><br>Populate this field with a URL that points to an image to be used with the promotion. This image is displayed on the seller's <b>All Offers</b> page. The URL must point to either JPEG or PNG image and it must be a minimum of 500x500 pixels in dimension and cannot exceed 12Mb in size.",
    }),
  ),
  promotionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The current status of the promotion. When creating a new promotion, this value must be set to either <code>DRAFT</code> or <code>SCHEDULED</code>.  <br><br>Note that you must set this value to <code>SCHEDULED</code> when you update a <b>RUNNING</b> promotion. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionStatusEnum'>eBay API documentation</a>",
    }),
  ),
  promotionType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Use this field to specify the type of the promotion you are creating. <p>The supported types are:</p> <ul><li><code>CODED_COUPON</code> &ndash; A coupon code promotion set with <b>createItemPromotion</b>.</li> <li><code>MARKDOWN_SALE</code> &ndash; A markdown promotion set with <b>createItemPriceMarkdownPromotion</b>.</li> <li><code>ORDER_DISCOUNT</code> &ndash; A threshold promotion set with <b>createItemPromotion</b>.</li> <li><code>VOLUME_DISCOUNT</code> &ndash; A volume pricing promotion set with <b>createItemPromotion</b>.</li></ul> <p>See the <a href="/api-docs/sell/static/marketing/promotions-manager.html" target="_blank">Promotions Manager</a> documentation for details.</p> <p><i>Required if </i> you are creating a volume pricing promotion (<code>VOLUME_DISCOUNT</code>).</p> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionTypeEnum\'>eBay API documentation</a>',
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the promotion starts in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.',
    }),
  ),
}).annotate({
  description:
    'This type defines the fields that describe a threshold promotion and includes the promotional discount, the items included in the promotion, and the rules that specify when the promotion is applied.',
})

export type ItemPromotion = Schema.Schema.Type<typeof ItemPromotionSchema>

export const ItemPromotionResponseSchema = Schema.Struct({
  applyDiscountToSingleItemOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to <code>true</code>, the discount is applied only when the buyer purchases multiple quantities of a single item in the promotion. Otherwise, the promotional discount applies to multiple quantities of any items in the promotion. Different variations of a multi-variation item are considered to be the same item. Note that this flag is not relevant if the <b>inventoryCriterion</b> container identifies a single listing ID for the promotion.',
    }),
  ),
  budget: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'This sets the budget for the <code>CODED_COUPON</code> promotion type. Supported values range from 100-1000000. Supported currency codes include USD, GBP, EUR, and AUD. <p class="tablenote"><b>Note:</b> The budget value for an active or paused promotion can not be decreased.</p> <p class="tablenote"><b>Note:</b> The Currency Code for \'budget\' must be the same as the Currency Code for \'maxDiscountAmount\'.</p>',
    }),
  ),
  couponConfiguration: Schema.optionalKey(
    CouponConfigurationSchema.annotate({
      description: 'The configuration of a coded coupon promotion.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required for CODED_COUPON promotions, this is the seller-defined "tag line" for the offer, such as "Save on designer shoes." The tag line appears under the "offer-type text" that is generated for the promotion and is displayed under the offer tile that is shown on the seller\'s <b>All Offers</b> page and on the event page for the promotion.  This tag line is not used with volume pricing promotions. <p class="tablenote"><b>Note:</b> Offer-type text is a teaser that\'s presented throughout the buyer\'s journey through the sales flow and is generated by eBay. This text is not editable by the seller&mdash;it\'s derived from the settings in the <b>discountRules</b> and <b>discountSpecification</b> fields&mdash;and can be, for example, "Extra 20% off when you buy 3+".</p>  <br><b>Maximum length:</b> 50',
    }),
  ),
  discountRules: Schema.optionalKey(
    Schema.Array(DiscountRuleSchema).annotate({
      description:
        'A list containing the promotion benefits (<b>discountRule</b>) and the rules that define when the benefit is applied (<b>discountSpecification</b>).',
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the promotion ends in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.',
    }),
  ),
  inventoryCriterion: Schema.optionalKey(
    InventoryCriterionSchema.annotate({
      description:
        "Returns either an array of listing IDs or the selection rules used to specify the items included in the promotion. Listing IDs can be either eBay listing IDs or an array of seller's inventory reference IDs (know as SKUs or custom labels). See the <b>selectionRules</b> container for the rule criteria you can use to select inventory.",
    }),
  ),
  marketplaceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The eBay marketplace ID of the site where the threshold promotion is hosted. Threshold promotions are currently supported on a limited number of eBay marketplaces.  <p><b>Valid values:</b></p>  <ul class="compact"><li><code>EBAY_AU</code> = Australia</li> <li><code>EBAY_DE</code> = Germany</li> <li><code>EBAY_ES</code> = Spain</li> <li><code>EBAY_FR</code> = France</li> <li><code>EBAY_GB</code> = Great Britain</li> <li><code>EBAY_IT</code> = Italy</li> <li><code>EBAY_US</code> = United States</li></ul> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum\'>eBay API documentation</a>',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The seller-defined name or "title" of the promotion that the seller can use to identify a promotion. This label is not displayed in end-user flows.  <br><br><b>Maximum length:</b> 90',
    }),
  ),
  priority: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Applicable for only <b>ORDER_DISCOUNT</b> promotions, this field indicates the precedence of the promotion, which eBay uses to determine the position of a promotion on the seller's <b>All Offers</b> page. If an item is associated with multiple promotions, the promotion with the higher priority takes precedence. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionPriorityEnum'>eBay API documentation</a>",
    }),
  ),
  promotionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique eBay-assigned ID for the promotion that's generated when the promotion is created.",
    }),
  ),
  promotionImageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required for CODED_COUPON, MARKDOWN_SALE, and ORDER_DISCOUNT promotions, and not applicable for <b>VOLUME_DISCOUNT</b> promotions, this field is a URL that points to an image for the promotion. This image is displayed on the seller's <b>All Offers</b> page. The URL must point to either JPEG or PNG image and it must be a minimum of 500x500 pixels in dimension and cannot exceed 12Mb in size.",
    }),
  ),
  promotionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The current status of the promotion. When creating a new promotion, this value must be set to either <code>DRAFT</code> or <code>SCHEDULED</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionStatusEnum'>eBay API documentation</a>",
    }),
  ),
  promotionType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates the type of the promotion, either <code>CODED_COUPON</code>, <code>MARKDOWN_SALE</code>, <code>ORDER_DISCOUNT</code>, or <code>VOLUME_DISCOUNT</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionTypeEnum'>eBay API documentation</a>",
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the promotion starts in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.',
    }),
  ),
}).annotate({
  description: 'This complex type defines the fields returned for an item (threshold) promotion.',
})

export type ItemPromotionResponse = Schema.Schema.Type<typeof ItemPromotionResponseSchema>

export const ListingDetailSchema = Schema.Struct({
  currentPrice: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The container that returns the current price of the listing.',
    }),
  ),
  freeShipping: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to <code>true</code>, the seller pays for the shipping (or that the item is marked for local pickup only) In this case, the listing does not have an associated shipping cost for the first listed domestic-shipping option (even if the first domestic-shipping option specifies a flat-rate or calculated shipping option). If <code>false</code>, the buyer is required to pay for a flat-rate or calculated cost shipping service.',
    }),
  ),
  inventoryReferenceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The seller\'s inventory reference ID for a listing. Also known as the "SKU" or "custom label," an inventory reference ID is either the ID of the listing or, if the listing has variations (such as a shirt that\'s available in multiple sizes and colors), the ID of the parent listing.',
    }),
  ),
  inventoryReferenceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the type of the <b>inventoryReferenceId</b>, which can be either a single-SKU or a multi-SKU listing (<code>INVENTORY_ITEM</code> and <code>INVENTORY_ITEM_GROUP</code>, respectively).  <br><br><b>Note:</b> This value is not currently returned in the response.',
    }),
  ),
  listingCategoryId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the category that listing belongs to. The ID is a numeric and unique identifier for the category that is assigned by eBay.',
    }),
  ),
  listingCondition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An eBay-assigned value that indicates condition of the associated item. For more information, see <a href="/api-docs/sell/static/metadata/condition-id-values.html">Item condition ID and name values</a>.',
    }),
  ),
  listingConditionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the condition associated with the item. For more information, see <a href="/api-docs/sell/static/metadata/condition-id-values.html">Item condition ID and name values</a>.<br /><br /><span class="tablenote"><b>Note: </b> This value is not currently returned in the response.</span>',
    }),
  ),
  listingId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique eBay-assigned ID that is generated when the item is listed.',
    }),
  ),
  listingPromotionStatuses: Schema.optionalKey(
    Schema.Array(ItemMarkdownStatusSchema).annotate({
      description:
        'A list of the status values assigned to the item and the date that each new status was assigned.',
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of items being sold in the listing.',
    }),
  ),
  storeCategoryId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Store CategoryId (if any) that to which the listing belongs. This field is blank if there is no seller Store category ID.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The seller-defined title of the listing that a seller can use to identify the item.  This label is not displayed in end-user flows.',
    }),
  ),
}).annotate({
  description: 'This type defines the fields that describe a listing that is in a promotion.',
})

export type ListingDetail = Schema.Schema.Type<typeof ListingDetailSchema>

export const ItemsPagedCollectionSchema = Schema.Struct({
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI of the current page of results from the result set.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
    }),
  ),
  listings: Schema.optionalKey(
    Schema.Array(ListingDetailSchema).annotate({
      description: 'An array of the listings associated with a promotion.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI for the following page of results. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
    }),
  ),
  prev: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI for the preceding page of results. This value is returned only if there is a previous page of results to display from the result set. <br><br><b>Max length</b>: 2048',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of items retrieved in the result set.  <br><br>If no items are found, this field is returned with a value of <code>0</code>.',
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description:
        'A list of warnings that were generated by the request. Warning do not stop processing, but should be checked to ensure that the response contains the correct information.',
    }),
  ),
}).annotate({
  description:
    'This type defines the fields for a paginated result set of promotions. The response consists of 0 or more sequenced pages that are returned from the complete <i>result set</i>, where each page consists of 0 or more items.',
})

export type ItemsPagedCollection = Schema.Schema.Type<typeof ItemsPagedCollectionSchema>

export const KeywordSchema = Schema.Struct({
  adGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This field identifies the ad group that the keyword is associated with.',
    }),
  ),
  bid: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The bid associated with the keyword. This container will not be returned if the keyword does not have a defined bid value.',
    }),
  ),
  keywordId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of a keyword.' }),
  ),
  keywordStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The status of the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:KeywordStatusEnum'>eBay API documentation</a>",
    }),
  ),
  keywordText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text of the keyword.' }),
  ),
  matchType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
    }),
  ),
}).annotate({
  description:
    'A type that contains the details for keywords that are associated with an ad group.<br /><br /><span class="tablenote"><b>Note:</b> This type only applies to the Cost Per Click (CPC) funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span>',
})

export type Keyword = Schema.Schema.Type<typeof KeywordSchema>

export const KeywordPagedCollectionResponseSchema = Schema.Struct({
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI of the current page of results from the result set.',
    }),
  ),
  keywords: Schema.optionalKey(
    Schema.Array(KeywordSchema).annotate({
      description:
        'This array contains all of the keywords that match the request criteria. Keywords will be sorted by adGroupId, regardless of whether you searched for keywords across the entire campaign, or if you searched for keywords within one or specific ad groups.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of keywords returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The call URI that can be used to retrieve the next page in the result set. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
    }),
  ),
  prev: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results. <br><br><b>Max length</b>: 2048',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of keywords retrieved in the result set.  <br><br>If no keywords are found, this field is returned with a value of <code>0</code>.',
    }),
  ),
}).annotate({ description: 'A type that defines the keywords of the paged collection.' })

export type KeywordPagedCollectionResponse = Schema.Schema.Type<
  typeof KeywordPagedCollectionResponseSchema
>

export const KeywordRequestSchema = Schema.Struct({
  keywordText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text of the keyword. Keywords are not case sensitive and compound words can be used without additional encoding (for example, tennis ball).<br /><br /><b>Maximum number of characters: </b>100 <br /><br /><b>Maximum number of words: </b>10 ',
    }),
  ),
  matchType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
    }),
  ),
}).annotate({ description: 'A type that defines the fields used by the <b>Keyword</b> method.' })

export type KeywordRequest = Schema.Schema.Type<typeof KeywordRequestSchema>

export const MetricMetadataSchema = Schema.Struct({
  dataType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The data type of the returned metric value. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:DataTypeEnum'>eBay API documentation</a>",
    }),
  ),
  metricKey: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the metric.' })),
}).annotate({ description: 'This type defines the name and data type of a metric.' })

export type MetricMetadata = Schema.Schema.Type<typeof MetricMetadataSchema>

export const NegativeKeywordSchema = Schema.Struct({
  adGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An ad group ID that is generated when an ad group is first created and associated with a campaign.<br /><br /><span class="tablenote"><b>Note:</b> You can call the  <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to retrieve the ad group IDs for a seller.</span>',
    }),
  ),
  campaignId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for a campaign. This ID is generated when a campaign is created.',
    }),
  ),
  negativeKeywordId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique eBay-assigned ID for a negative keyword. This keyword ID will be generated for each successfully created negative keyword.',
    }),
  ),
  negativeKeywordMatchType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A field that defines the match type for the negative keyword.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Broad matching of negative keywords is not currently supported.</span><br /><b>Valid Values:</b><ul><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordMatchTypeEnum\'>eBay API documentation</a>',
    }),
  ),
  negativeKeywordStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A field that defines the status of the negative keyword. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordStatusEnum'>eBay API documentation</a>",
    }),
  ),
  negativeKeywordText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text for the negative keyword.' }),
  ),
}).annotate({ description: 'A type that defines the fields for a negative keyword.' })

export type NegativeKeyword = Schema.Schema.Type<typeof NegativeKeywordSchema>

export const NegativeKeywordPagedCollectionResponseSchema = Schema.Struct({
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI of the current page of results from the result set.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
    }),
  ),
  negativeKeywords: Schema.optionalKey(
    Schema.Array(NegativeKeywordSchema).annotate({
      description: 'A list of negative keywords returned in the paginated collection.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The call URI that can be used to retrieve the next page in the result set. This value is returned only if there is an additional page of results to display from the result set.',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter.<br /><br /><b>Default:</b> <code>0</code><br /><br /><span class="tablenote"><b>Note: </b>The items in a paginated result set use a zero-based list, where the first item in the list has an offset of <code>0</code>.</span>',
    }),
  ),
  prev: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results.',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of result sets in the paginated collection.',
    }),
  ),
}).annotate({
  description: 'A type that defines the negative keywords, returned in a paged collection.',
})

export type NegativeKeywordPagedCollectionResponse = Schema.Schema.Type<
  typeof NegativeKeywordPagedCollectionResponseSchema
>

export const PromotionDetailSchema = Schema.Struct({
  couponCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique code that buyers can use during checkout to receive a discount. The code must be unique across eBay.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is the seller-defined "tag line" for the offer, such as "Save on designer shoes." Tag lines appear under the "offer-type text" that is generated for a promotion and displayed under the offer tile that is shown on the seller\'s <b>All Offers</b> page and on the promotion\'s event page.  <p class="tablenote"><b>Note:</b> Offer-type text is a teaser that\'s presented throughout the buyer\'s journey through the sales flow and is generated by eBay. This text is not editable by the seller&mdash;it\'s derived from the settings in the <b>discountRules</b> and <b>discountSpecification</b> fields&mdash;and can be, for example, "Extra 20% off when you buy 3+".</p>  <br><b>Maximum length:</b> 50 <br><br><i>Required if</i> you are configuring ORDER_DISCOUNT or MARKDOWN_SALE promotions (and not valid for VOLUME_DISCOUNT promotions).',
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the promotion ends in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.',
    }),
  ),
  marketplaceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The eBay marketplace ID of the site where the promotion is hosted. Threshold promotions are supported on a select set of marketplaces while markdown promotions are supported on all eBay marketplaces. <p><b>Valid values for threshold promotions are as follows:</b></p>  <ul class="compact"><li><code>EBAY_AU</code> = Australia</li> <li><code>EBAY_DE</code> = Germany</li> <li><code>EBAY_ES</code> = Spain</li> <li><code>EBAY_FR</code> = France</li> <li><code>EBAY_GB</code> = Great Britain</li> <li><code>EBAY_IT</code> = Italy</li> <li><code>EBAY_US</code> = United States</li></ul> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum\'>eBay API documentation</a>',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The seller-defined name or "title" of the promotion, such as "Buy 1 Get 1", that the seller can use to identify a promotion. This label is not displayed in end-user flows.  <br><br><b>Maximum length:</b> 90',
    }),
  ),
  priority: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Applicable for only <b>ORDER_DISCOUNT</b> promotions, this field indicates the precedence of the promotion, which is used to determine the position of a promotion on the seller's <b>All Offers</b> page. If an item is associated with multiple promotions, the promotion with the higher priority takes precedence. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionPriorityEnum'>eBay API documentation</a>",
    }),
  ),
  promotionHref: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URI of the promotion details.' }),
  ),
  promotionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique eBay-assigned ID for the promotion that's generated when the promotion is created.",
    }),
  ),
  promotionImageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required for CODED_COUPON, MARKDOWN_SALE, and ORDER_DISCOUNT promotions, and not applicable for <b>VOLUME_DISCOUNT</b> promotions, this field is a URL that points to an image for the promotion. This image is displayed on the seller's <b>All Offers</b> page. The URL must point to either JPEG or PNG image and it must be a minimum of 500x500 pixels in dimension and cannot exceed 12Mb in size.",
    }),
  ),
  promotionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The current status of the promotion. When creating a new promotion, you must set this value to either <code>DRAFT</code> or <code>SCHEDULED</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionStatusEnum'>eBay API documentation</a>",
    }),
  ),
  promotionType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates type of the promotion, either <code>CODED_COUPON</code>, <code>MARKDOWN_SALE</code>, <code>ORDER_DISCOUNT</code>, or <code>VOLUME_DISCOUNT</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionTypeEnum'>eBay API documentation</a>",
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the promotion starts in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.',
    }),
  ),
}).annotate({
  description:
    'This type defines the fields that describe a promotion. This includes all the information about a promotion except for the listings that are a part of the promotion.',
})

export type PromotionDetail = Schema.Schema.Type<typeof PromotionDetailSchema>

export const PromotionReportDetailSchema = Schema.Struct({
  averageItemDiscount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The <i>average item discount</i> is the average discount that has been applied to each item in a promotion. This value is calculated as follows:  <br><br><b>totalDiscount</b> / <b>itemsSoldQuantity</b> = <b>averageItemDiscount</b>',
    }),
  ),
  averageItemRevenue: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The <i>average item revenue</i> is the average revenue that has been received for each item in a promotion. This value is calculated as follows:  <br><br><b>totalSales</b> / <b>itemsSoldQuantity</b> = <b>averageItemRevenue</b>',
    }),
  ),
  averageOrderDiscount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The <i>average order discount</i> is the average discount that has been applied to each order in a promotion. This value is calculated as follows:  <br><br><b>totalDiscount</b> / <b>numberOfOrdersSold</b> = <b>averageOrderDiscount</b>',
    }),
  ),
  averageOrderRevenue: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The <i>average order revenue</i> is the average revenue that has been received for each order in a promotion. This value is calculated as follows:  <br><br><b>totalSales</b> / <b>numberOfOrdersSold</b> = <b>averageOrderRevenue</b>',
    }),
  ),
  averageOrderSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The <i>average order size</i> is the average number of items that each order contained in a promotion. This value is calculated as follows:  <br><br><b>itemsSoldQuantity</b> / <b>numberOfOrdersSold</b> = <b>averageOrderSize</b> ',
    }),
  ),
  baseSale: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'This is the monetary amount of items purchased in a promotion where the threshold <i>wasn\'t met</i>, so the discount was not applied.  <br><br>For example, suppose you\'re running a "Buy 1, get 1 at 50%" promotion on $5 socks. One buyer purchased only one pair of socks, so they pay the full price of $5. Here, your <b>baseSale</b> amount would be $5.',
    }),
  ),
  itemsSoldQuantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'This is the quantity of items purchased in a threshold promotion where the threshold <i>has been met</i> and the discount was applied. <br><br>For example, suppose you\'re running a "Buy 1, get 1 at 50%" promotion on $5 socks. One buyer purchases two pairs of socks, so they pay $7.50 for both pairs (rather than the full price of $10). Your number of items sold (<b>itemsSoldQuantity</b>) would be 2 and you number of orders sold (<b>numberOfOrdersSold</b>) would be 1.',
    }),
  ),
  numberOfOrdersSold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'This is the number of orders sold in a threshold promotion where the threshold <i>has been met</i> and the discount was applied. <br><br>For example, suppose you\'re running a "Buy 1, get 1 at 50%" promotion on $5 socks. One buyer purchases two pairs of socks, so they pay $7.50 for both pairs (rather than the full price of $10). Your <b>numberOfOrdersSold</b> would be 1 and your <b>itemsSoldQuantity</b> would be 2.',
    }),
  ),
  percentageSalesLift: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The <i>percentage sales lift</i> is the total dollar amount gained due to promotions. This value is calculated as follows:  <br><br> <b>promotionSale</b> / <b>totalSale</b> =  <b>percentageSalesLift</b> ',
    }),
  ),
  promotionHref: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URI of the promotion report.' }),
  ),
  promotionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique eBay-assigned ID for the promotion that's generated when the promotion is created.",
    }),
  ),
  promotionReportId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique eBay-assigned ID of the promotion report that is generated when the report is created.',
    }),
  ),
  promotionSale: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'This is the monetary amount of the items sold in a threshold promotion where the threshold <i>has been met</i> and the discount was applied.  <br><br>For example, suppose you\'re running a "Buy 1, get 1 at 50%" promotion on $5 socks. One buyer purchases two pairs of socks, so they pay $7.50 for both pairs (rather than the full price of $10). Your <b>promotionSale</b> amount would be $7.50.',
    }),
  ),
  promotionType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates the type of the promotion, either <code>CODED_COUPON</code>, <code>MARKDOWN_SALE</code>, <code>ORDER_DISCOUNT</code>, or <code>VOLUME_DISCOUNT</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionTypeEnum'>eBay API documentation</a>",
    }),
  ),
  totalDiscount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'This is the monetary discount amount applied to the sale of items in a threshold promotion where the threshold <i>has been met</i> and the discount was applied.  <br><br>For example, suppose you\'re running a "Buy 1, get 1 at 50%" promotion on $5 socks. One buyer purchases two pairs of socks, so they pay $7.50 for both pairs (rather than the full price of $10). Your <b>totalDiscount</b> amount would be $2.50.',
    }),
  ),
  totalSale: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'This is the total monetary sales amount of all items sold in a promotion. <br><br>For example, suppose you\'re running a "Buy 1, get 1 at 50%" promotion on $5 socks. You make one sale where the buyer purchases only one pair of socks and they pay the full price of $5 (<b>baseSale</b>). You make a second sale where the buyer purchases two pairs of socks and they pay $7.50, for both pairs (<b>promotionSale</b>). Your <b>totalSale</b> would be $12.50. This value is calculated as follows:  <br><br><b>baseSale</b> + <b>promotionSale</b> = <b>totalSale</b>',
    }),
  ),
}).annotate({ description: 'This type defines the fields in a promotion-level report.' })

export type PromotionReportDetail = Schema.Schema.Type<typeof PromotionReportDetailSchema>

export const PromotionsPagedCollectionSchema = Schema.Struct({
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI of the current page of results from the result set.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI for the following page of results. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
    }),
  ),
  prev: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI for the preceding page of results. This value is returned only if there is a previous page of results to display from the result set. <br><br><b>Max length</b>: 2048',
    }),
  ),
  promotions: Schema.optionalKey(
    Schema.Array(PromotionDetailSchema).annotate({
      description:
        'A list containing the details of each returned promotion. This includes all the information about the promotions except for the listings that are part of the promotions.',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of items retrieved in the result set.  <br><br>If no items are found, this field is returned with a value of <code>0</code>.',
    }),
  ),
}).annotate({
  description:
    'This type defines the fields in a paginated result set of seller promotions. The response consists of 0 or more sequenced pages that are returned from the complete <i>result set</i>, where each page consists of 0 or more items.',
})

export type PromotionsPagedCollection = Schema.Schema.Type<typeof PromotionsPagedCollectionSchema>

export const PromotionsReportPagedCollectionSchema = Schema.Struct({
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI of the current page of results from the result set.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI for the following page of results. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
    }),
  ),
  prev: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI for the preceding page of results. This value is returned only if there is a previous page of results to display from the result set. <br><br><b>Max length</b>: 2048',
    }),
  ),
  promotionReports: Schema.optionalKey(
    Schema.Array(PromotionReportDetailSchema).annotate({
      description: 'A list of <b>promotionReports</b> contained in the paginated result set.',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of items retrieved in the result set.  <br><br>If no items are found, this field is returned with a value of <code>0</code>.',
    }),
  ),
}).annotate({
  description:
    'This type defines the fields in a paginated result set of promotion-level reports. The response consists of 0 or more sequenced pages that are returned from the complete <i>result set</i>, where each page consists of 0 or more items.',
})

export type PromotionsReportPagedCollection = Schema.Schema.Type<
  typeof PromotionsReportPagedCollectionSchema
>

export const ProposedBidSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The base currency applied to the <b>value</b> field to establish a monetary amount.  <br><br>The currency is represented as a 3-letter <a href="https://www.iso.org/iso-4217-currency-codes.html " title="https://www.iso.org " target="_blank">ISO 4217</a> currency code. For example, the code for the Canadian Dollar is <code>CAD</code>.  <br><br><b>Default:</b> The default currency of the eBay marketplace that hosts the listing. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/ba:CurrencyCodeEnum\'>eBay API documentation</a>',
    }),
  ),
  rangeEnd: Schema.optionalKey(
    Schema.String.annotate({ description: 'The end of the range specified for the bid.' }),
  ),
  rangeStart: Schema.optionalKey(
    Schema.String.annotate({ description: 'The start of the range specified for the bid.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value of the proposed bid.' }),
  ),
}).annotate({
  description: 'A type that defines the data for a payment amount, such as the sale price.',
})

export type ProposedBid = Schema.Schema.Type<typeof ProposedBidSchema>

export const ReportMetadataSchema = Schema.Struct({
  dimensionMetadata: Schema.optionalKey(
    Schema.Array(DimensionMetadataSchema).annotate({
      description: 'A list containing the metadata for the dimension used in the report.',
    }),
  ),
  maxNumberOfDimensionsToRequest: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of dimensions that can be requested for the specified report type.',
    }),
  ),
  maxNumberOfMetricsToRequest: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of metrics that can be requested for the specified report type.',
    }),
  ),
  metricMetadata: Schema.optionalKey(
    Schema.Array(MetricMetadataSchema).annotate({
      description: 'A list containing the metadata for the metrics in the report.',
    }),
  ),
  reportType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The <b>report_type</b>, as specified in the request to create the report task.<br/><br/><span class="tablenote"><b>Note:</b> INVENTORY_PERFORMANCE_REPORT is not currently available; availability date is pending.</span> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/plr:ReportTypeEnum\'>eBay API documentation</a>',
    }),
  ),
}).annotate({ description: 'This type defines the fields included in the report.' })

export type ReportMetadata = Schema.Schema.Type<typeof ReportMetadataSchema>

export const ReportMetadatasSchema = Schema.Struct({
  reportMetadata: Schema.optionalKey(
    Schema.Array(ReportMetadataSchema).annotate({
      description: 'A list of the metadata for the associated report type.',
    }),
  ),
}).annotate({ description: 'This type defines the metadata used by the all report types.' })

export type ReportMetadatas = Schema.Schema.Type<typeof ReportMetadatasSchema>

export const ReportTaskSchema = Schema.Struct({
  campaignIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of IDs for the campaigns that are included in the report. A campaign ID is a unique eBay-assigned identifier of the campaign that's generated when the campaign is created.<br /><br />Call <b>getCampaigns</b> to return the current campaign IDs for a seller.",
    }),
  ),
  dateFrom: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date defining the start of the timespan covered by the report, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html " title="https://www.iso.org " target="_blank">ISO 8601</a> timestamp.',
    }),
  ),
  dateTo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date defining the end of the timespan covered by the report, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html " title="https://www.iso.org " target="_blank">ISO 8601</a> timestamp.',
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description: 'A list containing the dimension in the report.',
    }),
  ),
  fundingModels: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:FundingModelEnum'>eBay API documentation</a>",
      }),
    ).annotate({
      description:
        'The funding model for the campaign that shall be included in the report.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> The default funding model for Promoted Listings reports is <code>COST_PER_SALE</code>.</span><br /><br /><b>Valid Values:</b><ul><li><code>COST_PER_SALE</code></li><li><code>COST_PER_CLICK</code></li></ul>',
    }),
  ),
  inventoryReferences: Schema.optionalKey(
    Schema.Array(InventoryReferenceSchema).annotate({
      description:
        'If supplied in the request, this field returns a list of the seller\'s inventory reference IDs included in the report.  <p>Each item is referenced by a pair of <b>inventoryRefernceID</b> and <b>inventoryReferenceType</b> values, where an inventory reference ID can be either a seller-defined <b>SKU</b> value or an <b>inventoryItemGroupKey</b>. An <b>inventoryItemGroupKey</b> is seller-defined ID for an inventory item group (a multiple-variation listing), and is created and used by the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a>.</p>',
    }),
  ),
  listingIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "If supplied in the request, this field returns a list of the listing IDs included in the report. A listing ID is an eBay-assigned ID that's generated when a listing is created.",
    }),
  ),
  marketplaceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the eBay marketplace used by the report task. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
    }),
  ),
  metricKeys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of metrics for the report task.' }),
  ),
  reportExpirationDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date after which the report is no longer be available. Reports are available for 30 days and you cannot download a report after it has expired.  <br><br><b>Format (UTC): </b> yyyy-MM-ddThh:mm:ss.sssZ',
    }),
  ),
  reportFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates the format of the report. Currently, only <code>TSV_GZIP</code> is supported. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:ReportFormatEnum'>eBay API documentation</a>",
    }),
  ),
  reportHref: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL of the generated report, which can be used to download the report once it has been generated.',
    }),
  ),
  reportId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique eBay-assigned ID for the report.' }),
  ),
  reportName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An eBay-assigned name for the report that's created by the <b>createReportTask</b> call. This name is unique for the seller.",
    }),
  ),
  reportTaskCompletionDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date the report task completed the report generation.  <br><br><b>Format (UTC): </b> yyyy-MM-ddThh:mm:ss.sssZ',
    }),
  ),
  reportTaskCreationDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date the report task was created.  <br><br><b>Format (UTC): </b> yyyy-MM-ddThh:mm:ss.sssZ',
    }),
  ),
  reportTaskExpectedCompletionDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date the report task is expected to complete the report generation.  <br><br><b>Format (UTC): </b> yyyy-MM-ddThh:mm:ss.sssZ',
    }),
  ),
  reportTaskId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique eBay-assigned ID of the report task. This value is generated when the report task is created with a call to <b>createReportTask</b>.',
    }),
  ),
  reportTaskStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates the current state of the report task. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:TaskStatusEnum'>eBay API documentation</a>",
    }),
  ),
  reportTaskStatusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A status message with additional information about the report task.',
    }),
  ),
  reportType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates type of report associated with the report task.<br/><br/><span class="tablenote"><b>Note:</b> INVENTORY_PERFORMANCE_REPORT is not currently available; availability date is pending.</span> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/plr:ReportTypeEnum\'>eBay API documentation</a>',
    }),
  ),
}).annotate({ description: 'This type defines the fields in a report task.' })

export type ReportTask = Schema.Schema.Type<typeof ReportTaskSchema>

export const ReportTaskPagedCollectionSchema = Schema.Struct({
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI of the current page of results from the result set.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI for the following page of results. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</span>',
    }),
  ),
  prev: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI for the preceding page of results. This value is returned only if there is a previous page of results to display from the result set. <br><br><b>Max length</b>: 2048',
    }),
  ),
  reportTasks: Schema.optionalKey(
    Schema.Array(ReportTaskSchema).annotate({
      description: 'A list of report tasks contained on this page from the paginated response.',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of items retrieved in the result set.  <br><br>If no items are found, this field is returned with a value of <code>0</code>.',
    }),
  ),
}).annotate({
  description:
    'This type defines the fields that paginate the reports tasks returned by the request. The entire <i>result set</i> consists of 0 or more sequenced <i>response pages</i>, where each page consists of 0 or more items from the complete result set.',
})

export type ReportTaskPagedCollection = Schema.Schema.Type<typeof ReportTaskPagedCollectionSchema>

export const SuggestedBidsSchema = Schema.Struct({
  keywordText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text for the keyword.' }),
  ),
  matchType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
    }),
  ),
  proposedBid: Schema.optionalKey(
    ProposedBidSchema.annotate({ description: 'The suggested bid associated with the keyword. ' }),
  ),
}).annotate({ description: 'The suggested bid rate for the item.' })

export type SuggestedBids = Schema.Schema.Type<typeof SuggestedBidsSchema>

export const SuggestedKeywordsSchema = Schema.Struct({
  additionalInfo: Schema.optionalKey(
    Schema.Array(AdditionalInfoSchema).annotate({
      description:
        'A container for the additional information and compiled insight data for suggested keywords. ',
    }),
  ),
  keywordText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text for the keyword.' }),
  ),
  matchType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
    }),
  ),
}).annotate({ description: 'The suggested keywords for the item.' })

export type SuggestedKeywords = Schema.Schema.Type<typeof SuggestedKeywordsSchema>

export const SummaryReportResponseSchema = Schema.Struct({
  baseSale: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The total revenue from all the purchased items that were part of a promotion but <i>did not trigger</i> a discount during the promotion period.',
    }),
  ),
  lastUpdated: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date the report was generated.' }),
  ),
  percentageSalesLift: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The percentage of the total dollar amount gained due to promotions. This value is calculated as follows:  <br><br><b>precentageSalesLift</b> = <b>promotionSale</b> / (<b>baseSale</b> + <b>promotionSale</b>)',
    }),
  ),
  promotionSale: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The total revenue from all the purchased items that were part of a promotion and their purchase <i>did trigger</i> a discount during the promotion period.',
    }),
  ),
  totalSale: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        "Total dollar sales amount of all the seller's listings, current to the date the report was generated.",
    }),
  ),
}).annotate({
  description:
    'This type defines the fields in an Promotions Manager Summary report. Reports are formatted in JSON. For more details, see <a href="/api-docs/sell/static/marketing/pm-summary-reports.html">Reading item promotion Summary reports</a>.',
})

export type SummaryReportResponse = Schema.Schema.Type<typeof SummaryReportResponseSchema>

export const TargetingItemsSchema = Schema.Struct({
  bases: Schema.optionalKey(
    Schema.Array(ItemBasisSchema).annotate({
      description: 'The metrics and additional information for the items.',
    }),
  ),
  listingId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The listing ID of the targeted item.' }),
  ),
}).annotate({ description: 'A type that defines the targeted items.' })

export type TargetingItems = Schema.Schema.Type<typeof TargetingItemsSchema>

export const TargetedAdsPagedCollectionSchema = Schema.Struct({
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI of the current page of results from the result set.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The call URI that can be used to retrieve the next page in the result set. This value is returned only if there is an additional page of results to display from the result set.',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p><b>Default:</b> 0</p><br><span class="tablenote"><b>Note: </b>The items in a paginated result set use a zero-based list, where the first item in the list has an offset of <code>0</code>.</span>',
    }),
  ),
  prev: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results.',
    }),
  ),
  suggestedItems: Schema.optionalKey(
    Schema.Array(TargetingItemsSchema).annotate({
      description: 'A list of suggested items in the paginated collection.',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of items retrieved in the result set.<br /><br /><span class="tablenote"><b>Note: </b>If no items are found, this field is returned with a value of <code>0</code>.</span>',
    }),
  ),
}).annotate({ description: 'A type that defines the keywords of the paged collection.' })

export type TargetedAdsPagedCollection = Schema.Schema.Type<typeof TargetedAdsPagedCollectionSchema>

export const TargetedBidRequestSchema = Schema.Struct({
  keywords: Schema.optionalKey(
    Schema.Array(KeywordRequestSchema).annotate({
      description:
        'A list of keywords in the paginated collection. <br /><br /><b>Maximum number of keywords: </b>500',
    }),
  ),
}).annotate({ description: 'A type that defines the targeted bid.' })

export type TargetedBidRequest = Schema.Schema.Type<typeof TargetedBidRequestSchema>

export const TargetedBidsPagedCollectionSchema = Schema.Struct({
  suggestedBids: Schema.optionalKey(
    Schema.Array(SuggestedBidsSchema).annotate({
      description: 'A list of bids in the paginated collection.',
    }),
  ),
}).annotate({ description: 'A type that defines the keywords of the paged collection.' })

export type TargetedBidsPagedCollection = Schema.Schema.Type<
  typeof TargetedBidsPagedCollectionSchema
>

export const TargetedKeywordRequestSchema = Schema.Struct({
  additionalInfo: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdditionalInfoEnum'>eBay API documentation</a>",
      }),
    ).annotate({
      description:
        'A field used to indicate whether additional information and insight data shall be provided for suggested keywords.<br /><br /><strong>Valid Value:</strong> <code>KEYWORD_INSIGHTS</code>',
    }),
  ),
  exclusions: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:ExclusionsEnum'>eBay API documentation</a>",
      }),
    ).annotate({
      description:
        'A field used to indicate that the keywords already selected by sellers for the specified listing IDs should be filtered out of the response, and only new and unique keyword recommendations shall be returned.<br /><br /><strong>Valid Value:</strong> <code>ADOPTED_KEYWORDS</code>',
    }),
  ),
  listingIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of comma-separated listing IDs in the paginated collection. <br /><br /><b>Maximum number of listings requested: </b>300',
    }),
  ),
  matchType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
    }),
  ),
}).annotate({ description: 'A type that provides details for the targeted keywords.' })

export type TargetedKeywordRequest = Schema.Schema.Type<typeof TargetedKeywordRequestSchema>

export const TargetedKeywordsPagedCollectionSchema = Schema.Struct({
  suggestedKeywords: Schema.optionalKey(
    Schema.Array(SuggestedKeywordsSchema).annotate({
      description:
        'A list of suggested keywords in the paged collection. <p> <span class="tablenote"><strong>Note:</strong> A relevancy check with items already present in the ad-group is performed even if item IDs associated with the ad-group are not explicitly passed in the request.</span></p> ',
    }),
  ),
}).annotate({ description: 'A type that defines the keywords of the paged collection.' })

export type TargetedKeywordsPagedCollection = Schema.Schema.Type<
  typeof TargetedKeywordsPagedCollectionSchema
>

export const UpdateAdGroupRequestSchema = Schema.Struct({
  adGroupStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An enumeration value representing the current status of the ad group.<p>If the status of the ad is currently <code>ACTIVE</code>, you can change status to <code>PAUSED</code> or <code>ARCHIVED</code>. If ad group is currently in <code>PAUSED</code> status, you can change the status back to <code>ACTIVE</code>. Ads that are currently in <code>ARCHIVED</code> status cannot be made <code>ACTIVE</code> again.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdGroupStatusEnum'>eBay API documentation</a>",
    }),
  ),
  defaultBid: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'A bid amount that applies to all of the keywords in an ad group that do not have individual bids.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The updated name for the specified ad group.' }),
  ),
}).annotate({
  description: 'A type that contains the fields used by the <b>UpdateAdGroup</b> request.',
})

export type UpdateAdGroupRequest = Schema.Schema.Type<typeof UpdateAdGroupRequestSchema>

export const UpdateAdrateStrategyRequestSchema = Schema.Struct({
  adRateStrategy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ad rate strategy that shall be applied to the campaign. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdRateStrategyEnum'>eBay API documentation</a>",
    }),
  ),
  bidPercentage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.  <br><br>The value specified here is also used to calculate the Promoted Listings fee. This percentage value is multiplied by the final sales price to determine the fee. <br><br>The Promoted Listings fee is determined at the time the transaction completes and the seller is assessed the fee only when an item sells through a Promoted Listings ad campaign. <br><br>The <b>bidPercentage</b> is a single precision value that is guided by the following rules: <ul><li>These values are <b>valid</b>:<br>&nbsp;&nbsp;&nbsp;<code>4.1</code>, &nbsp;&nbsp;&nbsp;<code>5.0</code>, &nbsp;&nbsp;&nbsp;<code>5.5</code>, ...</li>  <li>These values are <b>not valid</b>:<br /> &nbsp;&nbsp;&nbsp;<code>0.01</code>, &nbsp;&nbsp;&nbsp;<code>10.75</code>, &nbsp;&nbsp;&nbsp;<code>99.99</code>,<br /> &nbsp;&nbsp;&nbsp;and so on.</li></ul>This is the default bid percentage for the campaigns using the Cost Per Sale (CPS) funding model, and this value will be overridden by any ads in the campaign that have their own set bid percentages.<br /><br />If a bid percentage is not provided for an ad, eBay uses the default bid percentage of the associated campaign.<br /><br /><b>Minimum value:</b> 2.0 <br><b>Maximum value:</b> 100.0',
    }),
  ),
  dynamicAdRatePreferences: Schema.optionalKey(
    Schema.Array(DynamicAdRatePreferenceSchema).annotate({
      description:
        'A field that indicates whether a single, user-defined bid percentage (also known as the <i>ad rate</i>) should be used, or whether eBay should automatically adjust listings to maintain the daily suggested bid percentage.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Dynamic adjustment is only applicable when the <b>adRateStrategy</b> is set to <code>DYNAMIC</code>.</span><br /><b>Default:</b> <code>FIXED</code>',
    }),
  ),
}).annotate({
  description:
    'A type that defines the request fields used to update the ad rate strategy for a Promoted Listings ad campaign.',
})

export type UpdateAdrateStrategyRequest = Schema.Schema.Type<
  typeof UpdateAdrateStrategyRequestSchema
>

export const UpdateBidPercentageRequestSchema = Schema.Struct({
  bidPercentage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.  <br><br>The value specified here is also used to calculate the Promoted Listings fee. This percentage value is multiplied by the final sales price to determine the fee. <br><br>The Promoted Listings fee is determined at the time the transaction completes and the seller is assessed the fee only when an item sells through a Promoted Listings ad campaign. <br><br>The <b>bidPercentage</b> is a single precision value that is guided by the following rules: <ul><li>These values are <b>valid</b>:<br>&nbsp;&nbsp;&nbsp;<code>4.1</code>, &nbsp;&nbsp;&nbsp;<code>5.0</code>, &nbsp;&nbsp;&nbsp;<code>5.5</code>, ...</li>  <li>These values are <b>not valid</b>:<br /> &nbsp;&nbsp;&nbsp;<code>0.01</code>, &nbsp;&nbsp;&nbsp;<code>10.75</code>, &nbsp;&nbsp;&nbsp;<code>99.99</code>,<br /> &nbsp;&nbsp;&nbsp;and so on.</li></ul>This is default bid percentage for the campaigns using the Cost Per Sale (CPS) funding model, and this value will be overridden by any ads in the campaign that have their own set bid percentages.<br /><br />If a bid percentage is not provided for an ad, eBay uses the default bid percentage of the associated campaign.<br /><br /><b>Minimum value:</b> 2.0 <br><b>Maximum value:</b> 100.0',
    }),
  ),
}).annotate({ description: 'This type specifies the bid percentage for an ad campaign.' })

export type UpdateBidPercentageRequest = Schema.Schema.Type<typeof UpdateBidPercentageRequestSchema>

export const UpdateCampaignBudgetRequestSchema = Schema.Struct({
  daily: Schema.optionalKey(
    BudgetRequestSchema.annotate({
      description:
        'The daily budget limit for the Cost Per Click (CPC) Promoted Listings campaign. This will be a dollar value. All clicks using the keywords defined for the campaign will go towards expending the daily budget. Once the daily budget is exceeded for the campaign, all Promoted Listings under the campaign will be turned off until the next day.<br /><br /><b>Valid Values</b>:<ul><li><code>50.00</code></li><li><code>100.00</code></li></ul>',
    }),
  ),
}).annotate({
  description: 'A type that contains the fields for the <b>UpdateCampaignBudget</b> request.',
})

export type UpdateCampaignBudgetRequest = Schema.Schema.Type<
  typeof UpdateCampaignBudgetRequestSchema
>

export const UpdateCampaignIdentificationRequestSchema = Schema.Struct({
  campaignName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The new seller-defined name for the campaign. This value must be unique for the seller. <p>If you don't want to change the name of the campaign, specify the current campaign name in this field.<p>You can use any alphanumeric characters in the name, except the less than (&lt;) or greater than (&gt;) characters.</p><b>Max length: </b>80 characters.",
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the campaign ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). If this field is omitted, the campaign will have no defined end date, and will not end until the seller makes a decision to end the campaign with an <a href="/api-docs/sell/marketing/resources/campaign/methods/endCampaign">endCampaign</a> call, or if they update the campaign at a later time with an end date.<p>If you want to change only the end date of the campaign, you must specify the current campaign name, set the <b>endDate</b> as desired, and set the <b>startDate</b> to the actual start date of the campaign. This applies if the campaign status is <code>RUNNING</code> or <code>PAUSED</code>. You can retrieve the <b>startDate</b> using the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaign#response.startDate">getCampaign</a> method.</p> <p>Note that if you do not set a new end date in this call, any current endDate value will be set to null. To preserve the currently-set end date, you must specify the value again in your request.</p>',
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The new start date for the campaign, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>).<p>If the campaign status is <code>RUNNING</code> or <code>PAUSED</code>, the <b>startDate</b> must be specified and must be the actual start date of the campaign, even if you are only changing the <b>endDate</b>. You can retrieve the campaign\'s <b>startDate</b> using the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaign#response.startDate">getCampaign</a> method.</p><p>On the date specified, the service derives the keywords for each listing in the campaign, creates an ad for each listing, and associates each new ad with the campaign. The campaign starts after this process is completed. The amount of time it takes the service to start the campaign depends on the number of listings in the campaign.</p>  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve the <b>campaign_id</b> and the campaign status (<code>RUNNING</code>, <code>PAUSED</code>, <code>ENDED</code>, and so on) for all the seller\'s campaigns.</p>',
    }),
  ),
}).annotate({
  description:
    'This type specifies the updated name, and start and end dates for an update-campaign request.',
})

export type UpdateCampaignIdentificationRequest = Schema.Schema.Type<
  typeof UpdateCampaignIdentificationRequestSchema
>

export const UpdateKeywordRequestSchema = Schema.Struct({
  bid: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'This container is used to set or change the bid for the keyword. Each time a listing is retrieved in search results using this keyword and clicked on, the seller will be charged this amount. Each click goes toward the daily budget set up for the CPC campaign. If the bid is not provided, then the default bid associated with the ad group is used.',
    }),
  ),
  keywordStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Include this field if you wish to change the status of the keyword. The status value specified here must be different than the keyword's current status. To confirm the current status of a keyword, you can use the <a href=\"/api-docs/sell/marketing/resources/keyword/methods/getKeyword\">getKeyword</a> method.</p><p>If the status of the ad is currently <code>ACTIVE</code>, you can change status to <code>PAUSED</code> or <code>ARCHIVED</code>. If ad group is currently in <code>PAUSED</code> status, you can change the status back to <code>ACTIVE</code>. Ads that are currently in <code>ARCHIVED</code> status cannot be made <code>ACTIVE</code> again. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:KeywordStatusEnum'>eBay API documentation</a>",
    }),
  ),
}).annotate({
  description: 'A type that contains the fields for the <b>UpdateKeyword</b> request.',
})

export type UpdateKeywordRequest = Schema.Schema.Type<typeof UpdateKeywordRequestSchema>

export const UpdateNegativeKeywordRequestSchema = Schema.Struct({
  negativeKeywordStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A field that defines the status of the negative keyword. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordStatusEnum'>eBay API documentation</a>",
    }),
  ),
}).annotate({
  description: 'A type that contains the fields for the <b>UpdateNegativeKeyword</b> request.',
})

export type UpdateNegativeKeywordRequest = Schema.Schema.Type<
  typeof UpdateNegativeKeywordRequestSchema
>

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
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(CampaignPagedCollectionResponseSchema),
})

export const postAdCampaignHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    CreateCampaignRequestSchema.annotate({
      description: 'This type defines the fields for the create campaign request.',
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getAdCampaignFindCampaignByAdReferenceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      inventory_reference_id: Schema.optionalKey(Schema.String),
      inventory_reference_type: Schema.optionalKey(Schema.String),
      listing_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CampaignsSchema),
})

export const getAdCampaignGetCampaignByNameHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ campaign_name: Schema.String })),
  response: Schema.toStandardSchemaV1(CampaignSchema),
})

export const getAdCampaignCampaignIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  response: Schema.toStandardSchemaV1(CampaignSchema),
})

export const deleteAdCampaignCampaignIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
})

export const getAdCampaignCampaignIdAdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ad_group_ids: Schema.optionalKey(Schema.String),
      ad_status: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.String),
      listing_ids: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdPagedCollectionResponseSchema),
})

export const postAdCampaignCampaignIdAdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    CreateAdRequestSchema.annotate({
      description:
        'This request object defines the fields used in the <b>createAdByListingId</b> request.',
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getAdCampaignCampaignIdAdAdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ad_id: Schema.String, campaign_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AdSchema),
})

export const deleteAdCampaignCampaignIdAdAdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ad_id: Schema.String, campaign_id: Schema.String }),
  ),
})

export const postAdCampaignCampaignIdAdAdIdUpdateBidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ad_id: Schema.String, campaign_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    UpdateBidPercentageRequestSchema.annotate({
      description: 'This type defines the fields for the <b>updateBid</b> request.',
    }),
  ),
})

export const getAdCampaignCampaignIdAdGroupHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ad_group_status: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdGroupPagedCollectionResponseSchema),
})

export const postAdCampaignCampaignIdAdGroupHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    CreateAdGroupRequestSchema.annotate({
      description: 'This type defines the fields for the <b>createAdGroup</b> request.',
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getAdCampaignCampaignIdAdGroupAdGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ad_group_id: Schema.String, campaign_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AdGroupSchema),
})

export const putAdCampaignCampaignIdAdGroupAdGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ad_group_id: Schema.String, campaign_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    UpdateAdGroupRequestSchema.annotate({
      description: 'This type defines the fields for the <b>UpdateAdGroup</b> request.',
    }),
  ),
})

export const postAdCampaignCampaignIdAdGroupAdGroupIdSuggestBidsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ad_group_id: Schema.String, campaign_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    TargetedBidRequestSchema.annotate({
      description: 'The data requested to retrieve the suggested bids.',
    }),
  ),
  response: Schema.toStandardSchemaV1(TargetedBidsPagedCollectionSchema),
})

export const postAdCampaignCampaignIdAdGroupAdGroupIdSuggestKeywordsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ad_group_id: Schema.String, campaign_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    TargetedKeywordRequestSchema.annotate({
      description: 'The required data to retrieve suggested keywords.',
    }),
  ),
  response: Schema.toStandardSchemaV1(TargetedKeywordsPagedCollectionSchema),
})

export const postAdCampaignCampaignIdBulkCreateAdsByInventoryReferenceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    BulkCreateAdsByInventoryReferenceRequestSchema.annotate({
      description:
        'The container for the bulk request to create ads for eBay inventory reference IDs. eBay inventory reference IDs are seller-defined IDs used by theInventory API.',
    }),
  ),
  response: Schema.toStandardSchemaV1(BulkCreateAdsByInventoryReferenceResponseSchema),
})

export const postAdCampaignCampaignIdBulkCreateAdsByListingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    BulkCreateAdRequestSchema.annotate({
      description:
        'The container for the bulk request to create ads for eBay listing IDs. eBay listing IDs are generated by the Trading API and Inventory API when the listing is created on eBay.',
    }),
  ),
  response: Schema.toStandardSchemaV1(BulkAdResponseSchema),
})

export const postAdCampaignCampaignIdBulkCreateKeywordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    BulkCreateKeywordRequestSchema.annotate({
      description: 'A type that defines the fields for the bulk request to create keywords.',
    }),
  ),
  response: Schema.toStandardSchemaV1(BulkCreateKeywordResponseSchema),
})

export const postAdCampaignCampaignIdBulkDeleteAdsByInventoryReferenceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    BulkDeleteAdsByInventoryReferenceRequestSchema.annotate({
      description:
        'This request works with listings created via the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a>.<br /><br />The request is to delete a set of ads in bulk, as specified by a list of inventory reference IDs from the specified campaign.',
    }),
  ),
  response: Schema.toStandardSchemaV1(BulkDeleteAdsByInventoryReferenceResponseSchema),
})

export const postAdCampaignCampaignIdBulkDeleteAdsByListingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    BulkDeleteAdRequestSchema.annotate({
      description:
        'This request object defines the fields for the <b>bulkDeleteAdsByListingId</b> request.',
    }),
  ),
  response: Schema.toStandardSchemaV1(BulkDeleteAdResponseSchema),
})

export const postAdCampaignCampaignIdBulkUpdateAdsBidByInventoryReferenceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    BulkCreateAdsByInventoryReferenceRequestSchema.annotate({
      description:
        'This request object defines the fields for the <b>BulkCreateAdsByInventoryReference</b> request.',
    }),
  ),
  response: Schema.toStandardSchemaV1(BulkUpdateAdsByInventoryReferenceResponseSchema),
})

export const postAdCampaignCampaignIdBulkUpdateAdsBidByListingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    BulkCreateAdRequestSchema.annotate({
      description:
        'This request object defines the fields for the <b>BulkCreateAdsByListingId</b> request.',
    }),
  ),
  response: Schema.toStandardSchemaV1(BulkAdUpdateResponseSchema),
})

export const postAdCampaignCampaignIdBulkUpdateAdsStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    BulkUpdateAdStatusRequestSchema.annotate({
      description: 'The bulk request to update the ads.',
    }),
  ),
  response: Schema.toStandardSchemaV1(BulkAdUpdateStatusResponseSchema),
})

export const postAdCampaignCampaignIdBulkUpdateAdsStatusByListingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    BulkUpdateAdStatusByListingIdRequestSchema.annotate({
      description: 'The bulk request to update ads.',
    }),
  ),
  response: Schema.toStandardSchemaV1(BulkAdUpdateStatusByListingIdResponseSchema),
})

export const postAdCampaignCampaignIdBulkUpdateKeywordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    BulkUpdateKeywordRequestSchema.annotate({
      description: 'A type that defines the fields for the bulk request to update keywords.',
    }),
  ),
  response: Schema.toStandardSchemaV1(BulkUpdateKeywordResponseSchema),
})

export const postAdCampaignCampaignIdCloneHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    CloneCampaignRequestSchema.annotate({
      description: 'This type defines the fields for a clone campaign request.',
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postAdCampaignCampaignIdCreateAdsByInventoryReferenceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    CreateAdsByInventoryReferenceRequestSchema.annotate({
      description:
        'This request object defines the fields used in the <b>createAdsByInventoryReference</b> request.',
    }),
  ),
  response: Schema.toStandardSchemaV1(AdReferencesSchema),
})

export const postAdCampaignCampaignIdDeleteAdsByInventoryReferenceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    DeleteAdsByInventoryReferenceRequestSchema.annotate({
      description:
        'This request object defines the fields for the <b>deleteAdsByInventoryReference</b> request.',
    }),
  ),
  response: Schema.toStandardSchemaV1(AdIdsSchema),
})

export const postAdCampaignCampaignIdEndHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
})

export const getAdCampaignCampaignIdGetAdsByInventoryReferenceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      inventory_reference_id: Schema.String,
      inventory_reference_type: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(AdsSchema),
})

export const getAdCampaignCampaignIdKeywordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ad_group_ids: Schema.optionalKey(Schema.String),
      keyword_status: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(KeywordPagedCollectionResponseSchema),
})

export const postAdCampaignCampaignIdKeywordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    CreateKeywordRequestSchema.annotate({
      description: 'A type that defines the fields for the request to create a keyword.',
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getAdCampaignCampaignIdKeywordKeywordIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ campaign_id: Schema.String, keyword_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(KeywordSchema),
})

export const putAdCampaignCampaignIdKeywordKeywordIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ campaign_id: Schema.String, keyword_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    UpdateKeywordRequestSchema.annotate({
      description: 'A type that defines the fields for the request to update a keyword.',
    }),
  ),
})

export const postAdCampaignCampaignIdPauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
})

export const postAdCampaignCampaignIdResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
})

export const getAdCampaignCampaignIdSuggestItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      category_ids: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TargetedAdsPagedCollectionSchema),
})

export const postAdCampaignCampaignIdUpdateAdRateStrategyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    UpdateAdrateStrategyRequestSchema.annotate({
      description:
        'This type defines the request fields for the ad rate strategy that shall be updated.',
    }),
  ),
})

export const postAdCampaignCampaignIdUpdateCampaignBudgetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    UpdateCampaignBudgetRequestSchema.annotate({
      description:
        'This type defines the request fields for the budget details that shall be updated.',
    }),
  ),
})

export const postAdCampaignCampaignIdUpdateCampaignIdentificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    UpdateCampaignIdentificationRequestSchema.annotate({
      description:
        'This type defines the fields to update the campaign name and start and end dates.',
    }),
  ),
})

export const getAdReportReportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ report_id: Schema.String })),
})

export const getAdReportMetadataHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ReportMetadatasSchema),
})

export const getAdReportMetadataReportTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ report_type: Schema.String })),
  response: Schema.toStandardSchemaV1(ReportMetadataSchema),
})

export const getAdReportTaskHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
      report_task_statuses: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReportTaskPagedCollectionSchema),
})

export const postAdReportTaskHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    CreateReportTaskSchema.annotate({
      description: 'The container for the fields that define the report task.',
    }),
  ),
})

export const getAdReportTaskReportTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ report_task_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ReportTaskSchema),
})

export const deleteAdReportTaskReportTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ report_task_id: Schema.String })),
})

export const postBulkCreateNegativeKeywordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    BulkCreateNegativeKeywordRequestSchema.annotate({
      description:
        'A type that defines the fields for the bulk request to create negative keywords.',
    }),
  ),
  response: Schema.toStandardSchemaV1(BulkCreateNegativeKeywordResponseSchema),
})

export const postBulkUpdateNegativeKeywordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    BulkUpdateNegativeKeywordRequestSchema.annotate({
      description:
        'A type that defines the fields for the bulk request to update negative keyword statuses.',
    }),
  ),
  response: Schema.toStandardSchemaV1(BulkUpdateNegativeKeywordResponseSchema),
})

export const postItemPriceMarkdownHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    ItemPriceMarkdownSchema.annotate({
      description: 'This type defines the fields that describe an item price markdown promotion.',
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getItemPriceMarkdownPromotionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ promotion_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ItemPriceMarkdownSchema),
})

export const putItemPriceMarkdownPromotionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ promotion_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    ItemPriceMarkdownSchema.annotate({
      description: 'This type defines the fields that describe an item price markdown promotion.',
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteItemPriceMarkdownPromotionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ promotion_id: Schema.String })),
})

export const postItemPromotionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    ItemPromotionSchema.annotate({
      description: 'This type defines the fields that describe an item promotion.',
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseResponseSchema),
})

export const getItemPromotionPromotionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ promotion_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ItemPromotionResponseSchema),
})

export const putItemPromotionPromotionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ promotion_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    ItemPromotionSchema.annotate({
      description: 'This type defines the fields that describe an item promotion.',
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseResponseSchema),
})

export const deleteItemPromotionPromotionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ promotion_id: Schema.String })),
})

export const getNegativeKeywordHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ad_group_ids: Schema.optionalKey(Schema.String),
      campaign_ids: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.String),
      negative_keyword_status: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(NegativeKeywordPagedCollectionResponseSchema),
})

export const postNegativeKeywordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    CreateNegativeKeywordRequestSchema.annotate({
      description: 'A type that defines the fields for the request to create a negative keyword.',
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getNegativeKeywordNegativeKeywordIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ negative_keyword_id: Schema.String })),
  response: Schema.toStandardSchemaV1(NegativeKeywordSchema),
})

export const putNegativeKeywordNegativeKeywordIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ negative_keyword_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    UpdateNegativeKeywordRequestSchema.annotate({
      description: 'A type that defines the fields for the request to update a negative keyword.',
    }),
  ),
})

export const getPromotionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(Schema.String),
      marketplace_id: Schema.String,
      offset: Schema.optionalKey(Schema.String),
      promotion_status: Schema.optionalKey(Schema.String),
      promotion_type: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PromotionsPagedCollectionSchema),
})

export const getPromotionPromotionIdGetListingSetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ promotion_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ItemsPagedCollectionSchema),
})

export const postPromotionPromotionIdPauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ promotion_id: Schema.String })),
})

export const postPromotionPromotionIdResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ promotion_id: Schema.String })),
})

export const getPromotionReportHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(Schema.String),
      marketplace_id: Schema.String,
      offset: Schema.optionalKey(Schema.String),
      promotion_status: Schema.optionalKey(Schema.String),
      promotion_type: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PromotionsReportPagedCollectionSchema),
})

export const getPromotionSummaryReportHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ marketplace_id: Schema.String })),
  response: Schema.toStandardSchemaV1(SummaryReportResponseSchema),
})
