import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  RegisteredModelInfoSchema,
  ModelVersionInfoSchema,
  CreateRegisteredModelSchema,
  UpdateRegisteredModelSchema,
  ListRegisteredModelsResponseSchema,
  CreateModelVersionSchema,
  UpdateModelVersionSchema,
  ListModelVersionsResponseSchema,
  FinalizeModelVersionSchema,
} from '../components'

export const modelsHandler = new Hono()
  .get(
    '/models',
    describeRoute({
      tags: ['RegisteredModels'],
      operationId: 'listRegisteredModels',
      summary: 'List models',
      description:
        'Gets a paginated list of all available models either under the specified parent catalog and schema, or all models stored in UC.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      responses: {
        '200': {
          description: 'The models list was successfully retrieved.',
          content: { 'application/json': { schema: resolver(ListRegisteredModelsResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'catalog_name?': 'string',
        'schema_name?': 'string',
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 50',
          ),
        'page_token?': 'string',
        'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models',
    describeRoute({
      operationId: 'createRegisteredModel',
      summary:
        'Create a model.\nWARNING: This API is experimental and will change in future versions.\n',
      tags: ['RegisteredModels'],
      description:
        'Creates a new model instance.\nWARNING: This API is experimental and will change in future versions.\n',
      responses: {
        '200': {
          description: 'The new registered model was successfully created.',
          content: { 'application/json': { schema: resolver(RegisteredModelInfoSchema) } },
        },
      },
    }),
    validator('json', CreateRegisteredModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:full_name',
    describeRoute({
      tags: ['RegisteredModels'],
      operationId: 'getRegisteredModel',
      summary: 'Get a specified registered model',
      description: 'Gets a fully specified registered model.\n',
      responses: {
        '200': {
          description: 'The registered model was successfully retrieved.',
          content: { 'application/json': { schema: resolver(RegisteredModelInfoSchema) } },
        },
      },
    }),
    validator('param', type({ full_name: 'string' })),
    validator(
      'query',
      type({
        'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:full_name',
    describeRoute({
      tags: ['RegisteredModels'],
      operationId: 'deleteRegisteredModel',
      summary: 'Delete a specified registered model.',
      description:
        'Deletes a fully specified registered model. All versions of the model must have already been deleted.\n',
      responses: {
        '200': {
          description: 'The registered model was successfully deleted.',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('param', type({ full_name: 'string' })),
    validator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:full_name',
    describeRoute({
      tags: ['RegisteredModels'],
      operationId: 'updateRegisteredModel',
      summary: 'Update a registered model',
      description: 'Updates the specified registered model.\n',
      responses: {
        '200': {
          description: 'The registered model was successfully updated.',
          content: { 'application/json': { schema: resolver(RegisteredModelInfoSchema) } },
        },
      },
    }),
    validator('param', type({ full_name: 'string' })),
    validator('json', UpdateRegisteredModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/versions',
    describeRoute({
      operationId: 'createModelVersion',
      summary: 'Create a model version.\n',
      tags: ['ModelVersions'],
      description: 'Creates a new model version instance.\n',
      responses: {
        '200': {
          description: 'The new model version was successfully created.',
          content: { 'application/json': { schema: resolver(ModelVersionInfoSchema) } },
        },
      },
    }),
    validator('json', CreateModelVersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:full_name/versions',
    describeRoute({
      tags: ['ModelVersions'],
      operationId: 'listModelVersions',
      summary: 'List model versions of the specified registered model.',
      description:
        'Gets the paginated list of all available model versions under the specified registered model.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      responses: {
        '200': {
          description: 'The model versions list was successfully retrieved.',
          content: { 'application/json': { schema: resolver(ListModelVersionsResponseSchema) } },
        },
      },
    }),
    validator('param', type({ full_name: 'string' })),
    validator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 50',
          ),
        'page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:full_name/versions/:version',
    describeRoute({
      tags: ['ModelVersions'],
      operationId: 'getModelVersion',
      summary: 'Get a model version',
      description: 'Gets a specific model version for a specific model.\n',
      responses: {
        '200': {
          description: 'The model version was successfully retrieved.',
          content: { 'application/json': { schema: resolver(ModelVersionInfoSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        full_name: 'string',
        version: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:full_name/versions/:version',
    describeRoute({
      tags: ['ModelVersions'],
      operationId: 'deleteModelVersion',
      summary: 'Delete a model version',
      description: 'Deletes the specified model version.\n',
      responses: {
        '200': {
          description: 'The model version was successfully deleted.',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator(
      'param',
      type({
        full_name: 'string',
        version: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:full_name/versions/:version',
    describeRoute({
      tags: ['ModelVersions'],
      operationId: 'updateModelVersion',
      summary: 'Update a model version',
      description: 'Updates the specified model version.\n',
      responses: {
        '200': {
          description: 'The model version was successfully updated.',
          content: { 'application/json': { schema: resolver(ModelVersionInfoSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        full_name: 'string',
        version: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', UpdateModelVersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:full_name/versions/:version/finalize',
    describeRoute({
      tags: ['ModelVersions'],
      operationId: 'finalizeModelVersion',
      summary: 'Finalize a model version',
      description: 'Finalizes the status of the specified model version.\n',
      responses: {
        '200': {
          description: 'The model version was successfully finalized.',
          content: { 'application/json': { schema: resolver(ModelVersionInfoSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        full_name: 'string',
        version: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', FinalizeModelVersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
