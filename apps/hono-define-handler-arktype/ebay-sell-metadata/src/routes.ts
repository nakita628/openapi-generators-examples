import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AutomotivePartsCompatibilityPolicySchema = type({
  'categoryId?': type('string').describe(
    'The category ID to which the automotive-parts-compatibility policies apply.',
  ),
  'categoryTreeId?': type('string').describe(
    'A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this root node of the tree.    <br><br>A <i>category tree</i> is a hierarchical framework of eBay categories that begins at the root node of the tree and extends to include all the child nodes in the tree. Each child node in the tree is an eBay category that is represented by a unique <b>categoryId</b> value. Within a category tree, the root node has no parent node and <i>leaf nodes</i> are nodes that have no child nodes.',
  ),
  'compatibilityBasedOn?': type('string').describe(
    "Indicates whether the category supports parts compatibility by either <code>ASSEMBLY</code> or by <code>SPECIFICATION</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:CompatibilityTypeEnum'>eBay API documentation</a>",
  ),
  'compatibleVehicleTypes?': type(
    type('string').describe(
      " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:CompatibleVehicleTypeEnum'>eBay API documentation</a>",
    ),
  )
    .array()
    .describe(
      'Indicates the compatibility classification of the part based on high-level vehicle types.',
    ),
  'maxNumberOfCompatibleVehicles?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Specifies the maximum number of compatible vehicle-applications allowed per item.'),
})

export type AutomotivePartsCompatibilityPolicy =
  typeof AutomotivePartsCompatibilityPolicySchema.infer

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

export const AutomotivePartsCompatibilityPolicyResponseSchema = type({
  'automotivePartsCompatibilityPolicies?': type(AutomotivePartsCompatibilityPolicySchema)
    .array()
    .describe(
      'A list of category IDs and the automotive-parts-compatibility policies for each of the listed categories.',
    ),
  'warnings?': type(ErrorSchema)
    .array()
    .describe(
      'A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request.',
    ),
})

export type AutomotivePartsCompatibilityPolicyResponse =
  typeof AutomotivePartsCompatibilityPolicyResponseSchema.infer

export const ExtendedProducerResponsibilitySchema = type({
  'enabledForVariations?': type('boolean').describe(
    'An indication of whether the attribute can be enabled for listing variations.<br /><br />If the value is <code>true</code>, the attribute may be specified at the variation level.',
  ),
  'name?': type('string').describe(
    "The name of the attribute included in the policy. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:ExtendedProducerResponsibilityEnum'>eBay API documentation</a>",
  ),
  'usage?': type('string').describe(
    "The usage guidelines for the attribute, in the specified marketplace. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:GenericUsageEnum'>eBay API documentation</a>",
  ),
}).describe('A type that defines the attributes of an Extended Producer Responsibility policy.')

export type ExtendedProducerResponsibility = typeof ExtendedProducerResponsibilitySchema.infer

export const ExtendedProducerResponsibilityPolicySchema = type({
  'categoryId?': type('string').describe(
    'The unique identifier for the category under which the policy applies.',
  ),
  'categoryTreeId?': type('string').describe(
    'The unique identifier for the category tree under which the policy applies.',
  ),
  'supportedAttributes?': type(ExtendedProducerResponsibilitySchema)
    .array()
    .describe(
      'The details regarding the attributes included in the policy, such as their usage guidelines and whether they can be specified at the listing variation level.',
    ),
}).describe('A type that defines the Extended Producer Responsibility policy.')

export type ExtendedProducerResponsibilityPolicy =
  typeof ExtendedProducerResponsibilityPolicySchema.infer

export const ExtendedProducerResponsibilityPolicyResponseSchema = type({
  'extendedProducerResponsibilities?': type(ExtendedProducerResponsibilityPolicySchema)
    .array()
    .describe(
      'An array of response fields detailing the Extended Producer Responsibility policies supported for the specified marketplace.',
    ),
  'warnings?': type(ErrorSchema)
    .array()
    .describe('A collection of warnings generated for the request.'),
}).describe(
  'A type that defines the response fields for the <b>getExtendedProducerResponsibilityPolicies</b> method.',
)

export type ExtendedProducerResponsibilityPolicyResponse =
  typeof ExtendedProducerResponsibilityPolicyResponseSchema.infer

