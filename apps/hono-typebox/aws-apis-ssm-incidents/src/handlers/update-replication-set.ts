import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UpdateReplicationSetActionSchema } from '../components'

export const updateReplicationSetHandler = new Hono().post(
  '/updateReplicationSet',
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
      actions: Type.Array(UpdateReplicationSetActionSchema, {
        minItems: 1,
        maxItems: 1,
        description: 'An action to add or delete a Region.',
      }),
      arn: Type.String({
        pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
        minLength: 0,
        maxLength: 1000,
        description: "The Amazon Resource Name (ARN) of the replication set you're updating.",
      }),
      clientToken: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 128,
          description:
            'A token that ensures that the operation is called only once with the specified details.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
