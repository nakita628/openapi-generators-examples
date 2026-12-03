import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const deleteJobHandler = new Hono().post(
  '/DeleteJob',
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
      jobID: Type.String({
        pattern: '^mgnjob-[0-9a-zA-Z]{17}$',
        minLength: 24,
        maxLength: 24,
        description: 'Request to delete Job from service by Job ID.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
