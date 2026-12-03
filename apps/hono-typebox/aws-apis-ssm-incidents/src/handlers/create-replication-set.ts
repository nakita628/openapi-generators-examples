import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { RegionMapInputValueSchema, TagValueSchema } from '../components'

export const createReplicationSetHandler = new Hono().post(
  '/createReplicationSet',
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
      clientToken: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 128,
          description:
            'A token that ensures that the operation is called only once with the specified details.',
        }),
      ),
      regions: Type.Record(Type.String(), RegionMapInputValueSchema, {
        minProperties: 1,
        maxProperties: 3,
        description:
          'The Regions that Incident Manager replicates your data to. You can have up to three Regions in your replication set.',
      }),
      tags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, {
          minProperties: 1,
          maxProperties: 50,
          description: 'A list of tags to add to the replication set.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
