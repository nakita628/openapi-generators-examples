import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AspectSchema = z
  .object({
    key: z
      .string()
      .meta({
        description:
          "The type of the aspect. For example, <code>MINIMUM_REQUIRED</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AspectKeyEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          "The value of the aspect. For example, if the aspect is a percentage, a value of '2.0' would equal 2%.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that contains the aspect fields.' })

export type Aspect = z.infer<typeof AspectSchema>

export const AlertDimensionSchema = z
  .object({
    key: z
      .string()
      .meta({
        description:
          "The key field of the applied dimension. For example, the marketplace Id. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:DimensionKeyEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          "The value field of the applied dimension. For example, if the key is a <code>MARKETPLACE_ID</code>, the value would be from <a href='/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>MarketplaceIdEnum</a>.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that contains the dimension fields.' })

export type AlertDimension = z.infer<typeof AlertDimensionSchema>

export const AlertDetailsSchema = z
  .object({
    aspect: AspectSchema.meta({
      description: 'The aspect information of the alert including keys and values.',
    }).exactOptional(),
    dimension: AlertDimensionSchema.meta({
      description: 'The dimension information of the alert including keys and values.',
    }).exactOptional(),
  })
  .meta({ description: 'A type that contains the alert detail fields.' })

export type AlertDetails = z.infer<typeof AlertDetailsSchema>

export const AlertSchema = z
  .object({
    alertType: z
      .string()
      .meta({
        description:
          "The type of alert message. For example, an invalid bid percentage. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AlertTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    details: z
      .array(AlertDetailsSchema)
      .meta({ description: 'A description of the alert including dimensions and aspects.' })
      .exactOptional(),
  })
  .meta({ description: 'A type that contains the alert message fields for the ad.' })

export type Alert = z.infer<typeof AlertSchema>

export const AdSchema = z
  .object({
    adGroupId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for an ad group in a campaign that uses the Cost Per Click (CPC) funding model. This ID is created after a successful <a href="/api-docs/sell/marketing/resources/adgroup/methods/createAdGroup">createAdGroup</a> call, and all ad groups must be associated with a CPC campaign.',
      })
      .exactOptional(),
    adId: z
      .string()
      .meta({ description: 'A unique eBay-assigned ID that is generated when the ad is created.' })
      .exactOptional(),
    adStatus: z
      .string()
      .meta({
        description:
          'The current status of the CPC ad.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul><span class="tablenote"><b>Note:</b> This type only applies to the Cost Per Click (CPC) funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdStatusEnum\'>eBay API documentation</a>',
      })
      .exactOptional(),
    alerts: z
      .array(AlertSchema)
      .meta({ description: 'An array containing alert messages for the ad.' })
      .exactOptional(),
    bidPercentage: z
      .string()
      .meta({
        description:
          'The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.  <br><br>The value specified here is also used to calculate the Promoted Listings fee. This percentage value is multiplied by the final sales price to determine the fee. <br><br>The Promoted Listings fee is determined at the time the transaction completes and the seller is assessed the fee only when an item sells through a Promoted Listings ad campaign. <br><br>The <b>bidPercentage</b> is a single precision value that is guided by the following rules: <ul><li>These values are <b>valid</b>:<br>&nbsp;&nbsp;&nbsp;<code>4.1</code>, &nbsp;&nbsp;&nbsp;<code>5.0</code>, &nbsp;&nbsp;&nbsp;<code>5.5</code>, ...</li>  <li>These values are <b>not valid</b>:<br /> &nbsp;&nbsp;&nbsp;<code>0.01</code>, &nbsp;&nbsp;&nbsp;<code>10.75</code>, &nbsp;&nbsp;&nbsp;<code>99.99</code>,<br /> &nbsp;&nbsp;&nbsp;and so on.</li></ul>This is default bid percentage for the campaigns using the Cost Per Sale (CPS) funding model, and this value will be overridden by any ads in the campaign that have their own set bid percentages.<br /><br />If a bid percentage is not provided for an ad, eBay uses the default bid percentage of the associated campaign.<br /><br /><span class="tablenote"><b>Note:</b>This field will always be returned for campaigns that use the Cost Per Sale (CPS) funding model. It will not be returned for campaigns that use the Cost Per Click (CPC) funding model.</span><br /><b>Minimum value:</b> 2.0 <br><b>Maximum value:</b> 100.0',
      })
      .exactOptional(),
    inventoryReferenceId: z
      .string()
      .meta({
        description:
          'An ID that identifies a single-item listing or multiple-variation listing that is managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>. <p>The <i>inventory reference ID</i> is a seller-defined value that can be either an <b>SKU</b> for a single-item listing or an <b>inventoryItemGroupKey</b> for a multiple-value listing.</p>  <p>An <i>inventoryItemGroupKey</i> is a value that the seller defines to indicate a listing that\'s the parent of an inventory item group (a multiple-variation listing, such as a listing for a shirt that\'s available in multiple sizes and colors).</p><p>This field is only returned if the ad is associated with a SKU or an inventory item group value.</p>',
      })
      .exactOptional(),
    inventoryReferenceType: z
      .string()
      .meta({
        description:
          "The enumeration value returned here indicates the type of listing the inventoryReferenceId references. The value returned here will be <code>INVENTORY_ITEM</code> for a single-variation listing, or <code>INVENTORY_ITEM_GROUP</code> for a multiple-variation listing. <p>This field is only returned if the ad is associated with a SKU or an inventory item group value.</p> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    listingId: z
      .string()
      .meta({
        description: 'A unique eBay-assigned ID that is generated when a listing is created.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that defines the fields for an ad.' })

export type Ad = z.infer<typeof AdSchema>

export const AmountSchema = z
  .object({
    currency: z
      .string()
      .meta({
        description:
          'The base currency applied to the <b>value</b> field to establish a monetary amount.  <br><br>The currency is represented as a 3-letter <a href="https://www.iso.org/iso-4217-currency-codes.html " title="https://www.iso.org " target="_blank">ISO 4217</a> currency code. For example, the code for the Canadian Dollar is <code>CAD</code>.  <br><br><b>Default:</b> The default currency of the eBay marketplace that hosts the listing. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/ba:CurrencyCodeEnum\'>eBay API documentation</a>',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The monetary amount in the specified <b>currency</b>.  <br><br><i>Required in</i> the <b>amount</b> type.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that describes the value of a monetary amount as represented by a global currency.',
  })

export type Amount = z.infer<typeof AmountSchema>

export const AdGroupSchema = z
  .object({
    adGroupId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for an ad group in a campaign that uses the Cost Per Click (CPC) funding model.',
      })
      .exactOptional(),
    adGroupStatus: z
      .string()
      .meta({
        description:
          "An enumeration value representing the current status of the ad group.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdGroupStatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    defaultBid: AmountSchema.meta({
      description:
        'A bid amount that applies to all of the keywords in an ad group that do not have individual bids. For all keywords without individual bids, the default bid is the amount that the seller will pay per click for the listings in the ad group in the promoted listings campaign.<br><br><b>Valid Values</b>: 0.5, 0.75',
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'The seller-defined name of the ad group.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A container for the details of an existing ad group.<br /><br />An ad group can be added to a campaign that uses the Cost Per Click (CPC) funding model. A campaign may have multiple ad groups. All listings that are promoted in the campaign are included in the ad group.<br /><br /><span class="tablenote"><b>Note:</b> This type only applies to the CPC funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span>',
  })

export type AdGroup = z.infer<typeof AdGroupSchema>

export const AdGroupPagedCollectionResponseSchema = z
  .object({
    adGroups: z
      .array(AdGroupSchema)
      .meta({
        description:
          'The details of existing ad groups, such as the name, ID, and status of the ad groups.',
      })
      .exactOptional(),
    href: z
      .string()
      .meta({ description: 'The URI of the current page of results from the result set.' })
      .exactOptional(),
    limit: z
      .int32()
      .meta({
        description:
          'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description:
          'The call URI that can be used to retrieve the next page in the result set. This value is returned only if there is an additional page of results to display from the result set.',
      })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p><b>Default:</b> 0</p><br><span class="tablenote"><b>Note: </b>The items in a paginated result set use a zero-based list, where the first item in the list has an offset of <code>0</code>.</span>',
      })
      .exactOptional(),
    prev: z
      .string()
      .meta({
        description:
          'The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results.',
      })
      .exactOptional(),
    total: z
      .int32()
      .meta({
        description:
          'The total number of items retrieved in the result set.<br /><br /><span class="tablenote"><b>Note: </b>If no items are found, this field is returned with a value of <code>0</code>.</span>',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A container for the details of a paged collection of ad groups.<br /><br /><span class="tablenote"><b>Note:</b> This type only applies to the Cost Per Click (CPC) funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span>',
  })

export type AdGroupPagedCollectionResponse = z.infer<typeof AdGroupPagedCollectionResponseSchema>

export const AdIdsSchema = z
  .object({
    adIds: z
      .array(z.string())
      .meta({
        description:
          'A list of ad IDs. Only one ad can be deleted per operation and only one adId value will be returned.',
      })
      .exactOptional(),
  })
  .meta({ description: 'This type is a container for a list of ad IDs.' })

export type AdIds = z.infer<typeof AdIdsSchema>

export const AdPagedCollectionResponseSchema = z
  .object({
    ads: z
      .array(AdSchema)
      .meta({ description: 'The list of ads that matched the request criteria.' })
      .exactOptional(),
    href: z
      .string()
      .meta({ description: 'The URI of the current page of results from the result set.' })
      .exactOptional(),
    limit: z
      .int32()
      .meta({
        description:
          'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.<p><b>Default</b>: <code>10</code>',
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description:
          'The call URI that can be used to retrieve the next page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be increased to retrieve the next page of results. <br><br><b>Max length</b>: 2048',
      })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'The number of results skipped in the result set before listing the first result on the current page. This value can be set in the request with the <b>offset</b> query parameter. If the <b>offset</b> value is not set, it defaults to zero.<p><b>Default</b>: <code>0</code></p><p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
      })
      .exactOptional(),
    prev: z
      .string()
      .meta({
        description:
          'The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results. <br><br><b>Max length</b>: 2048',
      })
      .exactOptional(),
    total: z
      .int32()
      .meta({
        description:
          'The total number of items retrieved in the result set.  <br><br>If no items are found, this field is returned with a value of <code>0</code>.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the fields that paginate the ads returned by the request. The entire <i>result set</i> consists of 0 or more sequenced <i>response pages</i>, where each page consists of 0 or more items from the complete result set.',
  })

export type AdPagedCollectionResponse = z.infer<typeof AdPagedCollectionResponseSchema>

export const AdReferenceSchema = z
  .object({
    adId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for an ad. This ID is generated when an ad is created.',
      })
      .exactOptional(),
    href: z
      .string()
      .meta({ description: 'The getAd URI of an ad. You can use this URI to retrieve the ad.' })
      .exactOptional(),
  })
  .meta({ description: 'This type defines the fields for an ad ID and its associated URL.' })

export type AdReference = z.infer<typeof AdReferenceSchema>

export const AdReferencesSchema = z
  .object({
    ads: z
      .array(AdReferenceSchema)
      .meta({
        description:
          'A list of ad IDs. An ad ID is generated for each successfully created ad. Only one ad can be created per operation.',
      })
      .exactOptional(),
  })
  .meta({ description: 'This type is a container for a list of ad IDs and their associated URIs.' })

export type AdReferences = z.infer<typeof AdReferencesSchema>

export const ErrorParameterSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the entity that threw the error.' })
      .exactOptional(),
    value: z.string().meta({ description: 'A description of the error.' }).exactOptional(),
  })
  .meta({ description: 'Container for a error parameter.' })

export type ErrorParameter = z.infer<typeof ErrorParameterSchema>

export const ErrorSchema = z
  .object({
    category: z
      .string()
      .meta({
        description:
          'The category type for this error or warning. It takes an ErrorCategory object which can have one of three values:<ul><li><code>Application</code>: Indicates an exception or error occurred in the application code or at runtime. Examples include catching an exception in a service\'s business logic, system failures, or request errors from a dependency.</li><li><code>Business</code>: Used when your service or a dependent service refused to continue processing on the resource because of a business rule violation such as "Seller does not ship item to Antarctica" or "Buyer ineligible to purchase an alcoholic item". Business errors are not syntactical input errors.</li><li><code>Request</code>: Used when there is anything wrong with the request, such as authentication, syntactical errors, rate limiting or missing headers, bad HTTP header values, and so on.</li></ul>',
      })
      .exactOptional(),
    domain: z
      .string()
      .meta({ description: 'Name of the domain containing the service or application.' })
      .exactOptional(),
    errorId: z
      .int32()
      .meta({
        description:
          'A positive integer that uniquely identifies the specific error condition that occurred. Your application can use error codes as identifiers in your customized error-handling algorithms.',
      })
      .exactOptional(),
    inputRefIds: z
      .array(z.string())
      .meta({
        description:
          "Identifies specific request elements associated with the error, if any. inputRefId's response is format specific. For JSON, use <i>JSONPath</i> notation.",
      })
      .exactOptional(),
    longMessage: z
      .string()
      .meta({
        description:
          'An expanded version of message that should be around 100-200 characters long, but is not required to be such.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          "An end user and app developer friendly device agnostic message. It explains what the error or warning is, and how to fix it (in a general sense). Its value is at most 50 characters long. If applicable, the value is localized in the end user's requested locale.",
      })
      .exactOptional(),
    outputRefIds: z
      .array(z.string())
      .meta({
        description:
          'Identifies specific response elements associated with the error, if any. Path format is the same as <code>inputRefId</code>.',
      })
      .exactOptional(),
    parameters: z
      .array(ErrorParameterSchema)
      .meta({
        description:
          'This optional complex field type contains a list of one or more context-specific <code>ErrorParameter</code> objects, with each item in the list entry being a parameter (or input field name) that caused an error condition. Each <code>ErrorParameter</code> object consists of two fields, a <code>name</code> and a <code>value</code>.',
      })
      .exactOptional(),
    subdomain: z
      .string()
      .meta({
        description:
          "Name of the domain's subsystem or subdivision. For example, checkout is a subdomain in the buying domain.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A container that defines the elements of error and warning messages.' })

export type Error = z.infer<typeof ErrorSchema>

export const AdResponseSchema = z
  .object({
    adGroupId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for an ad group in a Promoted Listings Advanced (PLA) campaign that uses the Cost Per Click (CPC) funding model.<span class="tablenote"><b>Note:</b> This field will always be returned for  campaigns that use the CPC funding model. It will not be returned for campaigns that use the Cost Per Sale (CPS) funding model.</span>',
      })
      .exactOptional(),
    adId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for an ad. This ID is generated when an ad is created.<span class="tablenote"><b>Note:</b>This field is only returned when an ad is successfully created for the corresponding listing.</span>',
      })
      .exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'An array of errors associated with the request.' })
      .exactOptional(),
    href: z
      .string()
      .meta({
        description:
          'The getAd URI that points to the ad.<span class="tablenote"><b>Note:</b>This field is only returned when an ad is successfully created for the corresponding listing.</span>',
      })
      .exactOptional(),
    listingId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for a listing that is generated when the listing is created.',
      })
      .exactOptional(),
    statusCode: z
      .int32()
      .meta({
        description:
          'An HTTP status code indicating if the corresponding ad was successfully created or not. <code>200 Successful</code> should be returned for successfully created ads.<span class="tablenote"><b>Note:</b>A status code is returned for each ad that the seller creates, or attempts to create.</span>',
      })
      .exactOptional(),
  })
  .meta({ description: 'This type defines the fields returned in an ad response.' })

export type AdResponse = z.infer<typeof AdResponseSchema>

export const AdUpdateResponseSchema = z
  .object({
    adId: z
      .string()
      .meta({ description: 'A unique eBay-assigned ID that is generated when the ad is created.' })
      .exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'A list of errors associated with the specified listing ID.' })
      .exactOptional(),
    href: z
      .string()
      .meta({ description: 'The URI for the ad, which can be used to retrieve the ad.' })
      .exactOptional(),
    listingId: z
      .string()
      .meta({
        description: 'A unique eBay-assigned ID that is generated when the listing is created.',
      })
      .exactOptional(),
    statusCode: z
      .int32()
      .meta({
        description: 'An HTTP status code that indicates the response-status of the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that contains the fields for the ad update response.' })

export type AdUpdateResponse = z.infer<typeof AdUpdateResponseSchema>

export const AdUpdateStatusByListingIdResponseSchema = z
  .object({
    adGroupId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for an ad group in a campaign that uses the Cost Per Click (CPC) funding model.',
      })
      .exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'A list of errors associated with the specified listing ID.' })
      .exactOptional(),
    href: z
      .string()
      .meta({ description: 'The URI for the ad, which can be used to retrieve the ad.' })
      .exactOptional(),
    listingId: z
      .string()
      .meta({
        description: 'A unique eBay-assigned ID that is generated when the listing is created.',
      })
      .exactOptional(),
    statusCode: z
      .int32()
      .meta({
        description: 'An HTTP status code that indicates the response-status of the request.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A type that contains the fields for the ad update status by listing ID response.',
  })

export type AdUpdateStatusByListingIdResponse = z.infer<
  typeof AdUpdateStatusByListingIdResponseSchema
>

export const AdUpdateStatusResponseSchema = z
  .object({
    adId: z
      .string()
      .meta({ description: 'A unique eBay-assigned ID that is generated when the ad is created.' })
      .exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'A list of errors associated with the specified listing ID.' })
      .exactOptional(),
    href: z
      .string()
      .meta({ description: 'The URI for the ad, which can be used to retrieve the ad.' })
      .exactOptional(),
    statusCode: z
      .int32()
      .meta({
        description: 'An HTTP status code that indicates the response-status of the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that contains the fields for the ad update status response.' })

export type AdUpdateStatusResponse = z.infer<typeof AdUpdateStatusResponseSchema>

export const AdditionalInfoDataSchema = z
  .object({
    metricKey: z
      .string()
      .meta({
        description:
          "The metric used to provide additional information for the suggested keyword.<br /><br /><strong>Valid Values:</strong> <ul><li><code>ACTIVE_SELLER_COUNT</code></li><li><code>SEARCH_VOLUME</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MetricEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The data provided for the specified metric.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> All metric data is compiled for the marketplace associated with the specified campaign ID.</span>',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A type that defines the data produced for additional information about suggested keywords.',
  })

export type AdditionalInfoData = z.infer<typeof AdditionalInfoDataSchema>

export const AdditionalInfoSchema = z
  .object({
    infoType: z
      .string()
      .meta({
        description:
          "The type of additional information provided for the suggested keyword.<br /><br /><strong>Valid Value:</strong> <code>KEYWORD_INSIGHTS</code> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdditionalInfoEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    metrics: z
      .array(AdditionalInfoDataSchema)
      .meta({ description: 'A list of additional data provided for the suggested keyword.' })
      .exactOptional(),
  })
  .meta({ description: 'A type that provides additional information for suggested keywords.' })

export type AdditionalInfo = z.infer<typeof AdditionalInfoSchema>

export const AdsSchema = z
  .object({
    ads: z
      .array(AdSchema)
      .meta({
        description: 'A list of ad IDs. An ad ID is generated for each successfully created ad.',
      })
      .exactOptional(),
  })
  .meta({ description: 'This type defines the container for an array of ads.' })

export type Ads = z.infer<typeof AdsSchema>

export const BaseResponseSchema = z
  .object({
    warnings: z
      .array(ErrorSchema)
      .meta({
        description:
          'The container for any warning error messages generated by the request. Warnings are not fatal in that they do not prevent the call from running and returning a response, but they should be reviewed to ensure your requests are returning the responses you expect.',
      })
      .exactOptional(),
  })
  .meta({ description: 'This type defines the fields for any warning error messages.' })

export type BaseResponse = z.infer<typeof BaseResponseSchema>

export const BudgetSchema = z
  .object({
    amount: AmountSchema.meta({
      description: 'The allocated budget amount for a CPC Promoted Listings campaign.',
    }).exactOptional(),
    budgetStatus: z
      .string()
      .meta({
        description:
          "The budget status for a CPC Promoted Listings campaign. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:BudgetStatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A container for the budget details of a Promoted Listings campaign that uses the Cost Per Click (CPC) funding model.<br /><br /><span class="tablenote"><b>Note:</b> This container will only be returned for campaigns using the CPC funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span>',
  })

export type Budget = z.infer<typeof BudgetSchema>

export const BudgetRequestSchema = z
  .object({
    amount: AmountSchema.meta({
      description: 'The allocated budget amount for a CPC Promoted Listings campaign.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A container for the budget details of a Promoted Listings campaign that uses the Cost Per Click (CPC) funding model.<br /><br /><span class="tablenote"><b>Note:</b> This container will only be returned for campaigns using the CPC funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span>',
  })

export type BudgetRequest = z.infer<typeof BudgetRequestSchema>

export const BulkAdResponseSchema = z
  .object({
    responses: z
      .array(AdResponseSchema)
      .meta({
        description:
          'This array displays the list of ads that were successfully created. For any ads that were not created successfully, the errors array may provide more detail about why creation of one or more ads failed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'This type defines the fields for the create ads in bulk response.' })

export type BulkAdResponse = z.infer<typeof BulkAdResponseSchema>

export const BulkAdUpdateResponseSchema = z
  .object({
    responses: z
      .array(AdUpdateResponseSchema)
      .meta({ description: 'A set of ad listings processed by the call.' })
      .exactOptional(),
  })
  .meta({ description: 'A type that defines the fields for updated ads in the bulk response.' })

export type BulkAdUpdateResponse = z.infer<typeof BulkAdUpdateResponseSchema>

export const BulkAdUpdateStatusByListingIdResponseSchema = z
  .object({
    responses: z
      .array(AdUpdateStatusByListingIdResponseSchema)
      .meta({ description: 'An array of processed ad listings in bulk.' })
      .exactOptional(),
  })
  .meta({
    description: 'A type that defines the fields for the updated ad status in the bulk response.',
  })

export type BulkAdUpdateStatusByListingIdResponse = z.infer<
  typeof BulkAdUpdateStatusByListingIdResponseSchema
>

export const BulkAdUpdateStatusResponseSchema = z
  .object({
    responses: z
      .array(AdUpdateStatusResponseSchema)
      .meta({ description: 'An array of processed ad listings in bulk.' })
      .exactOptional(),
  })
  .meta({
    description: 'A type that defines the fields for the updated ad status in the bulk response.',
  })

export type BulkAdUpdateStatusResponse = z.infer<typeof BulkAdUpdateStatusResponseSchema>

export const CreateAdRequestSchema = z
  .object({
    adGroupId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for an ad group in a campaign that uses the Cost Per Click (CPC) funding model. <p><i>Required if</i> the campaign\'s funding model is Cost Per Click (CPC).</p><p>Create an ad group using the <a href="/api-docs/sell/marketing/resources/adgroup/methods/createAdGroup">createAdGroup</a> method.</p><p>Specify the campaign to associate the ad group with using the <b>campaign_id</b> path parameter. </p><span class="tablenote"><b>Note:</b> You can call the  <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to retrieve the ad group IDs for a seller.</span>',
      })
      .exactOptional(),
    bidPercentage: z
      .string()
      .meta({
        description:
          "The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.<br><br><i>Required if</i> the campaign's funding model is Cost Per Sale (CPS).  <br><br>The value specified here is also used to calculate the Promoted Listings fee. This percentage value is multiplied by the final sales price to determine the fee. <br><br>The Promoted Listings fee is determined at the time the transaction completes and the seller is assessed the fee only when an item sells through a Promoted Listings ad campaign. <br><br>The <b>bidPercentage</b> is a single precision value that is guided by the following rules: <ul><li>These values are <b>valid</b>:<br>&nbsp;&nbsp;&nbsp;<code>4.1</code>,&nbsp;&nbsp;&nbsp;<code>5.0</code>, &nbsp;&nbsp;&nbsp;<code>5.5</code>, ...</li>  <li>These values are <b>not valid</b>:<br /> &nbsp;&nbsp;&nbsp;<code>0.01</code>, &nbsp;&nbsp;&nbsp;<code>10.75</code>, &nbsp;&nbsp;&nbsp;<code>99.99</code>,<br /> &nbsp;&nbsp;&nbsp;and so on.</li></ul>This is default bid percentage for the campaigns using the Cost Per Sale (CPS) funding model, and this value will be overridden by any ads in the campaign that have their own set bid percentages.<br /><br />If a bid percentage is not provided for an ad, eBay uses the default bid percentage of the associated campaign.<br /><br /><b>Minimum value:</b> 2.0 <br><b>Maximum value:</b> 100.0",
      })
      .exactOptional(),
    listingId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for a listing that is generated when the listing is created.  <p class="tablenote"><b>Note:</b> This field accepts listing IDs, as generated by the Inventory API, and item IDs, as used in the eBay Traditional API set (e.g., the Trading and Finding APIs).</p>',
      })
      .exactOptional(),
  })
  .meta({ description: 'This type defines the fields for the create ad request.' })

export type CreateAdRequest = z.infer<typeof CreateAdRequestSchema>

export const BulkCreateAdRequestSchema = z
  .object({
    requests: z
      .array(CreateAdRequestSchema)
      .meta({
        description:
          'An array of listing IDs and their associated bid percentages, which the request uses to create ads in bulk. This request accepts both listing IDs, as generated by the Inventory API, and an item IDs, as used in the eBay Traditional API set (e.g., the Trading and Finding APIs).  <br><br><b>Maximum: </b> 500 IDs per call',
      })
      .exactOptional(),
  })
  .meta({ description: 'This type defines the fields for the create ads in bulk by listing IDs.' })

export type BulkCreateAdRequest = z.infer<typeof BulkCreateAdRequestSchema>

export const CreateAdsByInventoryReferenceRequestSchema = z
  .object({
    adGroupId: z
      .string()
      .meta({
        description:
          '<span class="tablenote"><b>Note:</b> This field is not currently in use. Ad groups are only applicable to Promoted Listings Advanced (PLA) ad campaigns that use the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the <i>Promoted Listings Playbook</i> for more information.</span>',
      })
      .exactOptional(),
    bidPercentage: z
      .string()
      .meta({
        description:
          "The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.<br /><br /><i>Required if</i> the campaign's funding model is Cost Per Sale (CPS).<br /><br />The value specified here is also used to calculate the Promoted Listings fee. This percentage value is multiplied by the final sales price to determine the fee.<br /><br />The Promoted Listings fee is determined at the time the transaction completes and the seller is assessed the fee only when an item sells through a Promoted Listings ad campaign.<br /><br />The <b>bidPercentage</b> is a single precision value that is guided by the following rules: <ul><li>These values are <b>valid</b>:<br>&nbsp;&nbsp;&nbsp;<code>4.1</code>, &nbsp;&nbsp;&nbsp;<code>5.0</code>,&nbsp;&nbsp;&nbsp;<code>5.5</code>, ...</li>  <li>These values are <b>not valid</b>:<br /> &nbsp;&nbsp;&nbsp;<code>0.01</code>, &nbsp;&nbsp;&nbsp;<code>10.75</code>, &nbsp;&nbsp;&nbsp;<code>99.99</code>,<br /> &nbsp;&nbsp;&nbsp;and so on.</li></ul>This is default bid percentage for the campaigns using the Cost Per Sale (CPS) funding model, and this value will be overridden by any ads in the campaign that have their own set bid percentages.<br /><br />If a bid percentage is not provided for an ad, eBay uses the default bid percentage of the associated campaign.<br /><br /><b>Minimum value:</b> 2.0 <br><b>Maximum value:</b> 100.0",
      })
      .exactOptional(),
    inventoryReferenceId: z
      .string()
      .meta({
        description:
          'An ID that identifies a single-item listing or multiple-variation listing that is managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>. <p>The <i>inventory reference ID</i> is a seller-defined value that can be either an <b>SKU</b> for a single-item listing or an <b>inventoryItemGroupKey</b> for a multiple-value listing.</p>  <p>An <i>inventoryItemGroupKey</i> is a value that the seller defines to indicate a listing that\'s the parent of an inventory item group (a multiple-variation listing, such as a listing for a shirt that\'s available in multiple sizes and colors).</p>  <p>You must always specify both an <b>inventoryReferenceId</b> and an <b>inventoryReferenceType</b> to indicate an item that\'s managed with the Inventory API.</p>',
      })
      .exactOptional(),
    inventoryReferenceType: z
      .string()
      .meta({
        description:
          "Indicates the type of item the <b>inventoryReferenceId</b> references. The item can be either an <code>INVENTORY_ITEM</code> or <code>INVENTORY_ITEM_GROUP</code>. <p>You must always pair an <b>inventoryReferenceId</b> with and <b>inventoryReferenceType</b>.</p> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the fields needed to create ads by inventory reference ID request.',
  })

export type CreateAdsByInventoryReferenceRequest = z.infer<
  typeof CreateAdsByInventoryReferenceRequestSchema
>

export const BulkCreateAdsByInventoryReferenceRequestSchema = z
  .object({
    requests: z
      .array(CreateAdsByInventoryReferenceRequestSchema)
      .meta({
        description:
          'A list of inventory reference ID and inventory reference type pairs, and the bid percentage, which the call uses to create ads in bulk.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the fields used to create ads in bulk by inventory reference IDs.',
  })

export type BulkCreateAdsByInventoryReferenceRequest = z.infer<
  typeof BulkCreateAdsByInventoryReferenceRequestSchema
>

export const CreateAdsByInventoryReferenceResponseSchema = z
  .object({
    adGroupId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for an ad group in a Promoted Listings Advanced (PLA) campaign that uses the Cost Per Click (CPC) funding model.<span class="tablenote"><b>Note:</b> This field will always be returned for campaigns that use the CPC funding model. It will not be returned for campaigns that use the Cost Per Sale (CPS) funding model.</span>',
      })
      .exactOptional(),
    ads: z
      .array(AdReferenceSchema)
      .meta({
        description: 'A list of ad IDs. An ad ID is generated for each successfully created ad.',
      })
      .exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({
        description: 'An array of errors or warnings associated with the create-ads request.',
      })
      .exactOptional(),
    inventoryReferenceId: z
      .string()
      .meta({
        description:
          'An ID that identifies a single-item listing or multiple-variation listing that is managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>. <p>The <i>inventory reference ID</i> is a seller-defined value that can be either an <b>SKU</b> for a single-item listing or an <b>inventoryItemGroupKey</b> for a multiple-value listing.</p>',
      })
      .exactOptional(),
    inventoryReferenceType: z
      .string()
      .meta({
        description:
          "Indicates the type of item the <b>inventoryReferenceId</b> references. The item can be either an <code>INVENTORY_ITEM</code> or <code>INVENTORY_ITEM_GROUP</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    statusCode: z
      .int32()
      .meta({
        description:
          'An HTTP status code that indicates the response-status of the request. Check this code to see if the ads were successfuly created.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the fields returned when you create an ad by inventory reference ID.',
  })

export type CreateAdsByInventoryReferenceResponse = z.infer<
  typeof CreateAdsByInventoryReferenceResponseSchema
>

export const BulkCreateAdsByInventoryReferenceResponseSchema = z
  .object({
    responses: z
      .array(CreateAdsByInventoryReferenceResponseSchema)
      .meta({
        description:
          'This array displays the list of ads that were successfully created. For any ads that were not created successfully, the errors array may provide more detail about why creation of one or more ads failed.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the response fields used by the <b>bulkCreateAdsByInventoryReference</b> method.',
  })

export type BulkCreateAdsByInventoryReferenceResponse = z.infer<
  typeof BulkCreateAdsByInventoryReferenceResponseSchema
>

export const CreateKeywordRequestSchema = z
  .object({
    adGroupId: z
      .string()
      .meta({
        description:
          'This adGroupId is created when an ad group is first created and associated with a campaign. This is the ad group that the corresponding keyword will be added to. This ad group must be a part of the campaign that is specified in the call URI.<br /><br /><span class="tablenote"><b>Note:</b> You can call the  <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to retrieve the ad group IDs for a seller, and <a href="/api-docs/sell/marketing/resources/keywords/methods/getKeywords">getKeywords</a> to retrieve the keyword IDs for a seller\'s keywords.</span>',
      })
      .exactOptional(),
    bid: AmountSchema.meta({
      description:
        'This container is used to set the bid for the keyword. Each time a listing is retrieved in search results using this keyword and clicked on, the seller will be charged this amount. Each click goes toward the daily budget set up for the CPC campaign. If the bid is not provided, then the default bid associated with the ad group is used.<br /><br /><span class="tablenote"><b>Note:</b> You can call the  <a href="/api-docs/sell/marketing/resources/adgroup/methods/suggestBids">suggestBids</a> method to retrieve the suggested bids for keywords.</span>',
    }).exactOptional(),
    keywordText: z
      .string()
      .meta({ description: 'Input the keyword into this field.' })
      .exactOptional(),
    matchType: z
      .string()
      .meta({
        description:
          "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that defines the fields for the <b>CreateKeyword</b> request.' })

export type CreateKeywordRequest = z.infer<typeof CreateKeywordRequestSchema>

export const BulkCreateKeywordRequestSchema = z
  .object({
    requests: z
      .array(CreateKeywordRequestSchema)
      .meta({
        description:
          'This array is used to pass in multiple keywords for one or more ad groups that belong to a campaign that uses the Cost Per Click (CPC) funding model. Up to {max value} keywords can be created with one call.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that contains the fields for the bulk request to create keywords.' })

export type BulkCreateKeywordRequest = z.infer<typeof BulkCreateKeywordRequestSchema>

export const KeywordResponseSchema = z
  .object({
    adGroupId: z
      .string()
      .meta({ description: 'The identifier of the ad group that the keyword was added to.' })
      .exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({
        description:
          'This container will be returned if there is an issue creating the corresponding keyword and/or adding that keyword to the corresponding ad group.',
      })
      .exactOptional(),
    href: z
      .string()
      .meta({
        description:
          'The getKeyword URI for the keyword, which is used to retrieve the keyword. This URI will be returned for each successfully created keyword.',
      })
      .exactOptional(),
    keywordId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for a keyword that is generated for an ad group. This keyword ID will be generated for each successfully created keyword.',
      })
      .exactOptional(),
    keywordText: z.string().meta({ description: 'The text of the keyword.' }).exactOptional(),
    matchType: z
      .string()
      .meta({
        description:
          "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    statusCode: z
      .int32()
      .meta({
        description:
          'An HTTP status code is returned for each keyword to indicate the success or failure of adding that keyword to the ad group.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A type that defines the response fields used by the <b>Keyword</b> method.',
  })

export type KeywordResponse = z.infer<typeof KeywordResponseSchema>

export const BulkCreateKeywordResponseSchema = z
  .object({
    responses: z
      .array(KeywordResponseSchema)
      .meta({ description: 'A list of keywords that have been processed by the request.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A type that contains the response fields for the bulk request to create keywords.',
  })

export type BulkCreateKeywordResponse = z.infer<typeof BulkCreateKeywordResponseSchema>

export const CreateNegativeKeywordRequestSchema = z
  .object({
    adGroupId: z
      .string()
      .meta({
        description:
          'This adGroupId is created when an ad group is first created and associated with a campaign. This is the ad group to which the corresponding negative keyword will be added.<br /><br /><span class="tablenote"><b>Note:</b> You can call the  <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to retrieve the ad group IDs for a seller.</span><br /><br /><i>Required if</i> the negative keyword is being created at the ad group level.',
      })
      .exactOptional(),
    campaignId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for a campaign. This ID is generated when a campaign is created.<br /><br /><i>Required if</i> the negative keyword is being created at the ad group level.',
      })
      .exactOptional(),
    negativeKeywordMatchType: z
      .string()
      .meta({
        description:
          'A field that defines the match type for the negative keyword.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Broad matching of negative keywords is not currently supported.</span><br /><b>Valid Values:</b><ul><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordMatchTypeEnum\'>eBay API documentation</a>',
      })
      .exactOptional(),
    negativeKeywordText: z
      .string()
      .meta({ description: 'The negative keyword text.' })
      .exactOptional(),
  })
  .meta({
    description: 'A type that defines the fields for the <b>CreateNegativeKeyword</b> request.',
  })

export type CreateNegativeKeywordRequest = z.infer<typeof CreateNegativeKeywordRequestSchema>

export const BulkCreateNegativeKeywordRequestSchema = z
  .object({
    requests: z
      .array(CreateNegativeKeywordRequestSchema)
      .meta({
        description:
          'This array is used to pass in multiple negative keywords for one or more ad groups that belong to a campaign that uses the Cost Per Click (CPC) funding model.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A type that contains the fields for the bulk request to create negative keywords.',
  })

export type BulkCreateNegativeKeywordRequest = z.infer<
  typeof BulkCreateNegativeKeywordRequestSchema
>

export const NegativeKeywordResponseSchema = z
  .object({
    adGroupId: z
      .string()
      .meta({
        description:
          'A unique identifier for an ad group that is generated when an ad group is first created and associated with a campaign.',
      })
      .exactOptional(),
    campaignId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for a campaign. This ID is generated when a campaign is created.',
      })
      .exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({
        description:
          'This container will be returned if there is an issue creating the corresponding negative keyword.',
      })
      .exactOptional(),
    href: z
      .string()
      .meta({
        description:
          'The URI for the negative keyword, which is used to retrieve the negative keyword. This URI will be returned for each successfully created negative keyword.',
      })
      .exactOptional(),
    negativeKeywordId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for a negative keyword. This negative keyword ID will be generated for each successfully created negative keyword.',
      })
      .exactOptional(),
    negativeKeywordMatchType: z
      .string()
      .meta({
        description:
          'The match type for the negative keyword.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Broad matching of negative keywords is not currently supported.</span><br /><b>Valid Values:</b><ul><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordMatchTypeEnum\'>eBay API documentation</a>',
      })
      .exactOptional(),
    negativeKeywordText: z
      .string()
      .meta({ description: 'The text for the negative keyword.' })
      .exactOptional(),
    statusCode: z
      .int32()
      .meta({
        description:
          'The status of the request to create a negative keyword. This field indicates whether the process was successful or not.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that defines the negative keyword response.' })

export type NegativeKeywordResponse = z.infer<typeof NegativeKeywordResponseSchema>

export const BulkCreateNegativeKeywordResponseSchema = z
  .object({
    responses: z
      .array(NegativeKeywordResponseSchema)
      .meta({ description: 'A list of negative keywords that have been processed by the request.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A type that contains the response fields for the bulk request to create negative keywords.',
  })

export type BulkCreateNegativeKeywordResponse = z.infer<
  typeof BulkCreateNegativeKeywordResponseSchema
>

export const DeleteAdRequestSchema = z
  .object({
    listingId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for a listing that is generated when the listing is created.  <p class="tablenote"><b>Note:</b> This request accepts both listing IDs, as generated by the Inventory API, and an item IDs, as used in the eBay Traditional API set (e.g., the Trading and Finding APIs).</p>',
      })
      .exactOptional(),
  })
  .meta({ description: 'This type defines the fields used in a delete-ad request.' })

export type DeleteAdRequest = z.infer<typeof DeleteAdRequestSchema>

export const BulkDeleteAdRequestSchema = z
  .object({
    requests: z
      .array(DeleteAdRequestSchema)
      .meta({ description: 'An array of the listing IDs that identify the ads to remove.' })
      .exactOptional(),
  })
  .meta({ description: 'This type defines the fields that the call uses to remove ads in bulk.' })

export type BulkDeleteAdRequest = z.infer<typeof BulkDeleteAdRequestSchema>

export const DeleteAdResponseSchema = z
  .object({
    adId: z
      .string()
      .meta({
        description:
          'The unique identifier of the ad that was deleted, or the ad that the seller attempted to delete.',
      })
      .exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'An array of the errors or warnings associated with the request.' })
      .exactOptional(),
    listingId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for a listing that is generated when the listing is created.',
      })
      .exactOptional(),
    statusCode: z
      .int32()
      .meta({
        description:
          'An HTTP status code that indicates the response-status of the request. Check this code to see if the ad was successfully deleted.<span class="tablenote"><b>Note:</b>A status code is returned for each ad that the seller deletes, or attempts to delete.</span>',
      })
      .exactOptional(),
  })
  .meta({ description: 'This type defines the fields returned in a delete-ad response.' })

export type DeleteAdResponse = z.infer<typeof DeleteAdResponseSchema>

export const BulkDeleteAdResponseSchema = z
  .object({
    responses: z
      .array(DeleteAdResponseSchema)
      .meta({
        description:
          'An array of the ads that were deleted by the <b>bulkDeleteAdsByListingId</b> request, including information associated with each individual delete request.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines a container that lists the ads that <b>bulkDeleteAdsByListingId</b> deleted.',
  })

export type BulkDeleteAdResponse = z.infer<typeof BulkDeleteAdResponseSchema>

export const DeleteAdsByInventoryReferenceRequestSchema = z
  .object({
    inventoryReferenceId: z
      .string()
      .meta({
        description:
          'The inventory reference ID is a seller-defined SKU value for a single-item listing, or a seller-defined identifier for an inventory item group. Both of these values are defined when using the Inventory API, and an inventory item group is used to create a multiple-variation listing.',
      })
      .exactOptional(),
    inventoryReferenceType: z
      .string()
      .meta({
        description:
          "The enumeration value passed into this field indicates the type of value used for the corresponding <b>inventoryReferenceId</b> value. The enumeration value used here will either be <code>INVENTORY_ITEM</code> (to delete the ad for a single SKU listing) or <code>INVENTORY_ITEM_GROUP</code> (to delete the ad for a multiple-variation listing). For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the fields needed to delete an ad by its inventory reference ID.  You must always supply both <b>inventory_reference_id</b> and <b>inventory_reference_type</b>.',
  })

export type DeleteAdsByInventoryReferenceRequest = z.infer<
  typeof DeleteAdsByInventoryReferenceRequestSchema
>

export const BulkDeleteAdsByInventoryReferenceRequestSchema = z
  .object({
    requests: z
      .array(DeleteAdsByInventoryReferenceRequestSchema)
      .meta({
        description:
          'A list of inventory referenceID and inventory reference type pairs that specify the set of ads to remove in bulk.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the request fields that <b>bulkDeleteAdsByInventoryReference</b> uses to delete ads in bulk.',
  })

export type BulkDeleteAdsByInventoryReferenceRequest = z.infer<
  typeof BulkDeleteAdsByInventoryReferenceRequestSchema
>

export const DeleteAdsByInventoryReferenceResponseSchema = z
  .object({
    adIds: z
      .array(z.string())
      .meta({
        description:
          'The unique identifier of the ad that was deleted, or the ad that the seller attempted to delete.<span class="tablenote"><b>Note:</b>Although the field name is plural and it is an array, only one ad ID will be returned here since there can be only one ad per listing.</span>',
      })
      .exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'The container for the errors associated with the request.' })
      .exactOptional(),
    inventoryReferenceId: z
      .string()
      .meta({
        description:
          'The inventory reference ID is a seller-defined SKU value for a single-item listing, or a seller-defined identifier for an inventory item group. Both of these values are defined when using the Inventory API, and an inventory item group is used to create a multiple-variation listing.',
      })
      .exactOptional(),
    inventoryReferenceType: z
      .string()
      .meta({
        description:
          "The enumeration value returned here indicates if the ad was for a single-variation listing or a multiple-variation listing. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    statusCode: z
      .int32()
      .meta({
        description:
          'An HTTP status code indicating if the corresponding ad was successfully deleted or not. <code>200 Successful</code> should be returned for successfully deleted ads. <span class="tablenote"><b>Note:</b>A status code is returned for each ad that the seller deletes, or attempts to delete.</span>',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the fields returned by request to delete a set of ads by inventory reference ID.',
  })

export type DeleteAdsByInventoryReferenceResponse = z.infer<
  typeof DeleteAdsByInventoryReferenceResponseSchema
>

export const BulkDeleteAdsByInventoryReferenceResponseSchema = z
  .object({
    responses: z
      .array(DeleteAdsByInventoryReferenceResponseSchema)
      .meta({
        description:
          'An array of the ads that were deleted by the <b>bulkDeleteAdsByInventoryReference</b> request, including information associated with each individual delete request.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines a container that lists the ads that <b>bulkDeleteAdsByInventoryReference</b> deleted.',
  })

export type BulkDeleteAdsByInventoryReferenceResponse = z.infer<
  typeof BulkDeleteAdsByInventoryReferenceResponseSchema
>

export const UpdateAdStatusByListingIdRequestSchema = z
  .object({
    adGroupId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for an ad group in a campaign that uses the Cost Per Click (CPC) funding model.<br /><br /><span class="tablenote"><b>Note:</b> You can call the  <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to retrieve the ad group IDs for a seller.</span>',
      })
      .exactOptional(),
    adStatus: z
      .string()
      .meta({
        description:
          "An enumeration value representing the current status of the ad.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdStatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    listingId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for a listing that is generated when the listing is created.<br /><br /><span class="tablenote"><b>Note:</b> This field accepts both listing IDs (as generated by the Inventory API), and item IDs (as used in the eBay Traditional API set, such as the Trading and Finding APIs).</span>',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A type that contains the fields for the <b>UpdateAdStatusByListingId</b> request.',
  })

export type UpdateAdStatusByListingIdRequest = z.infer<
  typeof UpdateAdStatusByListingIdRequestSchema
>

export const BulkUpdateAdStatusByListingIdRequestSchema = z
  .object({
    requests: z
      .array(UpdateAdStatusByListingIdRequestSchema)
      .meta({ description: 'An array of listing IDs and bid percentages.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A type that defines the fields for the <b>BulkUpdateAdStatusByListingId</b> request.',
  })

export type BulkUpdateAdStatusByListingIdRequest = z.infer<
  typeof BulkUpdateAdStatusByListingIdRequestSchema
>

export const UpdateAdStatusRequestSchema = z
  .object({
    adId: z
      .string()
      .meta({ description: 'A unique eBay-assigned ID that is generated when the ad is created.' })
      .exactOptional(),
    adStatus: z
      .string()
      .meta({
        description:
          "An enumeration value representing the current status of the ad.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdStatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that contains the fields for the <b>UpdateAdStatus</b> request.' })

export type UpdateAdStatusRequest = z.infer<typeof UpdateAdStatusRequestSchema>

export const BulkUpdateAdStatusRequestSchema = z
  .object({
    requests: z
      .array(UpdateAdStatusRequestSchema)
      .meta({ description: 'An array of listing IDs and bid percentages.' })
      .exactOptional(),
  })
  .meta({
    description: 'A type that defines the fields for the <b>BulkUpdateAdStatus</b> request.',
  })

export type BulkUpdateAdStatusRequest = z.infer<typeof BulkUpdateAdStatusRequestSchema>

export const UpdateAdsByInventoryReferenceResponseSchema = z
  .object({
    ads: z
      .array(AdReferenceSchema)
      .meta({ description: 'A list of ad IDs and links to retrieve them.' })
      .exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({
        description:
          'A container for all of the errors associated with the specified inventory reference ID.',
      })
      .exactOptional(),
    inventoryReferenceId: z
      .string()
      .meta({
        description:
          'The reference ID associated with the ad. The reference ID could be a SKU number or Inventory Item Group, depending on value of <code>inventoryReferenceType</code>.',
      })
      .exactOptional(),
    inventoryReferenceType: z
      .string()
      .meta({
        description:
          "The inventory reference type associated with the ad. The inventory reference type could be a SKU number or Inventory Item Group. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    statusCode: z
      .int32()
      .meta({
        description:
          'An HTTP status code that indicates whether or not the CPS ad was successfully updated.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A type that contains the response fields used by the <b>UpdateAdsByInventoryReference</b> method.',
  })

export type UpdateAdsByInventoryReferenceResponse = z.infer<
  typeof UpdateAdsByInventoryReferenceResponseSchema
>

export const BulkUpdateAdsByInventoryReferenceResponseSchema = z
  .object({
    responses: z
      .array(UpdateAdsByInventoryReferenceResponseSchema)
      .meta({ description: 'A list of inventory references that were processed from the request.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A type that defines the fields for the <b>BulkUpdateAdStatusByInventoryReference</b> response.',
  })

export type BulkUpdateAdsByInventoryReferenceResponse = z.infer<
  typeof BulkUpdateAdsByInventoryReferenceResponseSchema
>

export const UpdateKeywordByKeywordIdRequestSchema = z
  .object({
    bid: AmountSchema.meta({
      description:
        'This container is used to set or change the bid percentage for the keyword. Each time a listing is retrieved in search results using this keyword and clicked on, the seller will be charged this amount. Each click goes toward the daily budget set up for the Cost Per Click (CPC) campaign.',
    }).exactOptional(),
    keywordId: z
      .string()
      .meta({
        description:
          'This field is used to identify the keyword to be updated. The <a href="/api-docs/sell/marketing/resources/keyword/methods/getKeyword">getKeyword</a> method can be used to retrieve keywordId values.',
      })
      .exactOptional(),
    keywordStatus: z
      .string()
      .meta({
        description:
          "Include this field if you wish to change the status of the keyword. The status value specified here must be different than the keyword's current status. To confirm the current status of a keyword, you can use the <a href=\"/api-docs/sell/marketing/resources/keyword/methods/getKeyword\">getKeyword</a> method.</p><p>If the status of the ad is currently <code>ACTIVE</code>, you can change status to <code>PAUSED</code> or <code>ARCHIVED</code>. If ad group is currently in <code>PAUSED</code> status, you can change the status back to <code>ACTIVE</code>. Ads that are currently in <code>ARCHIVED</code> status cannot be made <code>ACTIVE</code> again. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:KeywordStatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({
    description: 'A type that contains the fields for the <b>UpdateKeywordByKeywordId</b> request.',
  })

export type UpdateKeywordByKeywordIdRequest = z.infer<typeof UpdateKeywordByKeywordIdRequestSchema>

export const BulkUpdateKeywordRequestSchema = z
  .object({
    requests: z
      .array(UpdateKeywordByKeywordIdRequestSchema)
      .meta({
        description:
          'Use this array to update the bid values and/or statuses of one or more existing keywords.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that defines the fields for the <b>BulkUpdateKeyword</b> request.' })

export type BulkUpdateKeywordRequest = z.infer<typeof BulkUpdateKeywordRequestSchema>

export const UpdateKeywordResponseSchema = z
  .object({
    errors: z
      .array(ErrorSchema)
      .meta({
        description:
          'This container will be returned if there are one or more issues associated with modifying the corresponding keyword.',
      })
      .exactOptional(),
    keywordId: z
      .string()
      .meta({
        description:
          'This field identifies the keyword that the seller updated, or attempted to update.',
      })
      .exactOptional(),
    statusCode: z
      .int32()
      .meta({
        description:
          'An HTTP status code is returned for each keyword to indicate the success or failure of updating that keyword.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that contains the fields for the <b>UpdateKeyword</b> response.' })

export type UpdateKeywordResponse = z.infer<typeof UpdateKeywordResponseSchema>

export const BulkUpdateKeywordResponseSchema = z
  .object({
    responses: z
      .array(UpdateKeywordResponseSchema)
      .meta({ description: 'A list of keywords that have been processed from the bulk request.' })
      .exactOptional(),
  })
  .meta({
    description: 'A type that defines the fields for the <b>BulkUpdateKeyword</b> response.',
  })

export type BulkUpdateKeywordResponse = z.infer<typeof BulkUpdateKeywordResponseSchema>

export const UpdateNegativeKeywordIdRequestSchema = z
  .object({
    negativeKeywordId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for a negative keyword. This keyword ID will be generated for each successfully created negative keyword.',
      })
      .exactOptional(),
    negativeKeywordStatus: z
      .string()
      .meta({
        description:
          "A field that defines the status of the negative keyword. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordStatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that defines the fields used to update a negative keyword.' })

export type UpdateNegativeKeywordIdRequest = z.infer<typeof UpdateNegativeKeywordIdRequestSchema>

export const BulkUpdateNegativeKeywordRequestSchema = z
  .object({
    requests: z
      .array(UpdateNegativeKeywordIdRequestSchema)
      .meta({
        description: 'An array to update the statuses of one or more existing negative keywords.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A type that defines the fields for the <b>BulkUpdateNegativeKeyword</b> request.',
  })

export type BulkUpdateNegativeKeywordRequest = z.infer<
  typeof BulkUpdateNegativeKeywordRequestSchema
>

export const UpdateNegativeKeywordResponseSchema = z
  .object({
    errors: z
      .array(ErrorSchema)
      .meta({
        description:
          'A container that will be returned if there are one or more issues associated with modifying the corresponding negative keyword.',
      })
      .exactOptional(),
    negativeKeywordId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for a negative keyword. This keyword ID will be generated for each successfully created negative keyword.',
      })
      .exactOptional(),
    statusCode: z
      .int32()
      .meta({
        description:
          'An HTTP status code that indicates the success or failure of updating that negative keyword.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A type that contains the fields for the <b>UpdateNegativeKeyword</b> response.',
  })

export type UpdateNegativeKeywordResponse = z.infer<typeof UpdateNegativeKeywordResponseSchema>

export const BulkUpdateNegativeKeywordResponseSchema = z
  .object({
    responses: z
      .array(UpdateNegativeKeywordResponseSchema)
      .meta({
        description: 'A list of negative keywords that have been processed from the bulk request.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A type that defines the fields for the <b>BulkUpdateNegativeKeyword</b> response.',
  })

export type BulkUpdateNegativeKeywordResponse = z.infer<
  typeof BulkUpdateNegativeKeywordResponseSchema
>

export const CampaignBudgetSchema = z
  .object({
    daily: BudgetSchema.meta({
      description:
        "The daily budget limit for the Cost Per Click (CPC) Promoted Listings campaign.<br /><br /><i>Required if</i> the campaign's funding model is CPC.<br /><br />This will be a dollar value. All clicks using the keywords defined for the campaign will go towards expending the daily budget. Once the daily budget is exceeded for the campaign, all Promoted Listings under the campaign will be turned off until the next day.<br /><br /><b>Valid Values</b>:<ul><li><code>50.00</code></li><li><code>100.00</code></li></ul>",
    }).exactOptional(),
  })
  .meta({
    description:
      'A type that defines the budget details for a Cost Per Click (CPC) Promoted Listings campaign.',
  })

export type CampaignBudget = z.infer<typeof CampaignBudgetSchema>

export const SelectionRuleSchema = z
  .object({
    brands: z
      .array(z.string())
      .meta({
        description:
          'An array of product brands. For more details, see <a href="/api-docs/sell/static/marketing/using-the-selectionrules-container.html ">Using the selectionRules container</a>.',
      })
      .exactOptional(),
    categoryIds: z
      .array(z.string())
      .meta({
        description:
          'This field contains an array of the associated category ID(s).<br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Promotio ">Item promotions</a>, a single-item array containing the category ID associated with the promotion. Required when used in an Item promotion and either specifying a <b>selectionRules</b> container or when <b>inventoryCriterionType</b> is set to <code>INVENTORY_BY_RULE</code>.<br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Campaign ">Promoted Listing campaigns</a>, an array of category ID(s) associated with the campaign. <br><br>For information on how to get category IDs, see <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#eBay ">eBay Marketplace category IDs</a> and <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Seller ">Seller store category IDs</a>',
      })
      .exactOptional(),
    categoryScope: z
      .string()
      .meta({
        description:
          'This enumerated value indicates if the category ID for the item is an identifier for eBay categories or for a seller\'s eBay store categories. <br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Campaign ">Promoted Listing campaigns</a>, this field includes the type of the category ID for the item(s) to be included in the campaign.<br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Promotio ">Item promotions</a>, this field identifies the scope for the corresponding array as eBay categories or for a seller\'s eBay store categories. Required when used in an Item promotion and <b>inventoryCriterionType</b> is set to <code>INVENTORY_BY_RULE</code>.  For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/pls:CategoryScopeEnum\'>eBay API documentation</a>',
      })
      .exactOptional(),
    listingConditionIds: z
      .array(z.string())
      .meta({
        description:
          'A comma-separated list of unique identifiers for the conditions of listings to be included<br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Campaign ">Promoted Listing campaigns</a>, refer to <a href= "/api-docs/sell/static/marketing/pl-campaign-flow-pls.html#add-by-rule ">Add items to the PLS campaign</a>. Up to four IDs can be specified.<br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Promotio ">Item promotions</a>, refer to <a href= "/api-docs/sell/static/metadata/condition-id-values.html ">Item condition ID and name values</a>.',
      })
      .exactOptional(),
    maxPrice: AmountSchema.meta({
      description:
        'This container sets the maximum price threshold. For more details, see <a href= "/api-docs/sell/marketing/resources/using-the-selectionrules-container.html ">Using the selectionRules container</a>.',
    }).exactOptional(),
    minPrice: AmountSchema.meta({
      description:
        'This container sets the minimum price threshold. For more details, see <a href= "/api-docs/sell/marketing/resources/using-the-selectionrules-container.html ">Using the selectionRules container</a>.',
    }).exactOptional(),
  })
  .meta({
    description:
      'This type defines all rules/inclusion filters used to add listings to campaigns or promotions. Use of the specific fields is different for campaigns or promotions. See <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html ">Using the selectionRules container</a>.',
  })

export type SelectionRule = z.infer<typeof SelectionRuleSchema>

export const CampaignCriterionSchema = z
  .object({
    autoSelectFutureInventory: z
      .boolean()
      .meta({
        description:
          "A field used to indicate whether listings shall be automatically added to, or removed from, a Promoted Listings campaign based on the rules that have been configured for the campaign.<br /><br />If set to <code>true</code>, eBay adds all listings matching the campaign criterion to the campaign, including any new listings created from the items in a seller's inventory.<br /><br /><b>Default:</b> <code>false</code>",
      })
      .exactOptional(),
    criterionType: z
      .string()
      .meta({
        description:
          "This enum defines the criterion (selection rule) types. Currently, the only criterion type supported is <code>INVENTORY_PARTITION</code>, and you must specify this value if you manage your items with the Inventory API and you want to include items based on their inventory reference IDs.  <br><br>Do not include this field if you manage your listings with Trading API/legacy model. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:CriterionTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    selectionRules: z
      .array(SelectionRuleSchema)
      .meta({
        description:
          'This container shows all of the rules/inclusion filters used to add listings to the campaign. For information on using the contained fields, see <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Campaign ">Promoted Listing campaigns</a>.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the fields for specifying the criterion (selection rule) settings of an ad campaign. If you populate the campaignCriterion object in your <b>createCampaign</b> request, ads for the campaign are created by rule for the listings that meet the criteria you specify, and these ads are associated with the newly created campaign.',
  })

export type CampaignCriterion = z.infer<typeof CampaignCriterionSchema>

export const DynamicAdRatePreferenceSchema = z
  .object({
    adRateAdjustmentPercent: z
      .string()
      .meta({
        description:
          'The percentage above or below (-) the eBay suggested ad rate that a seller is willing to pay.<br /><br />This specifies the maximum and minimum values to which an ad rate can be dynamically adjusted.',
      })
      .exactOptional(),
    adRateCapPercent: z
      .string()
      .meta({
        description:
          'The maximum value (specified as a percentage) to which the eBay suggested ad rate can be adjusted. The adjusted ad rate will never exceed this percentage.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A type that defines the ad rate details for a Promoted Listings Standard (PLS) ad campaign.',
  })

export type DynamicAdRatePreference = z.infer<typeof DynamicAdRatePreferenceSchema>

export const FundingStrategySchema = z
  .object({
    adRateStrategy: z
      .string()
      .meta({
        description:
          "The ad rate strategy that shall be applied to the campaign. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdRateStrategyEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    bidPercentage: z
      .string()
      .meta({
        description:
          'The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.  <br><br>The value specified here is also used to calculate the Promoted Listings fee. This percentage value is multiplied by the final sales price to determine the fee. <br><br>The Promoted Listings fee is determined at the time the transaction completes and the seller is assessed the fee only when an item sells through a Promoted Listings ad campaign. <br><br>The <b>bidPercentage</b> is a single precision value that is guided by the following rules: <ul><li>These values are <b>valid</b>:<br>&nbsp;&nbsp;&nbsp;<code>4.1</code>, &nbsp;&nbsp;&nbsp;<code>5.0</code>, &nbsp;&nbsp;&nbsp;<code>5.5</code>, ...</li>  <li>These values are <b>not valid</b>:<br /> &nbsp;&nbsp;&nbsp;<code>0.01</code>, &nbsp;&nbsp;&nbsp;<code>10.75</code>, &nbsp;&nbsp;&nbsp;<code>99.99</code>,<br /> &nbsp;&nbsp;&nbsp;and so on.</li></ul>This is the default bid percentage for the campaigns using the Cost Per Sale (CPS) funding model, and this value will be overridden by any ads in the campaign that have their own set bid percentages.<br /><br />If a bid percentage is not provided for an ad, eBay uses the default bid percentage of the associated campaign.<br /><br /><span class="tablenote"><b>Note:</b>This field is only relevant for campaigns that use the CPS funding model and a fixed ad rate. It is not used for campaigns that use the Cost Per Click (CPC) funding model and should not be provided when the selected adRateStrategy for the campaign is dynamic.</span><br /><b>Minimum value:</b> 2.0 <br><b>Maximum value:</b> 100.0',
      })
      .exactOptional(),
    dynamicAdRatePreferences: z
      .array(DynamicAdRatePreferenceSchema)
      .meta({
        description:
          'A field that indicates whether a single, user-defined bid percentage (also known as the <i>ad rate</i>) should be used, or whether eBay should automatically adjust listings to maintain the daily suggested bid percentage.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Dynamic adjustment is only applicable when the <b>adRateStrategy</b> is set to <code>DYNAMIC</code>.</span><br /><b>Default:</b> <code>FIXED</code>',
      })
      .exactOptional(),
    fundingModel: z
      .string()
      .meta({
        description:
          "Indicates the model that eBay uses to calculate the Promoted Listings fee. <p>For a description of the funding model types, refer to <b>FundingModelTypeEnum</b>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:FundingModelEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines how the Promoted Listings fee is calculated for a Promoted Listings ad campaign.',
  })

export type FundingStrategy = z.infer<typeof FundingStrategySchema>

export const CampaignSchema = z
  .object({
    alerts: z
      .array(AlertSchema)
      .meta({ description: 'This array contains alert messages for the campaign.' })
      .exactOptional(),
    budget: CampaignBudgetSchema.meta({
      description:
        'The allocated budget for the Cost Per Click (CPC) Promoted Listings campaign.<span class="tablenote"><b>Note:</b> This field will only be returned for campaigns using the CPC funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span>',
    }).exactOptional(),
    campaignCriterion: CampaignCriterionSchema.meta({
      description:
        'The selection rules (criterion) used to select the listings for a campaign. If you populate the <b>campaignCriterion</b> object in your <b>createCampaign</b> request, ads for the campaign are created by rule for the listings that meet the criteria you specify, and these ads are associated with the campaign.<span class="tablenote"><b>Note:</b> This container is only returned for rules-based campaigns using the Cost Per Sale (CPS) funding model.</span>',
    }).exactOptional(),
    campaignId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for a campaign. This ID is generated when a campaign is created.',
      })
      .exactOptional(),
    campaignName: z
      .string()
      .meta({
        description:
          'A seller-defined name for the campaign. This value must be unique for the seller. <p>You can use any alphanumeric characters in the name, except the less than (&lt;) or greater than (&gt;) characters.</p><b>Max length: </b>80 characters',
      })
      .exactOptional(),
    campaignStatus: z
      .string()
      .meta({
        description:
          "Indicates the status of the campaign, such as <code>RUNNING</code>, <code>PAUSED</code>, and <code>ENDED</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:CampaignStatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    endDate: z
      .string()
      .meta({
        description:
          'The date and time the campaign ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). If this field is omitted, the campaign will have no defined end date, and will not end until the seller makes a decision to end the campaign with an <a href="/api-docs/sell/marketing/resources/campaign/methods/endCampaign">endCampaign</a> call, or if they update the campaign at a later time with an end date.',
      })
      .exactOptional(),
    fundingStrategy: FundingStrategySchema.meta({
      description:
        'This container shows the funding model used for the campaign, and the default bid percentage for a campaign that uses the Cost Per Sale (CPS) funding model. <p>Currently, the supported funding models are <code>COST_PER_SALE</code> and <code>COST_PER_CLICK</code>.',
    }).exactOptional(),
    marketplaceId: z
      .string()
      .meta({
        description:
          "The ID of the eBay marketplace where the campaign is hosted. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    startDate: z
      .string()
      .meta({
        description:
          'The date and time the campaign starts, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.  <p>On the date specified, the service derives the keywords for each listing in the campaign, creates an ad for each listing, and associates each new ad with the campaign. The campaign starts after this process is completed. The amount of time it takes the service to start the campaign depends on the number of listings in the campaign. Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaign">getCampaign</a> to check the status of the campaign.</p>',
      })
      .exactOptional(),
  })
  .meta({ description: 'This type defines the fields that describe an ad campaign.' })

export type Campaign = z.infer<typeof CampaignSchema>

export const CampaignBudgetRequestSchema = z
  .object({
    daily: BudgetRequestSchema.meta({
      description: 'The daily budget limit for a CPC Promoted Listings campaign.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A container for the details of a Promoted Listings campaign that uses the Cost Per Click (CPC) funding model.',
  })

export type CampaignBudgetRequest = z.infer<typeof CampaignBudgetRequestSchema>

export const CampaignPagedCollectionResponseSchema = z
  .object({
    campaigns: z
      .array(CampaignSchema)
      .meta({
        description:
          "This array contains all of the seller's campaign that match the request criteria.",
      })
      .exactOptional(),
    href: z
      .string()
      .meta({ description: 'The URI of the current page of results from the result set.' })
      .exactOptional(),
    limit: z
      .int32()
      .meta({
        description:
          'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description:
          'The call URI that can be used to retrieve the next page in the result set. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048',
      })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
      })
      .exactOptional(),
    prev: z
      .string()
      .meta({
        description:
          'The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results. <br><br><b>Max length</b>: 2048',
      })
      .exactOptional(),
    total: z
      .int32()
      .meta({
        description:
          'The total number of campaigns retrieved in the result set.  <br><br>If no campaigns are found, this field is returned with a value of <code>0</code>.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the fields that paginate the campaigns returned by the request. The entire <i>result set</i> consists of 0 or more sequenced <i>response pages</i>, where each page consists of 0 or more items from the complete result set.',
  })

export type CampaignPagedCollectionResponse = z.infer<typeof CampaignPagedCollectionResponseSchema>

export const CampaignsSchema = z
  .object({
    campaigns: z
      .array(CampaignSchema)
      .meta({
        description:
          'This is an array of one or campaigns that match the listing or inventory item group specified in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'This type contains a list of campaigns.' })

export type Campaigns = z.infer<typeof CampaignsSchema>

export const CloneCampaignRequestSchema = z
  .object({
    campaignName: z
      .string()
      .meta({
        description:
          'A seller-defined name for the newly-cloned campaign. This value must be unique for the seller. <p>You can use any alphanumeric characters in the name, except the less than (&lt;) or greater than (&gt;) characters.</p><b>Max length: </b>80 characters',
      })
      .exactOptional(),
    endDate: z
      .string()
      .meta({
        description:
          'The date and time the campaign ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). If this field is omitted, the campaign will have no defined end date, and will not end until the seller makes a decision to end the campaign with an <a href="/api-docs/sell/marketing/resources/campaign/methods/endCampaign">endCampaign</a> call, or if they update the campaign at a later time with an end date.',
      })
      .exactOptional(),
    fundingStrategy: FundingStrategySchema.meta({
      description:
        'This container is used to set the funding model and default bid percentage for the campaign to be cloned.',
    }).exactOptional(),
    startDate: z
      .string()
      .meta({
        description:
          'The date and time the cloned campaign starts, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.  <p>On the date specified, the service derives the keywords for each listing in the campaign, creates an ad for each listing, and associates each new ad with the campaign. The campaign starts after this process is completed. The amount of time it takes the service to start the campaign depends on the number of listings in the campaign. Call <b>getCampaign</b> to check the status of the campaign.</p>',
      })
      .exactOptional(),
  })
  .meta({ description: 'This type defines the fields needed for a clone-campaign request.' })

export type CloneCampaignRequest = z.infer<typeof CloneCampaignRequestSchema>

export const CouponConfigurationSchema = z
  .object({
    couponCode: z
      .string()
      .meta({
        description:
          'A unique code that buyers can use during checkout to receive a discount. The code must be unique across eBay. <br><br>The code must be from 8-15 alphanumeric characters and can contain no more than two dashes ( - ).<br><br>This is required when the promotion type is CODED_COUPON.',
      })
      .exactOptional(),
    couponType: z
      .string()
      .meta({
        description:
          "This indicates the type of Coded Coupon promotion, and is required when the promotion type is <b>CODED_COUPON</b>.<br><br>Supported types:<ul><li><b>PRIVATE_SINGLE_SELLER_COUPON:</b> Anyone can use and share the coupon code, but it isn't posted on eBay.</li><li><b>PUBLIC_SINGLE_SELLER_COUPON:</b> Anyone can find the coupon code on eBay and use it.</li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:CouponTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    maxCouponRedemptionPerUser: z
      .int32()
      .meta({
        description:
          'This sets the limit on the number of times a buyer can use this coupon. The range of values is 1-10. If no value is provided, a buyer can use the coupon an unlimited number of times.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This container defines a coded coupon promotion. It is required if the promotion type is CODED_COUPON.',
  })

export type CouponConfiguration = z.infer<typeof CouponConfigurationSchema>

export const CreateAdGroupRequestSchema = z
  .object({
    defaultBid: AmountSchema.meta({
      description:
        'A bid amount that applies to all of the keywords in an ad group that do not have individual bids.',
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'The seller-defined name of the ad group.' })
      .exactOptional(),
  })
  .meta({ description: 'A type that defines the fields for the <b>CreateAdGroup</b> request.' })

export type CreateAdGroupRequest = z.infer<typeof CreateAdGroupRequestSchema>

export const CreateCampaignRequestSchema = z
  .object({
    budget: CampaignBudgetRequestSchema.meta({
      description:
        'The allocated daily budget for the Cost Per Click (CPC) Promoted Listings campaign.<br /><br /><i>Required if</i> the campaign funding model is CPC.',
    }).exactOptional(),
    campaignCriterion: CampaignCriterionSchema.meta({
      description:
        'This container is used if the seller wishes to create one or more rules for a rules-based campaign. If you populate the <b>campaignCriterion</b> object in your <b>createCampaign</b> request, ads for the campaign are created by rule for the listings that meet the criteria you specify, and these ads are associated with the campaign to be created.',
    }).exactOptional(),
    campaignName: z
      .string()
      .meta({
        description:
          'A seller-defined name for the campaign. This value must be unique for the seller. <p>You can use any alphanumeric characters in the name, except the less than (&lt;) or greater than (&gt;) characters.</p><b>Max length: </b>80 characters',
      })
      .exactOptional(),
    endDate: z
      .string()
      .meta({
        description:
          'The date and time the campaign ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). If this field is omitted, the campaign will have no defined end date, and will not end until the seller makes a decision to end the campaign with an <a href="/api-docs/sell/marketing/resources/campaign/methods/endCampaign">endCampaign</a> call, or if they update the campaign at a later time with an end date.',
      })
      .exactOptional(),
    fundingStrategy: FundingStrategySchema.meta({
      description:
        'This container is used to set the funding model and default bid percentage for a Cost Per Sale (CPS) campaign.',
    }).exactOptional(),
    marketplaceId: z
      .string()
      .meta({
        description:
          "The ID of the eBay marketplace where the campaign is hosted. See the <b>MarketplaceIdEnum</b> type to get the appropriate enumeration value for the listing marketplace. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    startDate: z
      .string()
      .meta({
        description:
          'The date and time the campaign starts, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.  <p>On the date specified, the service derives the keywords for each listing in the campaign, creates an ad for each listing, and associates each new ad with the campaign. The campaign starts after this process is completed. The amount of time it takes the service to start the campaign depends on the number of listings in the campaign. Call <b>getCampaign</b> to check the status of the campaign.</p>',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the fields needed to create a campaign. To create a campaign, you need to specify a name, start and end dates, funding, marketplace, and optionally the criterion (selection rules).',
  })

export type CreateCampaignRequest = z.infer<typeof CreateCampaignRequestSchema>

export const DimensionSchema = z
  .object({
    annotationKeys: z
      .array(z.string())
      .meta({ description: 'A list of annotations associated with the dimension of the report.' })
      .exactOptional(),
    dimensionKey: z
      .string()
      .meta({
        description:
          'The name of the dimension on which the report is based. <p>A dimension is an attribute to which the report data applies.</p>',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the annotation and dimension key used by the report. For information on how to set these values, see <a href="/api-docs/sell/static/marketing/pl-reports.html">Promoted Listings reporting</a>.',
  })

export type Dimension = z.infer<typeof DimensionSchema>

export const InventoryReferenceSchema = z
  .object({
    inventoryReferenceId: z
      .string()
      .meta({
        description:
          "The seller's inventory reference ID for an item that is managed with the Inventory API.  <br><br>An inventory reference is either the ID of a single listing or the ID of the parent of an item group listing (a multi-variation listing, such as a shirt that is available in multiple sizes and colors).  <br><br><i>Required if </i> if you supply an <b>inventoryReferenceType</b>.",
      })
      .exactOptional(),
    inventoryReferenceType: z
      .string()
      .meta({
        description:
          "Indicates the type of item indicated by the <b>inventoryReferenceId</b>.  <br><br>This value can be set to either <code>INVENTORY_ITEM</code> or <code>INVENTORY_ITEM_GROUP</code> (if the ID points to a multi-variation listing). <br><br><i>Required if </i> if you supply an <b>inventoryReferenceId</b>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This complex type is used to identify an item that is managed by the Inventory API. The type defines the fields contained in an inventory reference ID.',
  })

export type InventoryReference = z.infer<typeof InventoryReferenceSchema>

export const CreateReportTaskSchema = z
  .object({
    additionalRecords: z
      .array(
        z
          .string()
          .meta({
            description:
              " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:AdditionalRecordEnum'>eBay API documentation</a>",
          }),
      )
      .meta({
        description:
          'A list of additional records that shall be included in the report, such as non-performing data.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Additional records are only applicable to Promoted Listings Advanced (PLA) campaigns that use the Cost Per Click (CPC) funding model.</span><br /><b>Valid Value:</b> <code>NON_PERFORMING_DATA</code>',
      })
      .exactOptional(),
    campaignIds: z
      .array(z.string())
      .meta({
        description:
          'A list of campaign IDs to be included in the report task. Call <b>getCampaigns</b> to get a list of the current campaign IDs for a seller.<br /><br />For Promoted Listings Standard (PLS) sellers, this field is required if the <b>reportType</b> is set to <code>CAMPAIGN_PERFORMANCE_REPORT</code> or <code>CAMPAIGN_PERFORMANCE_SUMMARY_REPORT</code>.<br /><br />For Promoted Listings Advanced (PLA) sellers, leave this request field blank to retrieve the details for all campaigns associated with your account, or specify the campaign IDs for which you would like to retrieve the campaign-specific details.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> There is a maximum data limit that cannot be exceeded when generating reports. If this threshold is exceeded, the report will fail. Refer to <a href="/api-docs/sell/static/marketing/pl-reports.html#creation">Promoted Listings reporting</a> in the Selling Integration Guide for details.</span><br /><br /><b>Maximum:</b><ul><li>25 IDs for PLS</li><li>1,000 IDs for PLA</li></ul>',
      })
      .exactOptional(),
    dateFrom: z
      .string()
      .meta({
        description:
          'The date defining the start of the timespan covered by the report.<br /><br />Format the timestamp as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> string, which is based on the 24-hour Coordinated Universal Time (UTC) clock with local offset.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> The date specified cannot be a future date.</span><br /><br /><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code><br /><br /><b>Example:</b> <code>2021-03-15T13:00:00-07:00</code>',
      })
      .exactOptional(),
    dateTo: z
      .string()
      .meta({
        description:
          'The date defining the end of the timespan covered by the report.<br /><br />As with the <b>dateFrom</b> field, format the timestamp as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> string.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> The date specified cannot be a future date. Additionally, the time specified must be a later time than that specified in the <b>dateFrom</b> field.</span><br /><br /><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code><br /><br /><b>Example:</b> <code>2021-03-17T13:00:00-07:00</code>',
      })
      .exactOptional(),
    dimensions: z
      .array(DimensionSchema)
      .meta({
        description:
          'The list of the dimensions applied to the report.  <p>A dimension is an attribute to which the report data applies. For example, if you set <b>dimensionKey</b> to <code>campaign_id</code> in a Campaign Performance Report, the data will apply to the entire ad campaign. For information on the dimensions and how to specify them, see <a href="/api-docs/sell/static/marketing/pl-reports.html">Promoted Listings reporting</a>.</p>',
      })
      .exactOptional(),
    fundingModels: z
      .array(
        z
          .string()
          .meta({
            description:
              " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:FundingModelEnum'>eBay API documentation</a>",
          }),
      )
      .meta({
        description:
          'The funding model for the campaign that shall be included in the report.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> The default funding model for Promoted Listings reports is <code>COST_PER_SALE</code>.</span><br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Multiple value support for the <b>fundingModels</b> array has been deprecated. See <a href ="/develop/apis/api-deprecation-status ">API&nbsp;Deprecation&nbsp;Status</a> for information.</span><br /><br /><b>Valid Values:</b><ul><li><code>COST_PER_SALE</code></li><li><code>COST_PER_CLICK</code></li></ul><i>Required if</i> the campaign funding model is Cost Per Click (CPC).',
      })
      .exactOptional(),
    inventoryReferences: z
      .array(InventoryReferenceSchema)
      .meta({
        description:
          'You can use this field to supply an array of items to include in the report if you manage your inventory with the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a>.  <br><br>This field is mutually exclusive with the <b>listingIds</b> field; if you populate this field, <i>do not</i> populate the <b>listingIds</b> field.  <br><br>An inventory reference identifies an item in your inventory using a pair of values, where the <b>inventoryReferenceId</b> can be either a seller-defined <b>SKU</b> value or an <b>inventoryItemGroupKey</b>, where an <b>inventoryItemGroupKey</b> is seller-defined ID for an inventory item group (a multiple-variation listing). <br><br>Couple the <b>inventoryReferenceId</b> with an <b>inventoryReferenceType</b> identifier to fully identify an item in your inventory.  <br><br><b>Maximum: </b> 500 items <br><br><i>Required if </i> you do not supply an array of <b>listingId</b> values or if you set <b>reportType</b> to <code>INVENTORY_PERFORMANCE_REPORT</code>.',
      })
      .exactOptional(),
    listingIds: z
      .array(z.string())
      .meta({
        description:
          'Use this field to supply an array of listing IDs you want to include in the report.<br><br>A listing ID is the eBay listing identifier that is generated when the listing is created. This field accepts listing ID values generated with both the Inventory API and the eBay Traditional APIs, such as the Trading and Finding APIs.<br><br><span class="tablenote"><span style="color:#FF0000"><strong>Important:</strong></span> This field is mutually exclusive with the <b>inventoryReferences</b> field; if you populate this field, <i>do not</i> populate the <b>inventoryReferences</b> field.</span><br /><br />For Promoted Listings Standard (PLS) sellers, this field is required if you do not supply an array of <b>inventoryReferences</b> values or if you set the <b>reportType</b> to <code>LISTING_PERFORMANCE_REPORT</code>.<br /><br />For Promoted Listings Advanced (PLA) sellers, leave this field blank to retrieve the details for all listings associated with the specified campaign IDs (or all campaigns associated with your account, if no campaign IDs are specified), or specify the listing IDs for which you would like to retrieve the listing-specific details.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> There is a maximum data limit that cannot be exceeded when generating reports. If this threshold is exceeded, the report will fail. Refer to <a href="/api-docs/sell/static/marketing/pl-reports.html#creation">Promoted Listings reporting</a> in the Selling Integration Guide for details.</span><br /><br /><b>Maximum:</b> 500 listings',
      })
      .exactOptional(),
    marketplaceId: z
      .string()
      .meta({
        description:
          "The ID for the eBay marketplace on which the report is based.<br /><br /><b>Maximum: </b> 1 For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    metricKeys: z
      .array(z.string())
      .meta({
        description:
          'The list of metrics to be included in the report.  <p>Metrics are the quantitative measurements compiled into the report and the data returned is based on the specified dimension of the report. For example, if the dimension is <code>campaign</code>, the metrics for <b>number of sales</b> would be the number of sales in the campaign. However, if the dimension is <code>listing</code>, the <b>number of sales</b> represents the number of items sold in that listing.</p>  <p>For information on metric keys and how to set them, see <a href="/api-docs/sell/static/marketing/pl-reports.html">Promoted Listings reporting</a>.</p><b>Minimum: </b> 1',
      })
      .exactOptional(),
    reportFormat: z
      .string()
      .meta({
        description:
          "The file format of the report. Currently, the only supported format is <code>TSV_GZIP</code>, which is a gzip file with tab separated values. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:ReportFormatEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    reportType: z
      .string()
      .meta({
        description:
          'The type of report to be generated, such as <code>ACCOUNT_PERFORMANCE_REPORT</code> or <code>CAMPAIGN_PERFORMANCE_REPORT</code>.<br/><br/><span class="tablenote"><b>Note:</b> INVENTORY_PERFORMANCE_REPORT is not currently available; availability date is pending.</span><br /><br /><b>Maximum:</b> 1 For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/plr:ReportTypeEnum\'>eBay API documentation</a>',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the rules that govern the generation of a report task and the criteria that\'s used to create the report. The report-generation rules include the starting and ending dates for the report. Report-task criteria includes the report dimensions, metrics, listings covered in the report, and so on. For information on the required and optional fields for each report type, see <a href="/api-docs/sell/static/marketing/pl-reports.html">Promoted Listings reporting</a>.',
  })

export type CreateReportTask = z.infer<typeof CreateReportTaskSchema>

export const DimensionKeyAnnotationSchema = z
  .object({
    annotationKey: z
      .string()
      .meta({ description: 'An annotation key associated with the dimension.' })
      .exactOptional(),
    dataType: z
      .string()
      .meta({
        description:
          "The data type of the annotation key value. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:DataTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the annotation values associated with a dimension. Annotations are metadata of the dimension. For example, annotations for a listing ID could be <code>listing_title</code> or <code>listing_quantity_sold</code>.',
  })

export type DimensionKeyAnnotation = z.infer<typeof DimensionKeyAnnotationSchema>

export const DimensionMetadataSchema = z
  .object({
    dataType: z
      .string()
      .meta({
        description:
          "The data type of the dimension value used to create the report. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:DataTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    dimensionKey: z
      .string()
      .meta({ description: 'The name of the dimension used to create the report.' })
      .exactOptional(),
    dimensionKeyAnnotations: z
      .array(DimensionKeyAnnotationSchema)
      .meta({
        description:
          'An list of annotation keys associated with the specified dimension of the report.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the dimension used to create the report and the annotation keys associated with that dimension.',
  })

export type DimensionMetadata = z.infer<typeof DimensionMetadataSchema>

export const DiscountBenefitSchema = z
  .object({
    amountOffItem: AmountSchema.meta({
      description:
        'The monetary amount that is discounted off an item (or items) when the promotion criteria is met.  <br><br>For <b>threshold promotions</b>, where the buyer triggers the discount, the valid values for this field are:  <br><code> &nbsp; 5, 6, 7, 8, 9, 10, 15, 20, 25, <br> &nbsp; 30, 35, 40, 45, 50, 55, 60, 65, <br> &nbsp; 70, 75, 80, 85, 90, 95, 100, 110, <br> &nbsp; 120, 125, 150, 200, 250</code>  <br><br>For <b>markdown</b> promotions, the range is greater, as outlined below and detailed more precisely <a href="/api-docs/sell/static/marketing/pm-amountoffitems-values.html" target="_blank">here</a>: <ul><li>$1 increments from $5 to $100</li><li>$5 increments from $105 to $1,000</li><li>$100 increments from $1,100 to $15,000</li></ul>',
    }).exactOptional(),
    amountOffOrder: AmountSchema.meta({
      description:
        "Used for threshold promotions, this is the monetary amount that is discounted off an order when the promotion criteria is met. Because this field is valid only for orders, it's not a valid combination to use with markdown promotions.  <br><br><b>Valid values</b> for the associated <code>amountOffOrder.</code><b>value</b> field:  <br><code> &nbsp; 5, 6, 7, 8, 9, 10, 15, 20, 25, <br> &nbsp; 30, 35, 40, 45, 50, 55, 60, 65, <br> &nbsp; 70, 75, 80, 85, 90, 95, 100, 110, <br> &nbsp; 120, 125, 150, 200, 250</code>",
    }).exactOptional(),
    percentageOffItem: z
      .string()
      .meta({
        description:
          'The percentage applied to the sales price that is discounted off the promoted item (or items) when the promotion criteria is met.  <br><br>Valid integer values for percentage off: &nbsp;&nbsp;<b>Min:</b> <code>5</code> &nbsp;&nbsp;<b>Max:</b> <code>80</code>',
      })
      .exactOptional(),
    percentageOffOrder: z
      .string()
      .meta({
        description:
          'Used for threshold promotions, this is the percentage of the order price that is discounted off the order when the promotion criteria is met. This field is not value for markdown promotions.  <br><br>Valid integer values for ORDER_DISCOUNT promotions: &nbsp;&nbsp;<b>Min:</b> <code>5</code> &nbsp;&nbsp;<b>Max:</b> <code>80</code>  <br><br>For VOLUME_DISCOUNT promotions: Must be set to <code>0</code> for the first discount rule.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This container defines the promotional discount as either a monetary amount or a percentage of the sales price.  <p class="tablenote"><b>Important!:</b> You must populate one and only one of the fields in this container: <ul><li><b>amountOffItem</b></li> <li><b>amountOffOrder</b></li> <li><b>percentageOffItem</b></li> <li><b>percentageOffOrder</b></li></ul></p>  <p class="tablenote"><b>Tip:</b> Refer to <a href="/api-docs/sell/static/marketing/pm-specifying-discounts.html">Configuring discounts for threshold promotions</a> for information and examples on how to combine <b>discountBenefit</b> and <b>discountSpecification</b> values to create different types of promotions.</p>',
  })

export type DiscountBenefit = z.infer<typeof DiscountBenefitSchema>

export const DiscountSpecificationSchema = z
  .object({
    forEachAmount: AmountSchema.meta({
      description:
        'The monetary amount that must be spent on promoted items before the promotional discount is applied.  <br><br><b>Valid values</b> for the associated <code>forEachAmount.</code><b>value</b> field: <br><code> &nbsp; 5, 10, 15, 20, 25, 30, 35, 40, 45, 49, <br> &nbsp; 50, 55, 59, 60, 65, 69, 70, 75, 79, 80, <br> &nbsp; 85, 89, 90, 95, 99, 100, 110, 120, 125, <br> &nbsp; 149, 150, 175, 199, 200, 249, 250, 299, <br> &nbsp; 300, 350, 399, 400, 450, 499, 500</code>',
    }).exactOptional(),
    forEachQuantity: z
      .int32()
      .meta({
        description:
          'The number of items that must be purchased in order to qualify for the discount.  <br><br><b>Valid values:</b> <br><code> &nbsp; 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, <br> &nbsp; 12, 13, 14, 15, 16, 17, 18, 19 <br> &nbsp; 20, 25, 50, 75, 100</code>',
      })
      .exactOptional(),
    minAmount: AmountSchema.meta({
      description:
        'Known as the "threshold amount", the minimum dollar amount that needs to be spent on promoted items in order to qualify for the promotion\'s discount.  <br><br><b>Valid values</b> for the associated <code>minAmount.</code><b>value</b> field: <br><code> &nbsp; 5, 10, 15, 20, 25, 30, 35, 40, 45, 49, <br> &nbsp; 50, 55, 59, 60, 65, 69, 70, 75, 79, 80, <br> &nbsp; 85, 89, 90, 95, 99, 100, 110, 120, <br> &nbsp; 125, 149, 150, 175, 199, 200, 249, 250, 299, <br> &nbsp; 300, 350, 399, 400, 450, 499, 500</code>',
    }).exactOptional(),
    minQuantity: z
      .int32()
      .meta({
        description:
          "The minimum quantity of promoted items that needs to be bought in order to qualify for the promotion's discount.  <br><br><b>Valid values:</b> <br><code> &nbsp; 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, <br> &nbsp; 12, 13, 14, 15, 16, 17, 18, 19 <br> &nbsp; 20, 25, 50, 75, 100</code>",
      })
      .exactOptional(),
    numberOfDiscountedItems: z
      .int32()
      .meta({
        description:
          'Use this field to configure "Buy One Get One" (or <b>BOGO</b>) promotions.  <br><br>You must couple this field with <b>forEachQuantity</b> and an <b>amountOffItem</b> or <b>percentOffItem</b> field to configure your BOGO promotion. This field is not valid with order-based promotions. <br><br>The value of this field represents the number of items to be discounted when other promotion criteria is met. For example, when the buyer adds the number of items identified by the <b>forEachQuantity</b> value to their cart, they are then eligible to receive the stated discount from an additional number of like items (the number of which is identified by this field) when they add those items to their cart. To receive the discount, the buyer must purchase the number of items indicated by  <b>forEachQuantity</b> <i>plus</i> the number indicated by this field.  <br><br><b>Valid values:</b> <br><code> &nbsp; 1, 2, 3, 4, 5, 6, 7, 8, 9, 10</code>',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This container defines the criteria for when the discounts of a promotion trigger, such as the minimum quantity the buyer must purchase before the promotion kicks in. The promotional discount is applied each time the criteria defined by this container is met.  <p><b>Note:</b> When configuring the rules that govern when the discounts are applied, populate just one of the following fields in the <b>discountSpecification</b> container:</p>  <ul><li><b>minAmount</b></li> <li><b>minQuantity</b></li> <li><b>forEachQuantity</b></li> <li><b>forEachAmount</b></li></ul> <p class="tablenote"><b>Tip:</b> Refer to <a href="/api-docs/sell/static/marketing/pm-specifying-discounts.html">Configuring discounts for threshold promotions</a> for information and examples on how to combine <b>discountBenefit</b> and <b>discountSpecification</b> to create different types of promotions.</p>',
  })

export type DiscountSpecification = z.infer<typeof DiscountSpecificationSchema>

export const DiscountRuleSchema = z
  .object({
    discountBenefit: DiscountBenefitSchema.meta({
      description:
        'This container defines the promotional discount as either a monetary amount or a percentage of the sales price.  <p><b>Note:</b> When configuring promotion benefits, populate just one of the following fields in the <b>discountBenefit</b> container:</p> <ul><li><b>amountOffItem</b></li> <li><b>amountOffOrder</b></li> <li><b>percentageOffItem</b></li> <li><b>percentageOffOrder</b></li></ul>  <p>For volume pricing, only <b>percentageOffOrder</b> is applicable as a <b>discountBenefit</b>. Also, the first <b>discountBenefit</b> container in a volume pricing configuration must set <b>percentageOffOrder</b> to <code>0</code>.</p>  <p class="tablenote"><b>Tip:</b> Refer to <a href="/api-docs/sell/static/marketing/pm-specifying-discounts.html">Configuring discounts for threshold promotions</a> for information and examples on how to combine <b>discountBenefit</b> and <b>discountSpecification</b> to create different types of promotions.</p>',
    }).exactOptional(),
    discountSpecification: DiscountSpecificationSchema.meta({
      description:
        'This container defines the criteria for when the discounts of a promotion trigger, such as the minimum quantity that the buyer must purchase before the promotion kicks in. The promotional discount is applied each time the criteria defined by this container is met.  <p>When configuring the rules that govern when the discounts are applied, populate just one of the following fields in the <b>discountSpecification</b> container:</p>  <ul><li><b>minAmount</b></li> <li><b>minQuantity</b></li> <li><b>forEachQuantity</b></li> <li><b>forEachAmount</b></li></ul>  <p class="tablenote"><b>Important:</b> When configuring <i>volume pricing promotions</i>, only <b>minQuantity</b> is applicable as a <b>discountSpecification</b>. Also, the configuration for <b>minQuantity</b> in a volume pricing configuration is specific. In the first <b>discountSpecification</b> container, set <b>minQuantity</b> to <code>1</code>, and in the second, set <b>minQuantity</b> to <code>2</code>. If you include a third <b>discountRules</b> pair, <b>minQuantity</b> must be set to <code>3</code>, and in a fourth, it must be set to <code>4</code>. Also, you must set a <b>ruleOrder</b> value in each <b>discountRules</b> container. In the first container, <b>discountRules</b> must be set to <code>1</code>, and in each subsequent container, the value be be incremented by 1. For more, see <a href="/api-docs/sell/static/marketing/pm-volume-discounts.html" target="_blank">Configuring volume pricing discounts</a>.</p> <p class="tablenote"><b>Tip:</b> see <a href="/api-docs/sell/static/marketing/pm-specifying-discounts.html" target="_blank">Configuring discounts for threshold promotions</a> for information and examples on how to combine <b>discountBenefit</b> and <b>discountSpecification</b> to create different types of promotions.</p>',
    }).exactOptional(),
    maxDiscountAmount: AmountSchema.meta({
      description:
        "The limit on how much a buyer can save using a <code>CODED_COUPON</code> promotion type. Permitted values are 1-1000. Supported currency codes include USD, GBP, EUR, and AUD. <p class=\"tablenote\"><b>Note:</b> The Currency Code for 'maxDiscountAmount' must be the same as the Currency Code for 'budget'.</p>",
    }).exactOptional(),
    ruleOrder: z
      .int32()
      .meta({
        description:
          'This field indicates the order in which the <b>discountRules</b> are presented. The value specified for this field must equal the associated <b>minQuantity</b> value. <br><br><i>Required if </i> you are creating a volume pricing promotion.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This complex type defines a promotion as being either a monetary amount or a percentage of a sales price that\'s subtracted from the price of an item or order. <p>Set the amount of the discount and the rules that govern when the discount triggers using the <b>discountBenefit</b> and <b>discountSpecification</b> fields.</p>  <p class="tablenote"><b>Note:</b> In <b>volume pricing promotions</b>, you must configure at least two <b>discountRule</b> containers and at most four.</p>',
  })

export type DiscountRule = z.infer<typeof DiscountRuleSchema>

export const InventoryItemSchema = z
  .object({
    inventoryReferenceId: z
      .string()
      .meta({
        description:
          'The seller\'s inventory reference ID for a listing. Also known as the "SKU" or "custom label," an inventory reference ID is either the ID of the listing or, if the listing has variations (such as a shirt that\'s available in multiple sizes and colors), the ID of the parent listing.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the fields for the seller inventory reference IDs (also known as an "SKU" or "custom label").',
  })

export type InventoryItem = z.infer<typeof InventoryItemSchema>

export const RuleCriteriaSchema = z
  .object({
    excludeInventoryItems: z
      .array(InventoryItemSchema)
      .meta({
        description:
          'A list of seller inventory reference IDs to exclude from the promotion.  <br><br><p class="tablenote"><b>Note:</b> The request can have either <b>excludeInventoryItems</b> or <b>excludeListingIds</b> but not both.</p> <b>Maximum:</b> 100 parent items <br><b>Maximum SKU or custom label length:</b> 50 characters',
      })
      .exactOptional(),
    excludeListingIds: z
      .array(z.string())
      .meta({
        description:
          'A list of eBay listing IDs to exclude from the promotion.  <br><br><p class="tablenote"><b>Note:</b> The request can have either <b>excludeInventoryItems</b> or <b>excludeListingIds</b> but not both.</p> <b>Maximum:</b> 100 parent items <br><b>Maximum SKU or custom label length:</b> 50 characters',
      })
      .exactOptional(),
    markupInventoryItems: z
      .array(InventoryItemSchema)
      .meta({
        description:
          "A list of SKUs to remove from a markdown promotion. The listed SKUs are 'marked up' to their standard price after being part of the markdown promotion.",
      })
      .exactOptional(),
    markupListingIds: z
      .array(z.string())
      .meta({
        description:
          "A list of listing IDs to remove from a markdown promotion. The listed items are 'marked up' to their standard price after being part of the markdown promotion.",
      })
      .exactOptional(),
    selectionRules: z
      .array(SelectionRuleSchema)
      .meta({
        description:
          'The container for the rules that select the items to include in a promotion.  <br><br><i>Required if </i> <b>inventoryCriterionType</b> is set to <code>INVENTORY_BY_RULE</code>. <br><br>For information on using the contained fields, see <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Promotio ">Item promotions</a>.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the fields for a set of inventory selection rules.  <br><br><b>Required:</b> When <b>inventoryCriterionType</b> is set to <code>INVENTORY_BY_RULE</code> or <code>INVENTORY_ANY</code>.',
  })

export type RuleCriteria = z.infer<typeof RuleCriteriaSchema>

export const InventoryCriterionSchema = z
  .object({
    inventoryCriterionType: z
      .string()
      .meta({
        description:
          "Indicates how the items to include in the promotion are selected. You can include inventory by ID, using rules, or globally include all your inventory.  For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:InventoryCriterionEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    inventoryItems: z
      .array(InventoryItemSchema)
      .meta({
        description:
          'An array of containers for the seller\'s inventory reference IDs (also known as an "SKU" or "custom label") to be added to the promotion.  <p class="tablenote"><b>Note:</b> The request can have either <b>inventoryItems</b> or <b>listingIds</b>, but not both.</p>  <br><br><b>Required:</b> All listings in a promotion must offer an electronic payment method.  <br><b>Maximum:</b> 500 parent items  <br><b>Maximum SKU or custom label length:</b> 50 characters <br><br><i>Required if </i> <b>InventoryCriterionType</b> is set to <code>INVENTORY_BY_VALUE</code>, you must specify either <b>inventoryItems</b> or <b>listingIds</b>.',
      })
      .exactOptional(),
    listingIds: z
      .array(z.string())
      .meta({
        description:
          'An array of eBay listing IDs to be added to the promotion.  <p class="tablenote"><b>Note:</b> The request can have either <b>inventoryItems</b> or <b>listingIds</b>, but not both.</p>  <br><br><b>Required:</b> All listings in a promotion must offer an electronic payment method.  <br><b>Maximum:</b> 500 parent items  <br><b>Maximum SKU or custom label length:</b> 50 characters <br><br><i>Required if </i> <b>InventoryCriterionType</b> is set to <code>INVENTORY_BY_VALUE</code>, you must specify either <b>inventoryItems</b> or <b>listingIds</b>.',
      })
      .exactOptional(),
    ruleCriteria: RuleCriteriaSchema.meta({
      description:
        'This container defines a set of inventory selection rules for a promotion.  <br><br>When defining rule criteria, you must limit item exclusions to 100 IDs when you choose from live inventory.  <br><br>Required if  <b>InventoryCriterionEnum</b> is set to <code>INVENTORY_BY_RULE</code> or <code>INVENTORY_ANY</code>.',
    }).exactOptional(),
  })
  .meta({
    description:
      'This type defines either the selections rules or the list of listing IDs for the promotion. The "listing IDs" are are either the seller\'s item IDs or the eBay listing IDs.',
  })

export type InventoryCriterion = z.infer<typeof InventoryCriterionSchema>

export const ItemBasisSchema = z
  .object({
    estimatedValue: z
      .int32()
      .meta({
        description:
          'The estimated value of the search impressions for items based on the provided dimensions. <br /><br /><b>Duration:</b> 17 days<br /><br /><b>Total slots:</b> 200 <br /><br /><b>Channel:</b> Dweb, Mweb, Native',
      })
      .exactOptional(),
    metric: z
      .string()
      .meta({
        description:
          "The basis of the statistics. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:TargetingMetricsEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({ description: 'A container for details regarding the basis for an item.' })

export type ItemBasis = z.infer<typeof ItemBasisSchema>

export const ItemMarkdownStatusSchema = z
  .object({
    listingMarkdownStatus: z
      .string()
      .meta({
        description:
          "Indicates the state assigned to the markdown promotion using one of the <b>status</b> values. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:ItemMarkdownStatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    statusChangedDate: z
      .string()
      .meta({
        description:
          'Identifies the date the last time the state of the promotion changed. Both both markdown and markup events can trigger a status change.',
      })
      .exactOptional(),
    statusMessage: z
      .string()
      .meta({
        description: 'An eBay-assigned text string that describes the status of the promotion.',
      })
      .exactOptional(),
  })
  .meta({ description: 'This type defines the status of a markdown promotion.' })

export type ItemMarkdownStatus = z.infer<typeof ItemMarkdownStatusSchema>

export const SelectedInventoryDiscountSchema = z
  .object({
    discountBenefit: DiscountBenefitSchema.meta({
      description:
        'This container defines the promotional discount as either a monetary amount or a percentage applied to the sales price.',
    }).exactOptional(),
    discountId: z
      .string()
      .meta({
        description:
          'A unique, eBay-generated ID that you can use to identify the discount. This field is ignored in POST and PUT operations.',
      })
      .exactOptional(),
    inventoryCriterion: InventoryCriterionSchema.meta({
      description:
        'A container that defines either the listing IDs or the selection rules that specify the items to include in the promotion. Listing IDs can be either eBay listing IDs or a list of the seller\'s inventory reference IDs (know as SKUs or custom labels). See the <b>selectionRules</b> container for the rule criteria you can use to select inventory.  <p class="tablenote"><b>Note:</b> All listings in Promotions Manager promotions must support an electronic payment method.</p>',
    }).exactOptional(),
    ruleOrder: z
      .int32()
      .meta({
        description:
          'For markdown promotions, this field is reserved for future use. <!--This field specifies the precedence of this set of inventory criteria, which is taken into account if an item is selected for multiple discounts by different sets of criteria. The criteria with the highest priority (lowest ruleOrder value) takes precedence over criteria with a lower precedence.-->',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the fields that describe the discounts applied to a set of inventory items and the order in which the selection rules are applied.',
  })

export type SelectedInventoryDiscount = z.infer<typeof SelectedInventoryDiscountSchema>

export const ItemPriceMarkdownSchema = z
  .object({
    applyFreeShipping: z
      .boolean()
      .meta({
        description:
          'If set to <code>true</code>, free shipping is applied to the first shipping service specified for the item. The first domestic shipping option is set to "free shipping," regardless if the shipping <b>optionType</b> for that service is set to <code>FLAT_RATE</code>, <code>CALCULATED</code>, or <code>NOT_SPECIFIED</code> (freight). This flag essentially adds free shipping as a promotional bonus. <br><br><b>Default:</b> <code>false</code>',
      })
      .exactOptional(),
    autoSelectFutureInventory: z
      .boolean()
      .meta({
        description:
          'If set to <code>true</code>, eBay will automatically add inventory items to the markdown promotion if they meet the <b>selectedInventoryDiscounts</b> criteria specified for the markdown promotion.  <br><br><b>Default:</b> <code>false</code>',
      })
      .exactOptional(),
    blockPriceIncreaseInItemRevision: z
      .boolean()
      .meta({
        description:
          "If set to <code>true</code>, price increases (including removing the free shipping flag) are blocked and an error message is returned if a seller attempts to adjust the price of an item that's partaking in this markdown promotion. If set to <code>false</code>, an item is dropped from the markdown promotion if the seller adjusts the price.  <br><br><b>Default:</b> <code>false</code>",
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'This field is required if you are configuring an MARKDOWN_SALE promotion. <br><br>This is the seller-defined "tag line" for the offer, such as "Save on designer shoes." A tag line appears under the "offer-type text" that is generated for the promotion. The text is displayed on the offer tile that is shown on the seller\'s <b>All Offers</b> page and on the event page for the promotion.  <p class="tablenote"><b>Note:</b> Offer-type text is a teaser that\'s presented throughout the buyer\'s journey through the sales flow and is generated by eBay. This text is not editable by the seller&mdash;it\'s derived from the settings in the <b>discountRules</b> and <b>discountSpecification</b> fields&mdash;and can be, for example, "20% off".</p>  <br><b>Maximum length:</b> 50',
      })
      .exactOptional(),
    endDate: z
      .string()
      .meta({
        description:
          'The date and time the promotion ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). The value supplied for <b>endDate</b> must be at least 24 hours after the value supplied for the <b>startDate</b> of the markdown promotion.<br><br>For display purposes, convert this time into the local time of the seller.  <br><br><b>Max value:</b><ul><li><code>14</code> days for the AT, CH, DE, ES, FR, IE, IT, and UK, marketplaces.</li>  <li><code>45</code> days for all other marketplaces.</li></ul>',
      })
      .exactOptional(),
    marketplaceId: z
      .string()
      .meta({
        description:
          "The eBay marketplace ID of the site where the markdown promotion is hosted. Markdown promotions are supported on all eBay marketplaces. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The seller-defined name or 'title' of the promotion that the seller can use to identify a promotion. This label is not displayed in end-user flows.  <br><br><b>Maximum length:</b> 90",
      })
      .exactOptional(),
    priority: z
      .string()
      .meta({
        description:
          "This field is ignored in markdown promotions. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionPriorityEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    promotionImageUrl: z
      .string()
      .meta({
        description:
          "Required for CODED_COUPON, MARKDOWN_SALE, and ORDER_DISCOUNT promotions, populate this field with a URL that points to an image to be used with the promotion. This image is displayed on the seller's <b>All Offers</b> page. The URL must point to either JPEG or PNG image and it must be a minimum of 500x500 pixels in dimension and cannot exceed 12Mb in size.",
      })
      .exactOptional(),
    promotionStatus: z
      .string()
      .meta({
        description:
          "The current status of the promotion. When creating a new promotion, you must set this value to either <code>DRAFT</code> or <code>SCHEDULED</code>.  <br><br>Note that you must set this value to <code>SCHEDULED</code> when you update a <b>RUNNING</b> promotion. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionStatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    selectedInventoryDiscounts: z
      .array(SelectedInventoryDiscountSchema)
      .meta({
        description:
          'A list that defines the sets of selected items for the markdown promotion and the discount specified for promotion.',
      })
      .exactOptional(),
    startDate: z
      .string()
      .meta({
        description:
          'The date and time the promotion starts in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'This type defines the fields used to describe an item price markdown promotion.',
  })

export type ItemPriceMarkdown = z.infer<typeof ItemPriceMarkdownSchema>

export const ItemPromotionSchema = z
  .object({
    applyDiscountToSingleItemOnly: z
      .boolean()
      .meta({
        description:
          'This flag is relevant in only when <b>promotionType</b> is set to <code>VOLUME_DISCOUNT</code>. For details on volume pricing promotions, see <a href="/api-docs/sell/static/marketing/pm-volume-discounts.html">Configuring volume pricing discounts</a>.  <br><br>If set to <code>true</code>, the discount is applied only when the buyer purchases multiple quantities of a single item in the promotion. Otherwise, the promotional discount applies to multiple quantities of any items in the promotion. Different variations of a multi-variation item are considered to be the same item. Note that this flag is not relevant if the <b>inventoryCriterion</b> container identifies a single listing ID for the promotion.',
      })
      .exactOptional(),
    budget: AmountSchema.meta({
      description:
        'This sets the budget for the <code>CODED_COUPON</code> promotion type. Supported values range from 100-1000000. Supported currency codes include USD, GBP, EUR, and AUD. <p class="tablenote"><b>Note:</b> The budget value for an active or paused promotion can not be decreased.</p> <p class="tablenote"><b>Note:</b> The Currency Code for \'budget\' must be the same as the Currency Code for \'maxDiscountAmount\'.</p>',
    }).exactOptional(),
    couponConfiguration: CouponConfigurationSchema.meta({
      description: 'The configuration of a coded coupon promotion.',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'This is the seller-defined "tag line" for the offer, such as "Save on designer shoes."  <br><br>The tag line appears under the "offer-type text" that is generated for the promotion and is displayed on the offer tile that\'s shown on the seller\'s <b>All Offers</b> page, and on the event page for the promotion.  <p class="tablenote"><b>Note:</b> Offer-type text is a teaser that\'s presented throughout the buyer\'s journey through the sales flow and is generated by eBay. The offer-type text is not editable by the seller&mdash;it\'s derived from the settings in the <b>discountRules</b> and <b>discountSpecification</b> fields&mdash;and can be, for example, "Extra 20% off when you buy 3+".</p>  <br><b>Maximum length:</b> 50 <br><br><i>Required if</i> you are configuring CODED_COUPON, ORDER_DISCOUNT, or MARKDOWN_SALE promotions (and not valid for VOLUME_DISCOUNT promotions).',
      })
      .exactOptional(),
    discountRules: z
      .array(DiscountRuleSchema)
      .meta({
        description:
          'This container defines a promotion using the following two required fields: <ul><li><b>discountBenefit</b> &ndash; Defines a discount as either a monetary amount or a percentage that is subtracted from the sales price of an item, a set of items, or an order.</li>  <li><b>discountSpecification</b> &ndash; Defines a set of rules that determine when the promotion is applied.</li></ul> <p class="tablenote"><b>Note:</b> For volume pricing, you must specify at least two and not more than four <b>discountBenefit</b>/<b>discountSpecification</b> pairs. In addition, you must define each set of rules with a <b>ruleOrder</b> value that corresponds with the order of volume discounts you present.</p>  <p><b>Tip:</b> Refer to <a href="/api-docs/sell/static/marketing/pm-specifying-discounts.html">Specifying item promotion discounts</a> for information and examples on how to combine <b>discountBenefit</b> and <b>discountSpecification</b> to create different types of promotions.</p>',
      })
      .exactOptional(),
    endDate: z
      .string()
      .meta({
        description:
          'The date and time the promotion ends in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.',
      })
      .exactOptional(),
    inventoryCriterion: InventoryCriterionSchema.meta({
      description:
        'A container that defines either the listing IDs or the selection rules that specify the items to include in the promotion. Listing IDs can be either eBay listing IDs or a list of the seller\'s inventory reference IDs (know as SKUs or custom labels). See the <b>selectionRules</b> container for the rule criteria you can use to select inventory.  <p class="tablenote"><b>Note:</b> All listings in Promotions Manager promotions must support an electronic payment method.</p>',
    }).exactOptional(),
    marketplaceId: z
      .string()
      .meta({
        description:
          "The eBay marketplace ID of the site where the threshold promotion is hosted. Threshold promotions are currently supported on a limited number of eBay marketplaces.  <p><b>Valid values:</b></p>  <ul><li><code>EBAY_AU</code> = Australia</li> <li><code>EBAY_DE</code> = Germany</li> <li><code>EBAY_ES</code> = Spain</li> <li><code>EBAY_FR</code> = France</li> <li><code>EBAY_GB</code> = Great Britain</li> <li><code>EBAY_IT</code> = Italy</li> <li><code>EBAY_US</code> = United States</li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The seller-defined name or "title" of the promotion that the seller can use to identify a promotion. This label is not displayed in end-user flows.  <br><br><b>Maximum length:</b> 90',
      })
      .exactOptional(),
    priority: z
      .string()
      .meta({
        description:
          "Applicable for only <b>ORDER_DISCOUNT</b> promotions, this field indicates the precedence of the promotion, which is used to determine the position of a promotion on the seller's <b>All Offers</b> page. If an item is associated with multiple promotions, the promotion with the higher priority takes precedence. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionPriorityEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    promotionImageUrl: z
      .string()
      .meta({
        description:
          "Required for CODED_COUPON, MARKDOWN_SALE, and ORDER_DISCOUNT promotions, and not valid for VOLUME_DISCOUNT promotions.  <br><br>Populate this field with a URL that points to an image to be used with the promotion. This image is displayed on the seller's <b>All Offers</b> page. The URL must point to either JPEG or PNG image and it must be a minimum of 500x500 pixels in dimension and cannot exceed 12Mb in size.",
      })
      .exactOptional(),
    promotionStatus: z
      .string()
      .meta({
        description:
          "The current status of the promotion. When creating a new promotion, this value must be set to either <code>DRAFT</code> or <code>SCHEDULED</code>.  <br><br>Note that you must set this value to <code>SCHEDULED</code> when you update a <b>RUNNING</b> promotion. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionStatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    promotionType: z
      .string()
      .meta({
        description:
          'Use this field to specify the type of the promotion you are creating. <p>The supported types are:</p> <ul><li><code>CODED_COUPON</code> &ndash; A coupon code promotion set with <b>createItemPromotion</b>.</li> <li><code>MARKDOWN_SALE</code> &ndash; A markdown promotion set with <b>createItemPriceMarkdownPromotion</b>.</li> <li><code>ORDER_DISCOUNT</code> &ndash; A threshold promotion set with <b>createItemPromotion</b>.</li> <li><code>VOLUME_DISCOUNT</code> &ndash; A volume pricing promotion set with <b>createItemPromotion</b>.</li></ul> <p>See the <a href="/api-docs/sell/static/marketing/promotions-manager.html" target="_blank">Promotions Manager</a> documentation for details.</p> <p><i>Required if </i> you are creating a volume pricing promotion (<code>VOLUME_DISCOUNT</code>).</p> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionTypeEnum\'>eBay API documentation</a>',
      })
      .exactOptional(),
    startDate: z
      .string()
      .meta({
        description:
          'The date and time the promotion starts in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the fields that describe a threshold promotion and includes the promotional discount, the items included in the promotion, and the rules that specify when the promotion is applied.',
  })

export type ItemPromotion = z.infer<typeof ItemPromotionSchema>

export const ItemPromotionResponseSchema = z
  .object({
    applyDiscountToSingleItemOnly: z
      .boolean()
      .meta({
        description:
          'If set to <code>true</code>, the discount is applied only when the buyer purchases multiple quantities of a single item in the promotion. Otherwise, the promotional discount applies to multiple quantities of any items in the promotion. Different variations of a multi-variation item are considered to be the same item. Note that this flag is not relevant if the <b>inventoryCriterion</b> container identifies a single listing ID for the promotion.',
      })
      .exactOptional(),
    budget: AmountSchema.meta({
      description:
        'This sets the budget for the <code>CODED_COUPON</code> promotion type. Supported values range from 100-1000000. Supported currency codes include USD, GBP, EUR, and AUD. <p class="tablenote"><b>Note:</b> The budget value for an active or paused promotion can not be decreased.</p> <p class="tablenote"><b>Note:</b> The Currency Code for \'budget\' must be the same as the Currency Code for \'maxDiscountAmount\'.</p>',
    }).exactOptional(),
    couponConfiguration: CouponConfigurationSchema.meta({
      description: 'The configuration of a coded coupon promotion.',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Required for CODED_COUPON promotions, this is the seller-defined "tag line" for the offer, such as "Save on designer shoes." The tag line appears under the "offer-type text" that is generated for the promotion and is displayed under the offer tile that is shown on the seller\'s <b>All Offers</b> page and on the event page for the promotion.  This tag line is not used with volume pricing promotions. <p class="tablenote"><b>Note:</b> Offer-type text is a teaser that\'s presented throughout the buyer\'s journey through the sales flow and is generated by eBay. This text is not editable by the seller&mdash;it\'s derived from the settings in the <b>discountRules</b> and <b>discountSpecification</b> fields&mdash;and can be, for example, "Extra 20% off when you buy 3+".</p>  <br><b>Maximum length:</b> 50',
      })
      .exactOptional(),
    discountRules: z
      .array(DiscountRuleSchema)
      .meta({
        description:
          'A list containing the promotion benefits (<b>discountRule</b>) and the rules that define when the benefit is applied (<b>discountSpecification</b>).',
      })
      .exactOptional(),
    endDate: z
      .string()
      .meta({
        description:
          'The date and time the promotion ends in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.',
      })
      .exactOptional(),
    inventoryCriterion: InventoryCriterionSchema.meta({
      description:
        "Returns either an array of listing IDs or the selection rules used to specify the items included in the promotion. Listing IDs can be either eBay listing IDs or an array of seller's inventory reference IDs (know as SKUs or custom labels). See the <b>selectionRules</b> container for the rule criteria you can use to select inventory.",
    }).exactOptional(),
    marketplaceId: z
      .string()
      .meta({
        description:
          'The eBay marketplace ID of the site where the threshold promotion is hosted. Threshold promotions are currently supported on a limited number of eBay marketplaces.  <p><b>Valid values:</b></p>  <ul class="compact"><li><code>EBAY_AU</code> = Australia</li> <li><code>EBAY_DE</code> = Germany</li> <li><code>EBAY_ES</code> = Spain</li> <li><code>EBAY_FR</code> = France</li> <li><code>EBAY_GB</code> = Great Britain</li> <li><code>EBAY_IT</code> = Italy</li> <li><code>EBAY_US</code> = United States</li></ul> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum\'>eBay API documentation</a>',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The seller-defined name or "title" of the promotion that the seller can use to identify a promotion. This label is not displayed in end-user flows.  <br><br><b>Maximum length:</b> 90',
      })
      .exactOptional(),
    priority: z
      .string()
      .meta({
        description:
          "Applicable for only <b>ORDER_DISCOUNT</b> promotions, this field indicates the precedence of the promotion, which eBay uses to determine the position of a promotion on the seller's <b>All Offers</b> page. If an item is associated with multiple promotions, the promotion with the higher priority takes precedence. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionPriorityEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    promotionId: z
      .string()
      .meta({
        description:
          "A unique eBay-assigned ID for the promotion that's generated when the promotion is created.",
      })
      .exactOptional(),
    promotionImageUrl: z
      .string()
      .meta({
        description:
          "Required for CODED_COUPON, MARKDOWN_SALE, and ORDER_DISCOUNT promotions, and not applicable for <b>VOLUME_DISCOUNT</b> promotions, this field is a URL that points to an image for the promotion. This image is displayed on the seller's <b>All Offers</b> page. The URL must point to either JPEG or PNG image and it must be a minimum of 500x500 pixels in dimension and cannot exceed 12Mb in size.",
      })
      .exactOptional(),
    promotionStatus: z
      .string()
      .meta({
        description:
          "The current status of the promotion. When creating a new promotion, this value must be set to either <code>DRAFT</code> or <code>SCHEDULED</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionStatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    promotionType: z
      .string()
      .meta({
        description:
          "Indicates the type of the promotion, either <code>CODED_COUPON</code>, <code>MARKDOWN_SALE</code>, <code>ORDER_DISCOUNT</code>, or <code>VOLUME_DISCOUNT</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    startDate: z
      .string()
      .meta({
        description:
          'The date and time the promotion starts in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'This complex type defines the fields returned for an item (threshold) promotion.',
  })

export type ItemPromotionResponse = z.infer<typeof ItemPromotionResponseSchema>

export const ListingDetailSchema = z
  .object({
    currentPrice: AmountSchema.meta({
      description: 'The container that returns the current price of the listing.',
    }).exactOptional(),
    freeShipping: z
      .boolean()
      .meta({
        description:
          'If set to <code>true</code>, the seller pays for the shipping (or that the item is marked for local pickup only) In this case, the listing does not have an associated shipping cost for the first listed domestic-shipping option (even if the first domestic-shipping option specifies a flat-rate or calculated shipping option). If <code>false</code>, the buyer is required to pay for a flat-rate or calculated cost shipping service.',
      })
      .exactOptional(),
    inventoryReferenceId: z
      .string()
      .meta({
        description:
          'The seller\'s inventory reference ID for a listing. Also known as the "SKU" or "custom label," an inventory reference ID is either the ID of the listing or, if the listing has variations (such as a shirt that\'s available in multiple sizes and colors), the ID of the parent listing.',
      })
      .exactOptional(),
    inventoryReferenceType: z
      .string()
      .meta({
        description:
          'Indicates the type of the <b>inventoryReferenceId</b>, which can be either a single-SKU or a multi-SKU listing (<code>INVENTORY_ITEM</code> and <code>INVENTORY_ITEM_GROUP</code>, respectively).  <br><br><b>Note:</b> This value is not currently returned in the response.',
      })
      .exactOptional(),
    listingCategoryId: z
      .string()
      .meta({
        description:
          'The ID of the category that listing belongs to. The ID is a numeric and unique identifier for the category that is assigned by eBay.',
      })
      .exactOptional(),
    listingCondition: z
      .string()
      .meta({
        description:
          'An eBay-assigned value that indicates condition of the associated item. For more information, see <a href="/api-docs/sell/static/metadata/condition-id-values.html">Item condition ID and name values</a>.',
      })
      .exactOptional(),
    listingConditionId: z
      .string()
      .meta({
        description:
          'The ID of the condition associated with the item. For more information, see <a href="/api-docs/sell/static/metadata/condition-id-values.html">Item condition ID and name values</a>.<br /><br /><span class="tablenote"><b>Note: </b> This value is not currently returned in the response.</span>',
      })
      .exactOptional(),
    listingId: z
      .string()
      .meta({ description: 'A unique eBay-assigned ID that is generated when the item is listed.' })
      .exactOptional(),
    listingPromotionStatuses: z
      .array(ItemMarkdownStatusSchema)
      .meta({
        description:
          'A list of the status values assigned to the item and the date that each new status was assigned.',
      })
      .exactOptional(),
    quantity: z
      .int32()
      .meta({ description: 'The number of items being sold in the listing.' })
      .exactOptional(),
    storeCategoryId: z
      .string()
      .meta({
        description:
          'Store CategoryId (if any) that to which the listing belongs. This field is blank if there is no seller Store category ID.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'The seller-defined title of the listing that a seller can use to identify the item.  This label is not displayed in end-user flows.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'This type defines the fields that describe a listing that is in a promotion.',
  })

export type ListingDetail = z.infer<typeof ListingDetailSchema>

export const ItemsPagedCollectionSchema = z
  .object({
    href: z
      .string()
      .meta({ description: 'The URI of the current page of results from the result set.' })
      .exactOptional(),
    limit: z
      .int32()
      .meta({
        description:
          'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
      })
      .exactOptional(),
    listings: z
      .array(ListingDetailSchema)
      .meta({ description: 'An array of the listings associated with a promotion.' })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description:
          'The URI for the following page of results. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048',
      })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
      })
      .exactOptional(),
    prev: z
      .string()
      .meta({
        description:
          'The URI for the preceding page of results. This value is returned only if there is a previous page of results to display from the result set. <br><br><b>Max length</b>: 2048',
      })
      .exactOptional(),
    total: z
      .int32()
      .meta({
        description:
          'The total number of items retrieved in the result set.  <br><br>If no items are found, this field is returned with a value of <code>0</code>.',
      })
      .exactOptional(),
    warnings: z
      .array(ErrorSchema)
      .meta({
        description:
          'A list of warnings that were generated by the request. Warning do not stop processing, but should be checked to ensure that the response contains the correct information.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the fields for a paginated result set of promotions. The response consists of 0 or more sequenced pages that are returned from the complete <i>result set</i>, where each page consists of 0 or more items.',
  })

export type ItemsPagedCollection = z.infer<typeof ItemsPagedCollectionSchema>

export const KeywordSchema = z
  .object({
    adGroupId: z
      .string()
      .meta({
        description: 'This field identifies the ad group that the keyword is associated with.',
      })
      .exactOptional(),
    bid: AmountSchema.meta({
      description:
        'The bid associated with the keyword. This container will not be returned if the keyword does not have a defined bid value.',
    }).exactOptional(),
    keywordId: z
      .string()
      .meta({ description: 'The unique identifier of a keyword.' })
      .exactOptional(),
    keywordStatus: z
      .string()
      .meta({
        description:
          "The status of the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:KeywordStatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    keywordText: z.string().meta({ description: 'The text of the keyword.' }).exactOptional(),
    matchType: z
      .string()
      .meta({
        description:
          "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A type that contains the details for keywords that are associated with an ad group.<br /><br /><span class="tablenote"><b>Note:</b> This type only applies to the Cost Per Click (CPC) funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span>',
  })

export type Keyword = z.infer<typeof KeywordSchema>

export const KeywordPagedCollectionResponseSchema = z
  .object({
    href: z
      .string()
      .meta({ description: 'The URI of the current page of results from the result set.' })
      .exactOptional(),
    keywords: z
      .array(KeywordSchema)
      .meta({
        description:
          'This array contains all of the keywords that match the request criteria. Keywords will be sorted by adGroupId, regardless of whether you searched for keywords across the entire campaign, or if you searched for keywords within one or specific ad groups.',
      })
      .exactOptional(),
    limit: z
      .int32()
      .meta({
        description:
          'The number of keywords returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description:
          'The call URI that can be used to retrieve the next page in the result set. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048',
      })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
      })
      .exactOptional(),
    prev: z
      .string()
      .meta({
        description:
          'The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results. <br><br><b>Max length</b>: 2048',
      })
      .exactOptional(),
    total: z
      .int32()
      .meta({
        description:
          'The total number of keywords retrieved in the result set.  <br><br>If no keywords are found, this field is returned with a value of <code>0</code>.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that defines the keywords of the paged collection.' })

export type KeywordPagedCollectionResponse = z.infer<typeof KeywordPagedCollectionResponseSchema>

export const KeywordRequestSchema = z
  .object({
    keywordText: z
      .string()
      .meta({
        description:
          'The text of the keyword. Keywords are not case sensitive and compound words can be used without additional encoding (for example, tennis ball).<br /><br /><b>Maximum number of characters: </b>100 <br /><br /><b>Maximum number of words: </b>10 ',
      })
      .exactOptional(),
    matchType: z
      .string()
      .meta({
        description:
          "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that defines the fields used by the <b>Keyword</b> method.' })

export type KeywordRequest = z.infer<typeof KeywordRequestSchema>

export const MetricMetadataSchema = z
  .object({
    dataType: z
      .string()
      .meta({
        description:
          "The data type of the returned metric value. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:DataTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    metricKey: z.string().meta({ description: 'The name of the metric.' }).exactOptional(),
  })
  .meta({ description: 'This type defines the name and data type of a metric.' })

export type MetricMetadata = z.infer<typeof MetricMetadataSchema>

export const NegativeKeywordSchema = z
  .object({
    adGroupId: z
      .string()
      .meta({
        description:
          'An ad group ID that is generated when an ad group is first created and associated with a campaign.<br /><br /><span class="tablenote"><b>Note:</b> You can call the  <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to retrieve the ad group IDs for a seller.</span>',
      })
      .exactOptional(),
    campaignId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for a campaign. This ID is generated when a campaign is created.',
      })
      .exactOptional(),
    negativeKeywordId: z
      .string()
      .meta({
        description:
          'A unique eBay-assigned ID for a negative keyword. This keyword ID will be generated for each successfully created negative keyword.',
      })
      .exactOptional(),
    negativeKeywordMatchType: z
      .string()
      .meta({
        description:
          'A field that defines the match type for the negative keyword.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Broad matching of negative keywords is not currently supported.</span><br /><b>Valid Values:</b><ul><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordMatchTypeEnum\'>eBay API documentation</a>',
      })
      .exactOptional(),
    negativeKeywordStatus: z
      .string()
      .meta({
        description:
          "A field that defines the status of the negative keyword. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordStatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    negativeKeywordText: z
      .string()
      .meta({ description: 'The text for the negative keyword.' })
      .exactOptional(),
  })
  .meta({ description: 'A type that defines the fields for a negative keyword.' })

export type NegativeKeyword = z.infer<typeof NegativeKeywordSchema>

export const NegativeKeywordPagedCollectionResponseSchema = z
  .object({
    href: z
      .string()
      .meta({ description: 'The URI of the current page of results from the result set.' })
      .exactOptional(),
    limit: z
      .int32()
      .meta({
        description:
          'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
      })
      .exactOptional(),
    negativeKeywords: z
      .array(NegativeKeywordSchema)
      .meta({ description: 'A list of negative keywords returned in the paginated collection.' })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description:
          'The call URI that can be used to retrieve the next page in the result set. This value is returned only if there is an additional page of results to display from the result set.',
      })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter.<br /><br /><b>Default:</b> <code>0</code><br /><br /><span class="tablenote"><b>Note: </b>The items in a paginated result set use a zero-based list, where the first item in the list has an offset of <code>0</code>.</span>',
      })
      .exactOptional(),
    prev: z
      .string()
      .meta({
        description:
          'The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results.',
      })
      .exactOptional(),
    total: z
      .int32()
      .meta({ description: 'The total number of result sets in the paginated collection.' })
      .exactOptional(),
  })
  .meta({
    description: 'A type that defines the negative keywords, returned in a paged collection.',
  })

export type NegativeKeywordPagedCollectionResponse = z.infer<
  typeof NegativeKeywordPagedCollectionResponseSchema
>

export const PromotionDetailSchema = z
  .object({
    couponCode: z
      .string()
      .meta({
        description:
          'A unique code that buyers can use during checkout to receive a discount. The code must be unique across eBay.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'This is the seller-defined "tag line" for the offer, such as "Save on designer shoes." Tag lines appear under the "offer-type text" that is generated for a promotion and displayed under the offer tile that is shown on the seller\'s <b>All Offers</b> page and on the promotion\'s event page.  <p class="tablenote"><b>Note:</b> Offer-type text is a teaser that\'s presented throughout the buyer\'s journey through the sales flow and is generated by eBay. This text is not editable by the seller&mdash;it\'s derived from the settings in the <b>discountRules</b> and <b>discountSpecification</b> fields&mdash;and can be, for example, "Extra 20% off when you buy 3+".</p>  <br><b>Maximum length:</b> 50 <br><br><i>Required if</i> you are configuring ORDER_DISCOUNT or MARKDOWN_SALE promotions (and not valid for VOLUME_DISCOUNT promotions).',
      })
      .exactOptional(),
    endDate: z
      .string()
      .meta({
        description:
          'The date and time the promotion ends in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.',
      })
      .exactOptional(),
    marketplaceId: z
      .string()
      .meta({
        description:
          'The eBay marketplace ID of the site where the promotion is hosted. Threshold promotions are supported on a select set of marketplaces while markdown promotions are supported on all eBay marketplaces. <p><b>Valid values for threshold promotions are as follows:</b></p>  <ul class="compact"><li><code>EBAY_AU</code> = Australia</li> <li><code>EBAY_DE</code> = Germany</li> <li><code>EBAY_ES</code> = Spain</li> <li><code>EBAY_FR</code> = France</li> <li><code>EBAY_GB</code> = Great Britain</li> <li><code>EBAY_IT</code> = Italy</li> <li><code>EBAY_US</code> = United States</li></ul> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum\'>eBay API documentation</a>',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The seller-defined name or "title" of the promotion, such as "Buy 1 Get 1", that the seller can use to identify a promotion. This label is not displayed in end-user flows.  <br><br><b>Maximum length:</b> 90',
      })
      .exactOptional(),
    priority: z
      .string()
      .meta({
        description:
          "Applicable for only <b>ORDER_DISCOUNT</b> promotions, this field indicates the precedence of the promotion, which is used to determine the position of a promotion on the seller's <b>All Offers</b> page. If an item is associated with multiple promotions, the promotion with the higher priority takes precedence. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionPriorityEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    promotionHref: z
      .string()
      .meta({ description: 'The URI of the promotion details.' })
      .exactOptional(),
    promotionId: z
      .string()
      .meta({
        description:
          "A unique eBay-assigned ID for the promotion that's generated when the promotion is created.",
      })
      .exactOptional(),
    promotionImageUrl: z
      .string()
      .meta({
        description:
          "Required for CODED_COUPON, MARKDOWN_SALE, and ORDER_DISCOUNT promotions, and not applicable for <b>VOLUME_DISCOUNT</b> promotions, this field is a URL that points to an image for the promotion. This image is displayed on the seller's <b>All Offers</b> page. The URL must point to either JPEG or PNG image and it must be a minimum of 500x500 pixels in dimension and cannot exceed 12Mb in size.",
      })
      .exactOptional(),
    promotionStatus: z
      .string()
      .meta({
        description:
          "The current status of the promotion. When creating a new promotion, you must set this value to either <code>DRAFT</code> or <code>SCHEDULED</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionStatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    promotionType: z
      .string()
      .meta({
        description:
          "Indicates type of the promotion, either <code>CODED_COUPON</code>, <code>MARKDOWN_SALE</code>, <code>ORDER_DISCOUNT</code>, or <code>VOLUME_DISCOUNT</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    startDate: z
      .string()
      .meta({
        description:
          'The date and time the promotion starts in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the fields that describe a promotion. This includes all the information about a promotion except for the listings that are a part of the promotion.',
  })

export type PromotionDetail = z.infer<typeof PromotionDetailSchema>

export const PromotionReportDetailSchema = z
  .object({
    averageItemDiscount: AmountSchema.meta({
      description:
        'The <i>average item discount</i> is the average discount that has been applied to each item in a promotion. This value is calculated as follows:  <br><br><b>totalDiscount</b> / <b>itemsSoldQuantity</b> = <b>averageItemDiscount</b>',
    }).exactOptional(),
    averageItemRevenue: AmountSchema.meta({
      description:
        'The <i>average item revenue</i> is the average revenue that has been received for each item in a promotion. This value is calculated as follows:  <br><br><b>totalSales</b> / <b>itemsSoldQuantity</b> = <b>averageItemRevenue</b>',
    }).exactOptional(),
    averageOrderDiscount: AmountSchema.meta({
      description:
        'The <i>average order discount</i> is the average discount that has been applied to each order in a promotion. This value is calculated as follows:  <br><br><b>totalDiscount</b> / <b>numberOfOrdersSold</b> = <b>averageOrderDiscount</b>',
    }).exactOptional(),
    averageOrderRevenue: AmountSchema.meta({
      description:
        'The <i>average order revenue</i> is the average revenue that has been received for each order in a promotion. This value is calculated as follows:  <br><br><b>totalSales</b> / <b>numberOfOrdersSold</b> = <b>averageOrderRevenue</b>',
    }).exactOptional(),
    averageOrderSize: z
      .string()
      .meta({
        description:
          'The <i>average order size</i> is the average number of items that each order contained in a promotion. This value is calculated as follows:  <br><br><b>itemsSoldQuantity</b> / <b>numberOfOrdersSold</b> = <b>averageOrderSize</b> ',
      })
      .exactOptional(),
    baseSale: AmountSchema.meta({
      description:
        'This is the monetary amount of items purchased in a promotion where the threshold <i>wasn\'t met</i>, so the discount was not applied.  <br><br>For example, suppose you\'re running a "Buy 1, get 1 at 50%" promotion on $5 socks. One buyer purchased only one pair of socks, so they pay the full price of $5. Here, your <b>baseSale</b> amount would be $5.',
    }).exactOptional(),
    itemsSoldQuantity: z
      .int32()
      .meta({
        description:
          'This is the quantity of items purchased in a threshold promotion where the threshold <i>has been met</i> and the discount was applied. <br><br>For example, suppose you\'re running a "Buy 1, get 1 at 50%" promotion on $5 socks. One buyer purchases two pairs of socks, so they pay $7.50 for both pairs (rather than the full price of $10). Your number of items sold (<b>itemsSoldQuantity</b>) would be 2 and you number of orders sold (<b>numberOfOrdersSold</b>) would be 1.',
      })
      .exactOptional(),
    numberOfOrdersSold: z
      .int32()
      .meta({
        description:
          'This is the number of orders sold in a threshold promotion where the threshold <i>has been met</i> and the discount was applied. <br><br>For example, suppose you\'re running a "Buy 1, get 1 at 50%" promotion on $5 socks. One buyer purchases two pairs of socks, so they pay $7.50 for both pairs (rather than the full price of $10). Your <b>numberOfOrdersSold</b> would be 1 and your <b>itemsSoldQuantity</b> would be 2.',
      })
      .exactOptional(),
    percentageSalesLift: z
      .string()
      .meta({
        description:
          'The <i>percentage sales lift</i> is the total dollar amount gained due to promotions. This value is calculated as follows:  <br><br> <b>promotionSale</b> / <b>totalSale</b> =  <b>percentageSalesLift</b> ',
      })
      .exactOptional(),
    promotionHref: z
      .string()
      .meta({ description: 'The URI of the promotion report.' })
      .exactOptional(),
    promotionId: z
      .string()
      .meta({
        description:
          "A unique eBay-assigned ID for the promotion that's generated when the promotion is created.",
      })
      .exactOptional(),
    promotionReportId: z
      .string()
      .meta({
        description:
          'The unique eBay-assigned ID of the promotion report that is generated when the report is created.',
      })
      .exactOptional(),
    promotionSale: AmountSchema.meta({
      description:
        'This is the monetary amount of the items sold in a threshold promotion where the threshold <i>has been met</i> and the discount was applied.  <br><br>For example, suppose you\'re running a "Buy 1, get 1 at 50%" promotion on $5 socks. One buyer purchases two pairs of socks, so they pay $7.50 for both pairs (rather than the full price of $10). Your <b>promotionSale</b> amount would be $7.50.',
    }).exactOptional(),
    promotionType: z
      .string()
      .meta({
        description:
          "Indicates the type of the promotion, either <code>CODED_COUPON</code>, <code>MARKDOWN_SALE</code>, <code>ORDER_DISCOUNT</code>, or <code>VOLUME_DISCOUNT</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    totalDiscount: AmountSchema.meta({
      description:
        'This is the monetary discount amount applied to the sale of items in a threshold promotion where the threshold <i>has been met</i> and the discount was applied.  <br><br>For example, suppose you\'re running a "Buy 1, get 1 at 50%" promotion on $5 socks. One buyer purchases two pairs of socks, so they pay $7.50 for both pairs (rather than the full price of $10). Your <b>totalDiscount</b> amount would be $2.50.',
    }).exactOptional(),
    totalSale: AmountSchema.meta({
      description:
        'This is the total monetary sales amount of all items sold in a promotion. <br><br>For example, suppose you\'re running a "Buy 1, get 1 at 50%" promotion on $5 socks. You make one sale where the buyer purchases only one pair of socks and they pay the full price of $5 (<b>baseSale</b>). You make a second sale where the buyer purchases two pairs of socks and they pay $7.50, for both pairs (<b>promotionSale</b>). Your <b>totalSale</b> would be $12.50. This value is calculated as follows:  <br><br><b>baseSale</b> + <b>promotionSale</b> = <b>totalSale</b>',
    }).exactOptional(),
  })
  .meta({ description: 'This type defines the fields in a promotion-level report.' })

export type PromotionReportDetail = z.infer<typeof PromotionReportDetailSchema>

export const PromotionsPagedCollectionSchema = z
  .object({
    href: z
      .string()
      .meta({ description: 'The URI of the current page of results from the result set.' })
      .exactOptional(),
    limit: z
      .int32()
      .meta({
        description:
          'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description:
          'The URI for the following page of results. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048',
      })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
      })
      .exactOptional(),
    prev: z
      .string()
      .meta({
        description:
          'The URI for the preceding page of results. This value is returned only if there is a previous page of results to display from the result set. <br><br><b>Max length</b>: 2048',
      })
      .exactOptional(),
    promotions: z
      .array(PromotionDetailSchema)
      .meta({
        description:
          'A list containing the details of each returned promotion. This includes all the information about the promotions except for the listings that are part of the promotions.',
      })
      .exactOptional(),
    total: z
      .int32()
      .meta({
        description:
          'The total number of items retrieved in the result set.  <br><br>If no items are found, this field is returned with a value of <code>0</code>.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the fields in a paginated result set of seller promotions. The response consists of 0 or more sequenced pages that are returned from the complete <i>result set</i>, where each page consists of 0 or more items.',
  })

export type PromotionsPagedCollection = z.infer<typeof PromotionsPagedCollectionSchema>

export const PromotionsReportPagedCollectionSchema = z
  .object({
    href: z
      .string()
      .meta({ description: 'The URI of the current page of results from the result set.' })
      .exactOptional(),
    limit: z
      .int32()
      .meta({
        description:
          'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description:
          'The URI for the following page of results. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048',
      })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
      })
      .exactOptional(),
    prev: z
      .string()
      .meta({
        description:
          'The URI for the preceding page of results. This value is returned only if there is a previous page of results to display from the result set. <br><br><b>Max length</b>: 2048',
      })
      .exactOptional(),
    promotionReports: z
      .array(PromotionReportDetailSchema)
      .meta({
        description: 'A list of <b>promotionReports</b> contained in the paginated result set.',
      })
      .exactOptional(),
    total: z
      .int32()
      .meta({
        description:
          'The total number of items retrieved in the result set.  <br><br>If no items are found, this field is returned with a value of <code>0</code>.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the fields in a paginated result set of promotion-level reports. The response consists of 0 or more sequenced pages that are returned from the complete <i>result set</i>, where each page consists of 0 or more items.',
  })

export type PromotionsReportPagedCollection = z.infer<typeof PromotionsReportPagedCollectionSchema>

export const ProposedBidSchema = z
  .object({
    currency: z
      .string()
      .meta({
        description:
          'The base currency applied to the <b>value</b> field to establish a monetary amount.  <br><br>The currency is represented as a 3-letter <a href="https://www.iso.org/iso-4217-currency-codes.html " title="https://www.iso.org " target="_blank">ISO 4217</a> currency code. For example, the code for the Canadian Dollar is <code>CAD</code>.  <br><br><b>Default:</b> The default currency of the eBay marketplace that hosts the listing. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/ba:CurrencyCodeEnum\'>eBay API documentation</a>',
      })
      .exactOptional(),
    rangeEnd: z
      .string()
      .meta({ description: 'The end of the range specified for the bid.' })
      .exactOptional(),
    rangeStart: z
      .string()
      .meta({ description: 'The start of the range specified for the bid.' })
      .exactOptional(),
    value: z.string().meta({ description: 'The value of the proposed bid.' }).exactOptional(),
  })
  .meta({
    description: 'A type that defines the data for a payment amount, such as the sale price.',
  })

export type ProposedBid = z.infer<typeof ProposedBidSchema>

export const ReportMetadataSchema = z
  .object({
    dimensionMetadata: z
      .array(DimensionMetadataSchema)
      .meta({ description: 'A list containing the metadata for the dimension used in the report.' })
      .exactOptional(),
    maxNumberOfDimensionsToRequest: z
      .int32()
      .meta({
        description:
          'The maximum number of dimensions that can be requested for the specified report type.',
      })
      .exactOptional(),
    maxNumberOfMetricsToRequest: z
      .int32()
      .meta({
        description:
          'The maximum number of metrics that can be requested for the specified report type.',
      })
      .exactOptional(),
    metricMetadata: z
      .array(MetricMetadataSchema)
      .meta({ description: 'A list containing the metadata for the metrics in the report.' })
      .exactOptional(),
    reportType: z
      .string()
      .meta({
        description:
          'The <b>report_type</b>, as specified in the request to create the report task.<br/><br/><span class="tablenote"><b>Note:</b> INVENTORY_PERFORMANCE_REPORT is not currently available; availability date is pending.</span> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/plr:ReportTypeEnum\'>eBay API documentation</a>',
      })
      .exactOptional(),
  })
  .meta({ description: 'This type defines the fields included in the report.' })

export type ReportMetadata = z.infer<typeof ReportMetadataSchema>

export const ReportMetadatasSchema = z
  .object({
    reportMetadata: z
      .array(ReportMetadataSchema)
      .meta({ description: 'A list of the metadata for the associated report type.' })
      .exactOptional(),
  })
  .meta({ description: 'This type defines the metadata used by the all report types.' })

export type ReportMetadatas = z.infer<typeof ReportMetadatasSchema>

export const ReportTaskSchema = z
  .object({
    campaignIds: z
      .array(z.string())
      .meta({
        description:
          "A list of IDs for the campaigns that are included in the report. A campaign ID is a unique eBay-assigned identifier of the campaign that's generated when the campaign is created.<br /><br />Call <b>getCampaigns</b> to return the current campaign IDs for a seller.",
      })
      .exactOptional(),
    dateFrom: z
      .string()
      .meta({
        description:
          'The date defining the start of the timespan covered by the report, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html " title="https://www.iso.org " target="_blank">ISO 8601</a> timestamp.',
      })
      .exactOptional(),
    dateTo: z
      .string()
      .meta({
        description:
          'The date defining the end of the timespan covered by the report, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html " title="https://www.iso.org " target="_blank">ISO 8601</a> timestamp.',
      })
      .exactOptional(),
    dimensions: z
      .array(DimensionSchema)
      .meta({ description: 'A list containing the dimension in the report.' })
      .exactOptional(),
    fundingModels: z
      .array(
        z
          .string()
          .meta({
            description:
              " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:FundingModelEnum'>eBay API documentation</a>",
          }),
      )
      .meta({
        description:
          'The funding model for the campaign that shall be included in the report.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> The default funding model for Promoted Listings reports is <code>COST_PER_SALE</code>.</span><br /><br /><b>Valid Values:</b><ul><li><code>COST_PER_SALE</code></li><li><code>COST_PER_CLICK</code></li></ul>',
      })
      .exactOptional(),
    inventoryReferences: z
      .array(InventoryReferenceSchema)
      .meta({
        description:
          'If supplied in the request, this field returns a list of the seller\'s inventory reference IDs included in the report.  <p>Each item is referenced by a pair of <b>inventoryRefernceID</b> and <b>inventoryReferenceType</b> values, where an inventory reference ID can be either a seller-defined <b>SKU</b> value or an <b>inventoryItemGroupKey</b>. An <b>inventoryItemGroupKey</b> is seller-defined ID for an inventory item group (a multiple-variation listing), and is created and used by the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a>.</p>',
      })
      .exactOptional(),
    listingIds: z
      .array(z.string())
      .meta({
        description:
          "If supplied in the request, this field returns a list of the listing IDs included in the report. A listing ID is an eBay-assigned ID that's generated when a listing is created.",
      })
      .exactOptional(),
    marketplaceId: z
      .string()
      .meta({
        description:
          "The ID of the eBay marketplace used by the report task. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    metricKeys: z
      .array(z.string())
      .meta({ description: 'A list of metrics for the report task.' })
      .exactOptional(),
    reportExpirationDate: z
      .string()
      .meta({
        description:
          'The date after which the report is no longer be available. Reports are available for 30 days and you cannot download a report after it has expired.  <br><br><b>Format (UTC): </b> yyyy-MM-ddThh:mm:ss.sssZ',
      })
      .exactOptional(),
    reportFormat: z
      .string()
      .meta({
        description:
          "Indicates the format of the report. Currently, only <code>TSV_GZIP</code> is supported. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:ReportFormatEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    reportHref: z
      .string()
      .meta({
        description:
          'The URL of the generated report, which can be used to download the report once it has been generated.',
      })
      .exactOptional(),
    reportId: z
      .string()
      .meta({ description: 'A unique eBay-assigned ID for the report.' })
      .exactOptional(),
    reportName: z
      .string()
      .meta({
        description:
          "An eBay-assigned name for the report that's created by the <b>createReportTask</b> call. This name is unique for the seller.",
      })
      .exactOptional(),
    reportTaskCompletionDate: z
      .string()
      .meta({
        description:
          'The date the report task completed the report generation.  <br><br><b>Format (UTC): </b> yyyy-MM-ddThh:mm:ss.sssZ',
      })
      .exactOptional(),
    reportTaskCreationDate: z
      .string()
      .meta({
        description:
          'The date the report task was created.  <br><br><b>Format (UTC): </b> yyyy-MM-ddThh:mm:ss.sssZ',
      })
      .exactOptional(),
    reportTaskExpectedCompletionDate: z
      .string()
      .meta({
        description:
          'The date the report task is expected to complete the report generation.  <br><br><b>Format (UTC): </b> yyyy-MM-ddThh:mm:ss.sssZ',
      })
      .exactOptional(),
    reportTaskId: z
      .string()
      .meta({
        description:
          'The unique eBay-assigned ID of the report task. This value is generated when the report task is created with a call to <b>createReportTask</b>.',
      })
      .exactOptional(),
    reportTaskStatus: z
      .string()
      .meta({
        description:
          "Indicates the current state of the report task. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:TaskStatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    reportTaskStatusMessage: z
      .string()
      .meta({ description: 'A status message with additional information about the report task.' })
      .exactOptional(),
    reportType: z
      .string()
      .meta({
        description:
          'Indicates type of report associated with the report task.<br/><br/><span class="tablenote"><b>Note:</b> INVENTORY_PERFORMANCE_REPORT is not currently available; availability date is pending.</span> For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/marketing/types/plr:ReportTypeEnum\'>eBay API documentation</a>',
      })
      .exactOptional(),
  })
  .meta({ description: 'This type defines the fields in a report task.' })

export type ReportTask = z.infer<typeof ReportTaskSchema>

export const ReportTaskPagedCollectionSchema = z
  .object({
    href: z
      .string()
      .meta({ description: 'The URI of the current page of results from the result set.' })
      .exactOptional(),
    limit: z
      .int32()
      .meta({
        description:
          'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description:
          'The URI for the following page of results. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048',
      })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</span>',
      })
      .exactOptional(),
    prev: z
      .string()
      .meta({
        description:
          'The URI for the preceding page of results. This value is returned only if there is a previous page of results to display from the result set. <br><br><b>Max length</b>: 2048',
      })
      .exactOptional(),
    reportTasks: z
      .array(ReportTaskSchema)
      .meta({
        description: 'A list of report tasks contained on this page from the paginated response.',
      })
      .exactOptional(),
    total: z
      .int32()
      .meta({
        description:
          'The total number of items retrieved in the result set.  <br><br>If no items are found, this field is returned with a value of <code>0</code>.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines the fields that paginate the reports tasks returned by the request. The entire <i>result set</i> consists of 0 or more sequenced <i>response pages</i>, where each page consists of 0 or more items from the complete result set.',
  })

export type ReportTaskPagedCollection = z.infer<typeof ReportTaskPagedCollectionSchema>

export const SuggestedBidsSchema = z
  .object({
    keywordText: z.string().meta({ description: 'The text for the keyword.' }).exactOptional(),
    matchType: z
      .string()
      .meta({
        description:
          "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    proposedBid: ProposedBidSchema.meta({
      description: 'The suggested bid associated with the keyword. ',
    }).exactOptional(),
  })
  .meta({ description: 'The suggested bid rate for the item.' })

export type SuggestedBids = z.infer<typeof SuggestedBidsSchema>

export const SuggestedKeywordsSchema = z
  .object({
    additionalInfo: z
      .array(AdditionalInfoSchema)
      .meta({
        description:
          'A container for the additional information and compiled insight data for suggested keywords. ',
      })
      .exactOptional(),
    keywordText: z.string().meta({ description: 'The text for the keyword.' }).exactOptional(),
    matchType: z
      .string()
      .meta({
        description:
          "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({ description: 'The suggested keywords for the item.' })

export type SuggestedKeywords = z.infer<typeof SuggestedKeywordsSchema>

export const SummaryReportResponseSchema = z
  .object({
    baseSale: AmountSchema.meta({
      description:
        'The total revenue from all the purchased items that were part of a promotion but <i>did not trigger</i> a discount during the promotion period.',
    }).exactOptional(),
    lastUpdated: z
      .string()
      .meta({ description: 'The date the report was generated.' })
      .exactOptional(),
    percentageSalesLift: z
      .string()
      .meta({
        description:
          'The percentage of the total dollar amount gained due to promotions. This value is calculated as follows:  <br><br><b>precentageSalesLift</b> = <b>promotionSale</b> / (<b>baseSale</b> + <b>promotionSale</b>)',
      })
      .exactOptional(),
    promotionSale: AmountSchema.meta({
      description:
        'The total revenue from all the purchased items that were part of a promotion and their purchase <i>did trigger</i> a discount during the promotion period.',
    }).exactOptional(),
    totalSale: AmountSchema.meta({
      description:
        "Total dollar sales amount of all the seller's listings, current to the date the report was generated.",
    }).exactOptional(),
  })
  .meta({
    description:
      'This type defines the fields in an Promotions Manager Summary report. Reports are formatted in JSON. For more details, see <a href="/api-docs/sell/static/marketing/pm-summary-reports.html">Reading item promotion Summary reports</a>.',
  })

export type SummaryReportResponse = z.infer<typeof SummaryReportResponseSchema>

export const TargetingItemsSchema = z
  .object({
    bases: z
      .array(ItemBasisSchema)
      .meta({ description: 'The metrics and additional information for the items.' })
      .exactOptional(),
    listingId: z
      .string()
      .meta({ description: 'The listing ID of the targeted item.' })
      .exactOptional(),
  })
  .meta({ description: 'A type that defines the targeted items.' })

export type TargetingItems = z.infer<typeof TargetingItemsSchema>

export const TargetedAdsPagedCollectionSchema = z
  .object({
    href: z
      .string()
      .meta({ description: 'The URI of the current page of results from the result set.' })
      .exactOptional(),
    limit: z
      .int32()
      .meta({
        description:
          'The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.',
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description:
          'The call URI that can be used to retrieve the next page in the result set. This value is returned only if there is an additional page of results to display from the result set.',
      })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p><b>Default:</b> 0</p><br><span class="tablenote"><b>Note: </b>The items in a paginated result set use a zero-based list, where the first item in the list has an offset of <code>0</code>.</span>',
      })
      .exactOptional(),
    prev: z
      .string()
      .meta({
        description:
          'The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results.',
      })
      .exactOptional(),
    suggestedItems: z
      .array(TargetingItemsSchema)
      .meta({ description: 'A list of suggested items in the paginated collection.' })
      .exactOptional(),
    total: z
      .int32()
      .meta({
        description:
          'The total number of items retrieved in the result set.<br /><br /><span class="tablenote"><b>Note: </b>If no items are found, this field is returned with a value of <code>0</code>.</span>',
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that defines the keywords of the paged collection.' })

export type TargetedAdsPagedCollection = z.infer<typeof TargetedAdsPagedCollectionSchema>

export const TargetedBidRequestSchema = z
  .object({
    keywords: z
      .array(KeywordRequestSchema)
      .meta({
        description:
          'A list of keywords in the paginated collection. <br /><br /><b>Maximum number of keywords: </b>500',
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that defines the targeted bid.' })

export type TargetedBidRequest = z.infer<typeof TargetedBidRequestSchema>

export const TargetedBidsPagedCollectionSchema = z
  .object({
    suggestedBids: z
      .array(SuggestedBidsSchema)
      .meta({ description: 'A list of bids in the paginated collection.' })
      .exactOptional(),
  })
  .meta({ description: 'A type that defines the keywords of the paged collection.' })

export type TargetedBidsPagedCollection = z.infer<typeof TargetedBidsPagedCollectionSchema>

export const TargetedKeywordRequestSchema = z
  .object({
    additionalInfo: z
      .array(
        z
          .string()
          .meta({
            description:
              " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdditionalInfoEnum'>eBay API documentation</a>",
          }),
      )
      .meta({
        description:
          'A field used to indicate whether additional information and insight data shall be provided for suggested keywords.<br /><br /><strong>Valid Value:</strong> <code>KEYWORD_INSIGHTS</code>',
      })
      .exactOptional(),
    exclusions: z
      .array(
        z
          .string()
          .meta({
            description:
              " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:ExclusionsEnum'>eBay API documentation</a>",
          }),
      )
      .meta({
        description:
          'A field used to indicate that the keywords already selected by sellers for the specified listing IDs should be filtered out of the response, and only new and unique keyword recommendations shall be returned.<br /><br /><strong>Valid Value:</strong> <code>ADOPTED_KEYWORDS</code>',
      })
      .exactOptional(),
    listingIds: z
      .array(z.string())
      .meta({
        description:
          'A set of comma-separated listing IDs in the paginated collection. <br /><br /><b>Maximum number of listings requested: </b>300',
      })
      .exactOptional(),
    matchType: z
      .string()
      .meta({
        description:
          "A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:MatchTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that provides details for the targeted keywords.' })

export type TargetedKeywordRequest = z.infer<typeof TargetedKeywordRequestSchema>

export const TargetedKeywordsPagedCollectionSchema = z
  .object({
    suggestedKeywords: z
      .array(SuggestedKeywordsSchema)
      .meta({
        description:
          'A list of suggested keywords in the paged collection. <p> <span class="tablenote"><strong>Note:</strong> A relevancy check with items already present in the ad-group is performed even if item IDs associated with the ad-group are not explicitly passed in the request.</span></p> ',
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that defines the keywords of the paged collection.' })

export type TargetedKeywordsPagedCollection = z.infer<typeof TargetedKeywordsPagedCollectionSchema>

export const UpdateAdGroupRequestSchema = z
  .object({
    adGroupStatus: z
      .string()
      .meta({
        description:
          "An enumeration value representing the current status of the ad group.<p>If the status of the ad is currently <code>ACTIVE</code>, you can change status to <code>PAUSED</code> or <code>ARCHIVED</code>. If ad group is currently in <code>PAUSED</code> status, you can change the status back to <code>ACTIVE</code>. Ads that are currently in <code>ARCHIVED</code> status cannot be made <code>ACTIVE</code> again.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdGroupStatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    defaultBid: AmountSchema.meta({
      description:
        'A bid amount that applies to all of the keywords in an ad group that do not have individual bids.',
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'The updated name for the specified ad group.' })
      .exactOptional(),
  })
  .meta({
    description: 'A type that contains the fields used by the <b>UpdateAdGroup</b> request.',
  })

export type UpdateAdGroupRequest = z.infer<typeof UpdateAdGroupRequestSchema>

export const UpdateAdrateStrategyRequestSchema = z
  .object({
    adRateStrategy: z
      .string()
      .meta({
        description:
          "The ad rate strategy that shall be applied to the campaign. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdRateStrategyEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    bidPercentage: z
      .string()
      .meta({
        description:
          'The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.  <br><br>The value specified here is also used to calculate the Promoted Listings fee. This percentage value is multiplied by the final sales price to determine the fee. <br><br>The Promoted Listings fee is determined at the time the transaction completes and the seller is assessed the fee only when an item sells through a Promoted Listings ad campaign. <br><br>The <b>bidPercentage</b> is a single precision value that is guided by the following rules: <ul><li>These values are <b>valid</b>:<br>&nbsp;&nbsp;&nbsp;<code>4.1</code>, &nbsp;&nbsp;&nbsp;<code>5.0</code>, &nbsp;&nbsp;&nbsp;<code>5.5</code>, ...</li>  <li>These values are <b>not valid</b>:<br /> &nbsp;&nbsp;&nbsp;<code>0.01</code>, &nbsp;&nbsp;&nbsp;<code>10.75</code>, &nbsp;&nbsp;&nbsp;<code>99.99</code>,<br /> &nbsp;&nbsp;&nbsp;and so on.</li></ul>This is the default bid percentage for the campaigns using the Cost Per Sale (CPS) funding model, and this value will be overridden by any ads in the campaign that have their own set bid percentages.<br /><br />If a bid percentage is not provided for an ad, eBay uses the default bid percentage of the associated campaign.<br /><br /><b>Minimum value:</b> 2.0 <br><b>Maximum value:</b> 100.0',
      })
      .exactOptional(),
    dynamicAdRatePreferences: z
      .array(DynamicAdRatePreferenceSchema)
      .meta({
        description:
          'A field that indicates whether a single, user-defined bid percentage (also known as the <i>ad rate</i>) should be used, or whether eBay should automatically adjust listings to maintain the daily suggested bid percentage.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Dynamic adjustment is only applicable when the <b>adRateStrategy</b> is set to <code>DYNAMIC</code>.</span><br /><b>Default:</b> <code>FIXED</code>',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A type that defines the request fields used to update the ad rate strategy for a Promoted Listings ad campaign.',
  })

export type UpdateAdrateStrategyRequest = z.infer<typeof UpdateAdrateStrategyRequestSchema>

export const UpdateBidPercentageRequestSchema = z
  .object({
    bidPercentage: z
      .string()
      .meta({
        description:
          'The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.  <br><br>The value specified here is also used to calculate the Promoted Listings fee. This percentage value is multiplied by the final sales price to determine the fee. <br><br>The Promoted Listings fee is determined at the time the transaction completes and the seller is assessed the fee only when an item sells through a Promoted Listings ad campaign. <br><br>The <b>bidPercentage</b> is a single precision value that is guided by the following rules: <ul><li>These values are <b>valid</b>:<br>&nbsp;&nbsp;&nbsp;<code>4.1</code>, &nbsp;&nbsp;&nbsp;<code>5.0</code>, &nbsp;&nbsp;&nbsp;<code>5.5</code>, ...</li>  <li>These values are <b>not valid</b>:<br /> &nbsp;&nbsp;&nbsp;<code>0.01</code>, &nbsp;&nbsp;&nbsp;<code>10.75</code>, &nbsp;&nbsp;&nbsp;<code>99.99</code>,<br /> &nbsp;&nbsp;&nbsp;and so on.</li></ul>This is default bid percentage for the campaigns using the Cost Per Sale (CPS) funding model, and this value will be overridden by any ads in the campaign that have their own set bid percentages.<br /><br />If a bid percentage is not provided for an ad, eBay uses the default bid percentage of the associated campaign.<br /><br /><b>Minimum value:</b> 2.0 <br><b>Maximum value:</b> 100.0',
      })
      .exactOptional(),
  })
  .meta({ description: 'This type specifies the bid percentage for an ad campaign.' })

export type UpdateBidPercentageRequest = z.infer<typeof UpdateBidPercentageRequestSchema>

export const UpdateCampaignBudgetRequestSchema = z
  .object({
    daily: BudgetRequestSchema.meta({
      description:
        'The daily budget limit for the Cost Per Click (CPC) Promoted Listings campaign. This will be a dollar value. All clicks using the keywords defined for the campaign will go towards expending the daily budget. Once the daily budget is exceeded for the campaign, all Promoted Listings under the campaign will be turned off until the next day.<br /><br /><b>Valid Values</b>:<ul><li><code>50.00</code></li><li><code>100.00</code></li></ul>',
    }).exactOptional(),
  })
  .meta({
    description: 'A type that contains the fields for the <b>UpdateCampaignBudget</b> request.',
  })

export type UpdateCampaignBudgetRequest = z.infer<typeof UpdateCampaignBudgetRequestSchema>

export const UpdateCampaignIdentificationRequestSchema = z
  .object({
    campaignName: z
      .string()
      .meta({
        description:
          "The new seller-defined name for the campaign. This value must be unique for the seller. <p>If you don't want to change the name of the campaign, specify the current campaign name in this field.<p>You can use any alphanumeric characters in the name, except the less than (&lt;) or greater than (&gt;) characters.</p><b>Max length: </b>80 characters.",
      })
      .exactOptional(),
    endDate: z
      .string()
      .meta({
        description:
          'The date and time the campaign ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). If this field is omitted, the campaign will have no defined end date, and will not end until the seller makes a decision to end the campaign with an <a href="/api-docs/sell/marketing/resources/campaign/methods/endCampaign">endCampaign</a> call, or if they update the campaign at a later time with an end date.<p>If you want to change only the end date of the campaign, you must specify the current campaign name, set the <b>endDate</b> as desired, and set the <b>startDate</b> to the actual start date of the campaign. This applies if the campaign status is <code>RUNNING</code> or <code>PAUSED</code>. You can retrieve the <b>startDate</b> using the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaign#response.startDate">getCampaign</a> method.</p> <p>Note that if you do not set a new end date in this call, any current endDate value will be set to null. To preserve the currently-set end date, you must specify the value again in your request.</p>',
      })
      .exactOptional(),
    startDate: z
      .string()
      .meta({
        description:
          'The new start date for the campaign, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>).<p>If the campaign status is <code>RUNNING</code> or <code>PAUSED</code>, the <b>startDate</b> must be specified and must be the actual start date of the campaign, even if you are only changing the <b>endDate</b>. You can retrieve the campaign\'s <b>startDate</b> using the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaign#response.startDate">getCampaign</a> method.</p><p>On the date specified, the service derives the keywords for each listing in the campaign, creates an ad for each listing, and associates each new ad with the campaign. The campaign starts after this process is completed. The amount of time it takes the service to start the campaign depends on the number of listings in the campaign.</p>  <p>Call <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> to retrieve the <b>campaign_id</b> and the campaign status (<code>RUNNING</code>, <code>PAUSED</code>, <code>ENDED</code>, and so on) for all the seller\'s campaigns.</p>',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type specifies the updated name, and start and end dates for an update-campaign request.',
  })

export type UpdateCampaignIdentificationRequest = z.infer<
  typeof UpdateCampaignIdentificationRequestSchema
>

export const UpdateKeywordRequestSchema = z
  .object({
    bid: AmountSchema.meta({
      description:
        'This container is used to set or change the bid for the keyword. Each time a listing is retrieved in search results using this keyword and clicked on, the seller will be charged this amount. Each click goes toward the daily budget set up for the CPC campaign. If the bid is not provided, then the default bid associated with the ad group is used.',
    }).exactOptional(),
    keywordStatus: z
      .string()
      .meta({
        description:
          "Include this field if you wish to change the status of the keyword. The status value specified here must be different than the keyword's current status. To confirm the current status of a keyword, you can use the <a href=\"/api-docs/sell/marketing/resources/keyword/methods/getKeyword\">getKeyword</a> method.</p><p>If the status of the ad is currently <code>ACTIVE</code>, you can change status to <code>PAUSED</code> or <code>ARCHIVED</code>. If ad group is currently in <code>PAUSED</code> status, you can change the status back to <code>ACTIVE</code>. Ads that are currently in <code>ARCHIVED</code> status cannot be made <code>ACTIVE</code> again. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:KeywordStatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that contains the fields for the <b>UpdateKeyword</b> request.' })

export type UpdateKeywordRequest = z.infer<typeof UpdateKeywordRequestSchema>

export const UpdateNegativeKeywordRequestSchema = z
  .object({
    negativeKeywordStatus: z
      .string()
      .meta({
        description:
          "A field that defines the status of the negative keyword. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordStatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({
    description: 'A type that contains the fields for the <b>UpdateNegativeKeyword</b> request.',
  })

export type UpdateNegativeKeywordRequest = z.infer<typeof UpdateNegativeKeywordRequestSchema>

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
  query: z.object({
    campaign_name: z.string().exactOptional(),
    campaign_status: z.string().exactOptional(),
    end_date_range: z.string().exactOptional(),
    funding_strategy: z.string().exactOptional(),
    limit: z.string().exactOptional(),
    offset: z.string().exactOptional(),
    start_date_range: z.string().exactOptional(),
  }),
  response: CampaignPagedCollectionResponseSchema,
})

export const postAdCampaignHandler = defineHandler({
  json: CreateCampaignRequestSchema.meta({
    description: 'This type defines the fields for the create campaign request.',
  }),
  response: z.object({}),
})

export const getAdCampaignFindCampaignByAdReferenceHandler = defineHandler({
  query: z.object({
    inventory_reference_id: z.string().exactOptional(),
    inventory_reference_type: z.string().exactOptional(),
    listing_id: z.string().exactOptional(),
  }),
  response: CampaignsSchema,
})

export const getAdCampaignGetCampaignByNameHandler = defineHandler({
  query: z.object({ campaign_name: z.string() }),
  response: CampaignSchema,
})

export const getAdCampaignCampaignIdHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  response: CampaignSchema,
})

export const deleteAdCampaignCampaignIdHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
})

export const getAdCampaignCampaignIdAdHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  query: z.object({
    ad_group_ids: z.string().exactOptional(),
    ad_status: z.string().exactOptional(),
    limit: z.string().exactOptional(),
    listing_ids: z.string().exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: AdPagedCollectionResponseSchema,
})

export const postAdCampaignCampaignIdAdHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  json: CreateAdRequestSchema.meta({
    description:
      'This request object defines the fields used in the <b>createAdByListingId</b> request.',
  }),
  response: z.object({}),
})

export const getAdCampaignCampaignIdAdAdIdHandler = defineHandler({
  param: z.object({ ad_id: z.string(), campaign_id: z.string() }),
  response: AdSchema,
})

export const deleteAdCampaignCampaignIdAdAdIdHandler = defineHandler({
  param: z.object({ ad_id: z.string(), campaign_id: z.string() }),
})

export const postAdCampaignCampaignIdAdAdIdUpdateBidHandler = defineHandler({
  param: z.object({ ad_id: z.string(), campaign_id: z.string() }),
  json: UpdateBidPercentageRequestSchema.meta({
    description: 'This type defines the fields for the <b>updateBid</b> request.',
  }),
})

export const getAdCampaignCampaignIdAdGroupHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  query: z.object({
    ad_group_status: z.string().exactOptional(),
    limit: z.string().exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: AdGroupPagedCollectionResponseSchema,
})

export const postAdCampaignCampaignIdAdGroupHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  json: CreateAdGroupRequestSchema.meta({
    description: 'This type defines the fields for the <b>createAdGroup</b> request.',
  }),
  response: z.object({}),
})

export const getAdCampaignCampaignIdAdGroupAdGroupIdHandler = defineHandler({
  param: z.object({ ad_group_id: z.string(), campaign_id: z.string() }),
  response: AdGroupSchema,
})

export const putAdCampaignCampaignIdAdGroupAdGroupIdHandler = defineHandler({
  param: z.object({ ad_group_id: z.string(), campaign_id: z.string() }),
  json: UpdateAdGroupRequestSchema.meta({
    description: 'This type defines the fields for the <b>UpdateAdGroup</b> request.',
  }),
})

export const postAdCampaignCampaignIdAdGroupAdGroupIdSuggestBidsHandler = defineHandler({
  param: z.object({ ad_group_id: z.string(), campaign_id: z.string() }),
  json: TargetedBidRequestSchema.meta({
    description: 'The data requested to retrieve the suggested bids.',
  }),
  response: TargetedBidsPagedCollectionSchema,
})

export const postAdCampaignCampaignIdAdGroupAdGroupIdSuggestKeywordsHandler = defineHandler({
  param: z.object({ ad_group_id: z.string(), campaign_id: z.string() }),
  json: TargetedKeywordRequestSchema.meta({
    description: 'The required data to retrieve suggested keywords.',
  }),
  response: TargetedKeywordsPagedCollectionSchema,
})

export const postAdCampaignCampaignIdBulkCreateAdsByInventoryReferenceHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  json: BulkCreateAdsByInventoryReferenceRequestSchema.meta({
    description:
      'The container for the bulk request to create ads for eBay inventory reference IDs. eBay inventory reference IDs are seller-defined IDs used by theInventory API.',
  }),
  response: BulkCreateAdsByInventoryReferenceResponseSchema,
})

export const postAdCampaignCampaignIdBulkCreateAdsByListingIdHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  json: BulkCreateAdRequestSchema.meta({
    description:
      'The container for the bulk request to create ads for eBay listing IDs. eBay listing IDs are generated by the Trading API and Inventory API when the listing is created on eBay.',
  }),
  response: BulkAdResponseSchema,
})

export const postAdCampaignCampaignIdBulkCreateKeywordHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  json: BulkCreateKeywordRequestSchema.meta({
    description: 'A type that defines the fields for the bulk request to create keywords.',
  }),
  response: BulkCreateKeywordResponseSchema,
})

export const postAdCampaignCampaignIdBulkDeleteAdsByInventoryReferenceHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  json: BulkDeleteAdsByInventoryReferenceRequestSchema.meta({
    description:
      'This request works with listings created via the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a>.<br /><br />The request is to delete a set of ads in bulk, as specified by a list of inventory reference IDs from the specified campaign.',
  }),
  response: BulkDeleteAdsByInventoryReferenceResponseSchema,
})

export const postAdCampaignCampaignIdBulkDeleteAdsByListingIdHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  json: BulkDeleteAdRequestSchema.meta({
    description:
      'This request object defines the fields for the <b>bulkDeleteAdsByListingId</b> request.',
  }),
  response: BulkDeleteAdResponseSchema,
})

export const postAdCampaignCampaignIdBulkUpdateAdsBidByInventoryReferenceHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  json: BulkCreateAdsByInventoryReferenceRequestSchema.meta({
    description:
      'This request object defines the fields for the <b>BulkCreateAdsByInventoryReference</b> request.',
  }),
  response: BulkUpdateAdsByInventoryReferenceResponseSchema,
})

export const postAdCampaignCampaignIdBulkUpdateAdsBidByListingIdHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  json: BulkCreateAdRequestSchema.meta({
    description:
      'This request object defines the fields for the <b>BulkCreateAdsByListingId</b> request.',
  }),
  response: BulkAdUpdateResponseSchema,
})

export const postAdCampaignCampaignIdBulkUpdateAdsStatusHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  json: BulkUpdateAdStatusRequestSchema.meta({
    description: 'The bulk request to update the ads.',
  }),
  response: BulkAdUpdateStatusResponseSchema,
})

export const postAdCampaignCampaignIdBulkUpdateAdsStatusByListingIdHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  json: BulkUpdateAdStatusByListingIdRequestSchema.meta({
    description: 'The bulk request to update ads.',
  }),
  response: BulkAdUpdateStatusByListingIdResponseSchema,
})

export const postAdCampaignCampaignIdBulkUpdateKeywordHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  json: BulkUpdateKeywordRequestSchema.meta({
    description: 'A type that defines the fields for the bulk request to update keywords.',
  }),
  response: BulkUpdateKeywordResponseSchema,
})

export const postAdCampaignCampaignIdCloneHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  json: CloneCampaignRequestSchema.meta({
    description: 'This type defines the fields for a clone campaign request.',
  }),
  response: z.object({}),
})

export const postAdCampaignCampaignIdCreateAdsByInventoryReferenceHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  json: CreateAdsByInventoryReferenceRequestSchema.meta({
    description:
      'This request object defines the fields used in the <b>createAdsByInventoryReference</b> request.',
  }),
  response: AdReferencesSchema,
})

export const postAdCampaignCampaignIdDeleteAdsByInventoryReferenceHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  json: DeleteAdsByInventoryReferenceRequestSchema.meta({
    description:
      'This request object defines the fields for the <b>deleteAdsByInventoryReference</b> request.',
  }),
  response: AdIdsSchema,
})

export const postAdCampaignCampaignIdEndHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
})

export const getAdCampaignCampaignIdGetAdsByInventoryReferenceHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  query: z.object({ inventory_reference_id: z.string(), inventory_reference_type: z.string() }),
  response: AdsSchema,
})

export const getAdCampaignCampaignIdKeywordHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  query: z.object({
    ad_group_ids: z.string().exactOptional(),
    keyword_status: z.string().exactOptional(),
    limit: z.string().exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: KeywordPagedCollectionResponseSchema,
})

export const postAdCampaignCampaignIdKeywordHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  json: CreateKeywordRequestSchema.meta({
    description: 'A type that defines the fields for the request to create a keyword.',
  }),
  response: z.object({}),
})

export const getAdCampaignCampaignIdKeywordKeywordIdHandler = defineHandler({
  param: z.object({ campaign_id: z.string(), keyword_id: z.string() }),
  response: KeywordSchema,
})

export const putAdCampaignCampaignIdKeywordKeywordIdHandler = defineHandler({
  param: z.object({ campaign_id: z.string(), keyword_id: z.string() }),
  json: UpdateKeywordRequestSchema.meta({
    description: 'A type that defines the fields for the request to update a keyword.',
  }),
})

export const postAdCampaignCampaignIdPauseHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
})

export const postAdCampaignCampaignIdResumeHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
})

export const getAdCampaignCampaignIdSuggestItemsHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  query: z.object({
    category_ids: z.string().exactOptional(),
    limit: z.string().exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: TargetedAdsPagedCollectionSchema,
})

export const postAdCampaignCampaignIdUpdateAdRateStrategyHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  json: UpdateAdrateStrategyRequestSchema.meta({
    description:
      'This type defines the request fields for the ad rate strategy that shall be updated.',
  }),
})

export const postAdCampaignCampaignIdUpdateCampaignBudgetHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  json: UpdateCampaignBudgetRequestSchema.meta({
    description:
      'This type defines the request fields for the budget details that shall be updated.',
  }),
})

export const postAdCampaignCampaignIdUpdateCampaignIdentificationHandler = defineHandler({
  param: z.object({ campaign_id: z.string() }),
  json: UpdateCampaignIdentificationRequestSchema.meta({
    description:
      'This type defines the fields to update the campaign name and start and end dates.',
  }),
})

export const getAdReportReportIdHandler = defineHandler({
  param: z.object({ report_id: z.string() }),
})

export const getAdReportMetadataHandler = defineHandler({ response: ReportMetadatasSchema })

export const getAdReportMetadataReportTypeHandler = defineHandler({
  param: z.object({ report_type: z.string() }),
  response: ReportMetadataSchema,
})

export const getAdReportTaskHandler = defineHandler({
  query: z.object({
    limit: z.string().exactOptional(),
    offset: z.string().exactOptional(),
    report_task_statuses: z.string().exactOptional(),
  }),
  response: ReportTaskPagedCollectionSchema,
})

export const postAdReportTaskHandler = defineHandler({
  json: CreateReportTaskSchema.meta({
    description: 'The container for the fields that define the report task.',
  }),
})

export const getAdReportTaskReportTaskIdHandler = defineHandler({
  param: z.object({ report_task_id: z.string() }),
  response: ReportTaskSchema,
})

export const deleteAdReportTaskReportTaskIdHandler = defineHandler({
  param: z.object({ report_task_id: z.string() }),
})

export const postBulkCreateNegativeKeywordHandler = defineHandler({
  json: BulkCreateNegativeKeywordRequestSchema.meta({
    description: 'A type that defines the fields for the bulk request to create negative keywords.',
  }),
  response: BulkCreateNegativeKeywordResponseSchema,
})

export const postBulkUpdateNegativeKeywordHandler = defineHandler({
  json: BulkUpdateNegativeKeywordRequestSchema.meta({
    description:
      'A type that defines the fields for the bulk request to update negative keyword statuses.',
  }),
  response: BulkUpdateNegativeKeywordResponseSchema,
})

export const postItemPriceMarkdownHandler = defineHandler({
  json: ItemPriceMarkdownSchema.meta({
    description: 'This type defines the fields that describe an item price markdown promotion.',
  }),
  response: z.object({}),
})

export const getItemPriceMarkdownPromotionIdHandler = defineHandler({
  param: z.object({ promotion_id: z.string() }),
  response: ItemPriceMarkdownSchema,
})

export const putItemPriceMarkdownPromotionIdHandler = defineHandler({
  param: z.object({ promotion_id: z.string() }),
  json: ItemPriceMarkdownSchema.meta({
    description: 'This type defines the fields that describe an item price markdown promotion.',
  }),
  response: z.object({}),
})

export const deleteItemPriceMarkdownPromotionIdHandler = defineHandler({
  param: z.object({ promotion_id: z.string() }),
})

export const postItemPromotionHandler = defineHandler({
  json: ItemPromotionSchema.meta({
    description: 'This type defines the fields that describe an item promotion.',
  }),
  response: BaseResponseSchema,
})

export const getItemPromotionPromotionIdHandler = defineHandler({
  param: z.object({ promotion_id: z.string() }),
  response: ItemPromotionResponseSchema,
})

export const putItemPromotionPromotionIdHandler = defineHandler({
  param: z.object({ promotion_id: z.string() }),
  json: ItemPromotionSchema.meta({
    description: 'This type defines the fields that describe an item promotion.',
  }),
  response: BaseResponseSchema,
})

export const deleteItemPromotionPromotionIdHandler = defineHandler({
  param: z.object({ promotion_id: z.string() }),
})

export const getNegativeKeywordHandler = defineHandler({
  query: z.object({
    ad_group_ids: z.string().exactOptional(),
    campaign_ids: z.string().exactOptional(),
    limit: z.string().exactOptional(),
    negative_keyword_status: z.string().exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: NegativeKeywordPagedCollectionResponseSchema,
})

export const postNegativeKeywordHandler = defineHandler({
  json: CreateNegativeKeywordRequestSchema.meta({
    description: 'A type that defines the fields for the request to create a negative keyword.',
  }),
  response: z.object({}),
})

export const getNegativeKeywordNegativeKeywordIdHandler = defineHandler({
  param: z.object({ negative_keyword_id: z.string() }),
  response: NegativeKeywordSchema,
})

export const putNegativeKeywordNegativeKeywordIdHandler = defineHandler({
  param: z.object({ negative_keyword_id: z.string() }),
  json: UpdateNegativeKeywordRequestSchema.meta({
    description: 'A type that defines the fields for the request to update a negative keyword.',
  }),
})

export const getPromotionHandler = defineHandler({
  query: z.object({
    limit: z.string().exactOptional(),
    marketplace_id: z.string(),
    offset: z.string().exactOptional(),
    promotion_status: z.string().exactOptional(),
    promotion_type: z.string().exactOptional(),
    q: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: PromotionsPagedCollectionSchema,
})

export const getPromotionPromotionIdGetListingSetHandler = defineHandler({
  param: z.object({ promotion_id: z.string() }),
  query: z.object({
    limit: z.string().exactOptional(),
    offset: z.string().exactOptional(),
    q: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    status: z.string().exactOptional(),
  }),
  response: ItemsPagedCollectionSchema,
})

export const postPromotionPromotionIdPauseHandler = defineHandler({
  param: z.object({ promotion_id: z.string() }),
})

export const postPromotionPromotionIdResumeHandler = defineHandler({
  param: z.object({ promotion_id: z.string() }),
})

export const getPromotionReportHandler = defineHandler({
  query: z.object({
    limit: z.string().exactOptional(),
    marketplace_id: z.string(),
    offset: z.string().exactOptional(),
    promotion_status: z.string().exactOptional(),
    promotion_type: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PromotionsReportPagedCollectionSchema,
})

export const getPromotionSummaryReportHandler = defineHandler({
  query: z.object({ marketplace_id: z.string() }),
  response: SummaryReportResponseSchema,
})
