import { t } from 'elysia'

export const ResourceTypeSchema = t.UnionEnum(
  ['legalEntity', 'accountHolder', 'paymentInstrument'],
  { default: undefined },
)

export const ResourceSchema = t.Object({ type: t.Optional(ResourceTypeSchema) })

export const AccountHolderResourceSchema = t.Intersect([
  ResourceSchema,
  t.Object({
    accountHolderId: t.Optional(
      t.String({
        minLength: 1,
        description:
          'The unique identifier of the resource connected to the component. For [Platform Experience components](https://docs.adyen.com/platforms/build-user-dashboards), this is the account holder linked to the balance account shown in the component.',
      }),
    ),
  }),
])

export const PolicySchema = t.Object({
  resources: t.Optional(
    t.Array(ResourceSchema, {
      uniqueItems: true,
      description:
        'An object containing the type and the unique identifier of the user of the component.\n\nFor [Onboarding components](https://docs.adyen.com/platforms/onboard-users/components), this is the ID of the legal entity that has a contractual relationship with your platform. For sole proprietorships, use the ID of the legal entity of the individual owner.\n\nFor [Platform Experience components](https://docs.adyen.com/platforms/build-user-dashboards), this is the ID of the account holder that is associated with the balance account shown in the component.',
    }),
  ),
  roles: t.Optional(
    t.Array(t.String(), {
      uniqueItems: true,
      description: 'The name of the role required to use the component.',
    }),
  ),
})

export const ProductTypeSchema = t.UnionEnum(['onboarding', 'platform', 'bank'], {
  default: undefined,
})

export const AuthenticationSessionRequestSchema = t.Object({
  allowOrigin: t.Optional(
    t.String({
      description:
        'The URL where the component will appear. In your live environment, you must protect the URL with an SSL certificate and ensure that it starts with `https://`.\n\nRequired for creating a session for Platform Experience and Onboarding components. Omitting this parameter results in an unusable session token.',
    }),
  ),
  policy: PolicySchema,
  product: ProductTypeSchema,
})

export const AuthenticationSessionResponseSchema = t.Object({
  id: t.Optional(t.String({ description: 'The unique identifier of the session.' })),
  token: t.Optional(t.String({ description: 'The session token created.' })),
})

export const InvalidFieldSchema = t.Object({
  message: t.String({ description: 'Description of the validation error.' }),
  name: t.String({ description: 'The field that has an invalid value.' }),
  value: t.String({ description: 'The invalid value.' }),
})

export const DefaultErrorResponseEntitySchema = t.Object(
  {
    detail: t.Optional(
      t.String({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
    errorCode: t.Optional(t.String({ description: 'Unique business error code.' })),
    instance: t.Optional(
      t.String({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      }),
    ),
    invalidFields: t.Optional(
      t.Array(InvalidFieldSchema, {
        description: 'Array of fields with validation errors when applicable.',
      }),
    ),
    requestId: t.Optional(t.String({ description: 'The unique reference for the request.' })),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The HTTP status code.',
      }),
    ),
    title: t.Optional(
      t.String({ description: 'A short, human-readable summary of the problem type.' }),
    ),
    type: t.Optional(
      t.String({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      }),
    ),
  },
  {
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
    description: 'Standardized error response following RFC-7807 format',
  },
)

export const LegalEntityResourceSchema = t.Intersect([
  ResourceSchema,
  t.Object({
    legalEntityId: t.Optional(
      t.String({
        minLength: 1,
        description:
          'The unique identifier of the resource connected to the component.\nFor [Onboarding components](https://docs.adyen.com/platforms/onboard-users/components), this is the legal entity that has a contractual relationship with your platform and owns the [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments). For sole proprietorships, this is the legal entity of the individual owner.',
      }),
    ),
  }),
])

export const PaymentInstrumentResourceSchema = t.Intersect([
  ResourceSchema,
  t.Object({ paymentInstrumentId: t.Optional(t.String({ minLength: 1 })) }),
])
