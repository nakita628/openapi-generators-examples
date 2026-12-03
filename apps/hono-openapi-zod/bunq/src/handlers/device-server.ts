import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      tags: ['device-server'],
      summary: '',
      operationId: 'List_all_DeviceServer',
      description: 'Get a collection of all the DeviceServers you have created.',
      responses: {
        '200': {
          description:
            'After having created an Installation you can now create a DeviceServer. A DeviceServer is needed to do a login call with session-server.',
          content: { 'application/json': { schema: resolver(z.array(DeviceServerListingSchema)) } },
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
      z.object({
        'cache-control': z.string().exactOptional(),
        'user-agent': z.string(),
        'x-bunq-language': z.string().exactOptional(),
        'x-bunq-region': z.string().exactOptional(),
        'x-bunq-client-request-id': z.string().exactOptional(),
        'x-bunq-geolocation': z.string().exactOptional(),
        'x-bunq-client-authentication': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device-server',
    describeRoute({
      tags: ['device-server'],
      summary: '',
      operationId: 'CREATE_DeviceServer',
      description:
        'Create a new DeviceServer providing the installation token in the header and signing the request with the private part of the key you used to create the installation. The API Key that you are using will be bound to the IP address of the DeviceServer which you have created.<br/><br/>Using a Wildcard API Key gives you the freedom to make API calls even if the IP address has changed after the POST device-server.<br/><br/>Find out more at this link <a href="https:/bunq.com/en/apikey-dynamic-ip" target="_blank">https:/bunq.com/en/apikey-dynamic-ip</a>.',
      responses: {
        '200': {
          description:
            'After having created an Installation you can now create a DeviceServer. A DeviceServer is needed to do a login call with session-server.',
          content: { 'application/json': { schema: resolver(DeviceServerCreateSchema) } },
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
      z.object({
        'cache-control': z.string().exactOptional(),
        'user-agent': z.string(),
        'x-bunq-language': z.string().exactOptional(),
        'x-bunq-region': z.string().exactOptional(),
        'x-bunq-client-request-id': z.string().exactOptional(),
        'x-bunq-geolocation': z.string().exactOptional(),
        'x-bunq-client-authentication': z.string(),
      }),
    ),
    validator('json', DeviceServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device-server/:itemId',
    describeRoute({
      tags: ['device-server'],
      summary: '',
      operationId: 'READ_DeviceServer',
      description: 'Get one of your DeviceServers.',
      responses: {
        '200': {
          description:
            'After having created an Installation you can now create a DeviceServer. A DeviceServer is needed to do a login call with session-server.',
          content: { 'application/json': { schema: resolver(DeviceServerReadSchema) } },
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
      z.object({
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'header',
      z.object({
        'cache-control': z.string().exactOptional(),
        'user-agent': z.string(),
        'x-bunq-language': z.string().exactOptional(),
        'x-bunq-region': z.string().exactOptional(),
        'x-bunq-client-request-id': z.string().exactOptional(),
        'x-bunq-geolocation': z.string().exactOptional(),
        'x-bunq-client-authentication': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
