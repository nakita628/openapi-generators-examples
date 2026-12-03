import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
        'filter[connection_id]': z.string().exactOptional(),
        'filter[ip_address]': z
          .string()
          .meta({ examples: ['192.168.0.0'] })
          .exactOptional(),
        'filter[port]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [5060] })
          .exactOptional(),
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
    validator(
      'param',
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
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
    validator(
      'param',
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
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
    validator(
      'param',
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
    validator('json', UpdateIpRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
