import * as v from 'valibot'

export const AutomotivePartsCompatibilityPolicySchema = v.pipe(
  v.partial(
    v.object({
      categoryId: v.pipe(
        v.string(),
        v.description(
          'The category ID to which the automotive-parts-compatibility policies apply.',
        ),
      ),
      categoryTreeId: v.pipe(
        v.string(),
        v.description(
          'A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this root node of the tree.    <br><br>A <i>category tree</i> is a hierarchical framework of eBay categories that begins at the root node of the tree and extends to include all the child nodes in the tree. Each child node in the tree is an eBay category that is represented by a unique <b>categoryId</b> value. Within a category tree, the root node has no parent node and <i>leaf nodes</i> are nodes that have no child nodes.',
        ),
      ),
      compatibilityBasedOn: v.pipe(
        v.string(),
        v.description(
          "Indicates whether the category supports parts compatibility by either <code>ASSEMBLY</code> or by <code>SPECIFICATION</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:CompatibilityTypeEnum'>eBay API documentation</a>",
        ),
      ),
      compatibleVehicleTypes: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description(
              " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:CompatibleVehicleTypeEnum'>eBay API documentation</a>",
            ),
          ),
        ),
        v.description(
          'Indicates the compatibility classification of the part based on high-level vehicle types.',
        ),
      ),
      maxNumberOfCompatibleVehicles: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Specifies the maximum number of compatible vehicle-applications allowed per item.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AutomotivePartsCompatibilityPolicy' }),
)

export type AutomotivePartsCompatibilityPolicy = v.InferOutput<
  typeof AutomotivePartsCompatibilityPolicySchema
>

export const ErrorParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Name of the entity that threw the error.')),
        value: v.pipe(v.string(), v.description('A description of the error.')),
      }),
    ),
    v.description('Container for a error parameter.'),
  ),
  v.metadata({ ref: 'ErrorParameter' }),
)

export type ErrorParameter = v.InferOutput<typeof ErrorParameterSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        category: v.pipe(
          v.string(),
          v.description(
            'The category type for this error or warning. It takes an ErrorCategory object which can have one of three values:<ul><li><code>Application</code>: Indicates an exception or error occurred in the application code or at runtime. Examples include catching an exception in a service\'s business logic, system failures, or request errors from a dependency.</li><li><code>Business</code>: Used when your service or a dependent service refused to continue processing on the resource because of a business rule violation such as "Seller does not ship item to Antarctica" or "Buyer ineligible to purchase an alcoholic item". Business errors are not syntactical input errors.</li><li><code>Request</code>: Used when there is anything wrong with the request, such as authentication, syntactical errors, rate limiting or missing headers, bad HTTP header values, and so on.</li></ul>',
          ),
        ),
        domain: v.pipe(
          v.string(),
          v.description('Name of the domain containing the service or application.'),
        ),
        errorId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'A positive integer that uniquely identifies the specific error condition that occurred. Your application can use error codes as identifiers in your customized error-handling algorithms.',
          ),
        ),
        inputRefIds: v.pipe(
          v.array(v.string()),
          v.description(
            "Identifies specific request elements associated with the error, if any. inputRefId's response is format specific. For JSON, use <i>JSONPath</i> notation.",
          ),
        ),
        longMessage: v.pipe(
          v.string(),
          v.description(
            'An expanded version of message that should be around 100-200 characters long, but is not required to be such.',
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            "An end user and app developer friendly device agnostic message. It explains what the error or warning is, and how to fix it (in a general sense). Its value is at most 50 characters long. If applicable, the value is localized in the end user's requested locale.",
          ),
        ),
        outputRefIds: v.pipe(
          v.array(v.string()),
          v.description(
            'Identifies specific response elements associated with the error, if any. Path format is the same as <code>inputRefId</code>.',
          ),
        ),
        parameters: v.pipe(
          v.array(ErrorParameterSchema),
          v.description(
            'This optional complex field type contains a list of one or more context-specific <code>ErrorParameter</code> objects, with each item in the list entry being a parameter (or input field name) that caused an error condition. Each <code>ErrorParameter</code> object consists of two fields, a <code>name</code> and a <code>value</code>.',
          ),
        ),
        subdomain: v.pipe(
          v.string(),
          v.description(
            "Name of the domain's subsystem or subdivision. For example, checkout is a subdomain in the buying domain.",
          ),
        ),
      }),
    ),
    v.description('A container that defines the elements of error and warning messages.'),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const AutomotivePartsCompatibilityPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      automotivePartsCompatibilityPolicies: v.pipe(
        v.array(AutomotivePartsCompatibilityPolicySchema),
        v.description(
          'A list of category IDs and the automotive-parts-compatibility policies for each of the listed categories.',
        ),
      ),
      warnings: v.pipe(
        v.array(ErrorSchema),
        v.description(
          'A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AutomotivePartsCompatibilityPolicyResponse' }),
)

