import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  DbaasEndpointElasticsearchInputCreateSchema,
  DbaasEndpointElasticsearchInputUpdateSchema,
} from '../components'

export const dbaasExternalEndpointElasticsearchHandler = new Hono()
  .get(
    '/dbaas-external-endpoint-elasticsearch/:endpoint-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint-elasticsearch/:endpoint-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DbaasEndpointElasticsearchInputUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-elasticsearch/:endpoint-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-external-endpoint-elasticsearch/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DbaasEndpointElasticsearchInputCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
