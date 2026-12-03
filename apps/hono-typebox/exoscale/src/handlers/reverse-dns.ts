import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const reverseDnsHandler = new Hono()
  .get(
    '/reverse-dns/elastic-ip/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reverse-dns/elastic-ip/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({ 'domain-name': Type.Optional(Type.String({ minLength: 1, maxLength: 253 })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reverse-dns/elastic-ip/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reverse-dns/instance/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reverse-dns/instance/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({ 'domain-name': Type.Optional(Type.String({ minLength: 1, maxLength: 253 })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reverse-dns/instance/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
