import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionDescribeTypeHandler = new Hono()
  .get(
    '/#Action=DescribeType',
    tbValidator(
      'query',
      Type.Object({
        Type: Type.Optional(
          Type.Union([Type.Literal('RESOURCE'), Type.Literal('MODULE'), Type.Literal('HOOK')]),
        ),
        TypeName: Type.Optional(
          Type.String({
            pattern: '[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}',
            minLength: 10,
            maxLength: 204,
          }),
        ),
        Arn: Type.Optional(
          Type.String({
            pattern:
              'arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type/.+',
            maxLength: 1024,
          }),
        ),
        VersionId: Type.Optional(
          Type.String({ pattern: '[A-Za-z0-9-]+', minLength: 1, maxLength: 128 }),
        ),
        PublisherId: Type.Optional(
          Type.String({ pattern: '[0-9a-zA-Z]{12,40}', minLength: 1, maxLength: 40 }),
        ),
        PublicVersionNumber: Type.Optional(
          Type.String({ pattern: '^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(.*)$', minLength: 5 }),
        ),
        Action: Type.Literal('DescribeType'),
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
    '/#Action=DescribeType',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('DescribeType'), Version: Type.Literal('2010-05-15') }),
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
