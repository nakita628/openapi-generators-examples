import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PredictorModelGetSchema, PredictorSettingModelSchema } from '../components'

export const predictorSettingsHandler = new Hono()
  .get(
    '/predictor_settings',
    describeRoute({
      description: '**Permission required:** edit_predictor_settings',
      operationId: 'get_predictor_settings_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PredictorModelGetSchema)) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get all predictor settings',
      tags: ['predictor_settings'],
    }),
    validator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/predictor_settings/:scope',
    describeRoute({
      description: '**Permission required:** edit_predictor_settings',
      operationId: 'get_predictor_setting_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PredictorModelGetSchema) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get scoped predictor settings',
      tags: ['predictor_settings'],
    }),
    validator('param', v.object({ scope: v.string() })),
    validator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/predictor_settings/:scope',
    describeRoute({
      description: '**Permission required:** edit_predictor_settings',
      operationId: 'delete_predictor_setting_resource',
      responses: {
        '204': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Delete scoped predictor settings',
      tags: ['predictor_settings'],
    }),
    validator('param', v.object({ scope: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/predictor_settings/:scope',
    describeRoute({
      description: '**Permission required:** edit_predictor_settings',
      operationId: 'patch_predictor_setting_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PredictorModelGetSchema) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Update scoped predictor settings',
      tags: ['predictor_settings'],
    }),
    validator('param', v.object({ scope: v.string() })),
    validator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    validator('json', PredictorSettingModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
