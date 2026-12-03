import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  DbaasEndpointOpensearchInputUpdateSchema,
  DbaasEndpointOpensearchInputCreateSchema,
} from '../components'

export const dbaasExternalEndpointOpensearchHandler = new Hono()
  .get(
    '/dbaas-external-endpoint-opensearch/:endpoint-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint-opensearch/:endpoint-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DbaasEndpointOpensearchInputUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-opensearch/:endpoint-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-external-endpoint-opensearch/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DbaasEndpointOpensearchInputCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
