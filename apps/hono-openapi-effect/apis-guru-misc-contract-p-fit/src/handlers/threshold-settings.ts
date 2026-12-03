import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(SettingThresholdModelGetSchema)),
              ),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get all thresholds settings',
      tags: ['threshold_settings'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/threshold_settings/:scope',
    describeRoute({
      description: '**Permission required:** read_thresholds_settings / review',
      operationId: 'get_setting_threshold_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SettingThresholdModelGetSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get the scoped thresholds settings',
      tags: ['threshold_settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          default: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/threshold_settings/:scope',
    describeRoute({
      description: '**Permission required:** edit_thresholds_settings',
      operationId: 'patch_setting_threshold_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SettingThresholdModelGetSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Update the scoped thresholds settings',
      tags: ['threshold_settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(SettingThresholdModelPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
