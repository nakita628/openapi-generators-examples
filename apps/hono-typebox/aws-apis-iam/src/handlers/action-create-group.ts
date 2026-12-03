import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionCreateGroupHandler = new Hono()
  .get(
    '/#Action=CreateGroup',
    tbValidator(
      'query',
      Type.Object({
        Path: Type.Optional(
          Type.String({
            pattern: '(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)',
            minLength: 1,
            maxLength: 512,
          }),
        ),
        GroupName: Type.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
        Action: Type.Literal('CreateGroup'),
        Version: Type.Literal('2010-05-08'),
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
  .post(
    '/#Action=CreateGroup',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('CreateGroup'), Version: Type.Literal('2010-05-08') }),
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
