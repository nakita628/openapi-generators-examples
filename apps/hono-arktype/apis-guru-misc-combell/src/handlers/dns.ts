import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DnsRecordSchema } from '../components'

export const dnsHandler = new Hono()
  .get(
    '/dns/:domainName/records',
    sValidator('param', type({ domainName: 'string' })),
    sValidator(
      'query',
      type({
        domain_name: type('string').describe('The domain name.'),
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The number of items to skip in the resultset.'),
        'take?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          ),
        'type?': type('string | null').describe(
          'Filters records matching the type. Most other filters only apply when this filter is specified.',
        ),
        'record_name?': type('string | null').describe(
          'Filters records matching the record name. This filter only applies to lookups of A, CNAME, TXT, CAA, ALIAS and TLSA records.',
        ),
        'service?': type('string | null').describe(
          'Filters records for the service. This filter only applies to lookups of SRV records.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns/:domainName/records',
    sValidator('param', type({ domainName: 'string' })),
    sValidator('query', type({ domain_name: type('string').describe('The domain name.') })),
    sValidator('json', DnsRecordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns/:domainName/records/:recordId',
    sValidator('param', type({ domainName: 'string', recordId: 'string' })),
    sValidator(
      'query',
      type({
        domain_name: type('string').describe('The domain name.'),
        record_id: type('string').describe('The id of the record.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dns/:domainName/records/:recordId',
    sValidator('param', type({ domainName: 'string', recordId: 'string' })),
    sValidator(
      'query',
      type({
        domain_name: type('string').describe('The domain name.'),
        record_id: type('string').describe('The id of the record.'),
      }),
    ),
    sValidator('json', DnsRecordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns/:domainName/records/:recordId',
    sValidator('param', type({ domainName: 'string', recordId: 'string' })),
    sValidator(
      'query',
      type({
        domain_name: type('string').describe('The domain name.'),
        record_id: type('string').describe('The id of the record.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
