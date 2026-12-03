import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        'filter[fqdn]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['example.com'] }))),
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
        'filter[dns_record_type]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['a'] }))),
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
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1517907029795014409'] })) }),
    ),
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
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1517907029795014409'] })) }),
    ),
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
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1517907029795014409'] })) }),
    ),
    validator('json', UpdateFqdnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
