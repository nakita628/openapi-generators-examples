import { t } from 'elysia'

export const BodyBlobSchema = t.String({ maxLength: 6291456 })

export const InvokeEndpointOutputSchema = t.Object({
  Body: t.Intersect([BodyBlobSchema, t.Unknown()]),
})

export const InternalFailureSchema = t.Unknown()

export const ServiceUnavailableSchema = t.Unknown()

export const ValidationErrorSchema = t.Unknown()

export const ModelErrorSchema = t.Unknown()

export const InternalDependencyExceptionSchema = t.Unknown()

export const ModelNotReadyExceptionSchema = t.Unknown()

export const HeaderSchema = t.String({ pattern: '\\p{ASCII}*', maxLength: 1024 })

export const InvokeEndpointAsyncOutputSchema = t.Object({
  InferenceId: t.Optional(t.Intersect([HeaderSchema, t.Unknown()])),
})

export const CustomAttributesHeaderSchema = t.String({ pattern: '\\p{ASCII}*', maxLength: 1024 })

export const EnableExplanationsHeaderSchema = t.String({
  pattern: '.*',
  minLength: 1,
  maxLength: 64,
})

export const EndpointNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  maxLength: 63,
})

export const InferenceIdSchema = t.String({
  pattern: '\\A\\S[\\p{Print}]*\\z',
  minLength: 1,
  maxLength: 64,
})

export const InputLocationHeaderSchema = t.String({
  pattern: '^(https|s3)://([^/]+)/?(.*)$',
  minLength: 1,
  maxLength: 1024,
})

export const InvocationTimeoutSecondsHeaderSchema = t.Integer({ minimum: 1, maximum: 3600 })

export const RequestTTLSecondsHeaderSchema = t.Integer({ minimum: 60, maximum: 21600 })

export const InvokeEndpointAsyncInputSchema = t.Object({}, { title: 'InvokeEndpointAsyncInput' })

export const TargetModelHeaderSchema = t.String({
  pattern: '\\A\\S[\\p{Print}]*\\z',
  minLength: 1,
  maxLength: 1024,
})

export const TargetVariantHeaderSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  maxLength: 63,
})

export const TargetContainerHostnameHeaderSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  maxLength: 63,
})

export const InvokeEndpointInputSchema = t.Object(
  { Body: t.Intersect([BodyBlobSchema, t.Unknown()]) },
  { title: 'InvokeEndpointInput' },
)
