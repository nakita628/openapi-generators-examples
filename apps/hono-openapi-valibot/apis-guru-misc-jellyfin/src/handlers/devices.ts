import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(DeviceInfoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(DeviceInfoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(DeviceInfoQueryResultSchema),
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
      v.partial(
        v.object({
          supportsSync: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Gets or sets a value indicating whether [supports synchronize].'),
          ),
          userId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Gets or sets the user identifier.'),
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
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Device not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Deletes a device.',
      tags: ['Devices'],
    }),
    validator('query', v.object({ id: v.pipe(v.string(), v.description('Device Id.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Devices/Info',
    describeRoute({
      operationId: 'GetDeviceInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DeviceInfoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(DeviceInfoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(DeviceInfoSchema) },
          },
          description: 'Device info retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Device not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get info for a device.',
      tags: ['Devices'],
    }),
    validator('query', v.object({ id: v.pipe(v.string(), v.description('Device Id.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Devices/Options',
    describeRoute({
      operationId: 'GetDeviceOptions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DeviceOptionsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(DeviceOptionsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(DeviceOptionsSchema) },
          },
          description: 'Device options retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Device not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get options for a device.',
      tags: ['Devices'],
    }),
    validator('query', v.object({ id: v.pipe(v.string(), v.description('Device Id.')) })),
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
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Device not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Update device options.',
      tags: ['Devices'],
    }),
    validator('query', v.object({ id: v.pipe(v.string(), v.description('Device Id.')) })),
    validator('json', DeviceOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
