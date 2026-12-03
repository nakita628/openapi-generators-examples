import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dnsDomainHandler = new Hono()
  .get(
    '/dns-domain/:domain-id/record',
    sValidator('param', type({ 'domain-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns-domain/:domain-id/record',
    sValidator('param', type({ 'domain-id': 'string.uuid' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('DNS domain record name'),
        type: type(
          "'NS' | 'CAA' | 'NAPTR' | 'POOL' | 'A' | 'HINFO' | 'CNAME' | 'SSHFP' | 'SRV' | 'AAAA' | 'MX' | 'TXT' | 'ALIAS' | 'URL'",
        ).describe('DNS domain record type'),
        content: type('string').describe('DNS domain record content'),
        'ttl?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('DNS domain record TTL'),
        'priority?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('DNS domain record priority'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/dns-domain', (c) => { throw new Error('Not implemented') })
  .post(
    '/dns-domain',
    sValidator(
      'json',
      type({ 'unicode-name?': type('string').describe('Domain name') }).describe('DNS Domain'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns-domain/:domain-id/record/:record-id',
    sValidator('param', type({ 'domain-id': 'string.uuid', 'record-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dns-domain/:domain-id/record/:record-id',
    sValidator('param', type({ 'domain-id': 'string.uuid', 'record-id': 'string.uuid' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('DNS domain record name'),
        'content?': type('string').describe('DNS domain record content'),
        'ttl?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe('DNS domain record TTL'),
        'priority?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe('DNS domain record priority'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns-domain/:domain-id/record/:record-id',
    sValidator('param', type({ 'domain-id': 'string.uuid', 'record-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/dns-domain/:id/zone', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/dns-domain/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/dns-domain/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
