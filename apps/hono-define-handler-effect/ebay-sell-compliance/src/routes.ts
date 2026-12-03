import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const AspectRecommendationsSchema = Schema.Struct({
  localizedAspectName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the item aspect for which eBay has a recommendation. In many cases, the same item aspect(s) that are returned under the violationData array for ASPECTS_ADOPTION listing violations are also returned here Note: This name is always localized for the specified marketplace.',
    }),
  ),
  suggestedValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'One or more valid values for the corresponding item aspect (in localizedAspectName) are returned here. These suggested values for the item aspect depend on the listing category and on the information specified in the listing. Sellers should confirm accuracy of the values before applying them to the listing. Please use getItemAspectsForCategory in the Taxonomy API or GetCategorySpecifics in the Trading API to get a comprehensive list of required and recommended aspects for a given category and a list of supported aspect values for each.',
    }),
  ),
}).annotate({
  description:
    'This type is used by the aspectsRecommendation container, which is returned if eBay has found a listing with missing or invalid item aspects (ASPECTS_ADOPTION compliance type).',
})

export type AspectRecommendations = Schema.Schema.Type<typeof AspectRecommendationsSchema>

export const ProductRecommendationSchema = Schema.Struct({
  epid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field will return the eBay Product ID {ePID) of an eBay Catalog product that eBay recommends that the seller use to make their listing compliant. Note: Product Adoption is not enforced at this time. Product Adoption violations are no longer returned.',
    }),
  ),
}).annotate({
  description:
    'This type is used by the productRecommendation container, which is returned if eBay has found an eBay catalog product that may be a match for the product (or product variation) that has a listing violation. Note: eBay catalog product adoption is not enforced at this time, so product adoption violations are no longer returned. Due to this fact, this type and productRecommendation container are not currently applicable.',
})

export type ProductRecommendation = Schema.Schema.Type<typeof ProductRecommendationSchema>

export const CorrectiveRecommendationsSchema = Schema.Struct({
  aspectRecommendations: Schema.optionalKey(
    Schema.Array(AspectRecommendationsSchema).annotate({
      description:
        "This container is returned for ASPECTS_ADOPTION violations if eBay has found one or more item aspect name-value pairs that may be appropriate for the seller's product. In many cases, the missing or invalid item aspect(s) shown under the corresponding violationData array, will also show up under this array with suggested value(s).",
    }),
  ),
  productRecommendation: Schema.optionalKey(
    ProductRecommendationSchema.annotate({
      description:
        'This container is only applicable (and possibly returned) for the PRODUCT_ADOPTION and PRODUCT_ADOPTION_CONFORMANCE compliance types, and since eBay catalog product adoption is not enforced for any eBay category at this time, the productRecommendation container will not be returned at this time.',
    }),
  ),
}).annotate({
  description:
    'This type is used by the correctiveRecommendations container, which is returned if eBay has suggestions for how to correct the given violation.',
})

export type CorrectiveRecommendations = Schema.Schema.Type<typeof CorrectiveRecommendationsSchema>

export const NameValueListSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is the name of the variation aspect, or the name of the category of information that is returned through the name-value pair. The type of information that appears here will vary based on the compliance type and type of violation.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is the value of the variation aspect (in name field), or the value of the category of information that is returned through the name-value pair. The type of information that appears here will vary based on the compliance type and type of violation.',
    }),
  ),
}).annotate({
  description:
    'This type is used to provide a name-value pair, including the identifying aspects of a product variation through the variationAspects container.',
})

export type NameValueList = Schema.Schema.Type<typeof NameValueListSchema>

export const VariationDetailsSchema = Schema.Struct({
  sku: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The seller-defined SKU value of the variation within the multiple-variation listing with the violation{s). This field is only returned if a seller-defined SKU value is defined for the variation. SKU values are optional in listing except when creating listings using the Inventory API.',
    }),
  ),
  variationAspects: Schema.optionalKey(
    Schema.Array(NameValueListSchema).annotate({
      description:
        'An array of one or more variation aspects that define a variation within a multiple-variation listing. The aspect{s) returned here define the individual variation, because these aspects will differ for each variation. Common varying aspects include color and size.',
    }),
  ),
}).annotate({
  description:
    'This type is used to identify the product variation that has the listing violation.',
})

