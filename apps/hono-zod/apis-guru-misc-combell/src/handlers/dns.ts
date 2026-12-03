import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DnsRecordSchema } from '../components'

export const dnsHandler = new Hono()
  .get(
    '/dns/:domainName/records',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'The domain name.' }) }),
    ),
    sValidator('json', DnsRecordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns/:domainName/records/:recordId',
    sValidator('param', z.object({ domainName: z.string(), recordId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ domainName: z.string(), recordId: z.string() })),
    sValidator(
      'query',
      z.object({
        domain_name: z.string().meta({ description: 'The domain name.' }),
        record_id: z.string().meta({ description: 'The id of the record.' }),
      }),
    ),
    sValidator('json', DnsRecordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns/:domainName/records/:recordId',
    sValidator('param', z.object({ domainName: z.string(), recordId: z.string() })),
    sValidator(
      'query',
      z.object({
        domain_name: z.string().meta({ description: 'The domain name.' }),
        record_id: z.string().meta({ description: 'The id of the record.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
