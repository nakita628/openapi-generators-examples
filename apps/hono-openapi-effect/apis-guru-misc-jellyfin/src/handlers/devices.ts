import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  DeviceInfoSchema,
  DeviceInfoQueryResultSchema,
  DeviceOptionsSchema,
  ProblemDetailsSchema,
} from '../components'

export const devicesHandler = new Hono()
  .get(
    '/Devices',
    describeRoute({
      operationId: 'GetDevices',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceInfoQueryResultSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceInfoQueryResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceInfoQueryResultSchema)),
            },
          },
          description: 'Devices retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get Devices.',
      tags: ['Devices'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          supportsSync: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({
              description: 'Gets or sets a value indicating whether [supports synchronize].',
            }),
          ),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Gets or sets the user identifier.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Devices',
    describeRoute({
      operationId: 'DeleteDevice',
      responses: {
        '204': { description: 'Device deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Device not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Deletes a device.',
      tags: ['Devices'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Device Id.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Devices/Info',
    describeRoute({
      operationId: 'GetDeviceInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceInfoSchema)),
            },
          },
          description: 'Device info retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Device not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get info for a device.',
      tags: ['Devices'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Device Id.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Devices/Options',
    describeRoute({
      operationId: 'GetDeviceOptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceOptionsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceOptionsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceOptionsSchema)),
            },
          },
          description: 'Device options retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Device not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get options for a device.',
      tags: ['Devices'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Device Id.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Devices/Options',
    describeRoute({
      operationId: 'UpdateDeviceOptions',
      responses: {
        '204': { description: 'Device options updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Device not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Update device options.',
      tags: ['Devices'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Device Id.' }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeviceOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
