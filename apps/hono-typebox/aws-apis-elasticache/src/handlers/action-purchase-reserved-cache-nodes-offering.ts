import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagSchema } from '../components'

export const actionPurchaseReservedCacheNodesOfferingHandler = new Hono()
  .get(
    '/#Action=PurchaseReservedCacheNodesOffering',
    tbValidator(
      'query',
      Type.Object({
        ReservedCacheNodesOfferingId: Type.String(),
        ReservedCacheNodeId: Type.Optional(Type.String()),
        CacheNodeCount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Tags: Type.Optional(Type.Array(Type.Intersect([TagSchema, Type.Any()]))),
        Action: Type.Literal('PurchaseReservedCacheNodesOffering'),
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
    '/#Action=PurchaseReservedCacheNodesOffering',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('PurchaseReservedCacheNodesOffering'),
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
