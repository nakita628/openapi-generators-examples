import { Type, type Static } from 'typebox'

export const BodyBlobSchema = Type.String({ maxLength: 6291456 })

export type BodyBlob = Static<typeof BodyBlobSchema>

export const InvokeEndpointOutputSchema = Type.Object({
  Body: Type.Intersect([
    BodyBlobSchema,
    Type.Any({
      description:
        '<p>Includes the inference provided by the model. </p> <p>For information about the format of the response body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p> <p>If the explainer is activated, the body includes the explanations provided by the model. For more information, see the <b>Response section</b> under <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-online-explainability-invoke-endpoint.html#clarify-online-explainability-response">Invoke the Endpoint</a> in the Developer Guide.</p>',
    }),
  ]),
})

export type InvokeEndpointOutput = Static<typeof InvokeEndpointOutputSchema>

export const InternalFailureSchema = Type.Any()

export type InternalFailure = Static<typeof InternalFailureSchema>

export const ServiceUnavailableSchema = Type.Any()

export type ServiceUnavailable = Static<typeof ServiceUnavailableSchema>

export const ValidationErrorSchema = Type.Any()

export type ValidationError = Static<typeof ValidationErrorSchema>

export const ModelErrorSchema = Type.Any()

export type ModelError = Static<typeof ModelErrorSchema>

export const InternalDependencyExceptionSchema = Type.Any()

export type InternalDependencyException = Static<typeof InternalDependencyExceptionSchema>

export const ModelNotReadyExceptionSchema = Type.Any()

export type ModelNotReadyException = Static<typeof ModelNotReadyExceptionSchema>

export const HeaderSchema = Type.String({ pattern: '\\p{ASCII}*', maxLength: 1024 })

export type Header = Static<typeof HeaderSchema>

export const InvokeEndpointAsyncOutputSchema = Type.Object({
  InferenceId: Type.Optional(
    Type.Intersect([
      HeaderSchema,
      Type.Any({
        description:
          'Identifier for an inference request. This will be the same as the <code>InferenceId</code> specified in the input. Amazon SageMaker will generate an identifier for you if you do not specify one.',
      }),
    ]),
  ),
})

export type InvokeEndpointAsyncOutput = Static<typeof InvokeEndpointAsyncOutputSchema>

export const CustomAttributesHeaderSchema = Type.String({ pattern: '\\p{ASCII}*', maxLength: 1024 })

export type CustomAttributesHeader = Static<typeof CustomAttributesHeaderSchema>

export const EnableExplanationsHeaderSchema = Type.String({
  pattern: '.*',
  minLength: 1,
  maxLength: 64,
})

export type EnableExplanationsHeader = Static<typeof EnableExplanationsHeaderSchema>

export const EndpointNameSchema = Type.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  maxLength: 63,
})

export type EndpointName = Static<typeof EndpointNameSchema>

export const InferenceIdSchema = Type.String({
  pattern: '\\A\\S[\\p{Print}]*\\z',
  minLength: 1,
  maxLength: 64,
})

export type InferenceId = Static<typeof InferenceIdSchema>

export const InputLocationHeaderSchema = Type.String({
  pattern: '^(https|s3)://([^/]+)/?(.*)$',
  minLength: 1,
  maxLength: 1024,
})

export type InputLocationHeader = Static<typeof InputLocationHeaderSchema>

export const InvocationTimeoutSecondsHeaderSchema = Type.Integer({ minimum: 1, maximum: 3600 })

export type InvocationTimeoutSecondsHeader = Static<typeof InvocationTimeoutSecondsHeaderSchema>

export const RequestTTLSecondsHeaderSchema = Type.Integer({ minimum: 60, maximum: 21600 })

export type RequestTTLSecondsHeader = Static<typeof RequestTTLSecondsHeaderSchema>

export const InvokeEndpointAsyncInputSchema = Type.Object({})

export type InvokeEndpointAsyncInput = Static<typeof InvokeEndpointAsyncInputSchema>

export const TargetModelHeaderSchema = Type.String({
  pattern: '\\A\\S[\\p{Print}]*\\z',
  minLength: 1,
  maxLength: 1024,
})

export type TargetModelHeader = Static<typeof TargetModelHeaderSchema>

export const TargetVariantHeaderSchema = Type.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  maxLength: 63,
})

export type TargetVariantHeader = Static<typeof TargetVariantHeaderSchema>

export const TargetContainerHostnameHeaderSchema = Type.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  maxLength: 63,
})

export type TargetContainerHostnameHeader = Static<typeof TargetContainerHostnameHeaderSchema>

export const InvokeEndpointInputSchema = Type.Object({
  Body: Type.Intersect([
    BodyBlobSchema,
    Type.Any({
      description:
        '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
    }),
  ]),
})

export type InvokeEndpointInput = Static<typeof InvokeEndpointInputSchema>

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
