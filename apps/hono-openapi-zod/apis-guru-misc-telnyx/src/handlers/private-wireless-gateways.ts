import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[name]': z.string().exactOptional(),
        'filter[ip_range]': z.string().exactOptional(),
        'filter[region_code]': z.string().exactOptional(),
        'filter[created_at]': z.string().exactOptional(),
        'filter[updated_at]': z.string().exactOptional(),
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
      z.object({
        name: z
          .string()
          .meta({
            description: 'The private wireless gateway name.',
            examples: ['My private wireless gateway'],
          }),
        network_id: z
          .uuid()
          .meta({
            description: 'The identification of the related network resource.',
            examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          }),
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
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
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
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
