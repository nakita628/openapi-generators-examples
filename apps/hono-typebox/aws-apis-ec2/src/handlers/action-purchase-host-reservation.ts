import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagSpecificationSchema, DedicatedHostIdSchema } from '../components'

export const actionPurchaseHostReservationHandler = new Hono()
  .get(
    '/#Action=PurchaseHostReservation',
    tbValidator(
      'query',
      Type.Object({
        ClientToken: Type.Optional(Type.String()),
        CurrencyCode: Type.Optional(Type.Literal('USD')),
        HostIdSet: Type.Array(Type.Intersect([DedicatedHostIdSchema, Type.Any()])),
        LimitPrice: Type.Optional(Type.String()),
        OfferingId: Type.String(),
        TagSpecification: Type.Optional(
          Type.Array(Type.Intersect([TagSpecificationSchema, Type.Any()])),
        ),
        Action: Type.Literal('PurchaseHostReservation'),
        Version: Type.Literal('2016-11-15'),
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
    '/#Action=PurchaseHostReservation',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('PurchaseHostReservation'),
        Version: Type.Literal('2016-11-15'),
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
