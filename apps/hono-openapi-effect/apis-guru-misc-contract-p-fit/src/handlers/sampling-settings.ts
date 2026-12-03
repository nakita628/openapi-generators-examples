import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SamplingModelGetSchema, SamplingModelPatchSchema } from '../components'

export const samplingSettingsHandler = new Hono()
  .get(
    '/sampling_settings',
    describeRoute({
      description: '**Permission required:** edit_sampling_settings / review',
      operationId: 'get_setting_samplings_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SamplingModelGetSchema))),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get all sampling settings',
      tags: ['sampling_settings'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sampling_settings/:scope',
    describeRoute({
      description: '**Permission required:** edit_sampling_settings / review',
      operationId: 'get_setting_sampling_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SamplingModelGetSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get scoped sampling settings',
      tags: ['sampling_settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sampling_settings/:scope',
    describeRoute({
      description: '**Permission required:** edit_sampling_settings',
      operationId: 'patch_setting_sampling_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SamplingModelGetSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Update scoped sampling settings',
      tags: ['sampling_settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(SamplingModelPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