export const HazardStatementSchema = type({
  'statementDescription?': type('string').describe(
    "The description of the statement localized to the default language of the marketplace. For sample values, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Hazard'>Hazard statement sample values</a>.",
  ),
  'statementId?': type('string').describe(
    "The identifier of the statement. For sample values, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Hazard'>Hazard statement sample values</a>.",
  ),
}).describe('A type that describes hazard statements for hazardous materials labels')

export type HazardStatement = typeof HazardStatementSchema.infer

export const PictogramSchema = type({
  'pictogramDescription?': type('string').describe(
    "The description of the pictogram localized to the default language of the marketplace. For sample values, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Pictogra'>Pictogram sample values</a>.",
  ),
  'pictogramId?': type('string').describe(
    "The identifier of the pictogram. For sample values, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Pictogra'>Pictogram sample values</a>.",
  ),
  'pictogramUrl?': type('string').describe('The URL of the pictogram.'),
}).describe('A type that describes pictograms for hazardous materials labels.')

export type Pictogram = typeof PictogramSchema.infer

export const SignalWordSchema = type({
  'signalWordDescription?': type('string').describe(
    "The description of the signal word localized to the default language of the marketplace. For more information, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Signal'>Signal word information</a>.",
  ),
  'signalWordId?': type('string').describe(
    "The identifier of the signal word. For more information, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Signal'>Signal word information</a>.",
  ),
}).describe('A type that describes signal words for hazardous materials labels.')

export type SignalWord = typeof SignalWordSchema.infer

export const HazardousMaterialDetailsResponseSchema = type({
  'pictograms?': type(PictogramSchema)
    .array()
    .describe(
      'This array contains of available hazardous materials hazard pictograms for the specified marketplace.',
    ),
  'signalWords?': type(SignalWordSchema)
    .array()
    .describe(
      'This array contains available hazardous materials signal words for the specified marketplace.',
    ),
  'statements?': type(HazardStatementSchema)
    .array()
    .describe(
      'This array contains available hazardous materials hazard statements for the specified marketplace.',
    ),
}).describe(
  'A type that defines the response fields for the <b>getHazardousMaterialsLabels</b> method.',
)

export type HazardousMaterialDetailsResponse = typeof HazardousMaterialDetailsResponseSchema.infer

export const ItemConditionSchema = type({
  'conditionDescription?': type('string').describe(
    'The human-readable label for the condition (e.g., "New"). This value is typically localized for each site.  <br><br>Note that the display name can vary by category. For example, the description for condition ID <code>1000</code> could be called "New: with Tags" in one category and "Brand New" in another. For details on condition IDs and descriptions, see <a href=\'/api-docs/sell/static/metadata/condition-id-values.html\'>Item condition ID and name values</a>.',
  ),
  'conditionId?': type('string').describe(
    "The ID value of the selected item condition. For information on the supported condition ID values, see <a href='/api-docs/sell/static/metadata/condition-id-values.html'>Item condition ID and name values</a>.",
  ),
  'usage?': type('string').describe(
    "The value returned in this field indicates if there are any usage restrictions or requirements for the corresponding item condition in the corresponding category.<br /><br /><span class=\"tablenote\"><b>Note:</b> Currently, the only supported value is 'RESTRICTED', and this field will only be returned for the following conditions: 2000, 2010, 2020, 2030. Sellers must be pre-approved to use any of these item conditions.</span> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:UsageEnum'>eBay API documentation</a>",
  ),
}).describe(
  "<span class=\"tablenote\"><b>Note: </b>In all eBay marketplaces, Condition ID 2000 now maps to an item condition of 'Certified Refurbished', and not 'Manufacturer Refurbished'. To list an item as 'Certified Refurbished', a seller must be pre-qualified by eBay for this feature. Any seller who is not eligible for this feature will be blocked if they try to create a new listing or revise an existing listing with this item condition. Any active listings on any eBay marketplace that had 'Manufacturer Refurbished' as the item condition should have been automatically updated by eBay to the 'Seller Refurbished' item condition (Condition ID 2500). <br><br> Any seller that is interested in eligibility requirements to list with 'Certified Refurbished' should see the <a href=\"https://pages.ebay.com/seller-center/listing-and-marketing/certified-refurbished-program.html \" target=\"_blank\">Certified refurbished program</a> page in Seller Center. </span>",
)

export type ItemCondition = typeof ItemConditionSchema.infer

