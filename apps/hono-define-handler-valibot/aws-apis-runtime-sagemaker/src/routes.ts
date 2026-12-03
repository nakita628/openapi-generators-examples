import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BodyBlobSchema = v.pipe(v.string(), v.maxCodePoints(6291456))

export type BodyBlob = v.InferOutput<typeof BodyBlobSchema>

export const InvokeEndpointOutputSchema = v.object({
  Body: v.intersect([
    BodyBlobSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Includes the inference provided by the model. </p> <p>For information about the format of the response body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p> <p>If the explainer is activated, the body includes the explanations provided by the model. For more information, see the <b>Response section</b> under <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-online-explainability-invoke-endpoint.html#clarify-online-explainability-response">Invoke the Endpoint</a> in the Developer Guide.</p>',
      ),
    ),
  ]),
})

export type InvokeEndpointOutput = v.InferOutput<typeof InvokeEndpointOutputSchema>

export const InternalFailureSchema = v.any()

export type InternalFailure = v.InferOutput<typeof InternalFailureSchema>

export const ServiceUnavailableSchema = v.any()

export type ServiceUnavailable = v.InferOutput<typeof ServiceUnavailableSchema>

export const ValidationErrorSchema = v.any()

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const ModelErrorSchema = v.any()

export type ModelError = v.InferOutput<typeof ModelErrorSchema>

export const InternalDependencyExceptionSchema = v.any()

export type InternalDependencyException = v.InferOutput<typeof InternalDependencyExceptionSchema>

export const ModelNotReadyExceptionSchema = v.any()

export type ModelNotReadyException = v.InferOutput<typeof ModelNotReadyExceptionSchema>

export const HeaderSchema = v.pipe(v.string(), v.regex(/\p{ASCII}*/u), v.maxCodePoints(1024))

export type Header = v.InferOutput<typeof HeaderSchema>

export const InvokeEndpointAsyncOutputSchema = v.partial(
  v.object({
    InferenceId: v.intersect([
      HeaderSchema,
      v.pipe(
        v.any(),
        v.description(
          'Identifier for an inference request. This will be the same as the <code>InferenceId</code> specified in the input. Amazon SageMaker will generate an identifier for you if you do not specify one.',
        ),
      ),
    ]),
  }),
)

export type InvokeEndpointAsyncOutput = v.InferOutput<typeof InvokeEndpointAsyncOutputSchema>

export const CustomAttributesHeaderSchema = v.pipe(
  v.string(),
  v.regex(/\p{ASCII}*/u),
  v.maxCodePoints(1024),
)

export type CustomAttributesHeader = v.InferOutput<typeof CustomAttributesHeaderSchema>

export const EnableExplanationsHeaderSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type EnableExplanationsHeader = v.InferOutput<typeof EnableExplanationsHeaderSchema>

export const EndpointNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
  v.maxCodePoints(63),
)

export type EndpointName = v.InferOutput<typeof EndpointNameSchema>

export const InferenceIdSchema = v.pipe(
  v.string(),
  v.regex(/\A\S[\p{Print}]*\z/u),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type InferenceId = v.InferOutput<typeof InferenceIdSchema>

export const InputLocationHeaderSchema = v.pipe(
  v.string(),
  v.regex(/^(https|s3):\/\/([^\/]+)\/?(.*)$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type InputLocationHeader = v.InferOutput<typeof InputLocationHeaderSchema>

export const InvocationTimeoutSecondsHeaderSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(3600),
)

export type InvocationTimeoutSecondsHeader = v.InferOutput<
  typeof InvocationTimeoutSecondsHeaderSchema
>

export const RequestTTLSecondsHeaderSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(60),
  v.maxValue(21600),
)

export type RequestTTLSecondsHeader = v.InferOutput<typeof RequestTTLSecondsHeaderSchema>

export const InvokeEndpointAsyncInputSchema = v.partial(v.object({}))

export type InvokeEndpointAsyncInput = v.InferOutput<typeof InvokeEndpointAsyncInputSchema>

export const TargetModelHeaderSchema = v.pipe(
  v.string(),
  v.regex(/\A\S[\p{Print}]*\z/u),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type TargetModelHeader = v.InferOutput<typeof TargetModelHeaderSchema>

export const TargetVariantHeaderSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
  v.maxCodePoints(63),
)

export type TargetVariantHeader = v.InferOutput<typeof TargetVariantHeaderSchema>

export const TargetContainerHostnameHeaderSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
  v.maxCodePoints(63),
)

