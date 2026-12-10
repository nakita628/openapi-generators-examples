import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  YamlSchema,
  TextErrorSchema,
  DeviceSchema,
  SlavesSchema,
  MbusDataSchema,
  AddressSchema,
  HatSchema,
} from '../components'

export const mbusHandler = new Hono()
  .get(
    '/mbus/api',
    describeRoute({
      description: 'Returns this API specification',
      operationId: 'mbus_api',
      responses: {
        '200': { content: { 'text/x-yaml': { schema: resolver(YamlSchema) } }, description: 'OK' },
        '404': {
          content: {
            'text/plain': { example: 'File not found', schema: resolver(TextErrorSchema) },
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
          content: { 'application/json': { schema: resolver(HatSchema) } },
          description: 'OK',
        },
        '404': {
          content: {
            'text/plain': {
              example: 'Hat information not found',
              schema: resolver(TextErrorSchema),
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
              schema: resolver(TextErrorSchema),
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
              schema: resolver(TextErrorSchema),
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
              schema: resolver(SlavesSchema),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'text/plain': {
              example: 'Baudrate {baudrate} is invalid',
              schema: resolver(TextErrorSchema),
            },
          },
          description: 'Bad request',
        },
        '404': {
          content: {
            'text/plain': {
              example: 'Device /dev/{device} does not exist',
              schema: resolver(TextErrorSchema),
            },
          },
          description:
            'Not found (e.g. device not found, or M-Bus HTTPD is unauthorized to access it, or to change baud rate to that specified, device not responding etc)',
        },
      },
    }),
    validator(
      'param',
      v.object({
        device: DeviceSchema,
        baudrate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              enum: [300, 600, 1200, 2400, 4800, 9600],
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
              examples: [2400],
            }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(300),
              v.literal(600),
              v.literal(1200),
              v.literal(2400),
              v.literal(4800),
              v.literal(9600),
            ]),
          ),
          v.description(
            'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
          ),
          v.metadata({ examples: [2400] }),
        ),
      }),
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
          content: { 'application/xml': { schema: resolver(MbusDataSchema) } },
          description: 'OK',
        },
        '400': {
          content: {
            'text/plain': {
              example: 'Baudrate {baudrate} is invalid',
              schema: resolver(TextErrorSchema),
            },
          },
          description: 'Bad request',
        },
        '404': {
          content: {
            'text/plain': {
              example: 'Slave {address} not responding',
              schema: resolver(TextErrorSchema),
            },
          },
          description:
            'Not found (or M-Bus HTTPD is unauthorized to access it, or to change baud rate to that specified, etc)',
        },
      },
    }),
    validator(
      'param',
      v.object({
        device: DeviceSchema,
        baudrate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              enum: [300, 600, 1200, 2400, 4800, 9600],
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
              examples: [2400],
            }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(300),
              v.literal(600),
              v.literal(1200),
              v.literal(2400),
              v.literal(4800),
              v.literal(9600),
            ]),
          ),
          v.description(
            'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
          ),
          v.metadata({ examples: [2400] }),
        ),
        address: AddressSchema,
      }),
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
          content: { 'application/xml': { schema: resolver(MbusDataSchema) } },
          description: 'OK',
        },
        '400': {
          content: {
            'text/plain': {
              example: 'Baudrate {baudrate} is invalid',
              schema: resolver(TextErrorSchema),
            },
          },
          description: 'Bad request',
        },
        '404': {
          content: {
            'text/plain': {
              example: 'Slave {address} not responding',
              schema: resolver(TextErrorSchema),
            },
          },
          description:
            'Not found (or M-Bus HTTPD is unauthorized to access it, or to change baud rate to that specified, etc)',
        },
      },
    }),
    validator(
      'param',
      v.object({
        device: DeviceSchema,
        baudrate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              enum: [300, 600, 1200, 2400, 4800, 9600],
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
              examples: [2400],
            }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(300),
              v.literal(600),
              v.literal(1200),
              v.literal(2400),
              v.literal(4800),
              v.literal(9600),
            ]),
          ),
          v.description(
            'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
          ),
          v.metadata({ examples: [2400] }),
        ),
        address: AddressSchema,
        maxframes: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: 1,
              maximum: 250,
              description: 'Max frames to listen for',
              examples: [16],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(250),
          ),
          v.description('Max frames to listen for'),
          v.metadata({ examples: [16] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