export const ItemConditionPolicySchema = type({
  'categoryId?': type('string').describe(
    'The category ID to which the item-condition policy applies.',
  ),
  'categoryTreeId?': type('string').describe(
    'A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this root node of the tree.    <br><br>A <i>category tree</i> is a hierarchical framework of eBay categories that begins at the root node of the tree and extends to include all the child nodes in the tree. Each child node in the tree is an eBay category that is represented by a unique <b>categoryId</b> value. Within a category tree, the root node has no parent node and <i>leaf nodes</i> are nodes that have no child nodes.',
  ),
  'itemConditionRequired?': type('boolean').describe(
    'This flag denotes whether or not you must list the item condition in a listing for the specified category. If set to <code>true</code>, you must specify an item condition for the associated category.',
  ),
  'itemConditions?': type(ItemConditionSchema)
    .array()
    .describe(
      'The item-condition values allowed in the category.<br /><br /><span class="tablenote"><b>Note:</b> The ‘Seller Refurbished’ item condition (condition ID 2500) has been replaced by the \'Excellent - Refurbished\', \'Very Good - Refurbished\', and \'Good - Refurbished\' item conditions in a select number of eBay marketplaces and categories. See the <a href="/api-docs/sell/static/metadata/condition-id-values.html#Category " target="_blank "> eBay Refurbished Program - Category and marketplace support</a> topic for more details.<br/><br/>Similar to the ‘Certified Refurbished’ item condition (condition ID 2000), a seller’s OAuth user token will have to be used instead of an OAuth application token, since each seller must  go through an application and qualification process before using any of these new refurbished item conditions in supported categories. If a seller is not qualified to use the new refurbished item conditions, these item condition values will not be returned by <b>getItemConditionPolicies</b>.</span>',
    ),
})

export type ItemConditionPolicy = typeof ItemConditionPolicySchema.infer

export const ItemConditionPolicyResponseSchema = type({
  'itemConditionPolicies?': type(ItemConditionPolicySchema)
    .array()
    .describe(
      "A list of category IDs and the policies for how to indicate an item's condition in each of the listed categories.",
    ),
  'warnings?': type(ErrorSchema)
    .array()
    .describe(
      'A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request.',
    ),
})

export type ItemConditionPolicyResponse = typeof ItemConditionPolicyResponseSchema.infer

export const ListingStructurePolicySchema = type({
  'categoryId?': type('string').describe(
    'The category ID to which the listing-structure policy applies.',
  ),
  'categoryTreeId?': type('string').describe(
    'A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this root node of the tree.    <br><br>A <i>category tree</i> is a hierarchical framework of eBay categories that begins at the root node of the tree and extends to include all the child nodes in the tree. Each child node in the tree is an eBay category that is represented by a unique <b>categoryId</b> value. Within a category tree, the root node has no parent node and <i>leaf nodes</i> are nodes that have no child nodes.',
  ),
  'variationsSupported?': type('boolean').describe(
    'This flag denotes whether or not the associated category supports listings with item variations. If set to <code>true</code>, the category does support item variations.',
  ),
})

export type ListingStructurePolicy = typeof ListingStructurePolicySchema.infer

export const ListingStructurePolicyResponseSchema = type({
  'listingStructurePolicies?': type(ListingStructurePolicySchema)
    .array()
    .describe(
      'Returns a list of category IDs plus a flag indicating whether or not each listed category supports item variations.',
    ),
  'warnings?': type(ErrorSchema)
    .array()
    .describe(
      'A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request.',
    ),
})

export type ListingStructurePolicyResponse = typeof ListingStructurePolicyResponseSchema.infer

export const NegotiatedPricePolicySchema = type({
  'bestOfferAutoAcceptEnabled?': type('boolean').describe(
    'This flag denotes whether or not the category supports the setting of a price at which best offers are automatically accepted. If set to <code>true</code>, the category does support the setting of an automatic price for best-offers.',
  ),
  'bestOfferAutoDeclineEnabled?': type('boolean').describe(
    'This flag denotes whether or not the category supports the setting of an auto-decline price for best offers. If set to <code>true</code>, the category does support the setting of an automatic-decline price for best-offers.',
  ),
  'bestOfferCounterEnabled?': type('boolean').describe(
    'This flag denotes whether or not the category supports the setting for an automatic counter-offer on best offers. If set to <code>true</code>, the category does support the setting of an automatic counter-offer price for best-offers.',
  ),
  'categoryId?': type('string').describe(
    'The category ID to which the negotiated-price policies apply.',
  ),
  'categoryTreeId?': type('string').describe(
    'A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this root node of the tree.    <br><br>A <i>category tree</i> is a hierarchical framework of eBay categories that begins at the root node of the tree and extends to include all the child nodes in the tree. Each child node in the tree is an eBay category that is represented by a unique <b>categoryId</b> value. Within a category tree, the root node has no parent node and <i>leaf nodes</i> are nodes that have no child nodes.',
  ),
})

