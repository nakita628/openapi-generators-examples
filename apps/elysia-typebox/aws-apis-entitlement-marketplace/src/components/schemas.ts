import { t } from 'elysia'

export const ProductCodeSchema = t.String({ minLength: 1, maxLength: 255 })

export const NonEmptyStringSchema = t.String({ pattern: '\\S+' })

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const DoubleSchema = t.Number({ format: 'double' })

export const BooleanSchema = t.Boolean()

export const StringSchema = t.String()

export const EntitlementValueSchema = t.Object(
  {
    IntegerValue: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DoubleValue: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    BooleanValue: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    StringValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The EntitlementValue represents the amount of capacity that the customer is entitled to for the product.',
  },
)

export const TimestampSchema = t.Date()

export const EntitlementSchema = t.Object(
  {
    ProductCode: t.Optional(t.Intersect([ProductCodeSchema, t.Unknown()])),
    Dimension: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CustomerIdentifier: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([EntitlementValueSchema, t.Unknown()])),
    ExpirationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'An entitlement represents capacity in a product owned by the customer. For example, a customer might own some number of users or seats in an SaaS application or some amount of data capacity in a multi-tenant database.',
  },
)

export const EntitlementListSchema = t.Array(EntitlementSchema, { minItems: 0 })

export const GetEntitlementsResultSchema = t.Object(
  {
    Entitlements: t.Optional(t.Intersect([EntitlementListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description: 'The GetEntitlementsRequest contains results from the GetEntitlements operation.',
  },
)

export const FilterValueSchema = t.String()

export const FilterValueListSchema = t.Array(FilterValueSchema, { minItems: 1 })

export const GetEntitlementFiltersSchema = t.Record(t.String(), FilterValueListSchema)

export const GetEntitlementsRequestSchema = t.Object(
  {
    ProductCode: t.Intersect([ProductCodeSchema, t.Unknown()]),
    Filter: t.Optional(t.Intersect([GetEntitlementFiltersSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    title: 'GetEntitlementsRequest',
    description:
      'The GetEntitlementsRequest contains parameters for the GetEntitlements operation.',
  },
)

export const ErrorMessageSchema = t.String()

export const InvalidParameterExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  { description: 'One or more parameters in your request was invalid.' },
)

export const ThrottlingExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  { description: 'The calls to the GetEntitlements API are throttled.' },
)

export const InternalServiceErrorExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  {
    description:
      'An internal error has occurred. Retry your request. If the problem persists, post a message with details on the AWS forums.',
  },
)

export const GetEntitlementFilterNameSchema = t.UnionEnum(['CUSTOMER_IDENTIFIER', 'DIMENSION'], {
  default: undefined,
})
