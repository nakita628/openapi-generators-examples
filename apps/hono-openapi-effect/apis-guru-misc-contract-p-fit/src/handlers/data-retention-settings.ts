import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DataRetentionModelSchema, DataRetentionModelPatchSchema } from '../components'

export const dataRetentionSettingsHandler = new Hono()
  .get(
    '/data_retention_settings',
    describeRoute({
      description: '**Permission required:** read_data_retention_settings',
      operationId: 'get_data_retention_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DataRetentionModelSchema))),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get all data retention settings',
      tags: ['data_retention_settings'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data_retention_settings/:level/:id',
    describeRoute({
      description: '**Permission required:** read_data_retention_settings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataRetentionModelSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get scoped data retention settings',
      tags: ['data_retention_settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ level: Schema.String, id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data_retention_settings/:level/:id',
    describeRoute({
      description: '**Permission required:** edit_data_retention_settings',
      operationId: 'delete_data_retention_resource',
      responses: {
        '204': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Delete scoped sampling settings',
      tags: ['data_retention_settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ level: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/data_retention_settings/:level/:id',
    describeRoute({
      description: '**Permission required:** edit_data_retention_settings',
      operationId: 'patch_data_retention_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataRetentionModelSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Update scoped data retention settings',
      tags: ['data_retention_settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ level: Schema.String, id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(DataRetentionModelPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
