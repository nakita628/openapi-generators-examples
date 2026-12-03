import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateIpRequestSchema,
  UpdateIpRequestSchema,
  IpResponseResponse,
  ListIpsResponseResponse,
} from '../components'

export const ipsHandler = new Hono()
  .get(
    '/ips',
    describeRoute({
      description: 'Get all IPs belonging to the user that match the given filters.',
      operationId: 'listIps',
      responses: {
        '200': ListIpsResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'List Ips',
      tags: ['IPs'],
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
        'filter[connection_id]?': 'string',
        'filter[ip_address]?': 'string',
        'filter[port]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips',
    describeRoute({
      description: 'Create a new IP object.',
      operationId: 'createIp',
      responses: {
        '201': IpResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Create an Ip',
      tags: ['IPs'],
    }),
    validator('json', CreateIpRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/:id',
    describeRoute({
      description: 'Return the details regarding a specific IP.',
      operationId: 'retrieveIp',
      responses: {
        '200': IpResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Retrieve an Ip',
      tags: ['IPs'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ips/:id',
    describeRoute({
      description: 'Delete an IP.',
      operationId: 'deleteIp',
      responses: {
        '200': IpResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Delete an Ip',
      tags: ['IPs'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ips/:id',
    describeRoute({
      description: 'Update the details of a specific IP.',
      operationId: 'updateIp',
      responses: {
        '200': IpResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Update an Ip',
      tags: ['IPs'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', UpdateIpRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
