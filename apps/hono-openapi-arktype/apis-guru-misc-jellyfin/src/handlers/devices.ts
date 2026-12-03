import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'supportsSync?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Gets or sets a value indicating whether [supports synchronize].'),
        ),
        'userId?': type('string.uuid | null').describe('Gets or sets the user identifier.'),
      }),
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
    validator('query', type({ id: type('string').describe('Device Id.') })),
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
    validator('query', type({ id: type('string').describe('Device Id.') })),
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
    validator('query', type({ id: type('string').describe('Device Id.') })),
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
    validator('query', type({ id: type('string').describe('Device Id.') })),
    validator('json', DeviceOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