export type NegotiatedPricePolicy = typeof NegotiatedPricePolicySchema.infer

export const NegotiatedPricePolicyResponseSchema = type({
  'negotiatedPricePolicies?': type(NegotiatedPricePolicySchema)
    .array()
    .describe(
      'A list of category IDs and the policies related to negotiated-price items for each of the listed categories.',
    ),
  'warnings?': type(ErrorSchema)
    .array()
    .describe(
      'A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request.',
    ),
})

export type NegotiatedPricePolicyResponse = typeof NegotiatedPricePolicyResponseSchema.infer

export const TimeDurationSchema = type({
  'unit?': type('string').describe(
    "A time-measurement unit that specifies a singular period of time.  <br><br>A span of time is defined when you apply the value specified in the <b>value</b> field to the value specified for <b>unit</b>.  <br><br>Time-measurement units can be YEAR, MONTH, DAY, and so on. See <b>TimeDurationUnitEnum</b> for a complete list of possible time-measurement units. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/ba:TimeDurationUnitEnum'>eBay API documentation</a>",
  ),
  'value?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer that represents an amount of time, as measured by the time-measurement unit specified in the <b>unit</b> field.',
  ),
}).describe(
  'A complex type that specifies a period of time using a specified time-measurement unit.',
)

export type TimeDuration = typeof TimeDurationSchema.infer

export const ReturnPolicyDetailsSchema = type({
  'policyDescriptionEnabled?': type('boolean').describe(
    "If set to <code>true</code>, this flag indicates you can supply a detailed return policy description within your return policy (for example, by populating the <b>returnInstructions</b> field in the Account API's <b>createReturnPolicy</b>). User-supplied return policy details are allowed only in the DE, ES, FR, and IT marketplaces.",
  ),
  'refundMethods?': type(
    type('string').describe(
      " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:RefundMethodEnum'>eBay API documentation</a>",
    ),
  )
    .array()
    .describe('A list of refund methods allowed for the associated category.'),
  'returnMethods?': type(
    type('string').describe(
      " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:ReturnMethodEnum'>eBay API documentation</a>",
    ),
  )
    .array()
    .describe('A list of return methods allowed for the associated category.'),
  'returnPeriods?': type(TimeDurationSchema)
    .array()
    .describe(
      'A list of return periods allowed for the associated category.  <br><br>Note that different APIs require you to enter the return period in different ways. For example, the Account API uses the complex <b>TimeDuration</b> type, which takes two values (a <b>unit</b> and a <b>value</b>), whereas the Trading API takes a single value (such as <code>Days_30</code>).',
    ),
  'returnShippingCostPayers?': type(
    type('string').describe(
      " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:ReturnShippingCostPayerEnum'>eBay API documentation</a>",
    ),
  )
    .array()
    .describe(
      'A list of allowed values for who pays for the return shipping cost.  <br><br>Note that for SNAD returns, the seller is always responsible for the return shipping cost.',
    ),
  'returnsAcceptanceEnabled?': type('boolean').describe(
    'If set to <code>true</code>, this flag indicates the seller can configure how they handle domestic returns.',
  ),
}).describe(
  'This container defines the category policies that relate to domestic and international return policies (the return shipping is made via a domestic or an international shipping service, respectively).',
)

export type ReturnPolicyDetails = typeof ReturnPolicyDetailsSchema.infer

