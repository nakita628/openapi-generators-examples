import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BodyBlobSchema = z.string().max(6291456)

export type BodyBlob = z.infer<typeof BodyBlobSchema>

export const InvokeEndpointOutputSchema = z.object({
  Body: z.intersection(
    BodyBlobSchema,
    z
      .any()
      .meta({
        description:
          '<p>Includes the inference provided by the model. </p> <p>For information about the format of the response body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p> <p>If the explainer is activated, the body includes the explanations provided by the model. For more information, see the <b>Response section</b> under <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-online-explainability-invoke-endpoint.html#clarify-online-explainability-response">Invoke the Endpoint</a> in the Developer Guide.</p>',
      }),
  ),
})

export type InvokeEndpointOutput = z.infer<typeof InvokeEndpointOutputSchema>

export const InternalFailureSchema = z.any()

export type InternalFailure = z.infer<typeof InternalFailureSchema>

export const ServiceUnavailableSchema = z.any()

export type ServiceUnavailable = z.infer<typeof ServiceUnavailableSchema>

export const ValidationErrorSchema = z.any()

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const ModelErrorSchema = z.any()

export type ModelError = z.infer<typeof ModelErrorSchema>

export const InternalDependencyExceptionSchema = z.any()

export type InternalDependencyException = z.infer<typeof InternalDependencyExceptionSchema>

export const ModelNotReadyExceptionSchema = z.any()

export type ModelNotReadyException = z.infer<typeof ModelNotReadyExceptionSchema>

export const HeaderSchema = z
  .string()
  .regex(/\p{ASCII}*/u)
  .max(1024)

export type Header = z.infer<typeof HeaderSchema>

export const InvokeEndpointAsyncOutputSchema = z.object({
  InferenceId: z
    .intersection(
      HeaderSchema,
      z
        .any()
        .meta({
          description:
            'Identifier for an inference request. This will be the same as the <code>InferenceId</code> specified in the input. Amazon SageMaker will generate an identifier for you if you do not specify one.',
        }),
    )
    .exactOptional(),
})

export type InvokeEndpointAsyncOutput = z.infer<typeof InvokeEndpointAsyncOutputSchema>

export const CustomAttributesHeaderSchema = z
  .string()
  .regex(/\p{ASCII}*/u)
  .max(1024)

export type CustomAttributesHeader = z.infer<typeof CustomAttributesHeaderSchema>

export const EnableExplanationsHeaderSchema = z.string().regex(/.*/).min(1).max(64)

export type EnableExplanationsHeader = z.infer<typeof EnableExplanationsHeaderSchema>

export const EndpointNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
  .max(63)

export type EndpointName = z.infer<typeof EndpointNameSchema>

export const InferenceIdSchema = z
  .string()
  .regex(/\A\S[\p{Print}]*\z/u)
  .min(1)
  .max(64)

export type InferenceId = z.infer<typeof InferenceIdSchema>

export const InputLocationHeaderSchema = z
  .string()
  .regex(/^(https|s3):\/\/([^\/]+)\/?(.*)$/)
  .min(1)
  .max(1024)

export type InputLocationHeader = z.infer<typeof InputLocationHeaderSchema>

export const InvocationTimeoutSecondsHeaderSchema = z.int().min(1).max(3600)

export type InvocationTimeoutSecondsHeader = z.infer<typeof InvocationTimeoutSecondsHeaderSchema>

export const RequestTTLSecondsHeaderSchema = z.int().min(60).max(21600)

export type RequestTTLSecondsHeader = z.infer<typeof RequestTTLSecondsHeaderSchema>

export const InvokeEndpointAsyncInputSchema = z.object({})

export type InvokeEndpointAsyncInput = z.infer<typeof InvokeEndpointAsyncInputSchema>

export const TargetModelHeaderSchema = z
  .string()
  .regex(/\A\S[\p{Print}]*\z/u)
  .min(1)
  .max(1024)

export type TargetModelHeader = z.infer<typeof TargetModelHeaderSchema>

export const TargetVariantHeaderSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
  .max(63)

export type TargetVariantHeader = z.infer<typeof TargetVariantHeaderSchema>

export const TargetContainerHostnameHeaderSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
  .max(63)

export type TargetContainerHostnameHeader = z.infer<typeof TargetContainerHostnameHeaderSchema>

export const InvokeEndpointInputSchema = z.object({
  Body: z.intersection(
    BodyBlobSchema,
    z
      .any()
      .meta({
        description:
          '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
      }),
  ),
})

export type InvokeEndpointInput = z.infer<typeof InvokeEndpointInputSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postEndpointsEndpointNameInvocationsHandler = defineHandler({
  param: z.object({
    EndpointName: z
      .string()
      .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
      .max(63),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'content-type': z
      .string()
      .regex(/\p{ASCII}*/u)
      .max(1024)
      .exactOptional(),
    accept: z
      .string()
      .regex(/\p{ASCII}*/u)
      .max(1024)
      .exactOptional(),
    'x-amzn-sagemaker-custom-attributes': z
      .string()
      .regex(/\p{ASCII}*/u)
      .max(1024)
      .exactOptional(),
    'x-amzn-sagemaker-target-model': z
      .string()
      .regex(/\A\S[\p{Print}]*\z/u)
      .min(1)
      .max(1024)
      .exactOptional(),
    'x-amzn-sagemaker-target-variant': z
      .string()
      .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
      .max(63)
      .exactOptional(),
    'x-amzn-sagemaker-target-container-hostname': z
      .string()
      .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
      .max(63)
      .exactOptional(),
    'x-amzn-sagemaker-inference-id': z
      .string()
      .regex(/\A\S[\p{Print}]*\z/u)
      .min(1)
      .max(64)
      .exactOptional(),
    'x-amzn-sagemaker-enable-explanations': z.string().regex(/.*/).min(1).max(64).exactOptional(),
  }),
  json: z.object({
    Body: z
      .string()
      .max(6291456)
      .meta({
        description:
          '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
      }),
  }),
  response: InvokeEndpointOutputSchema,
})

export const postEndpointsEndpointNameAsyncInvocationsXAmznSageMakerInputLocationHandler =
  defineHandler({
    param: z.object({
      EndpointName: z
        .string()
        .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
        .max(63),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amzn-sagemaker-content-type': z
        .string()
        .regex(/\p{ASCII}*/u)
        .max(1024)
        .exactOptional(),
      'x-amzn-sagemaker-accept': z
        .string()
        .regex(/\p{ASCII}*/u)
        .max(1024)
        .exactOptional(),
      'x-amzn-sagemaker-custom-attributes': z
        .string()
        .regex(/\p{ASCII}*/u)
        .max(1024)
        .exactOptional(),
      'x-amzn-sagemaker-inference-id': z
        .string()
        .regex(/\A\S[\p{Print}]*\z/u)
        .min(1)
        .max(64)
        .exactOptional(),
      'x-amzn-sagemaker-inputlocation': z
        .string()
        .regex(/^(https|s3):\/\/([^\/]+)\/?(.*)$/)
        .min(1)
        .max(1024),
      'x-amzn-sagemaker-requestttlseconds': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(60).max(21600),
        )
        .exactOptional(),
      'x-amzn-sagemaker-invocationtimeoutseconds': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(3600),
        )
        .exactOptional(),
    }),
    response: InvokeEndpointAsyncOutputSchema,
  })
