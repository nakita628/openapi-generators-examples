import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AutomotivePartsCompatibilityPolicySchema = z.object({
  categoryId: z
    .string()
    .meta({
      description: 'The category ID to which the automotive-parts-compatibility policies apply.',
    })
    .exactOptional(),
  categoryTreeId: z
    .string()
    .meta({
      description:
        'A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this root node of the tree.    <br><br>A <i>category tree</i> is a hierarchical framework of eBay categories that begins at the root node of the tree and extends to include all the child nodes in the tree. Each child node in the tree is an eBay category that is represented by a unique <b>categoryId</b> value. Within a category tree, the root node has no parent node and <i>leaf nodes</i> are nodes that have no child nodes.',
    })
    .exactOptional(),
  compatibilityBasedOn: z
    .string()
    .meta({
      description:
        "Indicates whether the category supports parts compatibility by either <code>ASSEMBLY</code> or by <code>SPECIFICATION</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:CompatibilityTypeEnum'>eBay API documentation</a>",
    })
    .exactOptional(),
  compatibleVehicleTypes: z
    .array(
      z
        .string()
        .meta({
          description:
            " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:CompatibleVehicleTypeEnum'>eBay API documentation</a>",
        }),
    )
    .meta({
      description:
        'Indicates the compatibility classification of the part based on high-level vehicle types.',
    })
    .exactOptional(),
  maxNumberOfCompatibleVehicles: z
    .int32()
    .meta({
      description:
        'Specifies the maximum number of compatible vehicle-applications allowed per item.',
    })
    .exactOptional(),
})

export type AutomotivePartsCompatibilityPolicy = z.infer<
  typeof AutomotivePartsCompatibilityPolicySchema
>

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

export const AutomotivePartsCompatibilityPolicyResponseSchema = z.object({
  automotivePartsCompatibilityPolicies: z
    .array(AutomotivePartsCompatibilityPolicySchema)
    .meta({
      description:
        'A list of category IDs and the automotive-parts-compatibility policies for each of the listed categories.',
    })
    .exactOptional(),
  warnings: z
    .array(ErrorSchema)
    .meta({
      description:
        'A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request.',
    })
    .exactOptional(),
})

export type AutomotivePartsCompatibilityPolicyResponse = z.infer<
  typeof AutomotivePartsCompatibilityPolicyResponseSchema
>

