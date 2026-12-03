import { Elysia, t } from 'elysia'
import {
  InferenceErrorResponseSchema,
  InferenceRequestSchema,
  InferenceResponseSchema,
  MetadataModelResponseSchema,
  MetadataServerErrorResponseSchema,
  MetadataServerResponseSchema,
  MetadataTensorSchema,
  ParametersSchema,
  RequestInputSchema,
  RequestOutputSchema,
  ResponseOutputSchema,
  TensorDataSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    InferenceErrorResponse: InferenceErrorResponseSchema,
    InferenceRequest: InferenceRequestSchema,
    InferenceResponse: InferenceResponseSchema,
    MetadataModelResponse: MetadataModelResponseSchema,
    MetadataServerErrorResponse: MetadataServerErrorResponseSchema,
    MetadataServerResponse: MetadataServerResponseSchema,
    MetadataTensor: MetadataTensorSchema,
    Parameters: ParametersSchema,
    RequestInput: RequestInputSchema,
    RequestOutput: RequestOutputSchema,
    ResponseOutput: ResponseOutputSchema,
    TensorData: TensorDataSchema,
  })
  .get('/v2/health/live', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Server Live',
      description:
        'The “server live” API indicates if the inference server is able to receive and respond to metadata and inference requests. The “server live” API can be used directly to implement the Kubernetes livenessProbe.',
      operationId: 'get-v2-health-live',
    },
  })
  .get('/v2/health/ready', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Server Ready',
      description:
        'The “server ready” health API indicates if all the models are ready for inferencing. The “server ready” health API can be used directly to implement the Kubernetes readinessProbe.',
      operationId: 'get-v2-health-ready',
    },
  })
  .get('/v2/models/$:MODEL_NAME/versions/$:MODEL_VERSION/ready', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2ModelsModelNameVersionsModelVersionReadyParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Model Ready',
      description:
        'The “model ready” health API indicates if a specific model is ready for inferencing. The model name and (optionally) version must be available in the URL. If a version is not provided the server may choose a version based on its own policies.',
      operationId: 'get-v2-models-$-modelName-versions-$-modelVersion-ready',
    },
  })
  .get('/v2', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MetadataServerResponse', 400: 'MetadataServerErrorResponse' },
    detail: {
      tags: [],
      summary: 'Server Metadata',
      description:
        'The server metadata endpoint provides information about the server. A server metadata request is made with an HTTP GET to a server metadata endpoint. In the corresponding response the HTTP body contains the [Server Metadata Response JSON Object](#server-metadata-response-json-object) or the [Server Metadata Response JSON Error Object](#server-metadata-response-json-error-object).',
      operationId: 'get-v2',
    },
  })
  .get('/v2/models/$:MODEL_NAME/versions/$:MODEL_VERSION', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2ModelsModelNameVersionsModelVersionParams,
    response: { 200: 'MetadataModelResponse' },
    detail: {
      tags: [],
      summary: 'Model Metadata',
      description:
        'The per-model metadata endpoint provides information about a model. A model metadata request is made with an HTTP GET to a model metadata endpoint. In the corresponding response the HTTP body contains the [Model Metadata Response JSON Object](#model-metadata-response-json-object) or the [Model Metadata Response JSON Error Object](#model-metadata-response-json-error-object). The model name and (optionally) version must be available in the URL. If a version is not provided the server may choose a version based on its own policies or return an error.',
      operationId: 'get-v2-models-$-modelName-versions-$-modelVersion',
    },
  })
  .post('/v2/models/$:MODEL_NAME/versions/$:MODEL_VERSION/infer', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2ModelsMODELNAMEVersionsMODELVERSIONInferParams,
    body: 'InferenceRequest',
    response: { 200: 'InferenceResponse', 400: 'InferenceErrorResponse' },
    detail: {
      tags: [],
      summary: 'Inference',
      description:
        'An inference request is made with an HTTP POST to an inference endpoint. In the request the HTTP body contains the [Inference Request JSON Object](#inference-request-json-object). In the corresponding response the HTTP body contains the [Inference Response JSON Object](#inference-response-json-object) or [Inference Response JSON Error Object](#inference-response-json-error-object). See [Inference Request Examples](#inference-request-examples) for some example HTTP/REST requests and responses.',
      operationId: 'post-v2-models-$-MODEL_NAME-versions-$-MODEL_VERSION-infer',
    },
  })
