import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AwsRegionSchema, ConsulSchema } from '../components'

export const serviceDiscoveryHandler = new Hono()
  .get('/service_discovery/aws', (c) => { throw new Error('Not implemented') })
  .post(
    '/service_discovery/aws',
    sValidator('json', Schema.toStandardSchemaV1(AwsRegionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_discovery/aws/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/service_discovery/aws/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AwsRegionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/service_discovery/aws/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/service_discovery/consul', (c) => { throw new Error('Not implemented') })
  .post(
    '/service_discovery/consul',
    sValidator('json', Schema.toStandardSchemaV1(ConsulSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_discovery/consul/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/service_discovery/consul/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ConsulSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/service_discovery/consul/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
