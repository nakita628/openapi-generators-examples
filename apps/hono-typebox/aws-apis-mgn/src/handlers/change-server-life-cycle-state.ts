import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ChangeServerLifeCycleStateSourceServerLifecycleStateSchema } from '../components'

export const changeServerLifeCycleStateHandler = new Hono().post(
  '/ChangeServerLifeCycleState',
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
      lifeCycle: Type.Object(
        {
          state: Type.Optional(
            Type.Intersect([
              ChangeServerLifeCycleStateSourceServerLifecycleStateSchema,
              Type.Any({
                description: 'The request to change the source server migration lifecycle state.',
              }),
            ]),
          ),
        },
        { description: 'The request to change the source server migration lifecycle state.' },
      ),
      sourceServerID: Type.String({
        pattern: '^s-[0-9a-zA-Z]{17}$',
        minLength: 19,
        maxLength: 19,
        description:
          'The request to change the source server migration lifecycle state by source server ID.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
