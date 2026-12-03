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
          Schema.String.annotate({ description: 'The organization name or ID.' }),
        ),
        bucket: Schema.optionalKey(
          Schema.String.annotate({ description: 'The bucket name or ID.' }),
        ),
        orgID: Schema.optionalKey(Schema.String.annotate({ description: 'The organization ID.' })),
        bucketID: Schema.optionalKey(Schema.String.annotate({ description: 'The bucket ID.' })),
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