export type AutomotivePartsCompatibilityPolicyResponse = v.InferOutput<
  typeof AutomotivePartsCompatibilityPolicyResponseSchema
>

export const ExtendedProducerResponsibilitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enabledForVariations: v.pipe(
          v.boolean(),
          v.description(
            'An indication of whether the attribute can be enabled for listing variations.<br /><br />If the value is <code>true</code>, the attribute may be specified at the variation level.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            "The name of the attribute included in the policy. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:ExtendedProducerResponsibilityEnum'>eBay API documentation</a>",
          ),
        ),
        usage: v.pipe(
          v.string(),
          v.description(
            "The usage guidelines for the attribute, in the specified marketplace. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:GenericUsageEnum'>eBay API documentation</a>",
          ),
        ),
      }),
    ),
    v.description(
      'A type that defines the attributes of an Extended Producer Responsibility policy.',
    ),
  ),
  v.metadata({ ref: 'ExtendedProducerResponsibility' }),
)

export type ExtendedProducerResponsibility = v.InferOutput<
  typeof ExtendedProducerResponsibilitySchema
>

export const ExtendedProducerResponsibilityPolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        categoryId: v.pipe(
          v.string(),
          v.description('The unique identifier for the category under which the policy applies.'),
        ),
        categoryTreeId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier for the category tree under which the policy applies.',
          ),
        ),
        supportedAttributes: v.pipe(
          v.array(ExtendedProducerResponsibilitySchema),
          v.description(
            'The details regarding the attributes included in the policy, such as their usage guidelines and whether they can be specified at the listing variation level.',
          ),
        ),
      }),
    ),
    v.description('A type that defines the Extended Producer Responsibility policy.'),
  ),
  v.metadata({ ref: 'ExtendedProducerResponsibilityPolicy' }),
)

export type ExtendedProducerResponsibilityPolicy = v.InferOutput<
  typeof ExtendedProducerResponsibilityPolicySchema
>

export const ExtendedProducerResponsibilityPolicyResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        extendedProducerResponsibilities: v.pipe(
          v.array(ExtendedProducerResponsibilityPolicySchema),
          v.description(
            'An array of response fields detailing the Extended Producer Responsibility policies supported for the specified marketplace.',
          ),
        ),
        warnings: v.pipe(
          v.array(ErrorSchema),
          v.description('A collection of warnings generated for the request.'),
        ),
      }),
    ),
    v.description(
      'A type that defines the response fields for the <b>getExtendedProducerResponsibilityPolicies</b> method.',
    ),
  ),
  v.metadata({ ref: 'ExtendedProducerResponsibilityPolicyResponse' }),
)

export type ExtendedProducerResponsibilityPolicyResponse = v.InferOutput<
  typeof ExtendedProducerResponsibilityPolicyResponseSchema
>

export const HazardStatementSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        statementDescription: v.pipe(
          v.string(),
          v.description(
            "The description of the statement localized to the default language of the marketplace. For sample values, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Hazard'>Hazard statement sample values</a>.",
          ),
        ),
        statementId: v.pipe(
          v.string(),
          v.description(
            "The identifier of the statement. For sample values, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Hazard'>Hazard statement sample values</a>.",
          ),
        ),
      }),
    ),
    v.description('A type that describes hazard statements for hazardous materials labels'),
  ),
  v.metadata({ ref: 'HazardStatement' }),
)

export type HazardStatement = v.InferOutput<typeof HazardStatementSchema>

