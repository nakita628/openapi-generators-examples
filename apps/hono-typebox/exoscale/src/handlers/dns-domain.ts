import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dnsDomainHandler = new Hono()
  .get(
    '/dns-domain/:domain-id/record',
    tbValidator('param', Type.Object({ 'domain-id': Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns-domain/:domain-id/record',
    tbValidator('param', Type.Object({ 'domain-id': Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'DNS domain record name' }),
        type: Type.Union(
          [
            Type.Literal('NS'),
            Type.Literal('CAA'),
            Type.Literal('NAPTR'),
            Type.Literal('POOL'),
            Type.Literal('A'),
            Type.Literal('HINFO'),
            Type.Literal('CNAME'),
            Type.Literal('SSHFP'),
            Type.Literal('SRV'),
            Type.Literal('AAAA'),
            Type.Literal('MX'),
            Type.Literal('TXT'),
            Type.Literal('ALIAS'),
            Type.Literal('URL'),
          ],
          { description: 'DNS domain record type' },
        ),
        content: Type.String({ description: 'DNS domain record content' }),
        ttl: Type.Optional(Type.Integer({ minimum: 0, description: 'DNS domain record TTL' })),
        priority: Type.Optional(
          Type.Integer({ minimum: 0, description: 'DNS domain record priority' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/dns-domain', (c) => { throw new Error('Not implemented') })
  .post(
    '/dns-domain',
    tbValidator(
      'json',
      Type.Object(
        { 'unicode-name': Type.Optional(Type.String({ description: 'Domain name' })) },
        { description: 'DNS Domain' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns-domain/:domain-id/record/:record-id',
    tbValidator(
      'param',
      Type.Object({
        'domain-id': Type.String({ format: 'uuid' }),
        'record-id': Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dns-domain/:domain-id/record/:record-id',
    tbValidator(
      'param',
      Type.Object({
        'domain-id': Type.String({ format: 'uuid' }),
        'record-id': Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ description: 'DNS domain record name' })),
        content: Type.Optional(Type.String({ description: 'DNS domain record content' })),
        ttl: Type.Optional(
          Type.Integer({ exclusiveMinimum: 0, description: 'DNS domain record TTL' }),
        ),
        priority: Type.Optional(
          Type.Integer({ exclusiveMinimum: 0, description: 'DNS domain record priority' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns-domain/:domain-id/record/:record-id',
    tbValidator(
      'param',
      Type.Object({
        'domain-id': Type.String({ format: 'uuid' }),
        'record-id': Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns-domain/:id/zone',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns-domain/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns-domain/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
