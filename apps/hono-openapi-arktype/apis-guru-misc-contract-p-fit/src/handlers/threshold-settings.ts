import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SettingThresholdModelGetSchema, SettingThresholdModelPatchSchema } from '../components'

export const thresholdSettingsHandler = new Hono()
  .get(
    '/threshold_settings',
    describeRoute({
      description: '**Permission required:** read_thresholds_settings / review',
      operationId: 'get_settings_threshold_resource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(SettingThresholdModelGetSchema).array()) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get all thresholds settings',
      tags: ['threshold_settings'],
    }),
    validator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/threshold_settings/:scope',
    describeRoute({
      description: '**Permission required:** read_thresholds_settings / review',
      operationId: 'get_setting_threshold_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SettingThresholdModelGetSchema) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get the scoped thresholds settings',
      tags: ['threshold_settings'],
    }),
    validator('param', type({ scope: 'string' })),
    validator(
      'query',
      type({
        'default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/threshold_settings/:scope',
    describeRoute({
      description: '**Permission required:** edit_thresholds_settings',
      operationId: 'delete_setting_threshold_resource',
      responses: {
        '204': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Threshold Not Found' },
      },
      summary: 'Delete the thresholds settings',
      tags: ['threshold_settings'],
    }),
    validator('param', type({ scope: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/threshold_settings/:scope',
    describeRoute({
      description: '**Permission required:** edit_thresholds_settings',
      operationId: 'patch_setting_threshold_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SettingThresholdModelGetSchema) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Update the scoped thresholds settings',
      tags: ['threshold_settings'],
    }),
    validator('param', type({ scope: 'string' })),
    validator('header', type({ 'x-fields?': 'string' })),
    validator('json', SettingThresholdModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
