import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const deleteSimulationApplicationHandler = new Hono().post(
  '/deleteSimulationApplication',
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
      application: Type.String({
        pattern: 'arn:.*',
        minLength: 1,
        maxLength: 1224,
        description: 'The application information for the simulation application to delete.',
      }),
      applicationVersion: Type.Optional(
        Type.String({
          pattern: '(\\$LATEST)|[0-9]*',
          minLength: 1,
          maxLength: 255,
          description: 'The version of the simulation application to delete.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
