import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const BodyBlobSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 6291456, {
    expected: 'a string of at most 6291456 characters',
  }),
)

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
})

export type InvokeEndpointOutput = Schema.Schema.Type<typeof InvokeEndpointOutputSchema>

export const InternalFailureSchema = Schema.Unknown

export type InternalFailure = Schema.Schema.Type<typeof InternalFailureSchema>

export const ServiceUnavailableSchema = Schema.Unknown

export type ServiceUnavailable = Schema.Schema.Type<typeof ServiceUnavailableSchema>

export const ValidationErrorSchema = Schema.Unknown

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const ModelErrorSchema = Schema.Unknown

export type ModelError = Schema.Schema.Type<typeof ModelErrorSchema>

export const InternalDependencyExceptionSchema = Schema.Unknown

export type InternalDependencyException = Schema.Schema.Type<
  typeof InternalDependencyExceptionSchema
>

export const ModelNotReadyExceptionSchema = Schema.Unknown

export type ModelNotReadyException = Schema.Schema.Type<typeof ModelNotReadyExceptionSchema>

export const HeaderSchema = Schema.String.check(
  Schema.isPattern(/\p{ASCII}*/u),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
)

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
})

export type InvokeEndpointAsyncOutput = Schema.Schema.Type<typeof InvokeEndpointAsyncOutputSchema>

export const CustomAttributesHeaderSchema = Schema.String.check(
  Schema.isPattern(/\p{ASCII}*/u),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
)

export type CustomAttributesHeader = Schema.Schema.Type<typeof CustomAttributesHeaderSchema>

export const EnableExplanationsHeaderSchema = Schema.String.check(
  Schema.isPattern(/.*/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)

export type EnableExplanationsHeader = Schema.Schema.Type<typeof EnableExplanationsHeaderSchema>

export const EndpointNameSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
  Schema.makeFilter((input) => [...input].length <= 63, {
    expected: 'a string of at most 63 characters',
  }),
)

export type EndpointName = Schema.Schema.Type<typeof EndpointNameSchema>

export const InferenceIdSchema = Schema.String.check(
  Schema.isPattern(/\A\S[\p{Print}]*\z/u),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)

export type InferenceId = Schema.Schema.Type<typeof InferenceIdSchema>

export const InputLocationHeaderSchema = Schema.String.check(
  Schema.isPattern(/^(https|s3):\/\/([^\/]+)\/?(.*)$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
)

export type InputLocationHeader = Schema.Schema.Type<typeof InputLocationHeaderSchema>

export const InvocationTimeoutSecondsHeaderSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(3600),
)

export type InvocationTimeoutSecondsHeader = Schema.Schema.Type<
  typeof InvocationTimeoutSecondsHeaderSchema
>

export const RequestTTLSecondsHeaderSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(60),
  Schema.isLessThanOrEqualTo(21600),
)

export type RequestTTLSecondsHeader = Schema.Schema.Type<typeof RequestTTLSecondsHeaderSchema>

export const InvokeEndpointAsyncInputSchema = Schema.Struct({})

export type InvokeEndpointAsyncInput = Schema.Schema.Type<typeof InvokeEndpointAsyncInputSchema>

export const TargetModelHeaderSchema = Schema.String.check(
  Schema.isPattern(/\A\S[\p{Print}]*\z/u),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
)

export type TargetModelHeader = Schema.Schema.Type<typeof TargetModelHeaderSchema>

export const TargetVariantHeaderSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
  Schema.makeFilter((input) => [...input].length <= 63, {
    expected: 'a string of at most 63 characters',
  }),
)

export type TargetVariantHeader = Schema.Schema.Type<typeof TargetVariantHeaderSchema>

export const TargetContainerHostnameHeaderSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
  Schema.makeFilter((input) => [...input].length <= 63, {
    expected: 'a string of at most 63 characters',
  }),
)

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
})

export type InvokeEndpointInput = Schema.Schema.Type<typeof InvokeEndpointInputSchema>

export const XAmzContentSha256ParamsSchema = Schema.String
export const XAmzDateParamsSchema = Schema.String
export const XAmzAlgorithmParamsSchema = Schema.String
export const XAmzCredentialParamsSchema = Schema.String
export const XAmzSecurityTokenParamsSchema = Schema.String
export const XAmzSignatureParamsSchema = Schema.String
export const XAmzSignedHeadersParamsSchema = Schema.String

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postEndpointsEndpointNameInvocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EndpointName: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
        Schema.makeFilter((input) => [...input].length <= 63, {
          expected: 'a string of at most 63 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      'content-type': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/\p{ASCII}*/u),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ),
      accept: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/\p{ASCII}*/u),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ),
      'x-amzn-sagemaker-custom-attributes': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/\p{ASCII}*/u),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ),
      'x-amzn-sagemaker-target-model': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/\A\S[\p{Print}]*\z/u),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ),
      'x-amzn-sagemaker-target-variant': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
          Schema.makeFilter((input) => [...input].length <= 63, {
            expected: 'a string of at most 63 characters',
          }),
        ),
      ),
      'x-amzn-sagemaker-target-container-hostname': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
          Schema.makeFilter((input) => [...input].length <= 63, {
            expected: 'a string of at most 63 characters',
          }),
        ),
      ),
      'x-amzn-sagemaker-inference-id': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/\A\S[\p{Print}]*\z/u),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ),
      ),
      'x-amzn-sagemaker-enable-explanations': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/.*/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Body: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 6291456, {
          expected: 'a string of at most 6291456 characters',
        }),
      ).annotate({
        description:
          '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvokeEndpointOutputSchema),
})

export const postEndpointsEndpointNameAsyncInvocationsXAmznSageMakerInputLocationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EndpointName: Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
          Schema.makeFilter((input) => [...input].length <= 63, {
            expected: 'a string of at most 63 characters',
          }),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amzn-sagemaker-content-type': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/\p{ASCII}*/u),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ),
        ),
        'x-amzn-sagemaker-accept': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/\p{ASCII}*/u),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ),
        ),
        'x-amzn-sagemaker-custom-attributes': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/\p{ASCII}*/u),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ),
        ),
        'x-amzn-sagemaker-inference-id': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/\A\S[\p{Print}]*\z/u),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        ),
        'x-amzn-sagemaker-inputlocation': Schema.String.check(
          Schema.isPattern(/^(https|s3):\/\/([^\/]+)\/?(.*)$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
        'x-amzn-sagemaker-requestttlseconds': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(60),
              Schema.isLessThanOrEqualTo(21600),
            ),
        ),
        'x-amzn-sagemaker-invocationtimeoutseconds': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(3600),
            ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(InvokeEndpointAsyncOutputSchema),
  })
