import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(InvokeEndpointOutputSchema) } },
        },
        '480': {
          description: 'InternalFailure',
          content: { 'application/json': { schema: resolver(InternalFailureSchema) } },
        },
        '481': {
          description: 'ServiceUnavailable',
          content: { 'application/json': { schema: resolver(ServiceUnavailableSchema) } },
        },
        '482': {
          description: 'ValidationError',
          content: { 'application/json': { schema: resolver(ValidationErrorSchema) } },
        },
        '483': {
          description: 'ModelError',
          content: { 'application/json': { schema: resolver(ModelErrorSchema) } },
        },
        '484': {
          description: 'InternalDependencyException',
          content: { 'application/json': { schema: resolver(InternalDependencyExceptionSchema) } },
        },
        '485': {
          description: 'ModelNotReadyException',
          content: { 'application/json': { schema: resolver(ModelNotReadyExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        EndpointName: type('string')
          .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'content-type?': type('string')
          .and(/\p{ASCII}*/u)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'accept?': type('string')
          .and(/\p{ASCII}*/u)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'x-amzn-sagemaker-custom-attributes?': type('string')
          .and(/\p{ASCII}*/u)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'x-amzn-sagemaker-target-model?': type('string')
          .and(/\A\S[\p{Print}]*\z/u)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'x-amzn-sagemaker-target-variant?': type('string')
          .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'x-amzn-sagemaker-target-container-hostname?': type('string')
          .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'x-amzn-sagemaker-inference-id?': type('string')
          .and(/\A\S[\p{Print}]*\z/u)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'x-amzn-sagemaker-enable-explanations?': type('string')
          .and(/.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    validator(
      'json',
      type({
        Body: type('string')
          .narrow(
            (data, ctx) => [...data].length <= 6291456 || ctx.mustBe('at most 6291456 characters'),
          )
          .describe(
            '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
          ),
      }),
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
          content: { 'application/json': { schema: resolver(InvokeEndpointAsyncOutputSchema) } },
        },
        '480': {
          description: 'InternalFailure',
          content: { 'application/json': { schema: resolver(InternalFailureSchema) } },
        },
        '481': {
          description: 'ServiceUnavailable',
          content: { 'application/json': { schema: resolver(ServiceUnavailableSchema) } },
        },
        '482': {
          description: 'ValidationError',
          content: { 'application/json': { schema: resolver(ValidationErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        EndpointName: type('string')
          .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amzn-sagemaker-content-type?': type('string')
          .and(/\p{ASCII}*/u)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'x-amzn-sagemaker-accept?': type('string')
          .and(/\p{ASCII}*/u)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'x-amzn-sagemaker-custom-attributes?': type('string')
          .and(/\p{ASCII}*/u)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'x-amzn-sagemaker-inference-id?': type('string')
          .and(/\A\S[\p{Print}]*\z/u)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'x-amzn-sagemaker-inputlocation': type('string')
          .and(/^(https|s3):\/\/([^\/]+)\/?(.*)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'x-amzn-sagemaker-requestttlseconds?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 60 & number.integer <= 21600'),
        'x-amzn-sagemaker-invocationtimeoutseconds?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 3600'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
