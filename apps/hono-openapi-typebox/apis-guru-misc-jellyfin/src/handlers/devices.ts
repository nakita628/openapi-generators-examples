import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DeviceInfoSchema,
  DeviceInfoQueryResultSchema,
  DeviceOptionsSchema,
  ProblemDetailsSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const devicesHandler = new Hono()
  .get(
    '/Devices',
    describeRoute({
      operationId: 'GetDevices',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeviceInfoQueryResultSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(DeviceInfoQueryResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(DeviceInfoQueryResultSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          supportsSync: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
          userId: Type.Optional(
            Type.Union([
              Type.String({ format: 'uuid', description: 'Gets or sets the user identifier.' }),
              Type.Null(),
            ]),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Device Id.' }) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(DeviceInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(DeviceInfoSchema)),
            },
          },
          description: 'Device info retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Device Id.' }) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceOptionsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(DeviceOptionsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(DeviceOptionsSchema)),
            },
          },
          description: 'Device options retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Device Id.' }) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Device Id.' }) })),
    ),
    validator('json', toStandardSchemaV1(DeviceOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
