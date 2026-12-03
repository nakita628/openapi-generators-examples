import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PredictorModelGetSchema, PredictorSettingModelSchema } from '../components'

export const predictorSettingsHandler = new Hono()
  .get(
    '/predictor_settings',
    describeRoute({
      description: '**Permission required:** edit_predictor_settings',
      operationId: 'get_predictor_settings_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PredictorModelGetSchema)) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get all predictor settings',
      tags: ['predictor_settings'],
    }),
    validator('header', z.object({ 'x-fields': z.string().exactOptional() })),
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
    validator('param', z.object({ scope: z.string() })),
    validator('header', z.object({ 'x-fields': z.string().exactOptional() })),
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
    validator('param', z.object({ scope: z.string() })),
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
    validator('param', z.object({ scope: z.string() })),
    validator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    validator('json', PredictorSettingModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