export const PictogramSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pictogramDescription: v.pipe(
          v.string(),
          v.description(
            "The description of the pictogram localized to the default language of the marketplace. For sample values, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Pictogra'>Pictogram sample values</a>.",
          ),
        ),
        pictogramId: v.pipe(
          v.string(),
          v.description(
            "The identifier of the pictogram. For sample values, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Pictogra'>Pictogram sample values</a>.",
          ),
        ),
        pictogramUrl: v.pipe(v.string(), v.description('The URL of the pictogram.')),
      }),
    ),
    v.description('A type that describes pictograms for hazardous materials labels.'),
  ),
  v.metadata({ ref: 'Pictogram' }),
)

export type Pictogram = v.InferOutput<typeof PictogramSchema>

export const SignalWordSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        signalWordDescription: v.pipe(
          v.string(),
          v.description(
            "The description of the signal word localized to the default language of the marketplace. For more information, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Signal'>Signal word information</a>.",
          ),
        ),
        signalWordId: v.pipe(
          v.string(),
          v.description(
            "The identifier of the signal word. For more information, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Signal'>Signal word information</a>.",
          ),
        ),
      }),
    ),
    v.description('A type that describes signal words for hazardous materials labels.'),
  ),
  v.metadata({ ref: 'SignalWord' }),
)

export type SignalWord = v.InferOutput<typeof SignalWordSchema>

export const HazardousMaterialDetailsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pictograms: v.pipe(
          v.array(PictogramSchema),
          v.description(
            'This array contains of available hazardous materials hazard pictograms for the specified marketplace.',
          ),
        ),
        signalWords: v.pipe(
          v.array(SignalWordSchema),
          v.description(
            'This array contains available hazardous materials signal words for the specified marketplace.',
          ),
        ),
        statements: v.pipe(
          v.array(HazardStatementSchema),
          v.description(
            'This array contains available hazardous materials hazard statements for the specified marketplace.',
          ),
        ),
      }),
    ),
    v.description(
      'A type that defines the response fields for the <b>getHazardousMaterialsLabels</b> method.',
    ),
  ),
  v.metadata({ ref: 'HazardousMaterialDetailsResponse' }),
)

export type HazardousMaterialDetailsResponse = v.InferOutput<
  typeof HazardousMaterialDetailsResponseSchema
>

export const ItemConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conditionDescription: v.pipe(
          v.string(),
          v.description(
            'The human-readable label for the condition (e.g., "New"). This value is typically localized for each site.  <br><br>Note that the display name can vary by category. For example, the description for condition ID <code>1000</code> could be called "New: with Tags" in one category and "Brand New" in another. For details on condition IDs and descriptions, see <a href=\'/api-docs/sell/static/metadata/condition-id-values.html\'>Item condition ID and name values</a>.',
          ),
        ),
        conditionId: v.pipe(
          v.string(),
          v.description(
            "The ID value of the selected item condition. For information on the supported condition ID values, see <a href='/api-docs/sell/static/metadata/condition-id-values.html'>Item condition ID and name values</a>.",
          ),
        ),
        usage: v.pipe(
          v.string(),
          v.description(
            "The value returned in this field indicates if there are any usage restrictions or requirements for the corresponding item condition in the corresponding category.<br /><br /><span class=\"tablenote\"><b>Note:</b> Currently, the only supported value is 'RESTRICTED', and this field will only be returned for the following conditions: 2000, 2010, 2020, 2030. Sellers must be pre-approved to use any of these item conditions.</span> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:UsageEnum'>eBay API documentation</a>",
          ),
        ),
      }),
    ),
    v.description(
      "<span class=\"tablenote\"><b>Note: </b>In all eBay marketplaces, Condition ID 2000 now maps to an item condition of 'Certified Refurbished', and not 'Manufacturer Refurbished'. To list an item as 'Certified Refurbished', a seller must be pre-qualified by eBay for this feature. Any seller who is not eligible for this feature will be blocked if they try to create a new listing or revise an existing listing with this item condition. Any active listings on any eBay marketplace that had 'Manufacturer Refurbished' as the item condition should have been automatically updated by eBay to the 'Seller Refurbished' item condition (Condition ID 2500). <br><br> Any seller that is interested in eligibility requirements to list with 'Certified Refurbished' should see the <a href=\"https://pages.ebay.com/seller-center/listing-and-marketing/certified-refurbished-program.html \" target=\"_blank\">Certified refurbished program</a> page in Seller Center. </span>",
    ),
  ),
  v.metadata({ ref: 'ItemCondition' }),
)