export type VariationDetails = Schema.Schema.Type<typeof VariationDetailsSchema>

export const ComplianceDetailSchema = Schema.Struct({
  complianceState: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The enumeration value returned in this field indicates if the listing violation is considered to be OUT_OF_COMPLIANCE with an eBay listing policy, or the listing is considered to be AT_RISK of becoming non-compliant against an eBay listing policy. Generally, OUT_OF_COMPLIANCE policy violations can prevent the seller from revising a listing until the underlying violation(s) can be remedied. When the compliance state is AT_RISK, the seller is not blocked from revising the listing, but the seller should correct the violation to prevent the listing from being blocked for revisions in the future. Note: This field is returned for most violations, but not all. In the case that this field is not returned, it can be assumed that the state of the listing violation is OUT_OF_COMPLIANCE. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/compliance/types/com:ComplianceStateEnum'>eBay API documentation</a>",
    }),
  ),
  correctiveRecommendations: Schema.optionalKey(
    CorrectiveRecommendationsSchema.annotate({
      description:
        "This container is returned for ASPECTS_ADOPTION violations if eBay has found one or more item aspect name-value pairs that may be appropriate for the seller's product. In many cases, the missing or incorrect item aspect(s) shown under the corresponding violationData array, will also show up under the aspectRecommendations array with suggested value(s). Note: eBay catalog product adoption is not enforced for any eBay category at this time, so a recommended eBay product ID (aka ePID) will not be returned under the productRecommendation container at this time.",
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field provides a textual summary of the listing violation. A message field is returned for each listing violation. This message will vary widely based on the compliance type and corresponding reason code.',
    }),
  ),
  reasonCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This value states the nature of the listing violation. A reasonCode value is returned for each listing violation, and each compliance type can have several reason codes and related messages. The reasonCode values vary by compliance type. The reason codes for each compliance type are summarized below. Aspects adoption The reason codes for ASPECTS_ADOPTION compliance indicate that for the given violation, aspects listed in the violationData container are either missing from the listing or they have invalid values. The reason codes specify whether the violation is for required aspects, recommended (preferred) aspects, or soon to be required aspects. MISSING_OR_INVALID_REQUIRED_ASPECTS MISSING_OR_INVALID_PREFERRED_ASPECTS MISSING_OR_INVALID_SOON_TO_BE_REQUIRED_ASPECTS HTTPS The reason codes for HTTPS compliance identify where in the listing the violation occurs. For HTTPS policy violations, the seller will just need to remove the HTTP link (or update to HTTPS) from the listing details or product details: NON_SECURE_HTTP_LINK_IN_LISTING NON_SECURE_HTTP_LINK_IN_PRODUCT Non-eBay links The reason codes for OUTSIDE_EBAY_BUYING_AND_SELLING compliance identify the specific type of data (e.g., telephone number) that violated the policy. For each of these violations, the seller will just need to revise the listing, removing this information: UNAPPROVED_DOMAIN_WEBLINK_IN_LISTING PHONE_NUMBER_IN_LISTING EMAIL_ADDRESS_IN_LISTING Product adoption Product Adoption is not enforced at this time. Product adoption conformance Product Adoption is not enforced at this time. Returns policy The only RETURNS_POLICY reason code is UNSUPPORTED_RETURNS_PERIOD. The seller will have to revise their listing (or return business policy) with a supported return period for the site and category. The GetCategoryFeatures call of the Trading API can be used to verify the supported return periods for a particular category. For most eBay categories, the minimum return period that can be stated in a Returns Policy is 14 days for domestic and international sales, but some categories require a minimum 30-day return period.',
    }),
  ),
  variation: Schema.optionalKey(
    VariationDetailsSchema.annotate({
      description:
        'This container defines the variation within a multiple-variation listing that has the listing violation. This container is only returned if an individual variation within a multiple-variation listing has the listing violation.',
    }),
  ),
  violationData: Schema.optionalKey(
    Schema.Array(NameValueListSchema).annotate({
      description:
        'This container provides more information about the listing violation, if applicable. The type of information that appears here will vary based on the compliance type and type of violation. For example, for ASPECTS_ADOPTION violations, this container lists the missing aspect(s) or aspect(s) with invalid values.',
    }),
  ),
}).annotate({
  description:
    'This type is used by each listing violation that is returned under the violations container.',
})

