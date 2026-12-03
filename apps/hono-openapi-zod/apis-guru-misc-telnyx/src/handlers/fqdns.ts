import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateFqdnRequestSchema,
  UpdateFqdnRequestSchema,
  FqdnResponseResponse,
  ListFqdnsResponseResponse,
} from '../components'

export const fqdnsHandler = new Hono()
  .get(
    '/fqdns',
    describeRoute({
      description: 'Get all FQDNs belonging to the user that match the given filters.',
      operationId: 'listFqdns',
      responses: {
        '200': ListFqdnsResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'List FQDNs',
      tags: ['FQDNs'],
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
        'filter[fqdn]': z
          .string()
          .meta({ examples: ['example.com'] })
          .exactOptional(),
        'filter[port]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [5060] })
          .exactOptional(),
        'filter[dns_record_type]': z
          .string()
          .meta({ examples: ['a'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fqdns',
    describeRoute({
      description: 'Create a new FQDN object.',
      operationId: 'createFqdn',
      responses: {
        '201': FqdnResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Create an FQDN',
      tags: ['FQDNs'],
    }),
    validator('json', CreateFqdnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fqdns/:id',
    describeRoute({
      description: 'Return the details regarding a specific FQDN.',
      operationId: 'retrieveFqdn',
      responses: {
        '200': FqdnResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Retrieve an FQDN',
      tags: ['FQDNs'],
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['1517907029795014409'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fqdns/:id',
    describeRoute({
      description: 'Delete an FQDN.',
      operationId: 'deleteFqdn',
      responses: {
        '200': FqdnResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Delete an FQDN',
      tags: ['FQDNs'],
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['1517907029795014409'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/fqdns/:id',
    describeRoute({
      description: 'Update the details of a specific FQDN.',
      operationId: 'updateFqdn',
      responses: {
        '200': FqdnResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Update an FQDN',
      tags: ['FQDNs'],
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['1517907029795014409'] }) })),
    validator('json', UpdateFqdnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
