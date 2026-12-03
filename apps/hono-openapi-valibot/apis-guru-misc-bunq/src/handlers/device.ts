import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DeviceListingSchema, DeviceReadSchema, GenericErrorResponse } from '../components'

export const deviceHandler = new Hono()
  .get(
    '/device',
    describeRoute({
      description:
        'Get a collection of Devices. A Device is either a DevicePhone or a DeviceServer.',
      operationId: 'List_all_Device',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(DeviceListingSchema)) } },
          description:
            'Used to get a Device or a listing of Devices. Creating a DeviceServer should happen via /device-server',
          headers: {
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
      summary: '',
      tags: ['device'],
    }),
    validator(
      'header',
      v.object({
        'cache-control': v.optional(v.string()),
        'user-agent': v.string(),
        'x-bunq-language': v.optional(v.string()),
        'x-bunq-region': v.optional(v.string()),
        'x-bunq-client-request-id': v.optional(v.string()),
        'x-bunq-geolocation': v.optional(v.string()),
        'x-bunq-client-authentication': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device/:itemId',
    describeRoute({
      description: 'Get a single Device. A Device is either a DevicePhone or a DeviceServer.',
      operationId: 'READ_Device',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceReadSchema) } },
          description:
            'Used to get a Device or a listing of Devices. Creating a DeviceServer should happen via /device-server',
          headers: {
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
      summary: '',
      tags: ['device'],
    }),
    validator(
      'param',
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'cache-control': v.optional(v.string()),
        'user-agent': v.string(),
        'x-bunq-language': v.optional(v.string()),
        'x-bunq-region': v.optional(v.string()),
        'x-bunq-client-request-id': v.optional(v.string()),
        'x-bunq-geolocation': v.optional(v.string()),
        'x-bunq-client-authentication': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
