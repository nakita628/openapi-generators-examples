import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        'filter[fqdn]?': 'string',
        'filter[port]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter[dns_record_type]?': 'string',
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
    validator('json', UpdateFqdnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
