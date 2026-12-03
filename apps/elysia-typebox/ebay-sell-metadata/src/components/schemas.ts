import { t } from 'elysia'

export const AutomotivePartsCompatibilityPolicySchema = t.Object({
  categoryId: t.Optional(
    t.String({
      description: 'The category ID to which the automotive-parts-compatibility policies apply.',
    }),
  ),
  categoryTreeId: t.Optional(
    t.String({
      description:
        'A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this root node of the tree.    <br><br>A <i>category tree</i> is a hierarchical framework of eBay categories that begins at the root node of the tree and extends to include all the child nodes in the tree. Each child node in the tree is an eBay category that is represented by a unique <b>categoryId</b> value. Within a category tree, the root node has no parent node and <i>leaf nodes</i> are nodes that have no child nodes.',
    }),
  ),
  compatibilityBasedOn: t.Optional(
    t.String({
      description:
        "Indicates whether the category supports parts compatibility by either <code>ASSEMBLY</code> or by <code>SPECIFICATION</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:CompatibilityTypeEnum'>eBay API documentation</a>",
    }),
  ),
  compatibleVehicleTypes: t.Optional(
    t.Array(
      t.String({
        description:
          " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:CompatibleVehicleTypeEnum'>eBay API documentation</a>",
      }),
      {
        description:
          'Indicates the compatibility classification of the part based on high-level vehicle types.',
      },
    ),
  ),
  maxNumberOfCompatibleVehicles: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Specifies the maximum number of compatible vehicle-applications allowed per item.',
    }),
  ),
})

export const ErrorParameterSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name of the entity that threw the error.' })),
    value: t.Optional(t.String({ description: 'A description of the error.' })),
  },
  { description: 'Container for a error parameter.' },
)

export const ErrorSchema = t.Object(
  {
    category: t.Optional(
      t.String({
        description:
          'The category type for this error or warning. It takes an ErrorCategory object which can have one of three values:<ul><li><code>Application</code>: Indicates an exception or error occurred in the application code or at runtime. Examples include catching an exception in a service\'s business logic, system failures, or request errors from a dependency.</li><li><code>Business</code>: Used when your service or a dependent service refused to continue processing on the resource because of a business rule violation such as "Seller does not ship item to Antarctica" or "Buyer ineligible to purchase an alcoholic item". Business errors are not syntactical input errors.</li><li><code>Request</code>: Used when there is anything wrong with the request, such as authentication, syntactical errors, rate limiting or missing headers, bad HTTP header values, and so on.</li></ul>',
      }),
    ),
    domain: t.Optional(
      t.String({ description: 'Name of the domain containing the service or application.' }),
    ),
    errorId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'A positive integer that uniquely identifies the specific error condition that occurred. Your application can use error codes as identifiers in your customized error-handling algorithms.',
      }),
    ),
    inputRefIds: t.Optional(
      t.Array(t.String(), {
        description:
          "Identifies specific request elements associated with the error, if any. inputRefId's response is format specific. For JSON, use <i>JSONPath</i> notation.",
      }),
    ),
    longMessage: t.Optional(
      t.String({
        description:
          'An expanded version of message that should be around 100-200 characters long, but is not required to be such.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          "An end user and app developer friendly device agnostic message. It explains what the error or warning is, and how to fix it (in a general sense). Its value is at most 50 characters long. If applicable, the value is localized in the end user's requested locale.",
      }),
    ),
    outputRefIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Identifies specific response elements associated with the error, if any. Path format is the same as <code>inputRefId</code>.',
      }),
    ),
    parameters: t.Optional(
      t.Array(ErrorParameterSchema, {
        description:
          'This optional complex field type contains a list of one or more context-specific <code>ErrorParameter</code> objects, with each item in the list entry being a parameter (or input field name) that caused an error condition. Each <code>ErrorParameter</code> object consists of two fields, a <code>name</code> and a <code>value</code>.',
      }),
    ),
    subdomain: t.Optional(
      t.String({
        description:
          "Name of the domain's subsystem or subdivision. For example, checkout is a subdomain in the buying domain.",
      }),
    ),
  },
  { description: 'A container that defines the elements of error and warning messages.' },
)

