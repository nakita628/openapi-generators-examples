import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        EndpointName: z
          .string()
          .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
          .max(63),
      }),
    ),
    validator(
      'header',
      z.object({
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
        'x-amzn-sagemaker-enable-explanations': z
          .string()
          .regex(/.*/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Body: z
          .string()
          .max(6291456)
          .meta({
            description:
              '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
          }),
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
      z.object({
        EndpointName: z
          .string()
          .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
          .max(63),
      }),
    ),
    validator(
      'header',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(60).max(21600),
          )
          .exactOptional(),
        'x-amzn-sagemaker-invocationtimeoutseconds': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(3600),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
