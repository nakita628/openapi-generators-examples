import { type } from 'arktype'

export const BodyBlobSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 6291456 || ctx.mustBe('at most 6291456 characters'),
)

export type BodyBlob = typeof BodyBlobSchema.infer

export const InvokeEndpointOutputSchema = type({
  Body: type(BodyBlobSchema).and(
    type('unknown').describe(
      '<p>Includes the inference provided by the model. </p> <p>For information about the format of the response body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p> <p>If the explainer is activated, the body includes the explanations provided by the model. For more information, see the <b>Response section</b> under <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-online-explainability-invoke-endpoint.html#clarify-online-explainability-response">Invoke the Endpoint</a> in the Developer Guide.</p>',
    ),
  ),
})

export type InvokeEndpointOutput = typeof InvokeEndpointOutputSchema.infer

export const InternalFailureSchema = type('unknown')

export type InternalFailure = typeof InternalFailureSchema.infer

export const ServiceUnavailableSchema = type('unknown')

export type ServiceUnavailable = typeof ServiceUnavailableSchema.infer

export const ValidationErrorSchema = type('unknown')

export type ValidationError = typeof ValidationErrorSchema.infer

export const ModelErrorSchema = type('unknown')

export type ModelError = typeof ModelErrorSchema.infer

export const InternalDependencyExceptionSchema = type('unknown')

export type InternalDependencyException = typeof InternalDependencyExceptionSchema.infer

export const ModelNotReadyExceptionSchema = type('unknown')

export type ModelNotReadyException = typeof ModelNotReadyExceptionSchema.infer

export const HeaderSchema = type('string')
  .and(/\p{ASCII}*/u)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type Header = typeof HeaderSchema.infer

export const InvokeEndpointAsyncOutputSchema = type({
  'InferenceId?': type(HeaderSchema).and(
    type('unknown').describe(
      'Identifier for an inference request. This will be the same as the <code>InferenceId</code> specified in the input. Amazon SageMaker will generate an identifier for you if you do not specify one.',
    ),
  ),
})

export type InvokeEndpointAsyncOutput = typeof InvokeEndpointAsyncOutputSchema.infer

export const CustomAttributesHeaderSchema = type('string')
  .and(/\p{ASCII}*/u)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type CustomAttributesHeader = typeof CustomAttributesHeaderSchema.infer

export const EnableExplanationsHeaderSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type EnableExplanationsHeader = typeof EnableExplanationsHeaderSchema.infer

export const EndpointNameSchema = type('string')
  .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type EndpointName = typeof EndpointNameSchema.infer

export const InferenceIdSchema = type('string')
  .and(/\A\S[\p{Print}]*\z/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type InferenceId = typeof InferenceIdSchema.infer

export const InputLocationHeaderSchema = type('string')
  .and(/^(https|s3):\/\/([^\/]+)\/?(.*)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type InputLocationHeader = typeof InputLocationHeaderSchema.infer

export const InvocationTimeoutSecondsHeaderSchema = type(
  'number.integer >= 1 & number.integer <= 3600',
)

export type InvocationTimeoutSecondsHeader = typeof InvocationTimeoutSecondsHeaderSchema.infer

export const RequestTTLSecondsHeaderSchema = type('number.integer >= 60 & number.integer <= 21600')

export type RequestTTLSecondsHeader = typeof RequestTTLSecondsHeaderSchema.infer

export const InvokeEndpointAsyncInputSchema = type({})

export type InvokeEndpointAsyncInput = typeof InvokeEndpointAsyncInputSchema.infer

export const TargetModelHeaderSchema = type('string')
  .and(/\A\S[\p{Print}]*\z/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type TargetModelHeader = typeof TargetModelHeaderSchema.infer

export const TargetVariantHeaderSchema = type('string')
  .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type TargetVariantHeader = typeof TargetVariantHeaderSchema.infer

export const TargetContainerHostnameHeaderSchema = type('string')
  .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type TargetContainerHostnameHeader = typeof TargetContainerHostnameHeaderSchema.infer

export const InvokeEndpointInputSchema = type({
  Body: type(BodyBlobSchema).and(
    type('unknown').describe(
      '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
    ),
  ),
})

export type InvokeEndpointInput = typeof InvokeEndpointInputSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