export const AutomotivePartsCompatibilityPolicyResponseSchema = t.Object({
  automotivePartsCompatibilityPolicies: t.Optional(
    t.Array(AutomotivePartsCompatibilityPolicySchema, {
      description:
        'A list of category IDs and the automotive-parts-compatibility policies for each of the listed categories.',
    }),
  ),
  warnings: t.Optional(
    t.Array(ErrorSchema, {
      description:
        'A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request.',
    }),
  ),
})

export const ExtendedProducerResponsibilitySchema = t.Object(
  {
    enabledForVariations: t.Optional(
      t.Boolean({
        description:
          'An indication of whether the attribute can be enabled for listing variations.<br /><br />If the value is <code>true</code>, the attribute may be specified at the variation level.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "The name of the attribute included in the policy. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:ExtendedProducerResponsibilityEnum'>eBay API documentation</a>",
      }),
    ),
    usage: t.Optional(
      t.String({
        description:
          "The usage guidelines for the attribute, in the specified marketplace. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:GenericUsageEnum'>eBay API documentation</a>",
      }),
    ),
  },
  {
    description:
      'A type that defines the attributes of an Extended Producer Responsibility policy.',
  },
)

export const ExtendedProducerResponsibilityPolicySchema = t.Object(
  {
    categoryId: t.Optional(
      t.String({
        description: 'The unique identifier for the category under which the policy applies.',
      }),
    ),
    categoryTreeId: t.Optional(
      t.String({
        description: 'The unique identifier for the category tree under which the policy applies.',
      }),
    ),
    supportedAttributes: t.Optional(
      t.Array(ExtendedProducerResponsibilitySchema, {
        description:
          'The details regarding the attributes included in the policy, such as their usage guidelines and whether they can be specified at the listing variation level.',
      }),
    ),
  },
  { description: 'A type that defines the Extended Producer Responsibility policy.' },
)

export const ExtendedProducerResponsibilityPolicyResponseSchema = t.Object(
  {
    extendedProducerResponsibilities: t.Optional(
      t.Array(ExtendedProducerResponsibilityPolicySchema, {
        description:
          'An array of response fields detailing the Extended Producer Responsibility policies supported for the specified marketplace.',
      }),
    ),
    warnings: t.Optional(
      t.Array(ErrorSchema, { description: 'A collection of warnings generated for the request.' }),
    ),
  },
  {
    description:
      'A type that defines the response fields for the <b>getExtendedProducerResponsibilityPolicies</b> method.',
  },
)

export const HazardStatementSchema = t.Object(
  {
    statementDescription: t.Optional(
      t.String({
        description:
          "The description of the statement localized to the default language of the marketplace. For sample values, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Hazard'>Hazard statement sample values</a>.",
      }),
    ),
    statementId: t.Optional(
      t.String({
        description:
          "The identifier of the statement. For sample values, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Hazard'>Hazard statement sample values</a>.",
      }),
    ),
  },
  { description: 'A type that describes hazard statements for hazardous materials labels' },
)

export const PictogramSchema = t.Object(
  {
    pictogramDescription: t.Optional(
      t.String({
        description:
          "The description of the pictogram localized to the default language of the marketplace. For sample values, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Pictogra'>Pictogram sample values</a>.",
      }),
    ),
    pictogramId: t.Optional(
      t.String({
        description:
          "The identifier of the pictogram. For sample values, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Pictogra'>Pictogram sample values</a>.",
      }),
    ),
    pictogramUrl: t.Optional(t.String({ description: 'The URL of the pictogram.' })),
  },
  { description: 'A type that describes pictograms for hazardous materials labels.' },
)

export const SignalWordSchema = t.Object(
  {
    signalWordDescription: t.Optional(
      t.String({
        description:
          "The description of the signal word localized to the default language of the marketplace. For more information, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Signal'>Signal word information</a>.",
      }),
    ),
    signalWordId: t.Optional(
      t.String({
        description:
          "The identifier of the signal word. For more information, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Signal'>Signal word information</a>.",
      }),
    ),
  },
  { description: 'A type that describes signal words for hazardous materials labels.' },
)

