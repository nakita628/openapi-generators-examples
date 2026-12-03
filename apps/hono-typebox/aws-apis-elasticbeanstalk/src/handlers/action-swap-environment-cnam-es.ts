import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionSwapEnvironmentCnamEsHandler = new Hono()
  .get(
    '/#Action=SwapEnvironmentCNAMEs',
    tbValidator(
      'query',
      Type.Object({
        SourceEnvironmentId: Type.Optional(Type.String()),
        SourceEnvironmentName: Type.Optional(Type.String({ minLength: 4, maxLength: 40 })),
        DestinationEnvironmentId: Type.Optional(Type.String()),
        DestinationEnvironmentName: Type.Optional(Type.String({ minLength: 4, maxLength: 40 })),
        Action: Type.Literal('SwapEnvironmentCNAMEs'),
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
    '/#Action=SwapEnvironmentCNAMEs',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('SwapEnvironmentCNAMEs'),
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
