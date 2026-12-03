import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { NodeStatusChangeSchema } from '../components'

export const nodesHandler = new Hono()
  .get(
    '/nodes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ clusterID: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:nodeID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ nodeID: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ clusterID: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ nodeID: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(NodeStatusChangeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:nodeID/sandboxes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ nodeID: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ clusterID: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
