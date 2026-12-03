import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DeviceServerSchema,
  DeviceServerCreateSchema,
  DeviceServerListingSchema,
  DeviceServerReadSchema,
  GenericErrorResponse,
} from '../components'

export const deviceServerHandler = new Hono()
  .get(
    '/device-server',
    describeRoute({
      description: 'Get a collection of all the DeviceServers you have created.',
      operationId: 'List_all_DeviceServer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(DeviceServerListingSchema).array()) },
          },
          description:
            'After having created an Installation you can now create a DeviceServer. A DeviceServer is needed to do a login call with session-server.',
          headers: {
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
      summary: '',
      tags: ['device-server'],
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
  .post(
    '/device-server',
    describeRoute({
      description:
        'Create a new DeviceServer providing the installation token in the header and signing the request with the private part of the key you used to create the installation. The API Key that you are using will be bound to the IP address of the DeviceServer which you have created.<br/><br/>Using a Wildcard API Key gives you the freedom to make API calls even if the IP address has changed after the POST device-server.<br/><br/>Find out more at this link <a href="https:/bunq.com/en/apikey-dynamic-ip" target="_blank">https:/bunq.com/en/apikey-dynamic-ip</a>.',
      operationId: 'CREATE_DeviceServer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceServerCreateSchema) } },
          description:
            'After having created an Installation you can now create a DeviceServer. A DeviceServer is needed to do a login call with session-server.',
          headers: {
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
      summary: '',
      tags: ['device-server'],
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
    validator('json', DeviceServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device-server/:itemId',
    describeRoute({
      description: 'Get one of your DeviceServers.',
      operationId: 'READ_DeviceServer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceServerReadSchema) } },
          description:
            'After having created an Installation you can now create a DeviceServer. A DeviceServer is needed to do a login call with session-server.',
          headers: {
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
      summary: '',
      tags: ['device-server'],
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
