import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorSchema,
  DomainResponseSchema,
  DomainDeleteSchema,
  DomainsResponseSchema,
  DomainsSchema,
} from '../components'

export const domainsHandler = new Hono()
  .get(
    '/domains/:domain_id',
    describeRoute({
      operationId: 'domain_get',
      summary: 'Retrieve a domain',
      description: 'Retrieve details for a single domain.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns domain related details.',
          content: { 'application/json': { schema: resolver(DomainResponseSchema) } },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ domain_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:domain_id',
    describeRoute({
      operationId: 'domain_delete',
      summary: 'Delete a Domain',
      description:
        'Delete a registered domain. This operation can only be performed if all associated links with the domain are deleted.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns the deleted link object.',
          content: { 'application/json': { schema: resolver(DomainDeleteSchema) } },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ domain_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains',
    describeRoute({
      operationId: 'domain_list',
      summary: 'List all domains',
      description: 'Retrieve a list of all created domains.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns a list of all domains.',
          content: { 'application/json': { schema: resolver(DomainsResponseSchema) } },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'status?': "'configured' | 'not_configured'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains',
    describeRoute({
      operationId: 'domain_create',
      summary: 'Create Domain',
      description: 'Add a new custom domain that can be used to create custom links.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns a domain object with details.',
          content: { 'application/json': { schema: resolver(DomainResponseSchema) } },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              example: {
                error: { code: 'invalid', message: 'domain is required', status_code: 422 },
              },
            },
          },
        },
      },
    }),
    validator('json', DomainsSchema),
    validator('form', DomainsSchema),
    (c) => { throw new Error('Not implemented') },
  )
