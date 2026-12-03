import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DomainSchema,
  DomainDetailSchema,
  EditDomainWillRenewRequestSchema,
  EditNameServersSchema,
  RegisterDomainSchema,
  TransferDomainSchema,
} from '../components'

export const domainsHandler = new Hono()
  .get(
    '/domains',
    describeRoute({
      operationId: 'GetDomains',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(DomainSchema)) } },
          description: 'Success',
          headers: {
            'X-Paging-Skipped': {
              description: 'The number of results that have been skipped.',
              schema: { type: 'integer' },
            },
            'X-Paging-Take': {
              description:
                'The number of items in the current take. The number might differ from the requested take. It represents the actual number of items returned in the response.',
              schema: { type: 'integer' },
            },
            'X-Paging-TotalResults': {
              description: 'The total number of results regardless of paging.',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Overviews of domains',
      tags: ['Domains'],
    }),
    validator(
      'query',
      z.object({
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/registrations',
    describeRoute({
      description:
        "Registers an available domain.<br />Domain names with extension '.ca' are only available for registrants with country code 'CA'.",
      operationId: 'Register',
      responses: { '202': { description: 'Success' } },
      summary: 'Register a domain',
      tags: ['Domains'],
    }),
    validator('json', RegisterDomainSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/transfers',
    describeRoute({
      description:
        "Transfers a domain with a transfer authorization code.<br />Domain names with extension '.ca' are only available for registrants with country code 'CA'.",
      operationId: 'Transfer',
      responses: { '202': { description: 'Success' } },
      summary: 'Transfer a domain',
      tags: ['Domains'],
    }),
    validator('json', TransferDomainSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:domainName',
    describeRoute({
      operationId: 'GetDomain',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DomainDetailSchema) } },
          description: 'Success',
        },
      },
      summary: 'Details of a domain',
      tags: ['Domains'],
    }),
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'The domain name' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:domainName/nameservers',
    describeRoute({
      description: '',
      operationId: 'EditNameServers',
      responses: { '204': { description: 'Success' } },
      summary: 'Edit domain name servers',
      tags: ['Domains'],
    }),
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'The domain name' }) }),
    ),
    validator('json', EditNameServersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:domainName/renew',
    describeRoute({
      description:
        "Allowed if can_toggle_renew is true on the domain detail:<br /><ul><li>If there are no unpaid invoices for the domain name anymore.</li><li>If the renewal won't start within 1 month.</li></ul>\r\nAllowed if the requesting user has the finance role.",
      operationId: 'ConfigureDomain',
      responses: { '204': { description: 'Success' } },
      summary: 'Edit domain name renew state',
      tags: ['Domains'],
    }),
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'The domain name' }) }),
    ),
    validator('json', EditDomainWillRenewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
