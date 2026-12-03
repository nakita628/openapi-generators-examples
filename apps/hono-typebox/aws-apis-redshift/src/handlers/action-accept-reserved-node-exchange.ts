import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionAcceptReservedNodeExchangeHandler = new Hono()
  .get(
    '/#Action=AcceptReservedNodeExchange',
    tbValidator(
      'query',
      Type.Object({
        ReservedNodeId: Type.String({ maxLength: 2147483647 }),
        TargetReservedNodeOfferingId: Type.String({ maxLength: 2147483647 }),
        Action: Type.Literal('AcceptReservedNodeExchange'),
        Version: Type.Literal('2012-12-01'),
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
    '/#Action=AcceptReservedNodeExchange',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('AcceptReservedNodeExchange'),
        Version: Type.Literal('2012-12-01'),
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
