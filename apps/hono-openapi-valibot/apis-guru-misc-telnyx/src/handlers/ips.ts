import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        'filter[connection_id]': v.optional(v.string()),
        'filter[ip_address]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['192.168.0.0'] })),
        ),
        'filter[port]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [5060] }),
          ),
        ),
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
    validator('json', UpdateIpRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