export type ComplianceDetail = Schema.Schema.Type<typeof ComplianceDetailSchema>

export const ComplianceSummaryInfoSchema = Schema.Struct({
  complianceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This enumeration value indicates the type of compliance. See ComplianceTypeEnum for more information on each compliance type. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/compliance/types/com:ComplianceTypeEnum'>eBay API documentation</a>",
    }),
  ),
  listingCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'This integer value indicates the number of eBay listings that are currently violating the compliance type indicated in the complianceType field, for the eBay marketplace indicated in the marketplaceId field.',
    }),
  ),
  marketplaceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This enumeration value indicates the eBay marketplace where the listing violations exist. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/compliance/types/bas:MarketplaceIdEnum'>eBay API documentation</a>",
    }),
  ),
}).annotate({
  description:
    'This type is used by each unique eBay marketplace and compliance type combination that is returned in the getListingViolationsSummary response to indicate the total number of listing violations in regards to that eBay marketplace and compliance type.',
})

export type ComplianceSummaryInfo = Schema.Schema.Type<typeof ComplianceSummaryInfoSchema>

export const ComplianceSummarySchema = Schema.Struct({
  violationSummaries: Schema.optionalKey(
    Schema.Array(ComplianceSummaryInfoSchema).annotate({
      description:
        'This container is an array of one or more policy violation counts. A policy violation count is returned for each unique eBay marketplace and compliance type violation. As long as there is at least one non-compliant listing for the specified compliance type(s), this container will be returned. If no non-compliant listings are found for the specified compliance type(s), an HTTP status code of 204 No Content is returned, and there is no response body.',
    }),
  ),
}).annotate({
  description:
    'This type is the base type for the getListingViolationsSummary response. The violationSummaries container contains an array of policy violation counts for each unique eBay marketplace and compliance type violation.',
})

export type ComplianceSummary = Schema.Schema.Type<typeof ComplianceSummarySchema>

export const ComplianceViolationSchema = Schema.Struct({
  complianceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This enumeration value indicates the compliance type of listing violation. See ComplianceTypeEnum for more information on each compliance type. This will always be returned for each listing violation that is found. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/compliance/types/com:ComplianceTypeEnum'>eBay API documentation</a>",
    }),
  ),
  listingId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the eBay listing that currently has the corresponding listing violation{s). This field will always be returned for each listing that has one or more violations.',
    }),
  ),
  offerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Note: This field is for future use, and will not be returned, even for listings created through the Inventory API. The unique identifier of the offer. This field is only applicable and returned for listings that were created through the Inventory API. To convert an Inventory Item object into an eBay listing, an Offer object must be created and published.',
    }),
  ),
  sku: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The seller-defined SKU value of the product in the listing with the violation{s). This field is only returned if defined in the listing. SKU values are optional in listings except when creating listings using the Inventory API model.',
    }),
  ),
  violations: Schema.optionalKey(
    Schema.Array(ComplianceDetailSchema).annotate({
      description:
        'This container consists of an array of one or more listing violations applicable to the eBay listing specified in the listingId field. This array is returned for each eBay listing that has one or more violations. For each returned violation, the fields that are returned and the details that are given will depend on the listing violation.',
    }),
  ),
}).annotate({
  description:
    'This type is used by each listing violation that is returned under the listingViolations container.',
})

export type ComplianceViolation = Schema.Schema.Type<typeof ComplianceViolationSchema>

export const ErrorParameterSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The object of the error.' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The value of the object.' })),
})

