import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(DeviceListingSchema)) } },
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
