import { Type, type Static } from 'typebox'

export const ResourceTypeSchema = Type.Union(
  [Type.Literal('legalEntity'), Type.Literal('accountHolder'), Type.Literal('paymentInstrument')],
  { ref: 'ResourceType' },
)

export type ResourceType = Static<typeof ResourceTypeSchema>

export const ResourceSchema = Type.Object(
  { type: Type.Optional(ResourceTypeSchema) },
  { ref: 'Resource' },
)

export type Resource = Static<typeof ResourceSchema>

export const AccountHolderResourceSchema = Type.Intersect(
  [
    ResourceSchema,
    Type.Object({
      accountHolderId: Type.Optional(
        Type.String({
          minLength: 1,
          description:
            'The unique identifier of the resource connected to the component. For [Platform Experience components](https://docs.adyen.com/platforms/build-user-dashboards), this is the account holder linked to the balance account shown in the component.',
        }),
      ),
    }),
  ],
  { ref: 'AccountHolderResource' },
)

export type AccountHolderResource = Static<typeof AccountHolderResourceSchema>

export const PolicySchema = Type.Object(
  {
    resources: Type.Optional(
      Type.Array(ResourceSchema, {
        uniqueItems: true,
        description:
          'An object containing the type and the unique identifier of the user of the component.\n\nFor [Onboarding components](https://docs.adyen.com/platforms/onboard-users/components), this is the ID of the legal entity that has a contractual relationship with your platform. For sole proprietorships, use the ID of the legal entity of the individual owner.\n\nFor [Platform Experience components](https://docs.adyen.com/platforms/build-user-dashboards), this is the ID of the account holder that is associated with the balance account shown in the component.',
      }),
    ),
    roles: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description: 'The name of the role required to use the component.',
      }),
    ),
  },
  { ref: 'Policy' },
)

export type Policy = Static<typeof PolicySchema>

export const ProductTypeSchema = Type.Union(
  [Type.Literal('onboarding'), Type.Literal('platform'), Type.Literal('bank')],
  { ref: 'ProductType' },
)

export type ProductType = Static<typeof ProductTypeSchema>

export const AuthenticationSessionRequestSchema = Type.Object(
  {
    allowOrigin: Type.Optional(
      Type.String({
        description:
          'The URL where the component will appear. In your live environment, you must protect the URL with an SSL certificate and ensure that it starts with `https://`.\n\nRequired for creating a session for Platform Experience and Onboarding components. Omitting this parameter results in an unusable session token.',
      }),
    ),
    policy: PolicySchema,
    product: ProductTypeSchema,
  },
  { ref: 'AuthenticationSessionRequest' },
)

export type AuthenticationSessionRequest = Static<typeof AuthenticationSessionRequestSchema>

export const AuthenticationSessionResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The unique identifier of the session.' })),
    token: Type.Optional(Type.String({ description: 'The session token created.' })),
  },
  { ref: 'AuthenticationSessionResponse' },
)

export type AuthenticationSessionResponse = Static<typeof AuthenticationSessionResponseSchema>

export const InvalidFieldSchema = Type.Object(
  {
    message: Type.String({ description: 'Description of the validation error.' }),
    name: Type.String({ description: 'The field that has an invalid value.' }),
    value: Type.String({ description: 'The invalid value.' }),
  },
  { ref: 'InvalidField' },
)

export type InvalidField = Static<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
    errorCode: Type.Optional(Type.String({ description: 'Unique business error code.' })),
    instance: Type.Optional(
      Type.String({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      }),
    ),
    invalidFields: Type.Optional(
      Type.Array(InvalidFieldSchema, {
        description: 'Array of fields with validation errors when applicable.',
      }),
    ),
    requestId: Type.Optional(Type.String({ description: 'The unique reference for the request.' })),
    status: Type.Optional(Type.Integer({ description: 'The HTTP status code.' })),
    title: Type.Optional(
      Type.String({ description: 'A short, human-readable summary of the problem type.' }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      }),
    ),
  },
  {
    ref: 'DefaultErrorResponseEntity',
    description: 'Standardized error response following RFC-7807 format',
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
  },
)

export type DefaultErrorResponseEntity = Static<typeof DefaultErrorResponseEntitySchema>

export const LegalEntityResourceSchema = Type.Intersect(
  [
    ResourceSchema,
    Type.Object({
      legalEntityId: Type.Optional(
        Type.String({
          minLength: 1,
          description:
            'The unique identifier of the resource connected to the component.\nFor [Onboarding components](https://docs.adyen.com/platforms/onboard-users/components), this is the legal entity that has a contractual relationship with your platform and owns the [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments). For sole proprietorships, this is the legal entity of the individual owner.',
        }),
      ),
    }),
  ],
  { ref: 'LegalEntityResource' },
)

export type LegalEntityResource = Static<typeof LegalEntityResourceSchema>

export const PaymentInstrumentResourceSchema = Type.Intersect(
  [
    ResourceSchema,
    Type.Object({ paymentInstrumentId: Type.Optional(Type.String({ minLength: 1 })) }),
  ],
  { ref: 'PaymentInstrumentResource' },
)

export type PaymentInstrumentResource = Static<typeof PaymentInstrumentResourceSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
