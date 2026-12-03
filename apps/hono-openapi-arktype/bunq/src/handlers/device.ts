import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeviceListingSchema, DeviceReadSchema, GenericErrorResponse } from '../components'

export const deviceHandler = new Hono()
  .get(
    '/device/:itemId',
    describeRoute({
      tags: ['device'],
      summary: '',
      operationId: 'READ_Device',
      description: 'Get a single Device. A Device is either a DevicePhone or a DeviceServer.',
      responses: {
        '200': {
          description:
            'Used to get a Device or a listing of Devices. Creating a DeviceServer should happen via /device-server',
          content: { 'application/json': { schema: resolver(DeviceReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device',
    describeRoute({
      tags: ['device'],
      summary: '',
      operationId: 'List_all_Device',
      description:
        'Get a collection of Devices. A Device is either a DevicePhone or a DeviceServer.',
      responses: {
        '200': {
          description:
            'Used to get a Device or a listing of Devices. Creating a DeviceServer should happen via /device-server',
          content: { 'application/json': { schema: resolver(type(DeviceListingSchema).array()) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
