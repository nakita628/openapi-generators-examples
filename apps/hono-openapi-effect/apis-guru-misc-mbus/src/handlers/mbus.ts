import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AddressSchema,
  DeviceSchema,
  HatSchema,
  MbusDataSchema,
  SlavesSchema,
  TextErrorSchema,
  YamlSchema,
} from '../components'

export const mbusHandler = new Hono()
  .get(
    '/mbus/api',
    describeRoute({
      description: 'Returns this API specification',
      operationId: 'mbus_api',
      responses: {
        '200': {
          content: { 'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(YamlSchema)) } },
          description: 'OK',
        },
        '404': {
          content: {
            'text/plain': {
              example: 'File not found',
              schema: resolver(Schema.toStandardSchemaV1(TextErrorSchema)),
            },
          },
          description: 'Not found',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mbus/get/:device/:baudrate/:address',
    describeRoute({
      description: 'Gets data from the slave identified by {address}',
      operationId: 'get',
      responses: {
        '200': {
          content: {
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(MbusDataSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'text/plain': {
              example: 'Baudrate {baudrate} is invalid',
              schema: resolver(Schema.toStandardSchemaV1(TextErrorSchema)),
            },
          },
          description: 'Bad request',
        },
        '404': {
          content: {
            'text/plain': {
              example: 'Slave {address} not responding',
              schema: resolver(Schema.toStandardSchemaV1(TextErrorSchema)),
            },
          },
          description:
            'Not found (or M-Bus HTTPD is unauthorized to access it, or to change baud rate to that specified, etc)',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device: DeviceSchema,
          baudrate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([300, 600, 1200, 2400, 4800, 9600])))
            .annotate({
              description:
                'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
              jsonSchemaExamples: [2400],
            }),
          address: AddressSchema,
        }),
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
          content: {
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(MbusDataSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'text/plain': {
              example: 'Baudrate {baudrate} is invalid',
              schema: resolver(Schema.toStandardSchemaV1(TextErrorSchema)),
            },
          },
          description: 'Bad request',
        },
        '404': {
          content: {
            'text/plain': {
              example: 'Slave {address} not responding',
              schema: resolver(Schema.toStandardSchemaV1(TextErrorSchema)),
            },
          },
          description:
            'Not found (or M-Bus HTTPD is unauthorized to access it, or to change baud rate to that specified, etc)',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device: DeviceSchema,
          baudrate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([300, 600, 1200, 2400, 4800, 9600])))
            .annotate({
              description:
                'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
              jsonSchemaExamples: [2400],
            }),
          address: AddressSchema,
          maxframes: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .annotate({ description: 'Max frames to listen for', jsonSchemaExamples: [16] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mbus/hat',
    describeRoute({
      description: 'Gets Raspberry Pi Hat information',
      operationId: 'hat',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HatSchema)) },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'text/plain': {
              example: 'Hat information not found',
              schema: resolver(Schema.toStandardSchemaV1(TextErrorSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(TextErrorSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(TextErrorSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(SlavesSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'text/plain': {
              example: 'Baudrate {baudrate} is invalid',
              schema: resolver(Schema.toStandardSchemaV1(TextErrorSchema)),
            },
          },
          description: 'Bad request',
        },
        '404': {
          content: {
            'text/plain': {
              example: 'Device /dev/{device} does not exist',
              schema: resolver(Schema.toStandardSchemaV1(TextErrorSchema)),
            },
          },
          description:
            'Not found (e.g. device not found, or M-Bus HTTPD is unauthorized to access it, or to change baud rate to that specified, device not responding etc)',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device: DeviceSchema,
          baudrate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([300, 600, 1200, 2400, 4800, 9600])))
            .annotate({
              description:
                'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
              jsonSchemaExamples: [2400],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
