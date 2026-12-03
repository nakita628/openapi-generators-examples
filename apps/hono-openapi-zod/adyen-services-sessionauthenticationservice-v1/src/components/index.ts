import * as z from 'zod'

export const ResourceTypeSchema = z
  .enum(['legalEntity', 'accountHolder', 'paymentInstrument'])
  .meta({ ref: 'ResourceType' })

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const ResourceSchema = z
  .object({
    type: ResourceTypeSchema.meta({
      description:
        'The resource type.\n\nPossible values: **accountHolder**, **legalEntity**.\n\nYou must also include the corresponding unique identifier of the resource. For example, the account holder ID.',
    }).exactOptional(),
  })
  .meta({ ref: 'Resource' })

export type Resource = z.infer<typeof ResourceSchema>

export const AccountHolderResourceSchema = z
  .intersection(
    ResourceSchema,
    z.object({
      accountHolderId: z
        .string()
        .min(1)
        .meta({
          description:
            'The unique identifier of the resource connected to the component. For [Platform Experience components](https://docs.adyen.com/platforms/build-user-dashboards), this is the account holder linked to the balance account shown in the component.',
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'AccountHolderResource' })

export type AccountHolderResource = z.infer<typeof AccountHolderResourceSchema>

export const PolicySchema = z
  .object({
    resources: z
      .array(ResourceSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'An object containing the type and the unique identifier of the user of the component.\n\nFor [Onboarding components](https://docs.adyen.com/platforms/onboard-users/components), this is the ID of the legal entity that has a contractual relationship with your platform. For sole proprietorships, use the ID of the legal entity of the individual owner.\n\nFor [Platform Experience components](https://docs.adyen.com/platforms/build-user-dashboards), this is the ID of the account holder that is associated with the balance account shown in the component.',
      })
      .exactOptional(),
    roles: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The name of the role required to use the component.' })
      .exactOptional(),
  })
  .meta({ ref: 'Policy' })

export type Policy = z.infer<typeof PolicySchema>

export const ProductTypeSchema = z
  .enum(['onboarding', 'platform', 'bank'])
  .meta({ ref: 'ProductType' })

export type ProductType = z.infer<typeof ProductTypeSchema>

export const AuthenticationSessionRequestSchema = z
  .object({
    allowOrigin: z
      .string()
      .meta({
        description:
          'The URL where the component will appear. In your live environment, you must protect the URL with an SSL certificate and ensure that it starts with `https://`.\n\nRequired for creating a session for Platform Experience and Onboarding components. Omitting this parameter results in an unusable session token.',
      })
      .exactOptional(),
    policy: PolicySchema.meta({
      description:
        'An object that contains a description of the allowed resources and roles for the requested session.',
    }),
    product: ProductTypeSchema.meta({
      description:
        'The type of component.\n\nFor [Onboarding components](https://docs.adyen.com/platforms/onboard-users/components), set this to **onboarding**.\n\nFor [Platform Experience components](https://docs.adyen.com/platforms/build-user-dashboards), set this to **platform**.',
    }),
  })
  .meta({ ref: 'AuthenticationSessionRequest' })

export type AuthenticationSessionRequest = z.infer<typeof AuthenticationSessionRequestSchema>

export const AuthenticationSessionResponseSchema = z
  .object({
    id: z.string().meta({ description: 'The unique identifier of the session.' }).exactOptional(),
    token: z.string().meta({ description: 'The session token created.' }).exactOptional(),
  })
  .meta({ ref: 'AuthenticationSessionResponse' })

export type AuthenticationSessionResponse = z.infer<typeof AuthenticationSessionResponseSchema>

export const InvalidFieldSchema = z
  .object({
    message: z.string().meta({ description: 'Description of the validation error.' }),
    name: z.string().meta({ description: 'The field that has an invalid value.' }),
    value: z.string().meta({ description: 'The invalid value.' }),
  })
  .meta({ ref: 'InvalidField' })

export type InvalidField = z.infer<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      })
      .exactOptional(),
    errorCode: z.string().meta({ description: 'Unique business error code.' }).exactOptional(),
    instance: z
      .string()
      .meta({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      })
      .exactOptional(),
    invalidFields: z
      .array(InvalidFieldSchema)
      .meta({ description: 'Array of fields with validation errors when applicable.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'The unique reference for the request.' })
      .exactOptional(),
    status: z.int32().meta({ description: 'The HTTP status code.' }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'A short, human-readable summary of the problem type.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Standardized error response following RFC-7807 format',
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
  })
  .meta({ ref: 'DefaultErrorResponseEntity' })

export type DefaultErrorResponseEntity = z.infer<typeof DefaultErrorResponseEntitySchema>

export const LegalEntityResourceSchema = z
  .intersection(
    ResourceSchema,
    z.object({
      legalEntityId: z
        .string()
        .min(1)
        .meta({
          description:
            'The unique identifier of the resource connected to the component.\nFor [Onboarding components](https://docs.adyen.com/platforms/onboard-users/components), this is the legal entity that has a contractual relationship with your platform and owns the [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments). For sole proprietorships, this is the legal entity of the individual owner.',
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'LegalEntityResource' })

export type LegalEntityResource = z.infer<typeof LegalEntityResourceSchema>

export const PaymentInstrumentResourceSchema = z
  .intersection(
    ResourceSchema,
    z.object({ paymentInstrumentId: z.string().min(1).exactOptional() }),
  )
  .meta({ ref: 'PaymentInstrumentResource' })

export type PaymentInstrumentResource = z.infer<typeof PaymentInstrumentResourceSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
