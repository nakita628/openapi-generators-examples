import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ResourceTypeSchema = type(
  "'legalEntity' | 'accountHolder' | 'paymentInstrument'",
).configure({ ref: 'ResourceType' })

export type ResourceType = typeof ResourceTypeSchema.infer

export const ResourceSchema = type({
  'type?': ResourceTypeSchema.describe(
    'The resource type.\n\nPossible values: **accountHolder**, **legalEntity**.\n\nYou must also include the corresponding unique identifier of the resource. For example, the account holder ID.',
  ),
}).configure({ ref: 'Resource' })

export type Resource = typeof ResourceSchema.infer

export const AccountHolderResourceSchema = type(ResourceSchema)
  .and(
    type({
      'accountHolderId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The unique identifier of the resource connected to the component. For [Platform Experience components](https://docs.adyen.com/platforms/build-user-dashboards), this is the account holder linked to the balance account shown in the component.',
        ),
    }),
  )
  .configure({ ref: 'AccountHolderResource' })

export type AccountHolderResource = typeof AccountHolderResourceSchema.infer

export const PolicySchema = type({
  'resources?': type(ResourceSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'An object containing the type and the unique identifier of the user of the component.\n\nFor [Onboarding components](https://docs.adyen.com/platforms/onboard-users/components), this is the ID of the legal entity that has a contractual relationship with your platform. For sole proprietorships, use the ID of the legal entity of the individual owner.\n\nFor [Platform Experience components](https://docs.adyen.com/platforms/build-user-dashboards), this is the ID of the account holder that is associated with the balance account shown in the component.',
    ),
  'roles?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The name of the role required to use the component.'),
}).configure({ ref: 'Policy' })

export type Policy = typeof PolicySchema.infer

export const ProductTypeSchema = type("'onboarding' | 'platform' | 'bank'").configure({
  ref: 'ProductType',
})

export type ProductType = typeof ProductTypeSchema.infer

export const AuthenticationSessionRequestSchema = type({
  'allowOrigin?': type('string').describe(
    'The URL where the component will appear. In your live environment, you must protect the URL with an SSL certificate and ensure that it starts with `https://`.\n\nRequired for creating a session for Platform Experience and Onboarding components. Omitting this parameter results in an unusable session token.',
  ),
  policy: PolicySchema.describe(
    'An object that contains a description of the allowed resources and roles for the requested session.',
  ),
  product: ProductTypeSchema.describe(
    'The type of component.\n\nFor [Onboarding components](https://docs.adyen.com/platforms/onboard-users/components), set this to **onboarding**.\n\nFor [Platform Experience components](https://docs.adyen.com/platforms/build-user-dashboards), set this to **platform**.',
  ),
}).configure({ ref: 'AuthenticationSessionRequest' })

export type AuthenticationSessionRequest = typeof AuthenticationSessionRequestSchema.infer

export const AuthenticationSessionResponseSchema = type({
  'id?': type('string').describe('The unique identifier of the session.'),
  'token?': type('string').describe('The session token created.'),
}).configure({ ref: 'AuthenticationSessionResponse' })

export type AuthenticationSessionResponse = typeof AuthenticationSessionResponseSchema.infer

export const InvalidFieldSchema = type({
  message: type('string').describe('Description of the validation error.'),
  name: type('string').describe('The field that has an invalid value.'),
  value: type('string').describe('The invalid value.'),
}).configure({ ref: 'InvalidField' })

export type InvalidField = typeof InvalidFieldSchema.infer

export const DefaultErrorResponseEntitySchema = type({
  'detail?': type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  'errorCode?': type('string').describe('Unique business error code.'),
  'instance?': type('string').describe(
    'A URI that identifies the specific occurrence of the problem if applicable.',
  ),
  'invalidFields?': type(InvalidFieldSchema)
    .array()
    .describe('Array of fields with validation errors when applicable.'),
  'requestId?': type('string').describe('The unique reference for the request.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status code.',
  ),
  'title?': type('string').describe('A short, human-readable summary of the problem type.'),
  'type?': type('string').describe(
    'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
  ),
})
  .describe('Standardized error response following RFC-7807 format')
  .configure({ ref: 'DefaultErrorResponseEntity' })

export type DefaultErrorResponseEntity = typeof DefaultErrorResponseEntitySchema.infer

export const LegalEntityResourceSchema = type(ResourceSchema)
  .and(
    type({
      'legalEntityId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The unique identifier of the resource connected to the component.\nFor [Onboarding components](https://docs.adyen.com/platforms/onboard-users/components), this is the legal entity that has a contractual relationship with your platform and owns the [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments). For sole proprietorships, this is the legal entity of the individual owner.',
        ),
    }),
  )
  .configure({ ref: 'LegalEntityResource' })

export type LegalEntityResource = typeof LegalEntityResourceSchema.infer

export const PaymentInstrumentResourceSchema = type(ResourceSchema)
  .and(
    type({
      'paymentInstrumentId?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .configure({ ref: 'PaymentInstrumentResource' })

export type PaymentInstrumentResource = typeof PaymentInstrumentResourceSchema.infer

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