export const ReturnPolicySchema = type({
  'categoryId?': type('string').describe('The category ID to which the return policies apply.'),
  'categoryTreeId?': type('string').describe(
    'A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this root node of the tree.    <br><br>A <i>category tree</i> is a hierarchical framework of eBay categories that begins at the root node of the tree and extends to include all the child nodes in the tree. Each child node in the tree is an eBay category that is represented by a unique <b>categoryId</b> value. Within a category tree, the root node has no parent node and <i>leaf nodes</i> are nodes that have no child nodes.',
  ),
  'domestic?': ReturnPolicyDetailsSchema.describe(
    'This complex type defines the category policies related to domestic item returns.',
  ),
  'international?': ReturnPolicyDetailsSchema.describe(
    'This complex type defines the category policies related to international item returns.',
  ),
  'required?': type('boolean').describe(
    'If set to <code>true</code>, this flag indicates that you must specify a return policy for items listed in the associated category.  <br><br>Note that not accepting returns (setting <b>returnsAcceptedEnabled</b> to <code>false</code>) is a valid return policy.',
  ),
})

export type ReturnPolicy = typeof ReturnPolicySchema.infer

export const ReturnPolicyResponseSchema = type({
  'returnPolicies?': type(ReturnPolicySchema)
    .array()
    .describe(
      'A list of elements, where each contains a category ID and a flag that indicates whether or not listings in that category require a return policy.',
    ),
  'warnings?': type(ErrorSchema)
    .array()
    .describe(
      'A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request.',
    ),
})

export type ReturnPolicyResponse = typeof ReturnPolicyResponseSchema.infer

export const SalesTaxJurisdictionSchema = type({
  'salesTaxJurisdictionId?': type('string').describe('The unique ID for a sales tax jurisdiction.'),
}).describe('A unique ID for a sales tax jurisdiction.')

export type SalesTaxJurisdiction = typeof SalesTaxJurisdictionSchema.infer

export const SalesTaxJurisdictionsSchema = type({
  'salesTaxJurisdictions?': type(SalesTaxJurisdictionSchema)
    .array()
    .describe('A list of sales tax jurisdictions.'),
}).describe('This complex type contains a list of sales tax jurisdictions.')

export type SalesTaxJurisdictions = typeof SalesTaxJurisdictionsSchema.infer

export const ApiAuthSecurityScheme = {
  description:
    'The security definitions for this API. Please check individual operations for applicable scopes.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://auth.ebay.com/oauth2/authorize',
      scopes: {
        'https://api.ebay.com/oauth/api_scope/sell.inventory':
          'View and manage your inventory and offers',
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

export const getCountryCountryCodeSalesTaxJurisdictionHandler = defineHandler({
  param: { '~standard': type({ countryCode: 'string' })['~standard'] },
  response: { '~standard': SalesTaxJurisdictionsSchema['~standard'] },
})

export const getMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPoliciesHandler =
  defineHandler({
    param: { '~standard': type({ marketplace_id: 'string' })['~standard'] },
    query: { '~standard': type({ 'filter?': 'string' })['~standard'] },
    response: { '~standard': AutomotivePartsCompatibilityPolicyResponseSchema['~standard'] },
  })

export const getMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPoliciesHandler =
  defineHandler({
    param: { '~standard': type({ marketplace_id: 'string' })['~standard'] },
    query: { '~standard': type({ 'filter?': 'string' })['~standard'] },
    response: { '~standard': ExtendedProducerResponsibilityPolicyResponseSchema['~standard'] },
  })

export const getMarketplaceMarketplaceIdGetHazardousMaterialsLabelsHandler = defineHandler({
  param: { '~standard': type({ marketplace_id: 'string' })['~standard'] },
  response: { '~standard': HazardousMaterialDetailsResponseSchema['~standard'] },
})

export const getMarketplaceMarketplaceIdGetItemConditionPoliciesHandler = defineHandler({
  param: { '~standard': type({ marketplace_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'filter?': 'string' })['~standard'] },
  response: { '~standard': ItemConditionPolicyResponseSchema['~standard'] },
})

export const getMarketplaceMarketplaceIdGetListingStructurePoliciesHandler = defineHandler({
  param: { '~standard': type({ marketplace_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'filter?': 'string' })['~standard'] },
  response: { '~standard': ListingStructurePolicyResponseSchema['~standard'] },
})

export const getMarketplaceMarketplaceIdGetNegotiatedPricePoliciesHandler = defineHandler({
  param: { '~standard': type({ marketplace_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'filter?': 'string' })['~standard'] },
  response: { '~standard': NegotiatedPricePolicyResponseSchema['~standard'] },
})

export const getMarketplaceMarketplaceIdGetReturnPoliciesHandler = defineHandler({
  param: { '~standard': type({ marketplace_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'filter?': 'string' })['~standard'] },
  response: { '~standard': ReturnPolicyResponseSchema['~standard'] },
})
