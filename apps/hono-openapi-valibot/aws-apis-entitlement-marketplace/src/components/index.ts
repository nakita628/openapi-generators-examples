import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ProductCodeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'ProductCode' }),
)

export type ProductCode = v.InferOutput<typeof ProductCodeSchema>

export const NonEmptyStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\S+/)),
  v.metadata({ ref: 'NonEmptyString' }),
)

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const DoubleSchema = v.pipe(v.number(), v.metadata({ ref: 'Double' }))

export type Double = v.InferOutput<typeof DoubleSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const EntitlementValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IntegerValue: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IntegerValue field will be populated with an integer value when the entitlement is an integer type. Otherwise, the field will not be set.',
            ),
          ),
        ]),
        DoubleValue: v.intersect([
          DoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The DoubleValue field will be populated with a double value when the entitlement is a double type. Otherwise, the field will not be set.',
            ),
          ),
        ]),
        BooleanValue: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'The BooleanValue field will be populated with a boolean value when the entitlement is a boolean type. Otherwise, the field will not be set.',
            ),
          ),
        ]),
        StringValue: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The StringValue field will be populated with a string value when the entitlement is a string type. Otherwise, the field will not be set.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The EntitlementValue represents the amount of capacity that the customer is entitled to for the product.',
    ),
  ),
  v.metadata({ ref: 'EntitlementValue' }),
)

export type EntitlementValue = v.InferOutput<typeof EntitlementValueSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const EntitlementSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProductCode: v.intersect([
          ProductCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The product code for which the given entitlement applies. Product codes are provided by AWS Marketplace when the product listing is created.',
            ),
          ),
        ]),
        Dimension: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The dimension for which the given entitlement applies. Dimensions represent categories of capacity in a product and are specified when the product is listed in AWS Marketplace.',
            ),
          ),
        ]),
        CustomerIdentifier: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The customer identifier is a handle to each unique customer in an application. Customer identifiers are obtained through the ResolveCustomer operation in AWS Marketplace Metering Service.',
            ),
          ),
        ]),
        Value: v.intersect([
          EntitlementValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The EntitlementValue represents the amount of capacity that the customer is entitled to for the product.',
            ),
          ),
        ]),
        ExpirationDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The expiration date represents the minimum date through which this entitlement is expected to remain valid. For contractual products listed on AWS Marketplace, the expiration date is the date at which the customer will renew or cancel their contract. Customers who are opting to renew their contract will still have entitlements with an expiration date.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An entitlement represents capacity in a product owned by the customer. For example, a customer might own some number of users or seats in an SaaS application or some amount of data capacity in a multi-tenant database.',
    ),
  ),
  v.metadata({ ref: 'Entitlement' }),
)

export type Entitlement = v.InferOutput<typeof EntitlementSchema>

export const EntitlementListSchema = v.pipe(
  v.pipe(v.array(EntitlementSchema), v.minLength(0)),
  v.metadata({ ref: 'EntitlementList' }),
)

export type EntitlementList = v.InferOutput<typeof EntitlementListSchema>

export const GetEntitlementsResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Entitlements: v.intersect([
          EntitlementListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The set of entitlements found through the GetEntitlements operation. If the result contains an empty set of entitlements, NextToken might still be present and should be used.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'For paginated results, use NextToken in subsequent calls to GetEntitlements. If the result contains an empty set of entitlements, NextToken might still be present and should be used.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The GetEntitlementsRequest contains results from the GetEntitlements operation.',
    ),
  ),
  v.metadata({ ref: 'GetEntitlementsResult' }),
)

export type GetEntitlementsResult = v.InferOutput<typeof GetEntitlementsResultSchema>

export const FilterValueSchema = v.pipe(v.string(), v.metadata({ ref: 'FilterValue' }))

export type FilterValue = v.InferOutput<typeof FilterValueSchema>

export const FilterValueListSchema = v.pipe(
  v.pipe(v.array(FilterValueSchema), v.minLength(1)),
  v.metadata({ ref: 'FilterValueList' }),
)

export type FilterValueList = v.InferOutput<typeof FilterValueListSchema>

export const GetEntitlementFiltersSchema = v.pipe(
  v.record(v.string(), FilterValueListSchema),
  v.metadata({ ref: 'GetEntitlementFilters' }),
)

export type GetEntitlementFilters = v.InferOutput<typeof GetEntitlementFiltersSchema>

export const GetEntitlementsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ProductCode: v.intersect([
        ProductCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Product code is used to uniquely identify a product in AWS Marketplace. The product code will be provided by AWS Marketplace when the product listing is created.',
          ),
        ),
      ]),
      Filter: v.optional(
        v.intersect([
          GetEntitlementFiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filter is used to return entitlements for a specific customer or for a specific dimension. Filters are described as keys mapped to a lists of values. Filtered requests are <i>unioned</i> for each value in the value list, and then <i>intersected</i> for each filter key.',
            ),
          ),
        ]),
      ),
      NextToken: v.optional(
        v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'For paginated calls to GetEntitlements, pass the NextToken from the previous GetEntitlementsResult.',
            ),
          ),
        ]),
      ),
      MaxResults: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of items to retrieve from the GetEntitlements operation. For pagination, use the NextToken field in subsequent calls to GetEntitlements.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The GetEntitlementsRequest contains parameters for the GetEntitlements operation.',
    ),
  ),
  v.metadata({ ref: 'GetEntitlementsRequest' }),
)

export type GetEntitlementsRequest = v.InferOutput<typeof GetEntitlementsRequestSchema>

export const ErrorMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorMessage' }))

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const InvalidParameterExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description('One or more parameters in your request was invalid.'),
  ),
  v.metadata({ ref: 'InvalidParameterException' }),
)

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const ThrottlingExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description('The calls to the GetEntitlements API are throttled.'),
  ),
  v.metadata({ ref: 'ThrottlingException' }),
)

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const InternalServiceErrorExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description(
      'An internal error has occurred. Retry your request. If the problem persists, post a message with details on the AWS forums.',
    ),
  ),
  v.metadata({ ref: 'InternalServiceErrorException' }),
)

export type InternalServiceErrorException = v.InferOutput<
  typeof InternalServiceErrorExceptionSchema
>

export const GetEntitlementFilterNameSchema = v.pipe(
  v.picklist(['CUSTOMER_IDENTIFIER', 'DIMENSION']),
  v.metadata({ ref: 'GetEntitlementFilterName' }),
)

export type GetEntitlementFilterName = v.InferOutput<typeof GetEntitlementFilterNameSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
