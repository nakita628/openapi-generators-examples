import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  YamlSchema,
  TextErrorSchema,
  DeviceSchema,
  BaudrateSchema,
  SlavesSchema,
  MbusDataSchema,
  AddressSchema,
  HatSchema,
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

export const mbusHandler = new Hono()
  .get(
    '/mbus/api',
    describeRoute({
      description: 'Returns this API specification',
      operationId: 'mbus_api',
      responses: {
        '200': {
          content: { 'text/x-yaml': { schema: resolver(toStandardSchemaV1(YamlSchema)) } },
          description: 'OK',
        },
        '404': {
          content: {
            'text/plain': {
              example: 'File not found',
              schema: resolver(toStandardSchemaV1(TextErrorSchema)),
            },
          },
          description: 'Not found',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mbus/hat',
    describeRoute({
      description: 'Gets Raspberry Pi Hat information',
      operationId: 'hat',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(HatSchema)) } },
          description: 'OK',
        },
        '404': {
          content: {
            'text/plain': {
              example: 'Hat information not found',
              schema: resolver(toStandardSchemaV1(TextErrorSchema)),
            },
          },
          description: 'Not found',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mbus/hat/on',
    describeRoute({
      description: 'Turns on power to the M-Bus',
      operationId: 'hatOn',
      responses: {
        '200': { description: 'OK' },
        '404': {
          content: {
            'text/plain': {
              example: 'M-Bus Master Hat not installed',
              schema: resolver(toStandardSchemaV1(TextErrorSchema)),
            },
          },
          description: 'Not found',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mbus/hat/off',
    describeRoute({
      description: 'Turns off power to the M-Bus',
      operationId: 'hatOff',
      responses: {
        '200': { description: 'OK' },
        '404': {
          content: {
            'text/plain': {
              example: 'M-Bus Master Hat not installed',
              schema: resolver(toStandardSchemaV1(TextErrorSchema)),
            },
          },
          description: 'Not found',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mbus/scan/:device/:baudrate',
    describeRoute({
      description: 'Scan the specified device for slaves',
      operationId: 'scan',
      responses: {
        '200': {
          content: {
            'text/plain': {
              example: 'Found a M-Bus device at address 1',
              schema: resolver(toStandardSchemaV1(SlavesSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'text/plain': {
              example: 'Baudrate {baudrate} is invalid',
              schema: resolver(toStandardSchemaV1(TextErrorSchema)),
            },
          },
          description: 'Bad request',
        },
        '404': {
          content: {
            'text/plain': {
              example: 'Device /dev/{device} does not exist',
              schema: resolver(toStandardSchemaV1(TextErrorSchema)),
            },
          },
          description:
            'Not found (e.g. device not found, or M-Bus HTTPD is unauthorized to access it, or to change baud rate to that specified, device not responding etc)',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ device: DeviceSchema, baudrate: BaudrateSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mbus/get/:device/:baudrate/:address',
    describeRoute({
      description: 'Gets data from the slave identified by {address}',
      operationId: 'get',
      responses: {
        '200': {
          content: { 'application/xml': { schema: resolver(toStandardSchemaV1(MbusDataSchema)) } },
          description: 'OK',
        },
        '400': {
          content: {
            'text/plain': {
              example: 'Baudrate {baudrate} is invalid',
              schema: resolver(toStandardSchemaV1(TextErrorSchema)),
            },
          },
          description: 'Bad request',
        },
        '404': {
          content: {
            'text/plain': {
              example: 'Slave {address} not responding',
              schema: resolver(toStandardSchemaV1(TextErrorSchema)),
            },
          },
          description:
            'Not found (or M-Bus HTTPD is unauthorized to access it, or to change baud rate to that specified, etc)',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ device: DeviceSchema, baudrate: BaudrateSchema, address: AddressSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mbus/getMulti/:device/:baudrate/:address/:maxframes',
    describeRoute({
      description:
        'Gets data from the slave identified by {address}, and supports multiple responses from the slave',
      operationId: 'getMulti',
      responses: {
        '200': {
          content: { 'application/xml': { schema: resolver(toStandardSchemaV1(MbusDataSchema)) } },
          description: 'OK',
        },
        '400': {
          content: {
            'text/plain': {
              example: 'Baudrate {baudrate} is invalid',
              schema: resolver(toStandardSchemaV1(TextErrorSchema)),
            },
          },
          description: 'Bad request',
        },
        '404': {
          content: {
            'text/plain': {
              example: 'Slave {address} not responding',
              schema: resolver(toStandardSchemaV1(TextErrorSchema)),
            },
          },
          description:
            'Not found (or M-Bus HTTPD is unauthorized to access it, or to change baud rate to that specified, etc)',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          device: DeviceSchema,
          baudrate: BaudrateSchema,
          address: AddressSchema,
          maxframes: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    description: 'Max frames to listen for',
                    examples: ['16'],
                    pattern: '^-?(?:0|[1-9]\\d*)$',
                  }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
