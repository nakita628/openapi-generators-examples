import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionSetTypeConfigurationHandler = new Hono()
  .get(
    '/#Action=SetTypeConfiguration',
    tbValidator(
      'query',
      Type.Object({
        TypeArn: Type.Optional(
          Type.String({
            pattern:
              'arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type/.+',
            maxLength: 1024,
          }),
        ),
        Configuration: Type.String({ pattern: '[\\s\\S]+', minLength: 1, maxLength: 204800 }),
        ConfigurationAlias: Type.Optional(
          Type.String({ pattern: '^[a-zA-Z0-9]{1,256}$', minLength: 1, maxLength: 256 }),
        ),
        TypeName: Type.Optional(
          Type.String({
            pattern: '[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}',
            minLength: 10,
            maxLength: 204,
          }),
        ),
        Type: Type.Optional(
          Type.Union([Type.Literal('RESOURCE'), Type.Literal('MODULE'), Type.Literal('HOOK')]),
        ),
        Action: Type.Literal('SetTypeConfiguration'),
        Version: Type.Literal('2010-05-15'),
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
    '/#Action=SetTypeConfiguration',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('SetTypeConfiguration'),
        Version: Type.Literal('2010-05-15'),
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
