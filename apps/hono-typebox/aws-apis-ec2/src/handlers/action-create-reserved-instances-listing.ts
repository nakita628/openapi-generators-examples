import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CurrencyCodeValuesSchema } from '../components'

export const actionCreateReservedInstancesListingHandler = new Hono()
  .get(
    '/#Action=CreateReservedInstancesListing',
    tbValidator(
      'query',
      Type.Object({
        ClientToken: Type.String(),
        InstanceCount: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        PriceSchedules: Type.Array(
          Type.Intersect([
            Type.Object(
              {
                CurrencyCode: Type.Optional(
                  Type.Intersect([
                    CurrencyCodeValuesSchema,
                    Type.Any({
                      description:
                        'The currency for transacting the Reserved Instance resale. At this time, the only supported currency is <code>USD</code>.',
                    }),
                  ]),
                ),
                Price: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Any({ description: 'The fixed price for the term.' }),
                  ]),
                ),
                Term: Type.Optional(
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
                        'The number of months remaining in the reservation. For example, 2 is the second to the last month before the capacity reservation expires.',
                    }),
                  ]),
                ),
              },
              { description: 'Describes the price for a Reserved Instance.' },
            ),
            Type.Any(),
          ]),
        ),
        ReservedInstancesId: Type.String(),
        Action: Type.Literal('CreateReservedInstancesListing'),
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
    '/#Action=CreateReservedInstancesListing',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateReservedInstancesListing'),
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