export type ItemCondition = v.InferOutput<typeof ItemConditionSchema>

export const ItemConditionPolicySchema = v.pipe(
  v.partial(
    v.object({
      categoryId: v.pipe(
        v.string(),
        v.description('The category ID to which the item-condition policy applies.'),
      ),
      categoryTreeId: v.pipe(
        v.string(),
        v.description(
          'A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this root node of the tree.    <br><br>A <i>category tree</i> is a hierarchical framework of eBay categories that begins at the root node of the tree and extends to include all the child nodes in the tree. Each child node in the tree is an eBay category that is represented by a unique <b>categoryId</b> value. Within a category tree, the root node has no parent node and <i>leaf nodes</i> are nodes that have no child nodes.',
        ),
      ),
      itemConditionRequired: v.pipe(
        v.boolean(),
        v.description(
          'This flag denotes whether or not you must list the item condition in a listing for the specified category. If set to <code>true</code>, you must specify an item condition for the associated category.',
        ),
      ),
      itemConditions: v.pipe(
        v.array(ItemConditionSchema),
        v.description(
          'The item-condition values allowed in the category.<br /><br /><span class="tablenote"><b>Note:</b> The ‘Seller Refurbished’ item condition (condition ID 2500) has been replaced by the \'Excellent - Refurbished\', \'Very Good - Refurbished\', and \'Good - Refurbished\' item conditions in a select number of eBay marketplaces and categories. See the <a href="/api-docs/sell/static/metadata/condition-id-values.html#Category " target="_blank "> eBay Refurbished Program - Category and marketplace support</a> topic for more details.<br/><br/>Similar to the ‘Certified Refurbished’ item condition (condition ID 2000), a seller’s OAuth user token will have to be used instead of an OAuth application token, since each seller must  go through an application and qualification process before using any of these new refurbished item conditions in supported categories. If a seller is not qualified to use the new refurbished item conditions, these item condition values will not be returned by <b>getItemConditionPolicies</b>.</span>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ItemConditionPolicy' }),
)

export type ItemConditionPolicy = v.InferOutput<typeof ItemConditionPolicySchema>

export const ItemConditionPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      itemConditionPolicies: v.pipe(
        v.array(ItemConditionPolicySchema),
        v.description(
          "A list of category IDs and the policies for how to indicate an item's condition in each of the listed categories.",
        ),
      ),
      warnings: v.pipe(
        v.array(ErrorSchema),
        v.description(
          'A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ItemConditionPolicyResponse' }),
)

export type ItemConditionPolicyResponse = v.InferOutput<typeof ItemConditionPolicyResponseSchema>

export const ListingStructurePolicySchema = v.pipe(
  v.partial(
    v.object({
      categoryId: v.pipe(
        v.string(),
        v.description('The category ID to which the listing-structure policy applies.'),
      ),
      categoryTreeId: v.pipe(
        v.string(),
        v.description(
          'A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this root node of the tree.    <br><br>A <i>category tree</i> is a hierarchical framework of eBay categories that begins at the root node of the tree and extends to include all the child nodes in the tree. Each child node in the tree is an eBay category that is represented by a unique <b>categoryId</b> value. Within a category tree, the root node has no parent node and <i>leaf nodes</i> are nodes that have no child nodes.',
        ),
      ),
      variationsSupported: v.pipe(
        v.boolean(),
        v.description(
          'This flag denotes whether or not the associated category supports listings with item variations. If set to <code>true</code>, the category does support item variations.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ListingStructurePolicy' }),
)

export type ListingStructurePolicy = v.InferOutput<typeof ListingStructurePolicySchema>

export const ListingStructurePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      listingStructurePolicies: v.pipe(
        v.array(ListingStructurePolicySchema),
        v.description(
          'Returns a list of category IDs plus a flag indicating whether or not each listed category supports item variations.',
        ),
      ),
      warnings: v.pipe(
        v.array(ErrorSchema),
        v.description(
          'A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ListingStructurePolicyResponse' }),
)

export type ListingStructurePolicyResponse = v.InferOutput<
  typeof ListingStructurePolicyResponseSchema
>

export const NegotiatedPricePolicySchema = v.pipe(
  v.partial(
    v.object({
      bestOfferAutoAcceptEnabled: v.pipe(
        v.boolean(),
        v.description(
          'This flag denotes whether or not the category supports the setting of a price at which best offers are automatically accepted. If set to <code>true</code>, the category does support the setting of an automatic price for best-offers.',
        ),
      ),
      bestOfferAutoDeclineEnabled: v.pipe(
        v.boolean(),
        v.description(
          'This flag denotes whether or not the category supports the setting of an auto-decline price for best offers. If set to <code>true</code>, the category does support the setting of an automatic-decline price for best-offers.',
        ),
      ),
      bestOfferCounterEnabled: v.pipe(
        v.boolean(),
        v.description(
          'This flag denotes whether or not the category supports the setting for an automatic counter-offer on best offers. If set to <code>true</code>, the category does support the setting of an automatic counter-offer price for best-offers.',
        ),
      ),
      categoryId: v.pipe(
        v.string(),
        v.description('The category ID to which the negotiated-price policies apply.'),
      ),
      categoryTreeId: v.pipe(
        v.string(),
        v.description(
          'A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this root node of the tree.    <br><br>A <i>category tree</i> is a hierarchical framework of eBay categories that begins at the root node of the tree and extends to include all the child nodes in the tree. Each child node in the tree is an eBay category that is represented by a unique <b>categoryId</b> value. Within a category tree, the root node has no parent node and <i>leaf nodes</i> are nodes that have no child nodes.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'NegotiatedPricePolicy' }),
)

export type NegotiatedPricePolicy = v.InferOutput<typeof NegotiatedPricePolicySchema>

export const NegotiatedPricePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      negotiatedPricePolicies: v.pipe(
        v.array(NegotiatedPricePolicySchema),
        v.description(
          'A list of category IDs and the policies related to negotiated-price items for each of the listed categories.',
        ),
      ),
      warnings: v.pipe(
        v.array(ErrorSchema),
        v.description(
          'A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'NegotiatedPricePolicyResponse' }),
)

export type NegotiatedPricePolicyResponse = v.InferOutput<
  typeof NegotiatedPricePolicyResponseSchema
>

export const TimeDurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        unit: v.pipe(
          v.string(),
          v.description(
            "A time-measurement unit that specifies a singular period of time.  <br><br>A span of time is defined when you apply the value specified in the <b>value</b> field to the value specified for <b>unit</b>.  <br><br>Time-measurement units can be YEAR, MONTH, DAY, and so on. See <b>TimeDurationUnitEnum</b> for a complete list of possible time-measurement units. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/ba:TimeDurationUnitEnum'>eBay API documentation</a>",
          ),
        ),
        value: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'An integer that represents an amount of time, as measured by the time-measurement unit specified in the <b>unit</b> field.',
          ),
        ),
      }),
    ),
    v.description(
      'A complex type that specifies a period of time using a specified time-measurement unit.',
    ),
  ),
  v.metadata({ ref: 'TimeDuration' }),
)

export type TimeDuration = v.InferOutput<typeof TimeDurationSchema>

export const ReturnPolicyDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        policyDescriptionEnabled: v.pipe(
          v.boolean(),
          v.description(
            "If set to <code>true</code>, this flag indicates you can supply a detailed return policy description within your return policy (for example, by populating the <b>returnInstructions</b> field in the Account API's <b>createReturnPolicy</b>). User-supplied return policy details are allowed only in the DE, ES, FR, and IT marketplaces.",
          ),
        ),
        refundMethods: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:RefundMethodEnum'>eBay API documentation</a>",
              ),
            ),
          ),
          v.description('A list of refund methods allowed for the associated category.'),
        ),
        returnMethods: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:ReturnMethodEnum'>eBay API documentation</a>",
              ),
            ),
          ),
          v.description('A list of return methods allowed for the associated category.'),
        ),
        returnPeriods: v.pipe(
          v.array(TimeDurationSchema),
          v.description(
            'A list of return periods allowed for the associated category.  <br><br>Note that different APIs require you to enter the return period in different ways. For example, the Account API uses the complex <b>TimeDuration</b> type, which takes two values (a <b>unit</b> and a <b>value</b>), whereas the Trading API takes a single value (such as <code>Days_30</code>).',
          ),
        ),
        returnShippingCostPayers: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:ReturnShippingCostPayerEnum'>eBay API documentation</a>",
              ),
            ),
          ),
          v.description(
            'A list of allowed values for who pays for the return shipping cost.  <br><br>Note that for SNAD returns, the seller is always responsible for the return shipping cost.',
          ),
        ),
        returnsAcceptanceEnabled: v.pipe(
          v.boolean(),
          v.description(
            'If set to <code>true</code>, this flag indicates the seller can configure how they handle domestic returns.',
          ),
        ),
      }),
    ),
    v.description(
      'This container defines the category policies that relate to domestic and international return policies (the return shipping is made via a domestic or an international shipping service, respectively).',
    ),
  ),
  v.metadata({ ref: 'ReturnPolicyDetails' }),
)

