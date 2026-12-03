import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const updateSourceServerReplicationTypeHandler = new Hono().post(
  '/UpdateSourceServerReplicationType',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      replicationType: Type.Union(
        [Type.Literal('AGENT_BASED'), Type.Literal('SNAPSHOT_SHIPPING')],
        { description: 'Replication type to which to update source server.' },
      ),
      sourceServerID: Type.String({
        pattern: '^s-[0-9a-zA-Z]{17}$',
        minLength: 19,
        maxLength: 19,
        description: 'ID of source server on which to update replication type.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
