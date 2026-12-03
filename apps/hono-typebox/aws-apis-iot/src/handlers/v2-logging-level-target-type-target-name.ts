import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v2LoggingLevelTargetTypeTargetNameHandler = new Hono().delete(
  '/v2LoggingLevel#targetType&targetName',
  tbValidator(
    'query',
    Type.Object({
      targetType: Type.Union([
        Type.Literal('DEFAULT'),
        Type.Literal('THING_GROUP'),
        Type.Literal('CLIENT_ID'),
        Type.Literal('SOURCE_IP'),
        Type.Literal('PRINCIPAL_ID'),
      ]),
      targetName: Type.String(),
    }),
  ),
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
  (c) => { throw new Error('Not implemented') },
)
