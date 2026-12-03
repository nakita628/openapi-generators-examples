import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const sksClusterVersionHandler = new Hono().get(
  '/sks-cluster-version',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'include-deprecated': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
