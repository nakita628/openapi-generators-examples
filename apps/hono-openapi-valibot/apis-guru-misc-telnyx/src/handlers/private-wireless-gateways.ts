import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreatePrivateWirelessGatewayResponseResponse,
  DeletePrivateWirelessGatewayResponseResponse,
  GenericErrorResponseResponse,
  GetAllPrivateWirelessGatewaysResponseResponse,
  GetPrivateWirelessGatewayResponseResponse,
  ResourceNotFoundResponse,
  UnprocessableEntityResponse,
} from '../components'

export const privateWirelessGatewaysHandler = new Hono()
  .get(
    '/private_wireless_gateways',
    describeRoute({
      description: 'Get all Private Wireless Gateways belonging to the user.',
      operationId: 'getPrivateWirelessGateways',
      responses: {
        '200': GetAllPrivateWirelessGatewaysResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Get all Private Wireless Gateways',
      tags: ['Private Wireless Gateways'],
    }),
    validator(
      'query',
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        'filter[name]': v.optional(v.string()),
        'filter[ip_range]': v.optional(v.string()),
        'filter[region_code]': v.optional(v.string()),
        'filter[created_at]': v.optional(v.string()),
        'filter[updated_at]': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/private_wireless_gateways',
    describeRoute({
      description:
        'Asynchronously create a Private Wireless Gateway for SIM cards for a previously created network.',
      operationId: 'createPrivateWirelessGateway',
      responses: {
        '202': CreatePrivateWirelessGatewayResponseResponse,
        '422': UnprocessableEntityResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Create a Private Wireless Gateway',
      tags: ['Private Wireless Gateways'],
    }),
    validator(
      'json',
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The private wireless gateway name.'),
          v.metadata({ examples: ['My private wireless gateway'] }),
        ),
        network_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The identification of the related network resource.'),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/private_wireless_gateways/:id',
    describeRoute({
      description: 'Retrieve information about a Private Wireless Gateway.',
      operationId: 'getPrivateWirelessGateway',
      responses: {
        '200': GetPrivateWirelessGatewayResponseResponse,
        '404': ResourceNotFoundResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Get a Private Wireless Gateway',
      tags: ['Private Wireless Gateways'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/private_wireless_gateways/:id',
    describeRoute({
      description: 'Deletes the Private Wireless Gateway.',
      operationId: 'deletePrivateWirelessGateway',
      responses: {
        '200': DeletePrivateWirelessGatewayResponseResponse,
        '404': ResourceNotFoundResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a Private Wireless Gateway',
      tags: ['Private Wireless Gateways'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
