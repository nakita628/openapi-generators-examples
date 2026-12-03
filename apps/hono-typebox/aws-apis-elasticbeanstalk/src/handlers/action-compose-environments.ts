import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { VersionLabelSchema } from '../components'

export const actionComposeEnvironmentsHandler = new Hono()
  .get(
    '/#Action=ComposeEnvironments',
    tbValidator(
      'query',
      Type.Object({
        ApplicationName: Type.Optional(Type.String({ minLength: 1, maxLength: 100 })),
        GroupName: Type.Optional(Type.String({ minLength: 1, maxLength: 19 })),
        VersionLabels: Type.Optional(Type.Array(VersionLabelSchema)),
        Action: Type.Literal('ComposeEnvironments'),
        Version: Type.Literal('2010-12-01'),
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
    '/#Action=ComposeEnvironments',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('ComposeEnvironments'),
        Version: Type.Literal('2010-12-01'),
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
