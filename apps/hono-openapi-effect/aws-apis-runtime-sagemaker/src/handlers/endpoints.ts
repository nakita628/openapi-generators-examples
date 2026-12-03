import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(InvokeEndpointOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InternalFailure',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalFailureSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceUnavailable',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableSchema)),
            },
          },
        },
        '482': {
          description: 'ValidationError',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValidationErrorSchema)),
            },
          },
        },
        '483': {
          description: 'ModelError',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ModelErrorSchema)) },
          },
        },
        '484': {
          description: 'InternalDependencyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalDependencyExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ModelNotReadyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ModelNotReadyExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EndpointName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
              schema: resolver(Schema.toStandardSchemaV1(InvokeEndpointAsyncOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InternalFailure',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalFailureSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceUnavailable',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableSchema)),
            },
          },
        },
        '482': {
          description: 'ValidationError',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EndpointName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
