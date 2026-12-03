import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(DomainSchema)) } },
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
      v.partial(
        v.object({
          skip: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The number of items to skip in the resultset.'),
          ),
          take: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
            ),
          ),
        }),
      ),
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
    validator('param', v.object({ domainName: v.string() })),
    validator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('The domain name')) }),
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
    validator('param', v.object({ domainName: v.string() })),
    validator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('The domain name')) }),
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
    validator('param', v.object({ domainName: v.string() })),
    validator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('The domain name')) }),
    ),
    validator('json', EditDomainWillRenewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
