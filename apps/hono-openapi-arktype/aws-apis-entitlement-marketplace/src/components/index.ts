import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ProductCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'ProductCode' })

export type ProductCode = typeof ProductCodeSchema.infer

export const NonEmptyStringSchema = type('string').and(/\S+/).configure({ ref: 'NonEmptyString' })

export type NonEmptyString = typeof NonEmptyStringSchema.infer

export const IntegerSchema = type('number.integer').configure({ ref: 'Integer' })

export type Integer = typeof IntegerSchema.infer

export const DoubleSchema = type('number').configure({ ref: 'Double' })

export type Double = typeof DoubleSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: 'Boolean' })

export type Boolean = typeof BooleanSchema.infer

export const StringSchema = type('string').configure({ ref: 'String' })

export type String = typeof StringSchema.infer

export const EntitlementValueSchema = type({
  'IntegerValue?': type(IntegerSchema).and(
    type('unknown').describe(
      'The IntegerValue field will be populated with an integer value when the entitlement is an integer type. Otherwise, the field will not be set.',
    ),
  ),
  'DoubleValue?': type(DoubleSchema).and(
    type('unknown').describe(
      'The DoubleValue field will be populated with a double value when the entitlement is a double type. Otherwise, the field will not be set.',
    ),
  ),
  'BooleanValue?': type(BooleanSchema).and(
    type('unknown').describe(
      'The BooleanValue field will be populated with a boolean value when the entitlement is a boolean type. Otherwise, the field will not be set.',
    ),
  ),
  'StringValue?': type(StringSchema).and(
    type('unknown').describe(
      'The StringValue field will be populated with a string value when the entitlement is a string type. Otherwise, the field will not be set.',
    ),
  ),
})
  .describe(
    'The EntitlementValue represents the amount of capacity that the customer is entitled to for the product.',
  )
  .configure({ ref: 'EntitlementValue' })

export type EntitlementValue = typeof EntitlementValueSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const EntitlementSchema = type({
  'ProductCode?': type(ProductCodeSchema).and(
    type('unknown').describe(
      'The product code for which the given entitlement applies. Product codes are provided by AWS Marketplace when the product listing is created.',
    ),
  ),
  'Dimension?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The dimension for which the given entitlement applies. Dimensions represent categories of capacity in a product and are specified when the product is listed in AWS Marketplace.',
    ),
  ),
  'CustomerIdentifier?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The customer identifier is a handle to each unique customer in an application. Customer identifiers are obtained through the ResolveCustomer operation in AWS Marketplace Metering Service.',
    ),
  ),
  'Value?': type(EntitlementValueSchema).and(
    type('unknown').describe(
      'The EntitlementValue represents the amount of capacity that the customer is entitled to for the product.',
    ),
  ),
  'ExpirationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The expiration date represents the minimum date through which this entitlement is expected to remain valid. For contractual products listed on AWS Marketplace, the expiration date is the date at which the customer will renew or cancel their contract. Customers who are opting to renew their contract will still have entitlements with an expiration date.',
    ),
  ),
})
  .describe(
    'An entitlement represents capacity in a product owned by the customer. For example, a customer might own some number of users or seats in an SaaS application or some amount of data capacity in a multi-tenant database.',
  )
  .configure({ ref: 'Entitlement' })

export type Entitlement = typeof EntitlementSchema.infer

export const EntitlementListSchema = type(type(EntitlementSchema).array())
  .and(type('unknown[] >= 0'))
  .configure({ ref: 'EntitlementList' })

export type EntitlementList = typeof EntitlementListSchema.infer

export const GetEntitlementsResultSchema = type({
  'Entitlements?': type(EntitlementListSchema).and(
    type('unknown').describe(
      'The set of entitlements found through the GetEntitlements operation. If the result contains an empty set of entitlements, NextToken might still be present and should be used.',
    ),
  ),
  'NextToken?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'For paginated results, use NextToken in subsequent calls to GetEntitlements. If the result contains an empty set of entitlements, NextToken might still be present and should be used.',
    ),
  ),
})
  .describe('The GetEntitlementsRequest contains results from the GetEntitlements operation.')
  .configure({ ref: 'GetEntitlementsResult' })

export type GetEntitlementsResult = typeof GetEntitlementsResultSchema.infer

export const FilterValueSchema = type('string').configure({ ref: 'FilterValue' })

export type FilterValue = typeof FilterValueSchema.infer

export const FilterValueListSchema = type(type(FilterValueSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'FilterValueList' })

export type FilterValueList = typeof FilterValueListSchema.infer

export const GetEntitlementFiltersSchema = type({ '[string]': FilterValueListSchema }).configure({
  ref: 'GetEntitlementFilters',
})

export type GetEntitlementFilters = typeof GetEntitlementFiltersSchema.infer

export const GetEntitlementsRequestSchema = type({
  ProductCode: type(ProductCodeSchema).and(
    type('unknown').describe(
      'Product code is used to uniquely identify a product in AWS Marketplace. The product code will be provided by AWS Marketplace when the product listing is created.',
    ),
  ),
  'Filter?': type(GetEntitlementFiltersSchema).and(
    type('unknown').describe(
      'Filter is used to return entitlements for a specific customer or for a specific dimension. Filters are described as keys mapped to a lists of values. Filtered requests are <i>unioned</i> for each value in the value list, and then <i>intersected</i> for each filter key.',
    ),
  ),
  'NextToken?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'For paginated calls to GetEntitlements, pass the NextToken from the previous GetEntitlementsResult.',
    ),
  ),
  'MaxResults?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of items to retrieve from the GetEntitlements operation. For pagination, use the NextToken field in subsequent calls to GetEntitlements.',
    ),
  ),
})
  .describe('The GetEntitlementsRequest contains parameters for the GetEntitlements operation.')
  .configure({ ref: 'GetEntitlementsRequest' })

export type GetEntitlementsRequest = typeof GetEntitlementsRequestSchema.infer

export const ErrorMessageSchema = type('string').configure({ ref: 'ErrorMessage' })

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const InvalidParameterExceptionSchema = type({ 'message?': ErrorMessageSchema })
  .describe('One or more parameters in your request was invalid.')
  .configure({ ref: 'InvalidParameterException' })

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const ThrottlingExceptionSchema = type({ 'message?': ErrorMessageSchema })
  .describe('The calls to the GetEntitlements API are throttled.')
  .configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const InternalServiceErrorExceptionSchema = type({ 'message?': ErrorMessageSchema })
  .describe(
    'An internal error has occurred. Retry your request. If the problem persists, post a message with details on the AWS forums.',
  )
  .configure({ ref: 'InternalServiceErrorException' })

export type InternalServiceErrorException = typeof InternalServiceErrorExceptionSchema.infer

export const GetEntitlementFilterNameSchema = type("'CUSTOMER_IDENTIFIER' | 'DIMENSION'").configure(
  { ref: 'GetEntitlementFilterName' },
)

export type GetEntitlementFilterName = typeof GetEntitlementFilterNameSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
