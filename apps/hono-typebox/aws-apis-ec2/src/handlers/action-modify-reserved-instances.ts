import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ReservationIdSchema, StringSchema, InstanceTypeSchema, ScopeSchema } from '../components'

export const actionModifyReservedInstancesHandler = new Hono()
  .get(
    '/#Action=ModifyReservedInstances',
    tbValidator(
      'query',
      Type.Object({
        ReservedInstancesId: Type.Array(Type.Intersect([ReservationIdSchema, Type.Any()])),
        ClientToken: Type.Optional(Type.String()),
        ReservedInstancesConfigurationSetItemType: Type.Array(
          Type.Intersect([
            Type.Object(
              {
                AvailabilityZone: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description: 'The Availability Zone for the modified Reserved Instances.',
                    }),
                  ]),
                ),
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
                        '<p>The number of modified Reserved Instances.</p> <note> <p>This is a required field for a request.</p> </note>',
                    }),
                  ]),
                ),
                InstanceType: Type.Optional(
                  Type.Intersect([
                    InstanceTypeSchema,
                    Type.Any({
                      description: 'The instance type for the modified Reserved Instances.',
                    }),
                  ]),
                ),
                Platform: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'The network platform of the modified Reserved Instances, which is either EC2-Classic or EC2-VPC.',
                    }),
                  ]),
                ),
                Scope: Type.Optional(
                  Type.Intersect([
                    ScopeSchema,
                    Type.Any({
                      description:
                        'Whether the Reserved Instance is applied to instances in a Region or instances in a specific Availability Zone.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Describes the configuration settings for the modified Reserved Instances.',
              },
            ),
            Type.Any(),
          ]),
        ),
        Action: Type.Literal('ModifyReservedInstances'),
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
    '/#Action=ModifyReservedInstances',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('ModifyReservedInstances'),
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