export const HazardousMaterialDetailsResponseSchema = t.Object(
  {
    pictograms: t.Optional(
      t.Array(PictogramSchema, {
        description:
          'This array contains of available hazardous materials hazard pictograms for the specified marketplace.',
      }),
    ),
    signalWords: t.Optional(
      t.Array(SignalWordSchema, {
        description:
          'This array contains available hazardous materials signal words for the specified marketplace.',
      }),
    ),
    statements: t.Optional(
      t.Array(HazardStatementSchema, {
        description:
          'This array contains available hazardous materials hazard statements for the specified marketplace.',
      }),
    ),
  },
  {
    description:
      'A type that defines the response fields for the <b>getHazardousMaterialsLabels</b> method.',
  },
)

export const ItemConditionSchema = t.Object(
  {
    conditionDescription: t.Optional(
      t.String({
        description:
          'The human-readable label for the condition (e.g., "New"). This value is typically localized for each site.  <br><br>Note that the display name can vary by category. For example, the description for condition ID <code>1000</code> could be called "New: with Tags" in one category and "Brand New" in another. For details on condition IDs and descriptions, see <a href=\'/api-docs/sell/static/metadata/condition-id-values.html\'>Item condition ID and name values</a>.',
      }),
    ),
    conditionId: t.Optional(
      t.String({
        description:
          "The ID value of the selected item condition. For information on the supported condition ID values, see <a href='/api-docs/sell/static/metadata/condition-id-values.html'>Item condition ID and name values</a>.",
      }),
    ),
    usage: t.Optional(
      t.String({
        description:
          "The value returned in this field indicates if there are any usage restrictions or requirements for the corresponding item condition in the corresponding category.<br /><br /><span class=\"tablenote\"><b>Note:</b> Currently, the only supported value is 'RESTRICTED', and this field will only be returned for the following conditions: 2000, 2010, 2020, 2030. Sellers must be pre-approved to use any of these item conditions.</span> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:UsageEnum'>eBay API documentation</a>",
      }),
    ),
  },
  {
    description:
      "<span class=\"tablenote\"><b>Note: </b>In all eBay marketplaces, Condition ID 2000 now maps to an item condition of 'Certified Refurbished', and not 'Manufacturer Refurbished'. To list an item as 'Certified Refurbished', a seller must be pre-qualified by eBay for this feature. Any seller who is not eligible for this feature will be blocked if they try to create a new listing or revise an existing listing with this item condition. Any active listings on any eBay marketplace that had 'Manufacturer Refurbished' as the item condition should have been automatically updated by eBay to the 'Seller Refurbished' item condition (Condition ID 2500). <br><br> Any seller that is interested in eligibility requirements to list with 'Certified Refurbished' should see the <a href=\"https://pages.ebay.com/seller-center/listing-and-marketing/certified-refurbished-program.html \" target=\"_blank\">Certified refurbished program</a> page in Seller Center. </span>",
  },
)

export const ItemConditionPolicySchema = t.Object({
  categoryId: t.Optional(
    t.String({ description: 'The category ID to which the item-condition policy applies.' }),
  ),
  categoryTreeId: t.Optional(
    t.String({
      description:
        'A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this root node of the tree.    <br><br>A <i>category tree</i> is a hierarchical framework of eBay categories that begins at the root node of the tree and extends to include all the child nodes in the tree. Each child node in the tree is an eBay category that is represented by a unique <b>categoryId</b> value. Within a category tree, the root node has no parent node and <i>leaf nodes</i> are nodes that have no child nodes.',
    }),
  ),
  itemConditionRequired: t.Optional(
    t.Boolean({
      description:
        'This flag denotes whether or not you must list the item condition in a listing for the specified category. If set to <code>true</code>, you must specify an item condition for the associated category.',
    }),
  ),
  itemConditions: t.Optional(
    t.Array(ItemConditionSchema, {
      description:
        'The item-condition values allowed in the category.<br /><br /><span class="tablenote"><b>Note:</b> The ‘Seller Refurbished’ item condition (condition ID 2500) has been replaced by the \'Excellent - Refurbished\', \'Very Good - Refurbished\', and \'Good - Refurbished\' item conditions in a select number of eBay marketplaces and categories. See the <a href="/api-docs/sell/static/metadata/condition-id-values.html#Category " target="_blank "> eBay Refurbished Program - Category and marketplace support</a> topic for more details.<br/><br/>Similar to the ‘Certified Refurbished’ item condition (condition ID 2000), a seller’s OAuth user token will have to be used instead of an OAuth application token, since each seller must  go through an application and qualification process before using any of these new refurbished item conditions in supported categories. If a seller is not qualified to use the new refurbished item conditions, these item condition values will not be returned by <b>getItemConditionPolicies</b>.</span>',
    }),
  ),
})