export type ReturnPolicyDetails = v.InferOutput<typeof ReturnPolicyDetailsSchema>

export const ReturnPolicySchema = v.pipe(
  v.partial(
    v.object({
      categoryId: v.pipe(
        v.string(),
        v.description('The category ID to which the return policies apply.'),
      ),
      categoryTreeId: v.pipe(
        v.string(),
        v.description(
          'A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this root node of the tree.    <br><br>A <i>category tree</i> is a hierarchical framework of eBay categories that begins at the root node of the tree and extends to include all the child nodes in the tree. Each child node in the tree is an eBay category that is represented by a unique <b>categoryId</b> value. Within a category tree, the root node has no parent node and <i>leaf nodes</i> are nodes that have no child nodes.',
        ),
      ),
      domestic: v.pipe(
        ReturnPolicyDetailsSchema,
        v.description(
          'This complex type defines the category policies related to domestic item returns.',
        ),
      ),
      international: v.pipe(
        ReturnPolicyDetailsSchema,
        v.description(
          'This complex type defines the category policies related to international item returns.',
        ),
      ),
      required: v.pipe(
        v.boolean(),
        v.description(
          'If set to <code>true</code>, this flag indicates that you must specify a return policy for items listed in the associated category.  <br><br>Note that not accepting returns (setting <b>returnsAcceptedEnabled</b> to <code>false</code>) is a valid return policy.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ReturnPolicy' }),
)

export type ReturnPolicy = v.InferOutput<typeof ReturnPolicySchema>

export const ReturnPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      returnPolicies: v.pipe(
        v.array(ReturnPolicySchema),
        v.description(
          'A list of elements, where each contains a category ID and a flag that indicates whether or not listings in that category require a return policy.',
        ),
      ),
      warnings: v.pipe(
        v.array(ErrorSchema),
        v.description(
          'A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ReturnPolicyResponse' }),
)

export type ReturnPolicyResponse = v.InferOutput<typeof ReturnPolicyResponseSchema>

export const SalesTaxJurisdictionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        salesTaxJurisdictionId: v.pipe(
          v.string(),
          v.description('The unique ID for a sales tax jurisdiction.'),
        ),
      }),
    ),
    v.description('A unique ID for a sales tax jurisdiction.'),
  ),
  v.metadata({ ref: 'SalesTaxJurisdiction' }),
)

export type SalesTaxJurisdiction = v.InferOutput<typeof SalesTaxJurisdictionSchema>

export const SalesTaxJurisdictionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        salesTaxJurisdictions: v.pipe(
          v.array(SalesTaxJurisdictionSchema),
          v.description('A list of sales tax jurisdictions.'),
        ),
      }),
    ),
    v.description('This complex type contains a list of sales tax jurisdictions.'),
  ),
  v.metadata({ ref: 'SalesTaxJurisdictions' }),
)

export type SalesTaxJurisdictions = v.InferOutput<typeof SalesTaxJurisdictionsSchema>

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