export type TargetContainerHostnameHeader = v.InferOutput<
  typeof TargetContainerHostnameHeaderSchema
>

export const InvokeEndpointInputSchema = v.object({
  Body: v.intersect([
    BodyBlobSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
      ),
    ),
  ]),
})

export type InvokeEndpointInput = v.InferOutput<typeof InvokeEndpointInputSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postEndpointsEndpointNameInvocationsHandler = defineHandler({
  param: v.object({
    EndpointName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/), v.maxCodePoints(63)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'content-type': v.pipe(v.string(), v.regex(/\p{ASCII}*/u), v.maxCodePoints(1024)),
      accept: v.pipe(v.string(), v.regex(/\p{ASCII}*/u), v.maxCodePoints(1024)),
      'x-amzn-sagemaker-custom-attributes': v.pipe(
        v.string(),
        v.regex(/\p{ASCII}*/u),
        v.maxCodePoints(1024),
      ),
      'x-amzn-sagemaker-target-model': v.pipe(
        v.string(),
        v.regex(/\A\S[\p{Print}]*\z/u),
        v.minCodePoints(1),
        v.maxCodePoints(1024),
      ),
      'x-amzn-sagemaker-target-variant': v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
        v.maxCodePoints(63),
      ),
      'x-amzn-sagemaker-target-container-hostname': v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
        v.maxCodePoints(63),
      ),
      'x-amzn-sagemaker-inference-id': v.pipe(
        v.string(),
        v.regex(/\A\S[\p{Print}]*\z/u),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      'x-amzn-sagemaker-enable-explanations': v.pipe(
        v.string(),
        v.regex(/.*/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
    }),
  ),
  json: v.object({
    Body: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(6291456)),
      v.description(
        '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
      ),
    ),
  }),
  response: InvokeEndpointOutputSchema,
})

export const postEndpointsEndpointNameAsyncInvocationsXAmznSageMakerInputLocationHandler =
  defineHandler({
    param: v.object({
      EndpointName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
        v.maxCodePoints(63),
      ),
    }),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amzn-sagemaker-content-type': v.optional(
        v.pipe(v.string(), v.regex(/\p{ASCII}*/u), v.maxCodePoints(1024)),
      ),
      'x-amzn-sagemaker-accept': v.optional(
        v.pipe(v.string(), v.regex(/\p{ASCII}*/u), v.maxCodePoints(1024)),
      ),
      'x-amzn-sagemaker-custom-attributes': v.optional(
        v.pipe(v.string(), v.regex(/\p{ASCII}*/u), v.maxCodePoints(1024)),
      ),
      'x-amzn-sagemaker-inference-id': v.optional(
        v.pipe(v.string(), v.regex(/\A\S[\p{Print}]*\z/u), v.minCodePoints(1), v.maxCodePoints(64)),
      ),
      'x-amzn-sagemaker-inputlocation': v.pipe(
        v.string(),
        v.regex(/^(https|s3):\/\/([^\/]+)\/?(.*)$/),
        v.minCodePoints(1),
        v.maxCodePoints(1024),
      ),
      'x-amzn-sagemaker-requestttlseconds': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 60, maximum: 21600 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(60),
          v.maxValue(21600),
        ),
      ),
      'x-amzn-sagemaker-invocationtimeoutseconds': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 3600 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(3600),
        ),
      ),
    }),
    response: InvokeEndpointAsyncOutputSchema,
  })