export const ItemConditionPolicyResponseSchema = t.Object({
  itemConditionPolicies: t.Optional(
    t.Array(ItemConditionPolicySchema, {
      description:
        "A list of category IDs and the policies for how to indicate an item's condition in each of the listed categories.",
    }),
  ),
  warnings: t.Optional(
    t.Array(ErrorSchema, {
      description:
        'A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request.',
    }),
  ),
})

export const ListingStructurePolicySchema = t.Object({
  categoryId: t.Optional(
    t.String({ description: 'The category ID to which the listing-structure policy applies.' }),
  ),
  categoryTreeId: t.Optional(
    t.String({
      description:
        'A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this root node of the tree.    <br><br>A <i>category tree</i> is a hierarchical framework of eBay categories that begins at the root node of the tree and extends to include all the child nodes in the tree. Each child node in the tree is an eBay category that is represented by a unique <b>categoryId</b> value. Within a category tree, the root node has no parent node and <i>leaf nodes</i> are nodes that have no child nodes.',
    }),
  ),
  variationsSupported: t.Optional(
    t.Boolean({
      description:
        'This flag denotes whether or not the associated category supports listings with item variations. If set to <code>true</code>, the category does support item variations.',
    }),
  ),
})

export const ListingStructurePolicyResponseSchema = t.Object({
  listingStructurePolicies: t.Optional(
    t.Array(ListingStructurePolicySchema, {
      description:
        'Returns a list of category IDs plus a flag indicating whether or not each listed category supports item variations.',
    }),
  ),
  warnings: t.Optional(
    t.Array(ErrorSchema, {
      description:
        'A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request.',
    }),
  ),
})

export const NegotiatedPricePolicySchema = t.Object({
  bestOfferAutoAcceptEnabled: t.Optional(
    t.Boolean({
      description:
        'This flag denotes whether or not the category supports the setting of a price at which best offers are automatically accepted. If set to <code>true</code>, the category does support the setting of an automatic price for best-offers.',
    }),
  ),
  bestOfferAutoDeclineEnabled: t.Optional(
    t.Boolean({
      description:
        'This flag denotes whether or not the category supports the setting of an auto-decline price for best offers. If set to <code>true</code>, the category does support the setting of an automatic-decline price for best-offers.',
    }),
  ),
  bestOfferCounterEnabled: t.Optional(
    t.Boolean({
      description:
        'This flag denotes whether or not the category supports the setting for an automatic counter-offer on best offers. If set to <code>true</code>, the category does support the setting of an automatic counter-offer price for best-offers.',
    }),
  ),
  categoryId: t.Optional(
    t.String({ description: 'The category ID to which the negotiated-price policies apply.' }),
  ),
  categoryTreeId: t.Optional(
    t.String({
      description:
        'A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this root node of the tree.    <br><br>A <i>category tree</i> is a hierarchical framework of eBay categories that begins at the root node of the tree and extends to include all the child nodes in the tree. Each child node in the tree is an eBay category that is represented by a unique <b>categoryId</b> value. Within a category tree, the root node has no parent node and <i>leaf nodes</i> are nodes that have no child nodes.',
    }),
  ),
})

export const NegotiatedPricePolicyResponseSchema = t.Object({
  negotiatedPricePolicies: t.Optional(
    t.Array(NegotiatedPricePolicySchema, {
      description:
        'A list of category IDs and the policies related to negotiated-price items for each of the listed categories.',
    }),
  ),
  warnings: t.Optional(
    t.Array(ErrorSchema, {
      description:
        'A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request.',
    }),
  ),
})

export const TimeDurationSchema = t.Object(
  {
    unit: t.Optional(
      t.String({
        description:
          "A time-measurement unit that specifies a singular period of time.  <br><br>A span of time is defined when you apply the value specified in the <b>value</b> field to the value specified for <b>unit</b>.  <br><br>Time-measurement units can be YEAR, MONTH, DAY, and so on. See <b>TimeDurationUnitEnum</b> for a complete list of possible time-measurement units. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/ba:TimeDurationUnitEnum'>eBay API documentation</a>",
      }),
    ),
    value: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An integer that represents an amount of time, as measured by the time-measurement unit specified in the <b>unit</b> field.',
      }),
    ),
  },
  {
    description:
      'A complex type that specifies a period of time using a specified time-measurement unit.',
  },
)

