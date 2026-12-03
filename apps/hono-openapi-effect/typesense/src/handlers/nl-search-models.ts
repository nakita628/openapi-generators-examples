import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApiResponseSchema,
  NLSearchModelCreateSchemaSchema,
  NLSearchModelSchemaSchema,
  NLSearchModelDeleteSchemaSchema,
} from '../components'

export const nlSearchModelsHandler = new Hono()
  .get(
    '/nl_search_models',
    describeRoute({
      tags: ['nl_search_models'],
      summary: 'List all NL search models',
      description: 'Retrieve all NL search models.',
      operationId: 'retrieveAllNLSearchModels',
      responses: {
        '200': {
          description: 'List of all NL search models',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NLSearchModelSchemaSchema))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nl_search_models',
    describeRoute({
      tags: ['nl_search_models'],
      summary: 'Create a NL search model',
      description: 'Create a new NL search model.',
      operationId: 'createNLSearchModel',
      responses: {
        '201': {
          description: 'NL search model successfully created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NLSearchModelSchemaSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(NLSearchModelCreateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nl_search_models/:modelId',
    describeRoute({
      tags: ['nl_search_models'],
      summary: 'Retrieve a NL search model',
      description: 'Retrieve a specific NL search model by its ID.',
      operationId: 'retrieveNLSearchModel',
      responses: {
        '200': {
          description: 'NL search model fetched',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NLSearchModelSchemaSchema)),
            },
          },
        },
        '404': {
          description: 'NL search model not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/nl_search_models/:modelId',
    describeRoute({
      tags: ['nl_search_models'],
      summary: 'Update a NL search model',
      description: 'Update an existing NL search model.',
      operationId: 'updateNLSearchModel',
      responses: {
        '200': {
          description: 'NL search model successfully updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NLSearchModelSchemaSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
        '404': {
          description: 'NL search model not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(NLSearchModelCreateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/nl_search_models/:modelId',
    describeRoute({
      tags: ['nl_search_models'],
      summary: 'Delete a NL search model',
      description: 'Delete a specific NL search model by its ID.',
      operationId: 'deleteNLSearchModel',
      responses: {
        '200': {
          description: 'NL search model successfully deleted',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NLSearchModelDeleteSchemaSchema)),
            },
          },
        },
        '404': {
          description: 'NL search model not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
