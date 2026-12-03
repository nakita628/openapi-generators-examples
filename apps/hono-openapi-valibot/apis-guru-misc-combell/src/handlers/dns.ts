import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DnsRecordSchema } from '../components'

export const dnsHandler = new Hono()
  .get(
    '/dns/:domainName/records',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(DnsRecordSchema)) } },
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
      summary: 'Get records',
      tags: ['DNS records'],
    }),
    validator('param', v.object({ domainName: v.string() })),
    validator(
      'query',
      v.object({
        domain_name: v.pipe(v.string(), v.description('The domain name.')),
        skip: v.optional(
          v.pipe(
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
        ),
        take: v.optional(
          v.pipe(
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
        ),
        type: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filters records matching the type. Most other filters only apply when this filter is specified.',
            ),
          ),
        ),
        record_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filters records matching the record name. This filter only applies to lookups of A, CNAME, TXT, CAA, ALIAS and TLSA records.',
            ),
          ),
        ),
        service: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filters records for the service. This filter only applies to lookups of SRV records.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns/:domainName/records',
    describeRoute({
      responses: {
        '201': {
          description: 'Success',
          headers: {
            Location: {
              description: 'The location of the created resource.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'Create a record',
      tags: ['DNS records'],
    }),
    validator('param', v.object({ domainName: v.string() })),
    validator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('The domain name.')) }),
    ),
    validator('json', DnsRecordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns/:domainName/records/:recordId',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DnsRecordSchema) } },
          description: 'Success',
        },
      },
      summary: 'Get specific record',
      tags: ['DNS records'],
    }),
    validator('param', v.object({ domainName: v.string(), recordId: v.string() })),
    validator(
      'query',
      v.object({
        domain_name: v.pipe(v.string(), v.description('The domain name.')),
        record_id: v.pipe(v.string(), v.description('The id of the record.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dns/:domainName/records/:recordId',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Edit a record',
      tags: ['DNS records'],
    }),
    validator('param', v.object({ domainName: v.string(), recordId: v.string() })),
    validator(
      'query',
      v.object({
        domain_name: v.pipe(v.string(), v.description('The domain name.')),
        record_id: v.pipe(v.string(), v.description('The id of the record.')),
      }),
    ),
    validator('json', DnsRecordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns/:domainName/records/:recordId',
    describeRoute({
      responses: { '204': { description: 'Success' } },
      summary: 'Delete a record',
      tags: ['DNS records'],
    }),
    validator('param', v.object({ domainName: v.string(), recordId: v.string() })),
    validator(
      'query',
      v.object({
        domain_name: v.pipe(v.string(), v.description('The domain name.')),
        record_id: v.pipe(v.string(), v.description('The id of the record.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
