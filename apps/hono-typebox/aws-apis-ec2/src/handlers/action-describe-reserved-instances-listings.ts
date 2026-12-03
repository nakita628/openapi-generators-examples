import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FilterSchema } from '../components'

export const actionDescribeReservedInstancesListingsHandler = new Hono()
  .get(
    '/#Action=DescribeReservedInstancesListings',
    tbValidator(
      'query',
      Type.Object({
        Filter: Type.Optional(Type.Array(Type.Intersect([FilterSchema, Type.Any()]))),
        ReservedInstancesId: Type.Optional(Type.String()),
        ReservedInstancesListingId: Type.Optional(Type.String()),
        Action: Type.Literal('DescribeReservedInstancesListings'),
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
    '/#Action=DescribeReservedInstancesListings',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('DescribeReservedInstancesListings'),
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
