import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const BodyBlobSchema = z.string().max(6291456).meta({ ref: 'BodyBlob' })

export type BodyBlob = z.infer<typeof BodyBlobSchema>

export const InvokeEndpointOutputSchema = z
  .object({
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
  .meta({ ref: 'InvokeEndpointOutput' })

export type InvokeEndpointOutput = z.infer<typeof InvokeEndpointOutputSchema>

export const InternalFailureSchema = z.any().meta({ ref: 'InternalFailure' })

export type InternalFailure = z.infer<typeof InternalFailureSchema>

export const ServiceUnavailableSchema = z.any().meta({ ref: 'ServiceUnavailable' })

export type ServiceUnavailable = z.infer<typeof ServiceUnavailableSchema>

export const ValidationErrorSchema = z.any().meta({ ref: 'ValidationError' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const ModelErrorSchema = z.any().meta({ ref: 'ModelError' })

export type ModelError = z.infer<typeof ModelErrorSchema>

export const InternalDependencyExceptionSchema = z
  .any()
  .meta({ ref: 'InternalDependencyException' })

export type InternalDependencyException = z.infer<typeof InternalDependencyExceptionSchema>

export const ModelNotReadyExceptionSchema = z.any().meta({ ref: 'ModelNotReadyException' })

export type ModelNotReadyException = z.infer<typeof ModelNotReadyExceptionSchema>

export const HeaderSchema = z
  .string()
  .regex(/\p{ASCII}*/u)
  .max(1024)
  .meta({ ref: 'Header' })

export type Header = z.infer<typeof HeaderSchema>

export const InvokeEndpointAsyncOutputSchema = z
  .object({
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
  .meta({ ref: 'InvokeEndpointAsyncOutput' })

export type InvokeEndpointAsyncOutput = z.infer<typeof InvokeEndpointAsyncOutputSchema>

export const CustomAttributesHeaderSchema = z
  .string()
  .regex(/\p{ASCII}*/u)
  .max(1024)
  .meta({ ref: 'CustomAttributesHeader' })

export type CustomAttributesHeader = z.infer<typeof CustomAttributesHeaderSchema>

export const EnableExplanationsHeaderSchema = z
  .string()
  .regex(/.*/)
  .min(1)
  .max(64)
  .meta({ ref: 'EnableExplanationsHeader' })

export type EnableExplanationsHeader = z.infer<typeof EnableExplanationsHeaderSchema>

export const EndpointNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
  .max(63)
  .meta({ ref: 'EndpointName' })

export type EndpointName = z.infer<typeof EndpointNameSchema>

export const InferenceIdSchema = z
  .string()
  .regex(/\A\S[\p{Print}]*\z/u)
  .min(1)
  .max(64)
  .meta({ ref: 'InferenceId' })

export type InferenceId = z.infer<typeof InferenceIdSchema>

export const InputLocationHeaderSchema = z
  .string()
  .regex(/^(https|s3):\/\/([^\/]+)\/?(.*)$/)
  .min(1)
  .max(1024)
  .meta({ ref: 'InputLocationHeader' })

export type InputLocationHeader = z.infer<typeof InputLocationHeaderSchema>

export const InvocationTimeoutSecondsHeaderSchema = z
  .int()
  .min(1)
  .max(3600)
  .meta({ ref: 'InvocationTimeoutSecondsHeader' })

export type InvocationTimeoutSecondsHeader = z.infer<typeof InvocationTimeoutSecondsHeaderSchema>

export const RequestTTLSecondsHeaderSchema = z
  .int()
  .min(60)
  .max(21600)
  .meta({ ref: 'RequestTTLSecondsHeader' })

export type RequestTTLSecondsHeader = z.infer<typeof RequestTTLSecondsHeaderSchema>

export const InvokeEndpointAsyncInputSchema = z.object({}).meta({ ref: 'InvokeEndpointAsyncInput' })

export type InvokeEndpointAsyncInput = z.infer<typeof InvokeEndpointAsyncInputSchema>

export const TargetModelHeaderSchema = z
  .string()
  .regex(/\A\S[\p{Print}]*\z/u)
  .min(1)
  .max(1024)
  .meta({ ref: 'TargetModelHeader' })

export type TargetModelHeader = z.infer<typeof TargetModelHeaderSchema>

export const TargetVariantHeaderSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
  .max(63)
  .meta({ ref: 'TargetVariantHeader' })

export type TargetVariantHeader = z.infer<typeof TargetVariantHeaderSchema>

export const TargetContainerHostnameHeaderSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
  .max(63)
  .meta({ ref: 'TargetContainerHostnameHeader' })

export type TargetContainerHostnameHeader = z.infer<typeof TargetContainerHostnameHeaderSchema>

export const InvokeEndpointInputSchema = z
  .object({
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
  .meta({ ref: 'InvokeEndpointInput' })

export type InvokeEndpointInput = z.infer<typeof InvokeEndpointInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
