import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DnsRecordSchema } from '../components'

export const dnsHandler = new Hono()
  .get(
    '/dns/:domainName/records',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(DnsRecordSchema)) } },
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
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'query',
      z.object({
        domain_name: z.string().meta({ description: 'The domain name.' }),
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
        type: z
          .string()
          .nullable()
          .meta({
            description:
              'Filters records matching the type. Most other filters only apply when this filter is specified.',
          })
          .exactOptional(),
        record_name: z
          .string()
          .nullable()
          .meta({
            description:
              'Filters records matching the record name. This filter only applies to lookups of A, CNAME, TXT, CAA, ALIAS and TLSA records.',
          })
          .exactOptional(),
        service: z
          .string()
          .nullable()
          .meta({
            description:
              'Filters records for the service. This filter only applies to lookups of SRV records.',
          })
          .exactOptional(),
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
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'The domain name.' }) }),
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
    validator('param', z.object({ domainName: z.string(), recordId: z.string() })),
    validator(
      'query',
      z.object({
        domain_name: z.string().meta({ description: 'The domain name.' }),
        record_id: z.string().meta({ description: 'The id of the record.' }),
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
    validator('param', z.object({ domainName: z.string(), recordId: z.string() })),
    validator(
      'query',
      z.object({
        domain_name: z.string().meta({ description: 'The domain name.' }),
        record_id: z.string().meta({ description: 'The id of the record.' }),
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
    validator('param', z.object({ domainName: z.string(), recordId: z.string() })),
    validator(
      'query',
      z.object({
        domain_name: z.string().meta({ description: 'The domain name.' }),
        record_id: z.string().meta({ description: 'The id of the record.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