export const ReturnPolicyDetailsSchema = t.Object(
  {
    policyDescriptionEnabled: t.Optional(
      t.Boolean({
        description:
          "If set to <code>true</code>, this flag indicates you can supply a detailed return policy description within your return policy (for example, by populating the <b>returnInstructions</b> field in the Account API's <b>createReturnPolicy</b>). User-supplied return policy details are allowed only in the DE, ES, FR, and IT marketplaces.",
      }),
    ),
    refundMethods: t.Optional(
      t.Array(
        t.String({
          description:
            " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:RefundMethodEnum'>eBay API documentation</a>",
        }),
        { description: 'A list of refund methods allowed for the associated category.' },
      ),
    ),
    returnMethods: t.Optional(
      t.Array(
        t.String({
          description:
            " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:ReturnMethodEnum'>eBay API documentation</a>",
        }),
        { description: 'A list of return methods allowed for the associated category.' },
      ),
    ),
    returnPeriods: t.Optional(
      t.Array(TimeDurationSchema, {
        description:
          'A list of return periods allowed for the associated category.  <br><br>Note that different APIs require you to enter the return period in different ways. For example, the Account API uses the complex <b>TimeDuration</b> type, which takes two values (a <b>unit</b> and a <b>value</b>), whereas the Trading API takes a single value (such as <code>Days_30</code>).',
      }),
    ),
    returnShippingCostPayers: t.Optional(
      t.Array(
        t.String({
          description:
            " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:ReturnShippingCostPayerEnum'>eBay API documentation</a>",
        }),
        {
          description:
            'A list of allowed values for who pays for the return shipping cost.  <br><br>Note that for SNAD returns, the seller is always responsible for the return shipping cost.',
        },
      ),
    ),
    returnsAcceptanceEnabled: t.Optional(
      t.Boolean({
        description:
          'If set to <code>true</code>, this flag indicates the seller can configure how they handle domestic returns.',
      }),
    ),
  },
  {
    description:
      'This container defines the category policies that relate to domestic and international return policies (the return shipping is made via a domestic or an international shipping service, respectively).',
  },
)

export const ReturnPolicySchema = t.Object({
  categoryId: t.Optional(
    t.String({ description: 'The category ID to which the return policies apply.' }),
  ),
  categoryTreeId: t.Optional(
    t.String({
      description:
        'A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this root node of the tree.    <br><br>A <i>category tree</i> is a hierarchical framework of eBay categories that begins at the root node of the tree and extends to include all the child nodes in the tree. Each child node in the tree is an eBay category that is represented by a unique <b>categoryId</b> value. Within a category tree, the root node has no parent node and <i>leaf nodes</i> are nodes that have no child nodes.',
    }),
  ),
  domestic: t.Optional(ReturnPolicyDetailsSchema),
  international: t.Optional(ReturnPolicyDetailsSchema),
  required: t.Optional(
    t.Boolean({
      description:
        'If set to <code>true</code>, this flag indicates that you must specify a return policy for items listed in the associated category.  <br><br>Note that not accepting returns (setting <b>returnsAcceptedEnabled</b> to <code>false</code>) is a valid return policy.',
    }),
  ),
})

export const ReturnPolicyResponseSchema = t.Object({
  returnPolicies: t.Optional(
    t.Array(ReturnPolicySchema, {
      description:
        'A list of elements, where each contains a category ID and a flag that indicates whether or not listings in that category require a return policy.',
    }),
  ),
  warnings: t.Optional(
    t.Array(ErrorSchema, {
      description:
        'A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request.',
    }),
  ),
})

export const SalesTaxJurisdictionSchema = t.Object(
  {
    salesTaxJurisdictionId: t.Optional(
      t.String({ description: 'The unique ID for a sales tax jurisdiction.' }),
    ),
  },
  { description: 'A unique ID for a sales tax jurisdiction.' },
)

export const SalesTaxJurisdictionsSchema = t.Object(
  {
    salesTaxJurisdictions: t.Optional(
      t.Array(SalesTaxJurisdictionSchema, { description: 'A list of sales tax jurisdictions.' }),
    ),
  },
  { description: 'This complex type contains a list of sales tax jurisdictions.' },
)
