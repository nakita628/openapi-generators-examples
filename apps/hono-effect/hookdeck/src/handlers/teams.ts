import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AddCustomHostnameSchema } from '../components'

export const teamsHandler = new Hono()
  .get('/teams/current/custom_domains', (c) => { throw new Error('Not implemented') })
  .post(
    '/teams/current/custom_domains',
    sValidator('json', Schema.toStandardSchemaV1(AddCustomHostnameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/current/custom_domains/:domain_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
