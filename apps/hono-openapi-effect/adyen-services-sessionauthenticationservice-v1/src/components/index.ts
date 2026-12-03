import { Effect, Schema } from 'effect'

export const ResourceTypeSchema = Schema.Literals([
  'legalEntity',
  'accountHolder',
  'paymentInstrument',
]).annotate({ identifier: 'ResourceType' })

export type ResourceType = Schema.Schema.Type<typeof ResourceTypeSchema>

export const ResourceSchema = Schema.Struct({
  type: Schema.optionalKey(
    ResourceTypeSchema.annotate({
      description:
        'The resource type.\n\nPossible values: **accountHolder**, **legalEntity**.\n\nYou must also include the corresponding unique identifier of the resource. For example, the account holder ID.',
    }),
  ),
}).annotate({ identifier: 'Resource' })

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const AccountHolderResourceSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    accountHolderId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description:
          'The unique identifier of the resource connected to the component. For [Platform Experience components](https://docs.adyen.com/platforms/build-user-dashboards), this is the account holder linked to the balance account shown in the component.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'AccountHolderResource' })

export type AccountHolderResource = Schema.Schema.Type<typeof AccountHolderResourceSchema>

export const PolicySchema = Schema.Struct({
  resources: Schema.optionalKey(
    Schema.Array(ResourceSchema)
      .check(Schema.isUnique())
      .annotate({
        description:
          'An object containing the type and the unique identifier of the user of the component.\n\nFor [Onboarding components](https://docs.adyen.com/platforms/onboard-users/components), this is the ID of the legal entity that has a contractual relationship with your platform. For sole proprietorships, use the ID of the legal entity of the individual owner.\n\nFor [Platform Experience components](https://docs.adyen.com/platforms/build-user-dashboards), this is the ID of the account holder that is associated with the balance account shown in the component.',
      }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isUnique())
      .annotate({ description: 'The name of the role required to use the component.' }),
  ),
}).annotate({ identifier: 'Policy' })

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const ProductTypeSchema = Schema.Literals(['onboarding', 'platform', 'bank']).annotate({
  identifier: 'ProductType',
})

export type ProductType = Schema.Schema.Type<typeof ProductTypeSchema>

export const AuthenticationSessionRequestSchema = Schema.Struct({
  allowOrigin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL where the component will appear. In your live environment, you must protect the URL with an SSL certificate and ensure that it starts with `https://`.\n\nRequired for creating a session for Platform Experience and Onboarding components. Omitting this parameter results in an unusable session token.',
    }),
  ),
  policy: PolicySchema.annotate({
    description:
      'An object that contains a description of the allowed resources and roles for the requested session.',
  }),
  product: ProductTypeSchema.annotate({
    description:
      'The type of component.\n\nFor [Onboarding components](https://docs.adyen.com/platforms/onboard-users/components), set this to **onboarding**.\n\nFor [Platform Experience components](https://docs.adyen.com/platforms/build-user-dashboards), set this to **platform**.',
  }),
}).annotate({ identifier: 'AuthenticationSessionRequest' })

export type AuthenticationSessionRequest = Schema.Schema.Type<
  typeof AuthenticationSessionRequestSchema
>

export const AuthenticationSessionResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the session.' }),
  ),
  token: Schema.optionalKey(Schema.String.annotate({ description: 'The session token created.' })),
}).annotate({ identifier: 'AuthenticationSessionResponse' })

export type AuthenticationSessionResponse = Schema.Schema.Type<
  typeof AuthenticationSessionResponseSchema
>

export const InvalidFieldSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Description of the validation error.' }),
  name: Schema.String.annotate({ description: 'The field that has an invalid value.' }),
  value: Schema.String.annotate({ description: 'The invalid value.' }),
}).annotate({ identifier: 'InvalidField' })

export type InvalidField = Schema.Schema.Type<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
  ),
  errorCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique business error code.' }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URI that identifies the specific occurrence of the problem if applicable.',
    }),
  ),
  invalidFields: Schema.optionalKey(
    Schema.Array(InvalidFieldSchema).annotate({
      description: 'Array of fields with validation errors when applicable.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique reference for the request.' }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP status code.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short, human-readable summary of the problem type.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
    }),
  ),
})
  .annotate({
    description: 'Standardized error response following RFC-7807 format',
    jsonSchemaExternalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
  })
  .annotate({ identifier: 'DefaultErrorResponseEntity' })

export type DefaultErrorResponseEntity = Schema.Schema.Type<typeof DefaultErrorResponseEntitySchema>

export const LegalEntityResourceSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    legalEntityId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description:
          'The unique identifier of the resource connected to the component.\nFor [Onboarding components](https://docs.adyen.com/platforms/onboard-users/components), this is the legal entity that has a contractual relationship with your platform and owns the [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments). For sole proprietorships, this is the legal entity of the individual owner.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'LegalEntityResource' })

export type LegalEntityResource = Schema.Schema.Type<typeof LegalEntityResourceSchema>

export const PaymentInstrumentResourceSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    paymentInstrumentId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'PaymentInstrumentResource' })

export type PaymentInstrumentResource = Schema.Schema.Type<typeof PaymentInstrumentResourceSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
