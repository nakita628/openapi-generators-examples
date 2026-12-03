import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionFailoverGlobalClusterHandler = new Hono()
  .get(
    '/#Action=FailoverGlobalCluster',
    tbValidator(
      'query',
      Type.Object({
        GlobalClusterIdentifier: Type.String({
          pattern: '[A-Za-z][0-9A-Za-z-:._]*',
          minLength: 1,
          maxLength: 255,
        }),
        TargetDbClusterIdentifier: Type.String({
          pattern: '[A-Za-z][0-9A-Za-z-:._]*',
          minLength: 1,
          maxLength: 255,
        }),
        Action: Type.Literal('FailoverGlobalCluster'),
        Version: Type.Literal('2014-10-31'),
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
    '/#Action=FailoverGlobalCluster',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('FailoverGlobalCluster'),
        Version: Type.Literal('2014-10-31'),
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
