import { Type, type Static } from 'typebox'

export const ProductCodeSchema = Type.String({ minLength: 1, maxLength: 255 })

export type ProductCode = Static<typeof ProductCodeSchema>

export const NonEmptyStringSchema = Type.String({ pattern: '\\S+' })

export type NonEmptyString = Static<typeof NonEmptyStringSchema>

export const IntegerSchema = Type.Integer()

export type Integer = Static<typeof IntegerSchema>

export const DoubleSchema = Type.Number()

export type Double = Static<typeof DoubleSchema>

export const BooleanSchema = Type.Boolean()

export type Boolean = Static<typeof BooleanSchema>

export const StringSchema = Type.String()

export type String = Static<typeof StringSchema>

export const EntitlementValueSchema = Type.Object(
  {
    IntegerValue: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The IntegerValue field will be populated with an integer value when the entitlement is an integer type. Otherwise, the field will not be set.',
        }),
      ]),
    ),
    DoubleValue: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The DoubleValue field will be populated with a double value when the entitlement is a double type. Otherwise, the field will not be set.',
        }),
      ]),
    ),
    BooleanValue: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The BooleanValue field will be populated with a boolean value when the entitlement is a boolean type. Otherwise, the field will not be set.',
        }),
      ]),
    ),
    StringValue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The StringValue field will be populated with a string value when the entitlement is a string type. Otherwise, the field will not be set.',
        }),
      ]),
    ),
  },
  {
    description:
      'The EntitlementValue represents the amount of capacity that the customer is entitled to for the product.',
  },
)

export type EntitlementValue = Static<typeof EntitlementValueSchema>

export const TimestampSchema = Type.String({ format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const EntitlementSchema = Type.Object(
  {
    ProductCode: Type.Optional(
      Type.Intersect([
        ProductCodeSchema,
        Type.Any({
          description:
            'The product code for which the given entitlement applies. Product codes are provided by AWS Marketplace when the product listing is created.',
        }),
      ]),
    ),
    Dimension: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The dimension for which the given entitlement applies. Dimensions represent categories of capacity in a product and are specified when the product is listed in AWS Marketplace.',
        }),
      ]),
    ),
    CustomerIdentifier: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The customer identifier is a handle to each unique customer in an application. Customer identifiers are obtained through the ResolveCustomer operation in AWS Marketplace Metering Service.',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        EntitlementValueSchema,
        Type.Any({
          description:
            'The EntitlementValue represents the amount of capacity that the customer is entitled to for the product.',
        }),
      ]),
    ),
    ExpirationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The expiration date represents the minimum date through which this entitlement is expected to remain valid. For contractual products listed on AWS Marketplace, the expiration date is the date at which the customer will renew or cancel their contract. Customers who are opting to renew their contract will still have entitlements with an expiration date.',
        }),
      ]),
    ),
  },
  {
    description:
      'An entitlement represents capacity in a product owned by the customer. For example, a customer might own some number of users or seats in an SaaS application or some amount of data capacity in a multi-tenant database.',
  },
)

export type Entitlement = Static<typeof EntitlementSchema>

export const EntitlementListSchema = Type.Array(EntitlementSchema, { minItems: 0 })

export type EntitlementList = Static<typeof EntitlementListSchema>

export const GetEntitlementsResultSchema = Type.Object(
  {
    Entitlements: Type.Optional(
      Type.Intersect([
        EntitlementListSchema,
        Type.Any({
          description:
            'The set of entitlements found through the GetEntitlements operation. If the result contains an empty set of entitlements, NextToken might still be present and should be used.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'For paginated results, use NextToken in subsequent calls to GetEntitlements. If the result contains an empty set of entitlements, NextToken might still be present and should be used.',
        }),
      ]),
    ),
  },
  {
    description: 'The GetEntitlementsRequest contains results from the GetEntitlements operation.',
  },
)

export type GetEntitlementsResult = Static<typeof GetEntitlementsResultSchema>

export const FilterValueSchema = Type.String()

export type FilterValue = Static<typeof FilterValueSchema>

export const FilterValueListSchema = Type.Array(FilterValueSchema, { minItems: 1 })

export type FilterValueList = Static<typeof FilterValueListSchema>

export const GetEntitlementFiltersSchema = Type.Record(Type.String(), FilterValueListSchema)

export type GetEntitlementFilters = Static<typeof GetEntitlementFiltersSchema>

export const GetEntitlementsRequestSchema = Type.Object(
  {
    ProductCode: Type.Intersect([
      ProductCodeSchema,
      Type.Any({
        description:
          'Product code is used to uniquely identify a product in AWS Marketplace. The product code will be provided by AWS Marketplace when the product listing is created.',
      }),
    ]),
    Filter: Type.Optional(
      Type.Intersect([
        GetEntitlementFiltersSchema,
        Type.Any({
          description:
            'Filter is used to return entitlements for a specific customer or for a specific dimension. Filters are described as keys mapped to a lists of values. Filtered requests are <i>unioned</i> for each value in the value list, and then <i>intersected</i> for each filter key.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'For paginated calls to GetEntitlements, pass the NextToken from the previous GetEntitlementsResult.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of items to retrieve from the GetEntitlements operation. For pagination, use the NextToken field in subsequent calls to GetEntitlements.',
        }),
      ]),
    ),
  },
  {
    description:
      'The GetEntitlementsRequest contains parameters for the GetEntitlements operation.',
  },
)

export type GetEntitlementsRequest = Static<typeof GetEntitlementsRequestSchema>

export const ErrorMessageSchema = Type.String()

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const InvalidParameterExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  { description: 'One or more parameters in your request was invalid.' },
)

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const ThrottlingExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  { description: 'The calls to the GetEntitlements API are throttled.' },
)

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const InternalServiceErrorExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    description:
      'An internal error has occurred. Retry your request. If the problem persists, post a message with details on the AWS forums.',
  },
)

export type InternalServiceErrorException = Static<typeof InternalServiceErrorExceptionSchema>

export const GetEntitlementFilterNameSchema = Type.Union([
  Type.Literal('CUSTOMER_IDENTIFIER'),
  Type.Literal('DIMENSION'),
])

export type GetEntitlementFilterName = Static<typeof GetEntitlementFilterNameSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
