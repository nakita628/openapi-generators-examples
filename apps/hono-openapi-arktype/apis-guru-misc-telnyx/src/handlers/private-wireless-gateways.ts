import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[name]?': 'string',
        'filter[ip_range]?': 'string',
        'filter[region_code]?': 'string',
        'filter[created_at]?': 'string',
        'filter[updated_at]?': 'string',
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
      type({
        name: type('string').describe('The private wireless gateway name.'),
        network_id: type('string.uuid').describe(
          'The identification of the related network resource.',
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
