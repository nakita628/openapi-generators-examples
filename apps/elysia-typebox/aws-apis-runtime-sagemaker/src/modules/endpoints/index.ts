import { Elysia } from 'elysia'
import {
  BodyBlobSchema,
  HeaderSchema,
  InternalDependencyExceptionSchema,
  InternalFailureSchema,
  InvokeEndpointAsyncOutputSchema,
  InvokeEndpointOutputSchema,
  ModelErrorSchema,
  ModelNotReadyExceptionSchema,
  ServiceUnavailableSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { EndpointsModel } from './model'

export const endpoints = new Elysia()
  .model({
    BodyBlob: BodyBlobSchema,
    Header: HeaderSchema,
    InternalDependencyException: InternalDependencyExceptionSchema,
    InternalFailure: InternalFailureSchema,
    InvokeEndpointAsyncOutput: InvokeEndpointAsyncOutputSchema,
    InvokeEndpointOutput: InvokeEndpointOutputSchema,
    ModelError: ModelErrorSchema,
    ModelNotReadyException: ModelNotReadyExceptionSchema,
    ServiceUnavailable: ServiceUnavailableSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/endpoints/:EndpointName/invocations', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.InvokeEndpointParams,
    headers: EndpointsModel.InvokeEndpointHeaders,
    body: EndpointsModel.InvokeEndpointBody,
    response: {
      200: 'InvokeEndpointOutput',
      480: 'InternalFailure',
      481: 'ServiceUnavailable',
      482: 'ValidationError',
      483: 'ModelError',
      484: 'InternalDependencyException',
      485: 'ModelNotReadyException',
    },
    detail: {
      tags: [],
      description:
        '<p>After you deploy a model into production using Amazon SageMaker hosting services, your client applications use this API to get inferences from the model hosted at the specified endpoint. </p> <p>For an overview of Amazon SageMaker, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works.html">How It Works</a>. </p> <p>Amazon SageMaker strips all POST headers except those supported by the API. Amazon SageMaker might add additional headers. You should not rely on the behavior of headers outside those enumerated in the request syntax. </p> <p>Calls to <code>InvokeEndpoint</code> are authenticated by using Amazon Web Services Signature Version 4. For information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/sig-v4-authenticating-requests.html">Authenticating Requests (Amazon Web Services Signature Version 4)</a> in the <i>Amazon S3 API Reference</i>.</p> <p>A customer\'s model containers must respond to requests within 60 seconds. The model itself can have a maximum processing time of 60 seconds before responding to invocations. If your model is going to take 50-60 seconds of processing time, the SDK socket timeout should be set to be 70 seconds.</p> <note> <p>Endpoints are scoped to an individual account, and are not public. The URL does not contain the account ID, but Amazon SageMaker determines the account ID from the authentication token that is supplied by the caller.</p> </note>',
      operationId: 'InvokeEndpoint',
    },
  })
  .post(
    '/endpoints/:EndpointName/async-invocations#X-Amzn-SageMaker-InputLocation',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EndpointsModel.InvokeEndpointAsyncParams,
      headers: EndpointsModel.InvokeEndpointAsyncHeaders,
      response: {
        202: 'InvokeEndpointAsyncOutput',
        480: 'InternalFailure',
        481: 'ServiceUnavailable',
        482: 'ValidationError',
      },
      detail: {
        tags: [],
        description:
          '<p>After you deploy a model into production using Amazon SageMaker hosting services, your client applications use this API to get inferences from the model hosted at the specified endpoint in an asynchronous manner.</p> <p>Inference requests sent to this API are enqueued for asynchronous processing. The processing of the inference request may or may not complete before you receive a response from this API. The response from this API will not contain the result of the inference request but contain information about where you can locate it.</p> <p>Amazon SageMaker strips all <code>POST</code> headers except those supported by the API. Amazon SageMaker might add additional headers. You should not rely on the behavior of headers outside those enumerated in the request syntax.</p> <p>Calls to <code>InvokeEndpointAsync</code> are authenticated by using Amazon Web Services Signature Version 4. For information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/sig-v4-authenticating-requests.html">Authenticating Requests (Amazon Web Services Signature Version 4)</a> in the <i>Amazon S3 API Reference</i>.</p>',
        operationId: 'InvokeEndpointAsync',
      },
    },
  )
