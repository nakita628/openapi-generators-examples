import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  MetadataServerResponseSchema,
  MetadataServerErrorResponseSchema,
  MetadataModelResponseSchema,
  InferenceRequestSchema,
  InferenceResponseSchema,
  InferenceErrorResponseSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/health/live',
    describeRoute({
      summary: 'Server Live',
      responses: { '200': { description: 'OK' } },
      operationId: 'get-v2-health-live',
      description:
        'The “server live” API indicates if the inference server is able to receive and respond to metadata and inference requests. The “server live” API can be used directly to implement the Kubernetes livenessProbe.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/health/ready',
    describeRoute({
      summary: 'Server Ready',
      tags: [],
      responses: { '200': { description: 'OK' } },
      operationId: 'get-v2-health-ready',
      description:
        'The “server ready” health API indicates if all the models are ready for inferencing. The “server ready” health API can be used directly to implement the Kubernetes readinessProbe.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/models/$:MODEL_NAME/versions/$:MODEL_VERSION/ready',
    describeRoute({
      summary: 'Model Ready',
      tags: [],
      responses: { '200': { description: 'OK' } },
      operationId: 'get-v2-models-$-modelName-versions-$-modelVersion-ready',
      description:
        'The “model ready” health API indicates if a specific model is ready for inferencing. The model name and (optionally) version must be available in the URL. If a version is not provided the server may choose a version based on its own policies.',
    }),
    validator('param', v.object({ MODEL_NAME: v.string(), MODEL_VERSION: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/',
    describeRoute({
      summary: 'Server Metadata',
      tags: [],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MetadataServerResponseSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(MetadataServerErrorResponseSchema) } },
        },
      },
      operationId: 'get-v2',
      description:
        'The server metadata endpoint provides information about the server. A server metadata request is made with an HTTP GET to a server metadata endpoint. In the corresponding response the HTTP body contains the [Server Metadata Response JSON Object](#server-metadata-response-json-object) or the [Server Metadata Response JSON Error Object](#server-metadata-response-json-error-object).',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/models/$:MODEL_NAME/versions/$:MODEL_VERSION',
    describeRoute({
      summary: 'Model Metadata',
      tags: [],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MetadataModelResponseSchema) } },
        },
      },
      operationId: 'get-v2-models-$-modelName-versions-$-modelVersion',
      description:
        'The per-model metadata endpoint provides information about a model. A model metadata request is made with an HTTP GET to a model metadata endpoint. In the corresponding response the HTTP body contains the [Model Metadata Response JSON Object](#model-metadata-response-json-object) or the [Model Metadata Response JSON Error Object](#model-metadata-response-json-error-object). The model name and (optionally) version must be available in the URL. If a version is not provided the server may choose a version based on its own policies or return an error.',
    }),
    validator('param', v.object({ MODEL_NAME: v.string(), MODEL_VERSION: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/models/$:MODEL_NAME/versions/$:MODEL_VERSION/infer',
    describeRoute({
      summary: 'Inference',
      operationId: 'post-v2-models-$-MODEL_NAME-versions-$-MODEL_VERSION-infer',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(InferenceResponseSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(InferenceErrorResponseSchema) } },
        },
      },
      description:
        'An inference request is made with an HTTP POST to an inference endpoint. In the request the HTTP body contains the [Inference Request JSON Object](#inference-request-json-object). In the corresponding response the HTTP body contains the [Inference Response JSON Object](#inference-response-json-object) or [Inference Response JSON Error Object](#inference-response-json-error-object). See [Inference Request Examples](#inference-request-examples) for some example HTTP/REST requests and responses.',
    }),
    validator('param', v.object({ MODEL_NAME: v.string(), MODEL_VERSION: v.string() })),
    validator('json', InferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
