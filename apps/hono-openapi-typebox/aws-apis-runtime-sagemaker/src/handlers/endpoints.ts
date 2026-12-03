import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvokeEndpointOutputSchema,
  InternalFailureSchema,
  ServiceUnavailableSchema,
  ValidationErrorSchema,
  ModelErrorSchema,
  InternalDependencyExceptionSchema,
  ModelNotReadyExceptionSchema,
  InvokeEndpointAsyncOutputSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const endpointsHandler = new Hono()
  .post(
    '/endpoints/:EndpointName/invocations',
    describeRoute({
      operationId: 'InvokeEndpoint',
      description:
        '<p>After you deploy a model into production using Amazon SageMaker hosting services, your client applications use this API to get inferences from the model hosted at the specified endpoint. </p> <p>For an overview of Amazon SageMaker, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works.html">How It Works</a>. </p> <p>Amazon SageMaker strips all POST headers except those supported by the API. Amazon SageMaker might add additional headers. You should not rely on the behavior of headers outside those enumerated in the request syntax. </p> <p>Calls to <code>InvokeEndpoint</code> are authenticated by using Amazon Web Services Signature Version 4. For information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/sig-v4-authenticating-requests.html">Authenticating Requests (Amazon Web Services Signature Version 4)</a> in the <i>Amazon S3 API Reference</i>.</p> <p>A customer\'s model containers must respond to requests within 60 seconds. The model itself can have a maximum processing time of 60 seconds before responding to invocations. If your model is going to take 50-60 seconds of processing time, the SDK socket timeout should be set to be 70 seconds.</p> <note> <p>Endpoints are scoped to an individual account, and are not public. The URL does not contain the account ID, but Amazon SageMaker determines the account ID from the authentication token that is supplied by the caller.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvokeEndpointOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InternalFailure',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalFailureSchema)) },
          },
        },
        '481': {
          description: 'ServiceUnavailable',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceUnavailableSchema)) },
          },
        },
        '482': {
          description: 'ValidationError',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationErrorSchema)) },
          },
        },
        '483': {
          description: 'ModelError',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ModelErrorSchema)) },
          },
        },
        '484': {
          description: 'InternalDependencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalDependencyExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ModelNotReadyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ModelNotReadyExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          EndpointName: Type.String({ pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*', maxLength: 63 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'content-type': Type.Optional(Type.String({ pattern: '\\p{ASCII}*', maxLength: 1024 })),
          accept: Type.Optional(Type.String({ pattern: '\\p{ASCII}*', maxLength: 1024 })),
          'x-amzn-sagemaker-custom-attributes': Type.Optional(
            Type.String({ pattern: '\\p{ASCII}*', maxLength: 1024 }),
          ),
          'x-amzn-sagemaker-target-model': Type.Optional(
            Type.String({ pattern: '\\A\\S[\\p{Print}]*\\z', minLength: 1, maxLength: 1024 }),
          ),
          'x-amzn-sagemaker-target-variant': Type.Optional(
            Type.String({ pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*', maxLength: 63 }),
          ),
          'x-amzn-sagemaker-target-container-hostname': Type.Optional(
            Type.String({ pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*', maxLength: 63 }),
          ),
          'x-amzn-sagemaker-inference-id': Type.Optional(
            Type.String({ pattern: '\\A\\S[\\p{Print}]*\\z', minLength: 1, maxLength: 64 }),
          ),
          'x-amzn-sagemaker-enable-explanations': Type.Optional(
            Type.String({ pattern: '.*', minLength: 1, maxLength: 64 }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Body: Type.String({
            maxLength: 6291456,
            description:
              '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/:EndpointName/async-invocations#X-Amzn-SageMaker-InputLocation',
    describeRoute({
      operationId: 'InvokeEndpointAsync',
      description:
        '<p>After you deploy a model into production using Amazon SageMaker hosting services, your client applications use this API to get inferences from the model hosted at the specified endpoint in an asynchronous manner.</p> <p>Inference requests sent to this API are enqueued for asynchronous processing. The processing of the inference request may or may not complete before you receive a response from this API. The response from this API will not contain the result of the inference request but contain information about where you can locate it.</p> <p>Amazon SageMaker strips all <code>POST</code> headers except those supported by the API. Amazon SageMaker might add additional headers. You should not rely on the behavior of headers outside those enumerated in the request syntax.</p> <p>Calls to <code>InvokeEndpointAsync</code> are authenticated by using Amazon Web Services Signature Version 4. For information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/sig-v4-authenticating-requests.html">Authenticating Requests (Amazon Web Services Signature Version 4)</a> in the <i>Amazon S3 API Reference</i>.</p>',
      responses: {
        '202': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvokeEndpointAsyncOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InternalFailure',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalFailureSchema)) },
          },
        },
        '481': {
          description: 'ServiceUnavailable',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceUnavailableSchema)) },
          },
        },
        '482': {
          description: 'ValidationError',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          EndpointName: Type.String({ pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*', maxLength: 63 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amzn-sagemaker-content-type': Type.Optional(
            Type.String({ pattern: '\\p{ASCII}*', maxLength: 1024 }),
          ),
          'x-amzn-sagemaker-accept': Type.Optional(
            Type.String({ pattern: '\\p{ASCII}*', maxLength: 1024 }),
          ),
          'x-amzn-sagemaker-custom-attributes': Type.Optional(
            Type.String({ pattern: '\\p{ASCII}*', maxLength: 1024 }),
          ),
          'x-amzn-sagemaker-inference-id': Type.Optional(
            Type.String({ pattern: '\\A\\S[\\p{Print}]*\\z', minLength: 1, maxLength: 64 }),
          ),
          'x-amzn-sagemaker-inputlocation': Type.String({
            pattern: '^(https|s3)://([^/]+)/?(.*)$',
            minLength: 1,
            maxLength: 1024,
          }),
          'x-amzn-sagemaker-requestttlseconds': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 60,
                  () => 'must be >= 60',
                ),
                (value) => Number(value) <= 21600,
                () => 'must be <= 21600',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'x-amzn-sagemaker-invocationtimeoutseconds': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 3600,
                () => 'must be <= 3600',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
