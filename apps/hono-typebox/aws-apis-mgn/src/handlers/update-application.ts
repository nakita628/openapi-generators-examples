import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const updateApplicationHandler = new Hono().post(
  '/UpdateApplication',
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
      applicationID: Type.String({
        pattern: '^app-[0-9a-zA-Z]{17}$',
        minLength: 21,
        maxLength: 21,
        description: 'Application ID.',
      }),
      description: Type.Optional(
        Type.String({
          pattern: '^[^\\x00]*$',
          minLength: 0,
          maxLength: 600,
          description: 'Application description.',
        }),
      ),
      name: Type.Optional(
        Type.String({
          pattern: '^[^\\s\\x00]( *[^\\s\\x00])*$',
          minLength: 1,
          maxLength: 256,
          description: 'Application name.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
