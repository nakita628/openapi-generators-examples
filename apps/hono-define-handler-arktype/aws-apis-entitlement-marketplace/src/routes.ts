import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ProductCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ProductCode = typeof ProductCodeSchema.infer

export const NonEmptyStringSchema = type('string').and(/\S+/)

export type NonEmptyString = typeof NonEmptyStringSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const StringSchema = type('string')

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
}).describe(
  'The EntitlementValue represents the amount of capacity that the customer is entitled to for the product.',
)

export type EntitlementValue = typeof EntitlementValueSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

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
}).describe(
  'An entitlement represents capacity in a product owned by the customer. For example, a customer might own some number of users or seats in an SaaS application or some amount of data capacity in a multi-tenant database.',
)

export type Entitlement = typeof EntitlementSchema.infer

export const EntitlementListSchema = type(type(EntitlementSchema).array()).and(
  type('unknown[] >= 0'),
)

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
}).describe('The GetEntitlementsRequest contains results from the GetEntitlements operation.')

export type GetEntitlementsResult = typeof GetEntitlementsResultSchema.infer

export const FilterValueSchema = type('string')

export type FilterValue = typeof FilterValueSchema.infer

export const FilterValueListSchema = type(type(FilterValueSchema).array()).and(
  type('unknown[] >= 1'),
)

export type FilterValueList = typeof FilterValueListSchema.infer

export const GetEntitlementFiltersSchema = type({ '[string]': FilterValueListSchema })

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
}).describe('The GetEntitlementsRequest contains parameters for the GetEntitlements operation.')

export type GetEntitlementsRequest = typeof GetEntitlementsRequestSchema.infer

export const ErrorMessageSchema = type('string')

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const InvalidParameterExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  'One or more parameters in your request was invalid.',
)

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const ThrottlingExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  'The calls to the GetEntitlements API are throttled.',
)

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const InternalServiceErrorExceptionSchema = type({
  'message?': ErrorMessageSchema,
}).describe(
  'An internal error has occurred. Retry your request. If the problem persists, post a message with details on the AWS forums.',
)

export type InternalServiceErrorException = typeof InternalServiceErrorExceptionSchema.infer

export const GetEntitlementFilterNameSchema = type("'CUSTOMER_IDENTIFIER' | 'DIMENSION'")

export type GetEntitlementFilterName = typeof GetEntitlementFilterNameSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSMPEntitlementServiceGetEntitlementsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSMPEntitlementService.GetEntitlements'",
    })['~standard'],
  },
  json: { '~standard': GetEntitlementsRequestSchema['~standard'] },
  response: { '~standard': GetEntitlementsResultSchema['~standard'] },
})
