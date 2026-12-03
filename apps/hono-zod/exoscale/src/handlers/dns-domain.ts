import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dnsDomainHandler = new Hono()
  .get(
    '/dns-domain/:domain-id/record',
    sValidator('param', z.object({ 'domain-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns-domain/:domain-id/record',
    sValidator('param', z.object({ 'domain-id': z.uuid() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'DNS domain record name' }),
        type: z
          .enum([
            'NS',
            'CAA',
            'NAPTR',
            'POOL',
            'A',
            'HINFO',
            'CNAME',
            'SSHFP',
            'SRV',
            'AAAA',
            'MX',
            'TXT',
            'ALIAS',
            'URL',
          ])
          .meta({ description: 'DNS domain record type' }),
        content: z.string().meta({ description: 'DNS domain record content' }),
        ttl: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative())
          .meta({ description: 'DNS domain record TTL' })
          .exactOptional(),
        priority: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative())
          .meta({ description: 'DNS domain record priority' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/dns-domain', (c) => { throw new Error('Not implemented') })
  .post(
    '/dns-domain',
    sValidator(
      'json',
      z
        .object({ 'unicode-name': z.string().meta({ description: 'Domain name' }).exactOptional() })
        .meta({ description: 'DNS Domain' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns-domain/:domain-id/record/:record-id',
    sValidator('param', z.object({ 'domain-id': z.uuid(), 'record-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dns-domain/:domain-id/record/:record-id',
    sValidator('param', z.object({ 'domain-id': z.uuid(), 'record-id': z.uuid() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'DNS domain record name' }).exactOptional(),
        content: z.string().meta({ description: 'DNS domain record content' }).exactOptional(),
        ttl: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'DNS domain record TTL' })
          .exactOptional(),
        priority: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'DNS domain record priority' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns-domain/:domain-id/record/:record-id',
    sValidator('param', z.object({ 'domain-id': z.uuid(), 'record-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/dns-domain/:id/zone', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/dns-domain/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/dns-domain/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
