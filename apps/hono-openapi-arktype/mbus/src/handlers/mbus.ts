import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        device: DeviceSchema,
        baudrate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('300 | 600 | 1200 | 2400 | 4800 | 9600')
          .describe(
            'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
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
      type({
        device: DeviceSchema,
        baudrate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('300 | 600 | 1200 | 2400 | 4800 | 9600')
          .describe(
            'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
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
      type({
        device: DeviceSchema,
        baudrate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('300 | 600 | 1200 | 2400 | 4800 | 9600')
          .describe(
            'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
          ),
        address: AddressSchema,
        maxframes: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 250',
          )
          .describe('Max frames to listen for'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