export const ExtendedProducerResponsibilitySchema = z
  .object({
    enabledForVariations: z
      .boolean()
      .meta({
        description:
          'An indication of whether the attribute can be enabled for listing variations.<br /><br />If the value is <code>true</code>, the attribute may be specified at the variation level.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The name of the attribute included in the policy. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:ExtendedProducerResponsibilityEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    usage: z
      .string()
      .meta({
        description:
          "The usage guidelines for the attribute, in the specified marketplace. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:GenericUsageEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A type that defines the attributes of an Extended Producer Responsibility policy.',
  })

export type ExtendedProducerResponsibility = z.infer<typeof ExtendedProducerResponsibilitySchema>

export const ExtendedProducerResponsibilityPolicySchema = z
  .object({
    categoryId: z
      .string()
      .meta({
        description: 'The unique identifier for the category under which the policy applies.',
      })
      .exactOptional(),
    categoryTreeId: z
      .string()
      .meta({
        description: 'The unique identifier for the category tree under which the policy applies.',
      })
      .exactOptional(),
    supportedAttributes: z
      .array(ExtendedProducerResponsibilitySchema)
      .meta({
        description:
          'The details regarding the attributes included in the policy, such as their usage guidelines and whether they can be specified at the listing variation level.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that defines the Extended Producer Responsibility policy.' })

export type ExtendedProducerResponsibilityPolicy = z.infer<
  typeof ExtendedProducerResponsibilityPolicySchema
>

export const ExtendedProducerResponsibilityPolicyResponseSchema = z
  .object({
    extendedProducerResponsibilities: z
      .array(ExtendedProducerResponsibilityPolicySchema)
      .meta({
        description:
          'An array of response fields detailing the Extended Producer Responsibility policies supported for the specified marketplace.',
      })
      .exactOptional(),
    warnings: z
      .array(ErrorSchema)
      .meta({ description: 'A collection of warnings generated for the request.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A type that defines the response fields for the <b>getExtendedProducerResponsibilityPolicies</b> method.',
  })

export type ExtendedProducerResponsibilityPolicyResponse = z.infer<
  typeof ExtendedProducerResponsibilityPolicyResponseSchema
>

export const HazardStatementSchema = z
  .object({
    statementDescription: z
      .string()
      .meta({
        description:
          "The description of the statement localized to the default language of the marketplace. For sample values, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Hazard'>Hazard statement sample values</a>.",
      })
      .exactOptional(),
    statementId: z
      .string()
      .meta({
        description:
          "The identifier of the statement. For sample values, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Hazard'>Hazard statement sample values</a>.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that describes hazard statements for hazardous materials labels' })

export type HazardStatement = z.infer<typeof HazardStatementSchema>

export const PictogramSchema = z
  .object({
    pictogramDescription: z
      .string()
      .meta({
        description:
          "The description of the pictogram localized to the default language of the marketplace. For sample values, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Pictogra'>Pictogram sample values</a>.",
      })
      .exactOptional(),
    pictogramId: z
      .string()
      .meta({
        description:
          "The identifier of the pictogram. For sample values, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Pictogra'>Pictogram sample values</a>.",
      })
      .exactOptional(),
    pictogramUrl: z.string().meta({ description: 'The URL of the pictogram.' }).exactOptional(),
  })
  .meta({ description: 'A type that describes pictograms for hazardous materials labels.' })

export type Pictogram = z.infer<typeof PictogramSchema>

export const SignalWordSchema = z
  .object({
    signalWordDescription: z
      .string()
      .meta({
        description:
          "The description of the signal word localized to the default language of the marketplace. For more information, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Signal'>Signal word information</a>.",
      })
      .exactOptional(),
    signalWordId: z
      .string()
      .meta({
        description:
          "The identifier of the signal word. For more information, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Signal'>Signal word information</a>.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that describes signal words for hazardous materials labels.' })

export type SignalWord = z.infer<typeof SignalWordSchema>

export const HazardousMaterialDetailsResponseSchema = z
  .object({
    pictograms: z
      .array(PictogramSchema)
      .meta({
        description:
          'This array contains of available hazardous materials hazard pictograms for the specified marketplace.',
      })
      .exactOptional(),
    signalWords: z
      .array(SignalWordSchema)
      .meta({
        description:
          'This array contains available hazardous materials signal words for the specified marketplace.',
      })
      .exactOptional(),
    statements: z
      .array(HazardStatementSchema)
      .meta({
        description:
          'This array contains available hazardous materials hazard statements for the specified marketplace.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A type that defines the response fields for the <b>getHazardousMaterialsLabels</b> method.',
  })

export type HazardousMaterialDetailsResponse = z.infer<
  typeof HazardousMaterialDetailsResponseSchema
>

export const ItemConditionSchema = z
  .object({
    conditionDescription: z
      .string()
      .meta({
        description:
          'The human-readable label for the condition (e.g., "New"). This value is typically localized for each site.  <br><br>Note that the display name can vary by category. For example, the description for condition ID <code>1000</code> could be called "New: with Tags" in one category and "Brand New" in another. For details on condition IDs and descriptions, see <a href=\'/api-docs/sell/static/metadata/condition-id-values.html\'>Item condition ID and name values</a>.',
      })
      .exactOptional(),
    conditionId: z
      .string()
      .meta({
        description:
          "The ID value of the selected item condition. For information on the supported condition ID values, see <a href='/api-docs/sell/static/metadata/condition-id-values.html'>Item condition ID and name values</a>.",
      })
      .exactOptional(),
    usage: z
      .string()
      .meta({
        description:
          "The value returned in this field indicates if there are any usage restrictions or requirements for the corresponding item condition in the corresponding category.<br /><br /><span class=\"tablenote\"><b>Note:</b> Currently, the only supported value is 'RESTRICTED', and this field will only be returned for the following conditions: 2000, 2010, 2020, 2030. Sellers must be pre-approved to use any of these item conditions.</span> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:UsageEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "<span class=\"tablenote\"><b>Note: </b>In all eBay marketplaces, Condition ID 2000 now maps to an item condition of 'Certified Refurbished', and not 'Manufacturer Refurbished'. To list an item as 'Certified Refurbished', a seller must be pre-qualified by eBay for this feature. Any seller who is not eligible for this feature will be blocked if they try to create a new listing or revise an existing listing with this item condition. Any active listings on any eBay marketplace that had 'Manufacturer Refurbished' as the item condition should have been automatically updated by eBay to the 'Seller Refurbished' item condition (Condition ID 2500). <br><br> Any seller that is interested in eligibility requirements to list with 'Certified Refurbished' should see the <a href=\"https://pages.ebay.com/seller-center/listing-and-marketing/certified-refurbished-program.html \" target=\"_blank\">Certified refurbished program</a> page in Seller Center. </span>",
  })

export type ItemCondition = z.infer<typeof ItemConditionSchema>

export const ItemConditionPolicySchema = z.object({
  categoryId: z
    .string()
    .meta({ description: 'The category ID to which the item-condition policy applies.' })
    .exactOptional(),
  categoryTreeId: z
    .string()
    .meta({
      description:
        'A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this root node of the tree.    <br><br>A <i>category tree</i> is a hierarchical framework of eBay categories that begins at the root node of the tree and extends to include all the child nodes in the tree. Each child node in the tree is an eBay category that is represented by a unique <b>categoryId</b> value. Within a category tree, the root node has no parent node and <i>leaf nodes</i> are nodes that have no child nodes.',
    })
    .exactOptional(),
  itemConditionRequired: z
    .boolean()
    .meta({
      description:
        'This flag denotes whether or not you must list the item condition in a listing for the specified category. If set to <code>true</code>, you must specify an item condition for the associated category.',
    })
    .exactOptional(),
  itemConditions: z
    .array(ItemConditionSchema)
    .meta({
      description:
        'The item-condition values allowed in the category.<br /><br /><span class="tablenote"><b>Note:</b> The ‘Seller Refurbished’ item condition (condition ID 2500) has been replaced by the \'Excellent - Refurbished\', \'Very Good - Refurbished\', and \'Good - Refurbished\' item conditions in a select number of eBay marketplaces and categories. See the <a href="/api-docs/sell/static/metadata/condition-id-values.html#Category " target="_blank "> eBay Refurbished Program - Category and marketplace support</a> topic for more details.<br/><br/>Similar to the ‘Certified Refurbished’ item condition (condition ID 2000), a seller’s OAuth user token will have to be used instead of an OAuth application token, since each seller must  go through an application and qualification process before using any of these new refurbished item conditions in supported categories. If a seller is not qualified to use the new refurbished item conditions, these item condition values will not be returned by <b>getItemConditionPolicies</b>.</span>',
    })
    .exactOptional(),
})

export type ItemConditionPolicy = z.infer<typeof ItemConditionPolicySchema>

export const ItemConditionPolicyResponseSchema = z.object({
  itemConditionPolicies: z
    .array(ItemConditionPolicySchema)
    .meta({
      description:
        "A list of category IDs and the policies for how to indicate an item's condition in each of the listed categories.",
    })
    .exactOptional(),
  warnings: z
    .array(ErrorSchema)
    .meta({
      description:
        'A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request.',
    })
    .exactOptional(),
})

export type ItemConditionPolicyResponse = z.infer<typeof ItemConditionPolicyResponseSchema>

export const ListingStructurePolicySchema = z.object({
  categoryId: z
    .string()
    .meta({ description: 'The category ID to which the listing-structure policy applies.' })
    .exactOptional(),
  categoryTreeId: z
    .string()
    .meta({
      description:
        'A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this root node of the tree.    <br><br>A <i>category tree</i> is a hierarchical framework of eBay categories that begins at the root node of the tree and extends to include all the child nodes in the tree. Each child node in the tree is an eBay category that is represented by a unique <b>categoryId</b> value. Within a category tree, the root node has no parent node and <i>leaf nodes</i> are nodes that have no child nodes.',
    })
    .exactOptional(),
  variationsSupported: z
    .boolean()
    .meta({
      description:
        'This flag denotes whether or not the associated category supports listings with item variations. If set to <code>true</code>, the category does support item variations.',
    })
    .exactOptional(),
})

export type ListingStructurePolicy = z.infer<typeof ListingStructurePolicySchema>

export const ListingStructurePolicyResponseSchema = z.object({
  listingStructurePolicies: z
    .array(ListingStructurePolicySchema)
    .meta({
      description:
        'Returns a list of category IDs plus a flag indicating whether or not each listed category supports item variations.',
    })
    .exactOptional(),
  warnings: z
    .array(ErrorSchema)
    .meta({
      description:
        'A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request.',
    })
    .exactOptional(),
})

export type ListingStructurePolicyResponse = z.infer<typeof ListingStructurePolicyResponseSchema>

export const NegotiatedPricePolicySchema = z.object({
  bestOfferAutoAcceptEnabled: z
    .boolean()
    .meta({
      description:
        'This flag denotes whether or not the category supports the setting of a price at which best offers are automatically accepted. If set to <code>true</code>, the category does support the setting of an automatic price for best-offers.',
    })
    .exactOptional(),
  bestOfferAutoDeclineEnabled: z
    .boolean()
    .meta({
      description:
        'This flag denotes whether or not the category supports the setting of an auto-decline price for best offers. If set to <code>true</code>, the category does support the setting of an automatic-decline price for best-offers.',
    })
    .exactOptional(),
  bestOfferCounterEnabled: z
    .boolean()
    .meta({
      description:
        'This flag denotes whether or not the category supports the setting for an automatic counter-offer on best offers. If set to <code>true</code>, the category does support the setting of an automatic counter-offer price for best-offers.',
    })
    .exactOptional(),
  categoryId: z
    .string()
    .meta({ description: 'The category ID to which the negotiated-price policies apply.' })
    .exactOptional(),
  categoryTreeId: z
    .string()
    .meta({
      description:
        'A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this root node of the tree.    <br><br>A <i>category tree</i> is a hierarchical framework of eBay categories that begins at the root node of the tree and extends to include all the child nodes in the tree. Each child node in the tree is an eBay category that is represented by a unique <b>categoryId</b> value. Within a category tree, the root node has no parent node and <i>leaf nodes</i> are nodes that have no child nodes.',
    })
    .exactOptional(),
})

export type NegotiatedPricePolicy = z.infer<typeof NegotiatedPricePolicySchema>

export const NegotiatedPricePolicyResponseSchema = z.object({
  negotiatedPricePolicies: z
    .array(NegotiatedPricePolicySchema)
    .meta({
      description:
        'A list of category IDs and the policies related to negotiated-price items for each of the listed categories.',
    })
    .exactOptional(),
  warnings: z
    .array(ErrorSchema)
    .meta({
      description:
        'A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request.',
    })
    .exactOptional(),
})

export type NegotiatedPricePolicyResponse = z.infer<typeof NegotiatedPricePolicyResponseSchema>

export const TimeDurationSchema = z
  .object({
    unit: z
      .string()
      .meta({
        description:
          "A time-measurement unit that specifies a singular period of time.  <br><br>A span of time is defined when you apply the value specified in the <b>value</b> field to the value specified for <b>unit</b>.  <br><br>Time-measurement units can be YEAR, MONTH, DAY, and so on. See <b>TimeDurationUnitEnum</b> for a complete list of possible time-measurement units. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/ba:TimeDurationUnitEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    value: z
      .int32()
      .meta({
        description:
          'An integer that represents an amount of time, as measured by the time-measurement unit specified in the <b>unit</b> field.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that specifies a period of time using a specified time-measurement unit.',
  })

export type TimeDuration = z.infer<typeof TimeDurationSchema>

export const ReturnPolicyDetailsSchema = z
  .object({
    policyDescriptionEnabled: z
      .boolean()
      .meta({
        description:
          "If set to <code>true</code>, this flag indicates you can supply a detailed return policy description within your return policy (for example, by populating the <b>returnInstructions</b> field in the Account API's <b>createReturnPolicy</b>). User-supplied return policy details are allowed only in the DE, ES, FR, and IT marketplaces.",
      })
      .exactOptional(),
    refundMethods: z
      .array(
        z
          .string()
          .meta({
            description:
              " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:RefundMethodEnum'>eBay API documentation</a>",
          }),
      )
      .meta({ description: 'A list of refund methods allowed for the associated category.' })
      .exactOptional(),
    returnMethods: z
      .array(
        z
          .string()
          .meta({
            description:
              " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:ReturnMethodEnum'>eBay API documentation</a>",
          }),
      )
      .meta({ description: 'A list of return methods allowed for the associated category.' })
      .exactOptional(),
    returnPeriods: z
      .array(TimeDurationSchema)
      .meta({
        description:
          'A list of return periods allowed for the associated category.  <br><br>Note that different APIs require you to enter the return period in different ways. For example, the Account API uses the complex <b>TimeDuration</b> type, which takes two values (a <b>unit</b> and a <b>value</b>), whereas the Trading API takes a single value (such as <code>Days_30</code>).',
      })
      .exactOptional(),
    returnShippingCostPayers: z
      .array(
        z
          .string()
          .meta({
            description:
              " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:ReturnShippingCostPayerEnum'>eBay API documentation</a>",
          }),
      )
      .meta({
        description:
          'A list of allowed values for who pays for the return shipping cost.  <br><br>Note that for SNAD returns, the seller is always responsible for the return shipping cost.',
      })
      .exactOptional(),
    returnsAcceptanceEnabled: z
      .boolean()
      .meta({
        description:
          'If set to <code>true</code>, this flag indicates the seller can configure how they handle domestic returns.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This container defines the category policies that relate to domestic and international return policies (the return shipping is made via a domestic or an international shipping service, respectively).',
  })

export type ReturnPolicyDetails = z.infer<typeof ReturnPolicyDetailsSchema>

export const ReturnPolicySchema = z.object({
  categoryId: z
    .string()
    .meta({ description: 'The category ID to which the return policies apply.' })
    .exactOptional(),
  categoryTreeId: z
    .string()
    .meta({
      description:
        'A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this root node of the tree.    <br><br>A <i>category tree</i> is a hierarchical framework of eBay categories that begins at the root node of the tree and extends to include all the child nodes in the tree. Each child node in the tree is an eBay category that is represented by a unique <b>categoryId</b> value. Within a category tree, the root node has no parent node and <i>leaf nodes</i> are nodes that have no child nodes.',
    })
    .exactOptional(),
  domestic: ReturnPolicyDetailsSchema.meta({
    description:
      'This complex type defines the category policies related to domestic item returns.',
  }).exactOptional(),
  international: ReturnPolicyDetailsSchema.meta({
    description:
      'This complex type defines the category policies related to international item returns.',
  }).exactOptional(),
  required: z
    .boolean()
    .meta({
      description:
        'If set to <code>true</code>, this flag indicates that you must specify a return policy for items listed in the associated category.  <br><br>Note that not accepting returns (setting <b>returnsAcceptedEnabled</b> to <code>false</code>) is a valid return policy.',
    })
    .exactOptional(),
})

export type ReturnPolicy = z.infer<typeof ReturnPolicySchema>

export const ReturnPolicyResponseSchema = z.object({
  returnPolicies: z
    .array(ReturnPolicySchema)
    .meta({
      description:
        'A list of elements, where each contains a category ID and a flag that indicates whether or not listings in that category require a return policy.',
    })
    .exactOptional(),
  warnings: z
    .array(ErrorSchema)
    .meta({
      description:
        'A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request.',
    })
    .exactOptional(),
})

export type ReturnPolicyResponse = z.infer<typeof ReturnPolicyResponseSchema>

export const SalesTaxJurisdictionSchema = z
  .object({
    salesTaxJurisdictionId: z
      .string()
      .meta({ description: 'The unique ID for a sales tax jurisdiction.' })
      .exactOptional(),
  })
  .meta({ description: 'A unique ID for a sales tax jurisdiction.' })

export type SalesTaxJurisdiction = z.infer<typeof SalesTaxJurisdictionSchema>

export const SalesTaxJurisdictionsSchema = z
  .object({
    salesTaxJurisdictions: z
      .array(SalesTaxJurisdictionSchema)
      .meta({ description: 'A list of sales tax jurisdictions.' })
      .exactOptional(),
  })
  .meta({ description: 'This complex type contains a list of sales tax jurisdictions.' })

export type SalesTaxJurisdictions = z.infer<typeof SalesTaxJurisdictionsSchema>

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
  param: z.object({ countryCode: z.string() }),
  response: SalesTaxJurisdictionsSchema,
})

export const getMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPoliciesHandler =
  defineHandler({
    param: z.object({ marketplace_id: z.string() }),
    query: z.object({ filter: z.string().exactOptional() }),
    response: AutomotivePartsCompatibilityPolicyResponseSchema,
  })

export const getMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPoliciesHandler =
  defineHandler({
    param: z.object({ marketplace_id: z.string() }),
    query: z.object({ filter: z.string().exactOptional() }),
    response: ExtendedProducerResponsibilityPolicyResponseSchema,
  })

export const getMarketplaceMarketplaceIdGetHazardousMaterialsLabelsHandler = defineHandler({
  param: z.object({ marketplace_id: z.string() }),
  response: HazardousMaterialDetailsResponseSchema,
})

export const getMarketplaceMarketplaceIdGetItemConditionPoliciesHandler = defineHandler({
  param: z.object({ marketplace_id: z.string() }),
  query: z.object({ filter: z.string().exactOptional() }),
  response: ItemConditionPolicyResponseSchema,
})

export const getMarketplaceMarketplaceIdGetListingStructurePoliciesHandler = defineHandler({
  param: z.object({ marketplace_id: z.string() }),
  query: z.object({ filter: z.string().exactOptional() }),
  response: ListingStructurePolicyResponseSchema,
})

export const getMarketplaceMarketplaceIdGetNegotiatedPricePoliciesHandler = defineHandler({
  param: z.object({ marketplace_id: z.string() }),
  query: z.object({ filter: z.string().exactOptional() }),
  response: NegotiatedPricePolicyResponseSchema,
})

export const getMarketplaceMarketplaceIdGetReturnPoliciesHandler = defineHandler({
  param: z.object({ marketplace_id: z.string() }),
  query: z.object({ filter: z.string().exactOptional() }),
  response: ReturnPolicyResponseSchema,
})
