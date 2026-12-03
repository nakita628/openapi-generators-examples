import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ReservationIdSchema, FilterSchema } from '../components'

export const actionDescribeReservedInstancesHandler = new Hono()
  .get(
    '/#Action=DescribeReservedInstances',
    tbValidator(
      'query',
      Type.Object({
        Filter: Type.Optional(Type.Array(Type.Intersect([FilterSchema, Type.Any()]))),
        OfferingClass: Type.Optional(
          Type.Union([Type.Literal('standard'), Type.Literal('convertible')]),
        ),
        ReservedInstancesId: Type.Optional(
          Type.Array(Type.Intersect([ReservationIdSchema, Type.Any()])),
        ),
        DryRun: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        OfferingType: Type.Optional(
          Type.Union([
            Type.Literal('Heavy Utilization'),
            Type.Literal('Medium Utilization'),
            Type.Literal('Light Utilization'),
            Type.Literal('No Upfront'),
            Type.Literal('Partial Upfront'),
            Type.Literal('All Upfront'),
          ]),
        ),
        Action: Type.Literal('DescribeReservedInstances'),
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
    '/#Action=DescribeReservedInstances',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('DescribeReservedInstances'),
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
