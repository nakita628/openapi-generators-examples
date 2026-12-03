import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SamplingModelGetSchema, SamplingModelPatchSchema } from '../components'

export const samplingSettingsHandler = new Hono()
  .get(
    '/sampling_settings',
    describeRoute({
      description: '**Permission required:** edit_sampling_settings / review',
      operationId: 'get_setting_samplings_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(SamplingModelGetSchema)) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get all sampling settings',
      tags: ['sampling_settings'],
    }),
    validator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sampling_settings/:scope',
    describeRoute({
      description: '**Permission required:** edit_sampling_settings / review',
      operationId: 'get_setting_sampling_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SamplingModelGetSchema) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get scoped sampling settings',
      tags: ['sampling_settings'],
    }),
    validator('param', z.object({ scope: z.string() })),
    validator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sampling_settings/:scope',
    describeRoute({
      description: '**Permission required:** edit_sampling_settings',
      operationId: 'delete_setting_sampling_resource',
      responses: {
        '204': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Delete scoped sampling settings',
      tags: ['sampling_settings'],
    }),
    validator('param', z.object({ scope: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sampling_settings/:scope',
    describeRoute({
      description: '**Permission required:** edit_sampling_settings',
      operationId: 'patch_setting_sampling_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SamplingModelGetSchema) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Update scoped sampling settings',
      tags: ['sampling_settings'],
    }),
    validator('param', z.object({ scope: z.string() })),
    validator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    validator('json', SamplingModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
