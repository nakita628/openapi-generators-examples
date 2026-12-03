import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ReservationIdSchema, ReservedInstancesOfferingIdSchema } from '../components'

export const actionAcceptReservedInstancesExchangeQuoteHandler = new Hono()
  .get(
    '/#Action=AcceptReservedInstancesExchangeQuote',
    tbValidator(
      'query',
      Type.Object({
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
        ReservedInstanceId: Type.Array(Type.Intersect([ReservationIdSchema, Type.Any()])),
        TargetConfiguration: Type.Optional(
          Type.Array(
            Type.Intersect([
              Type.Object(
                {
                  InstanceCount: Type.Optional(
                    Type.Intersect([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Any({
                        description:
                          'The number of instances the Convertible Reserved Instance offering can be applied to. This parameter is reserved and cannot be specified in a request',
                      }),
                    ]),
                  ),
                  OfferingId: Type.Intersect([
                    ReservedInstancesOfferingIdSchema,
                    Type.Any({ description: 'The Convertible Reserved Instance offering ID.' }),
                  ]),
                },
                { description: 'Details about the target configuration.' },
              ),
              Type.Any(),
            ]),
          ),
        ),
        Action: Type.Literal('AcceptReservedInstancesExchangeQuote'),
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
    '/#Action=AcceptReservedInstancesExchangeQuote',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('AcceptReservedInstancesExchangeQuote'),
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
