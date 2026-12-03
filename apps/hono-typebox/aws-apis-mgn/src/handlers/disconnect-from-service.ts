import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const disconnectFromServiceHandler = new Hono().post(
  '/DisconnectFromService',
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
      sourceServerID: Type.String({
        pattern: '^s-[0-9a-zA-Z]{17}$',
        minLength: 19,
        maxLength: 19,
        description: 'Request to disconnect Source Server from service by Server ID.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
