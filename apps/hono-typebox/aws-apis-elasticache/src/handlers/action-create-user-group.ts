import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagSchema, UserIdSchema } from '../components'

export const actionCreateUserGroupHandler = new Hono()
  .get(
    '/#Action=CreateUserGroup',
    tbValidator(
      'query',
      Type.Object({
        UserGroupId: Type.String(),
        Engine: Type.String({ pattern: '[a-zA-Z]*' }),
        UserIds: Type.Optional(Type.Array(UserIdSchema, { minItems: 1 })),
        Tags: Type.Optional(Type.Array(Type.Intersect([TagSchema, Type.Any()]))),
        Action: Type.Literal('CreateUserGroup'),
        Version: Type.Literal('2015-02-02'),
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
    '/#Action=CreateUserGroup',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('CreateUserGroup'), Version: Type.Literal('2015-02-02') }),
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
