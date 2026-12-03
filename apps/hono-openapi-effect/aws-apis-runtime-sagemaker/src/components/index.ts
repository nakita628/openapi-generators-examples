import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const BodyBlobSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 6291456, {
    expected: 'a string of at most 6291456 characters',
  }),
).annotate({ identifier: 'BodyBlob' })

export type BodyBlob = Schema.Schema.Type<typeof BodyBlobSchema>

export const InvokeEndpointOutputSchema = Schema.Struct({
  Body: (() => {
    const M0 = BodyBlobSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p>Includes the inference provided by the model. </p> <p>For information about the format of the response body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p> <p>If the explainer is activated, the body includes the explanations provided by the model. For more information, see the <b>Response section</b> under <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-online-explainability-invoke-endpoint.html#clarify-online-explainability-response">Invoke the Endpoint</a> in the Developer Guide.</p>',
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
  })(),
}).annotate({ identifier: 'InvokeEndpointOutput' })

export type InvokeEndpointOutput = Schema.Schema.Type<typeof InvokeEndpointOutputSchema>

export const InternalFailureSchema = Schema.Unknown.annotate({ identifier: 'InternalFailure' })

export type InternalFailure = Schema.Schema.Type<typeof InternalFailureSchema>

export const ServiceUnavailableSchema = Schema.Unknown.annotate({
  identifier: 'ServiceUnavailable',
})

export type ServiceUnavailable = Schema.Schema.Type<typeof ServiceUnavailableSchema>

export const ValidationErrorSchema = Schema.Unknown.annotate({ identifier: 'ValidationError' })

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const ModelErrorSchema = Schema.Unknown.annotate({ identifier: 'ModelError' })

export type ModelError = Schema.Schema.Type<typeof ModelErrorSchema>

export const InternalDependencyExceptionSchema = Schema.Unknown.annotate({
  identifier: 'InternalDependencyException',
})

export type InternalDependencyException = Schema.Schema.Type<
  typeof InternalDependencyExceptionSchema
>

export const ModelNotReadyExceptionSchema = Schema.Unknown.annotate({
  identifier: 'ModelNotReadyException',
})

export type ModelNotReadyException = Schema.Schema.Type<typeof ModelNotReadyExceptionSchema>

export const HeaderSchema = Schema.String.check(
  Schema.isPattern(/\p{ASCII}*/u),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
).annotate({ identifier: 'Header' })

export type Header = Schema.Schema.Type<typeof HeaderSchema>

export const InvokeEndpointAsyncOutputSchema = Schema.Struct({
  InferenceId: Schema.optionalKey(
    (() => {
      const M0 = HeaderSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Identifier for an inference request. This will be the same as the <code>InferenceId</code> specified in the input. Amazon SageMaker will generate an identifier for you if you do not specify one.',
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
    })(),
  ),
}).annotate({ identifier: 'InvokeEndpointAsyncOutput' })

export type InvokeEndpointAsyncOutput = Schema.Schema.Type<typeof InvokeEndpointAsyncOutputSchema>

export const CustomAttributesHeaderSchema = Schema.String.check(
  Schema.isPattern(/\p{ASCII}*/u),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
).annotate({ identifier: 'CustomAttributesHeader' })

export type CustomAttributesHeader = Schema.Schema.Type<typeof CustomAttributesHeaderSchema>

export const EnableExplanationsHeaderSchema = Schema.String.check(
  Schema.isPattern(/.*/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
).annotate({ identifier: 'EnableExplanationsHeader' })

export type EnableExplanationsHeader = Schema.Schema.Type<typeof EnableExplanationsHeaderSchema>

export const EndpointNameSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
  Schema.makeFilter((input) => [...input].length <= 63, {
    expected: 'a string of at most 63 characters',
  }),
).annotate({ identifier: 'EndpointName' })

export type EndpointName = Schema.Schema.Type<typeof EndpointNameSchema>

export const InferenceIdSchema = Schema.String.check(
  Schema.isPattern(/\A\S[\p{Print}]*\z/u),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
).annotate({ identifier: 'InferenceId' })

export type InferenceId = Schema.Schema.Type<typeof InferenceIdSchema>

export const InputLocationHeaderSchema = Schema.String.check(
  Schema.isPattern(/^(https|s3):\/\/([^\/]+)\/?(.*)$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
).annotate({ identifier: 'InputLocationHeader' })

export type InputLocationHeader = Schema.Schema.Type<typeof InputLocationHeaderSchema>

export const InvocationTimeoutSecondsHeaderSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(3600),
).annotate({ identifier: 'InvocationTimeoutSecondsHeader' })

export type InvocationTimeoutSecondsHeader = Schema.Schema.Type<
  typeof InvocationTimeoutSecondsHeaderSchema
>

export const RequestTTLSecondsHeaderSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(60),
  Schema.isLessThanOrEqualTo(21600),
).annotate({ identifier: 'RequestTTLSecondsHeader' })

export type RequestTTLSecondsHeader = Schema.Schema.Type<typeof RequestTTLSecondsHeaderSchema>

export const InvokeEndpointAsyncInputSchema = Schema.Struct({}).annotate({
  identifier: 'InvokeEndpointAsyncInput',
})

export type InvokeEndpointAsyncInput = Schema.Schema.Type<typeof InvokeEndpointAsyncInputSchema>

export const TargetModelHeaderSchema = Schema.String.check(
  Schema.isPattern(/\A\S[\p{Print}]*\z/u),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
).annotate({ identifier: 'TargetModelHeader' })

export type TargetModelHeader = Schema.Schema.Type<typeof TargetModelHeaderSchema>

export const TargetVariantHeaderSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
  Schema.makeFilter((input) => [...input].length <= 63, {
    expected: 'a string of at most 63 characters',
  }),
).annotate({ identifier: 'TargetVariantHeader' })

export type TargetVariantHeader = Schema.Schema.Type<typeof TargetVariantHeaderSchema>

export const TargetContainerHostnameHeaderSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
  Schema.makeFilter((input) => [...input].length <= 63, {
    expected: 'a string of at most 63 characters',
  }),
).annotate({ identifier: 'TargetContainerHostnameHeader' })

export type TargetContainerHostnameHeader = Schema.Schema.Type<
  typeof TargetContainerHostnameHeaderSchema
>

export const InvokeEndpointInputSchema = Schema.Struct({
  Body: (() => {
    const M0 = BodyBlobSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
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
  })(),
}).annotate({ identifier: 'InvokeEndpointInput' })

export type InvokeEndpointInput = Schema.Schema.Type<typeof InvokeEndpointInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzDateParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzAlgorithmParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzCredentialParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSecurityTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSignatureParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSignedHeadersParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
