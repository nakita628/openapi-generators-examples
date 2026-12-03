import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AddDomainRequestSchema } from '../components'

export const domainsHandler = new Hono()
  .get('/domains', (c) => { throw new Error('Not implemented') })
  .post(
    '/domains',
    sValidator('json', Schema.toStandardSchemaV1(AddDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/verify/:domain',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/verify/:domain',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:domain',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
