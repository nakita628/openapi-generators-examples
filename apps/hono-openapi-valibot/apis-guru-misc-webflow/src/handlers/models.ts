import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DataBundleSchema,
  DataBundlesSchema,
  EmptySchema,
  ErrorSchema,
  ModelSchema,
  ModelsSchema,
  PatchDataBundleIdSchema,
  PatchModelIdSchema,
  PatchTrainingIdSchema,
  PostDataBundlesSchema,
  PostModelsSchema,
  PostTrainingsSchema,
  TrainingSchema,
  TrainingsSchema,
} from '../components'

export const modelsHandler = new Hono()
  .get(
    '/models',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModelsSchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '400 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '403 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '404 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '415': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '415 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '500 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ OAuth2: ['api.lucidtech.ai/models:read'] }],
    }),
    validator(
      'query',
      v.partial(v.object({ owner: v.string(), nextToken: v.string(), maxResults: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModelSchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '400 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '403 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '404 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '415': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '415 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '500 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ OAuth2: ['api.lucidtech.ai/models:write'] }],
    }),
    validator('header', v.object({ 'content-type': v.string() })),
    validator('json', PostModelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Methods': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
    }),
    validator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:modelId',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModelSchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '400 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '403 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '404 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '415': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '415 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '500 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ OAuth2: ['api.lucidtech.ai/models:read'] }],
    }),
    validator('param', v.object({ modelId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:modelId',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModelSchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '400 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '403 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '404 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '415': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '415 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '500 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ OAuth2: ['api.lucidtech.ai/models:read'] }],
    }),
    validator('param', v.object({ modelId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Methods': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
    }),
    validator('param', v.object({ modelId: v.string() })),
    validator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:modelId',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModelSchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '400 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '403 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '404 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '415': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '415 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '500 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ OAuth2: ['api.lucidtech.ai/models:write'] }],
    }),
    validator('param', v.object({ modelId: v.string() })),
    validator('header', v.object({ 'content-type': v.string() })),
    validator('json', PatchModelIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:modelId/dataBundles',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DataBundlesSchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '400 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '403 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '404 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '415': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '415 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '500 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ OAuth2: ['api.lucidtech.ai/databundles:read'] }],
    }),
    validator('param', v.object({ modelId: v.string() })),
    validator(
      'query',
      v.partial(v.object({ status: v.string(), nextToken: v.string(), maxResults: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:modelId/dataBundles',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DataBundleSchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '400 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '403 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '404 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '415': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '415 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '500 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ OAuth2: ['api.lucidtech.ai/databundles:write'] }],
    }),
    validator('param', v.object({ modelId: v.string() })),
    validator('header', v.object({ 'content-type': v.string() })),
    validator('json', PostDataBundlesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/dataBundles',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Methods': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
    }),
    validator('param', v.object({ modelId: v.string() })),
    validator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:modelId/dataBundles/:dataBundleId',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DataBundleSchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '400 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '403 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '404 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '415': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '415 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '500 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
      security: [],
    }),
    validator('param', v.object({ dataBundleId: v.string(), modelId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/dataBundles/:dataBundleId',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Methods': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
    }),
    validator('param', v.object({ dataBundleId: v.string(), modelId: v.string() })),
    validator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:modelId/dataBundles/:dataBundleId',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DataBundleSchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '400 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '403 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '404 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '415': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '415 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '500 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ OAuth2: ['api.lucidtech.ai/databundles:write'] }],
    }),
    validator('param', v.object({ dataBundleId: v.string(), modelId: v.string() })),
    validator('header', v.object({ 'content-type': v.string() })),
    validator('json', PatchDataBundleIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:modelId/trainings',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TrainingsSchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '400 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '403 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '404 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '415': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '415 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '500 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ OAuth2: ['api.lucidtech.ai/workflows.executions:read'] }],
    }),
    validator('param', v.object({ modelId: v.string() })),
    validator(
      'query',
      v.partial(v.object({ status: v.string(), nextToken: v.string(), maxResults: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:modelId/trainings',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TrainingSchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '400 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '403 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '404 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '415': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '415 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '500 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ OAuth2: ['api.lucidtech.ai/workflows.executions:write'] }],
    }),
    validator('param', v.object({ modelId: v.string() })),
    validator('header', v.object({ 'content-type': v.string() })),
    validator('json', PostTrainingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/trainings',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Methods': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
    }),
    validator('param', v.object({ modelId: v.string() })),
    validator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/trainings/:trainingId',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Methods': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
    }),
    validator('param', v.object({ modelId: v.string(), trainingId: v.string() })),
    validator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:modelId/trainings/:trainingId',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TrainingSchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '400 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '403 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '404 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '415': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '415 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '500 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ OAuth2: ['api.lucidtech.ai/predictions:write'] }],
    }),
    validator('param', v.object({ modelId: v.string(), trainingId: v.string() })),
    validator('header', v.object({ 'content-type': v.string() })),
    validator('json', PatchTrainingIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
