import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeletePredicateRequestSchema } from '../components'

export const deleteHandler = new Hono().post(
  '/delete',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        org: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Only points from this organization are deleted.',
          }),
        ),
        bucket: Schema.optionalKey(
          Schema.String.annotate({ description: 'Only points from this bucket are deleted.' }),
        ),
        orgID: Schema.optionalKey(Schema.String),
        bucketID: Schema.optionalKey(
          Schema.String.annotate({ description: 'Only points from this bucket ID are deleted.' }),
        ),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DeletePredicateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
