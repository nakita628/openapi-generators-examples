import * as v from 'valibot'

export const ResourceTypeSchema = v.pipe(
  v.picklist(['legalEntity', 'accountHolder', 'paymentInstrument']),
  v.metadata({ ref: 'ResourceType' }),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const ResourceSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        ResourceTypeSchema,
        v.description(
          'The resource type.\n\nPossible values: **accountHolder**, **legalEntity**.\n\nYou must also include the corresponding unique identifier of the resource. For example, the account holder ID.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Resource' }),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const AccountHolderResourceSchema = v.pipe(
  v.intersect([
    ResourceSchema,
    v.partial(
      v.object({
        accountHolderId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The unique identifier of the resource connected to the component. For [Platform Experience components](https://docs.adyen.com/platforms/build-user-dashboards), this is the account holder linked to the balance account shown in the component.',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'AccountHolderResource' }),
)

export type AccountHolderResource = v.InferOutput<typeof AccountHolderResourceSchema>

export const PolicySchema = v.pipe(
  v.partial(
    v.object({
      resources: v.pipe(
        v.pipe(
          v.array(ResourceSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'An object containing the type and the unique identifier of the user of the component.\n\nFor [Onboarding components](https://docs.adyen.com/platforms/onboard-users/components), this is the ID of the legal entity that has a contractual relationship with your platform. For sole proprietorships, use the ID of the legal entity of the individual owner.\n\nFor [Platform Experience components](https://docs.adyen.com/platforms/build-user-dashboards), this is the ID of the account holder that is associated with the balance account shown in the component.',
        ),
      ),
      roles: v.pipe(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The name of the role required to use the component.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Policy' }),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const ProductTypeSchema = v.pipe(
  v.picklist(['onboarding', 'platform', 'bank']),
  v.metadata({ ref: 'ProductType' }),
)

export type ProductType = v.InferOutput<typeof ProductTypeSchema>

export const AuthenticationSessionRequestSchema = v.pipe(
  v.object({
    allowOrigin: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL where the component will appear. In your live environment, you must protect the URL with an SSL certificate and ensure that it starts with `https://`.\n\nRequired for creating a session for Platform Experience and Onboarding components. Omitting this parameter results in an unusable session token.',
        ),
      ),
    ),
    policy: v.pipe(
      PolicySchema,
      v.description(
        'An object that contains a description of the allowed resources and roles for the requested session.',
      ),
    ),
    product: v.pipe(
      ProductTypeSchema,
      v.description(
        'The type of component.\n\nFor [Onboarding components](https://docs.adyen.com/platforms/onboard-users/components), set this to **onboarding**.\n\nFor [Platform Experience components](https://docs.adyen.com/platforms/build-user-dashboards), set this to **platform**.',
      ),
    ),
  }),
  v.metadata({ ref: 'AuthenticationSessionRequest' }),
)

export type AuthenticationSessionRequest = v.InferOutput<typeof AuthenticationSessionRequestSchema>

export const AuthenticationSessionResponseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The unique identifier of the session.')),
      token: v.pipe(v.string(), v.description('The session token created.')),
    }),
  ),
  v.metadata({ ref: 'AuthenticationSessionResponse' }),
)

export type AuthenticationSessionResponse = v.InferOutput<
  typeof AuthenticationSessionResponseSchema
>

export const InvalidFieldSchema = v.pipe(
  v.object({
    message: v.pipe(v.string(), v.description('Description of the validation error.')),
    name: v.pipe(v.string(), v.description('The field that has an invalid value.')),
    value: v.pipe(v.string(), v.description('The invalid value.')),
  }),
  v.metadata({ ref: 'InvalidField' }),
)

export type InvalidField = v.InferOutput<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detail: v.pipe(
          v.string(),
          v.description('A human-readable explanation specific to this occurrence of the problem.'),
        ),
        errorCode: v.pipe(v.string(), v.description('Unique business error code.')),
        instance: v.pipe(
          v.string(),
          v.description(
            'A URI that identifies the specific occurrence of the problem if applicable.',
          ),
        ),
        invalidFields: v.pipe(
          v.array(InvalidFieldSchema),
          v.description('Array of fields with validation errors when applicable.'),
        ),
        requestId: v.pipe(v.string(), v.description('The unique reference for the request.')),
        status: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The HTTP status code.'),
        ),
        title: v.pipe(
          v.string(),
          v.description('A short, human-readable summary of the problem type.'),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
          ),
        ),
      }),
    ),
    v.description('Standardized error response following RFC-7807 format'),
    v.metadata({ externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' } }),
  ),
  v.metadata({ ref: 'DefaultErrorResponseEntity' }),
)

export type DefaultErrorResponseEntity = v.InferOutput<typeof DefaultErrorResponseEntitySchema>

export const LegalEntityResourceSchema = v.pipe(
  v.intersect([
    ResourceSchema,
    v.partial(
      v.object({
        legalEntityId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The unique identifier of the resource connected to the component.\nFor [Onboarding components](https://docs.adyen.com/platforms/onboard-users/components), this is the legal entity that has a contractual relationship with your platform and owns the [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments). For sole proprietorships, this is the legal entity of the individual owner.',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'LegalEntityResource' }),
)

export type LegalEntityResource = v.InferOutput<typeof LegalEntityResourceSchema>

export const PaymentInstrumentResourceSchema = v.pipe(
  v.intersect([
    ResourceSchema,
    v.partial(v.object({ paymentInstrumentId: v.pipe(v.string(), v.minCodePoints(1)) })),
  ]),
  v.metadata({ ref: 'PaymentInstrumentResource' }),
)

export type PaymentInstrumentResource = v.InferOutput<typeof PaymentInstrumentResourceSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
