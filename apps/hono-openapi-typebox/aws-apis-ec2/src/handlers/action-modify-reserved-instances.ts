import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ReservationIdSchema,
  StringSchema,
  InstanceTypeSchema,
  ModifyReservedInstancesResultSchema,
  ScopeSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const actionModifyReservedInstancesHandler = new Hono()
  .get(
    '/#Action=ModifyReservedInstances',
    describeRoute({
      operationId: 'GET_ModifyReservedInstances',
      description:
        '<p>Modifies the configuration of your Reserved Instances, such as the Availability Zone, instance count, or instance type. The Reserved Instances to be modified must be identical, except for Availability Zone, network platform, and instance type.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-modifying.html">Modifying Reserved Instances</a> in the <i>Amazon EC2 User Guide</i>.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ModifyReservedInstancesResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyReservedInstances',
    describeRoute({
      operationId: 'POST_ModifyReservedInstances',
      description:
        '<p>Modifies the configuration of your Reserved Instances, such as the Availability Zone, instance count, or instance type. The Reserved Instances to be modified must be identical, except for Availability Zone, network platform, and instance type.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-modifying.html">Modifying Reserved Instances</a> in the <i>Amazon EC2 User Guide</i>.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ModifyReservedInstancesResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ModifyReservedInstances'),
          Version: Type.Literal('2016-11-15'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