export type ErrorParameter = Schema.Schema.Type<typeof ErrorParameterSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifies the type of erro.' }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name for the primary system where the error occurred. This is relevant for application errors.',
    }),
  ),
  errorId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'A unique number to identify the error.',
    }),
  ),
  inputRefIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of request elements most closely associated to the error.',
    }),
  ),
  longMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'A more detailed explanation of the error.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Information on how to correct the problem, in the end user's terms and language where applicable.",
    }),
  ),
  outputRefIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of request elements most closely associated to the error.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(ErrorParameterSchema).annotate({
      description:
        'An array of name/value pairs that describe details the error condition. These are useful when multiple errors are returned.',
    }),
  ),
  subdomain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Further helps indicate which subsystem the error is coming from. System subcategories include: Initialization, Serialization, Security, Monitoring, Rate Limiting, etc.',
    }),
  ),
}).annotate({ description: 'This type defines the fields that can be returned in an error.' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const PagedComplianceViolationCollectionSchema = Schema.Struct({
  href: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI of the getListingViolations call request that produced the current page of the result set.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of listing violations returned per page of the result set. The limit and offset query parameters are used to control the pagination of the output. Note: If this is the last or only page in the result set, it may contain fewer listing violations than the limit value. To determine the number of pages in the result set, divide this value into the value of total and round up to the next integer. Default: 50 Max: 200',
    }),
  ),
  listingViolations: Schema.optionalKey(
    Schema.Array(ComplianceViolationSchema).annotate({
      description:
        'An array of listing violations that match the criteria in the call request, including pagination control {if set). As long as there is at least one listing violation that matches the input criteria, this container will be returned. If no listing violations are found for the seller, an HTTP status code of 204 No Content is returned, and there is no response body.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The getListingViolations call URI to use to view the next page of the result set. For example, the following URI returns listing violations 21 thru 30 from the collection of policy violations: path/listing_violation?limit=10&amp;offset=20 This field is only returned if an additional page of listing violations exists.',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'This integer value shows the offset of the current page of results. The offset value controls the first listing violation in the result set that will be displayed at the top of the response. The offset and limit query parameters are used to control the pagination of the output. For example, if offset is set to 10 and limit is set to 10, the call retrieves listing violations 11 thru 20 from the resulting collection of violations. Note: This feature employs a zero-based index, where the first item in the list has an offset of 0. Default: 0 {zero)',
    }),
  ),
  prev: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The getListingViolations call URI to use to view the previous page of the result set. For example, the following URI returns listing violations 1 thru 10 from the collection of policy violations: path/listing_violation?limit=10&amp;offset=0 This field is only returned if an previous page of listing violations exists.',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of listing violations in the result set. If this value is higher than the limit value, there are multiple pages in the result set to view.',
    }),
  ),
}).annotate({
  description: 'This type is the base response type of the getListingViolations method.',
})

export type PagedComplianceViolationCollection = Schema.Schema.Type<
  typeof PagedComplianceViolationCollectionSchema
>

export const SuppressViolationRequestSchema = Schema.Struct({
  complianceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The compliance type of the listing violation to suppress is specified in this field. The compliance type for each listing violation is found in the complianceType field under the listingViolations array in a getListingViolations response. Note: At this time, the suppressViolation method is only used to suppress aspect adoption listing violations in the 'at-risk' state, so ASPECTS_ADOPTION is currently the only supported value for this field. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/compliance/types/com:ComplianceTypeEnum'>eBay API documentation</a>",
    }),
  ),
  listingId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier of the listing with the violation(s) is specified in this field. The unique identifier of the listing with the listing violation(s) is found in the listingId field under the listingViolations array in a getListingViolations response. Note: At this time, the suppressViolation method is only used to suppress aspect adoption listing violations in the 'at-risk' state, so the listing specified in this field should be a listing with an ASPECTS_ADOPTION violation in the 'at-risk' state.",
    }),
  ),
}).annotate({
  description:
    'This is the base request type of the suppressViolation method, and is used to identify the listing violation that the seller wishes to suppress.',
})

export type SuppressViolationRequest = Schema.Schema.Type<typeof SuppressViolationRequestSchema>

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
  },
  type: 'oauth2',
}

export const getListingViolationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      compliance_type: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
      listing_id: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
})

export const getListingViolationSummaryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ compliance_type: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const postSuppressListingViolationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    SuppressViolationRequestSchema.annotate({
      description: 'This type is the base request type of the SuppressViolation method.',
    }),
  ),
})
