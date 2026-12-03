import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const updateSourceServerReplicationTypeHandler = new Hono().post(
  '/UpdateSourceServerReplicationType',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        replicationType: Schema.Literals(['AGENT_BASED', 'SNAPSHOT_SHIPPING']).annotate({
          description: 'Replication type to which to update source server.',
        }),
        sourceServerID: Schema.String.check(
          Schema.isPattern(/^s-[0-9a-zA-Z]{17}$/),
          Schema.makeFilter((input) => [...input].length === 19, {
            expected: 'a string of 19 characters',
          }),
        ).annotate({ description: 'ID of source server on which to update replication type.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
