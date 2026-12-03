import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ReservationIdSchema,
  StringSchema,
  InstanceTypeSchema,
  ModifyReservedInstancesResultSchema,
  ScopeSchema,
} from '../components'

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
          content: { 'text/xml': { schema: resolver(ModifyReservedInstancesResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ReservedInstancesId: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ReservationIdSchema, z.any())),
        ),
        ClientToken: z.string().exactOptional(),
        ReservedInstancesConfigurationSetItemType: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.intersection(
              z
                .object({
                  AvailabilityZone: z
                    .intersection(
                      StringSchema,
                      z
                        .any()
                        .meta({
                          description: 'The Availability Zone for the modified Reserved Instances.',
                        }),
                    )
                    .exactOptional(),
                  InstanceCount: z
                    .intersection(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      ),
                      z
                        .any()
                        .meta({
                          description:
                            '<p>The number of modified Reserved Instances.</p> <note> <p>This is a required field for a request.</p> </note>',
                        }),
                    )
                    .exactOptional(),
                  InstanceType: z
                    .intersection(
                      InstanceTypeSchema,
                      z
                        .any()
                        .meta({
                          description: 'The instance type for the modified Reserved Instances.',
                        }),
                    )
                    .exactOptional(),
                  Platform: z
                    .intersection(
                      StringSchema,
                      z
                        .any()
                        .meta({
                          description:
                            'The network platform of the modified Reserved Instances, which is either EC2-Classic or EC2-VPC.',
                        }),
                    )
                    .exactOptional(),
                  Scope: z
                    .intersection(
                      ScopeSchema,
                      z
                        .any()
                        .meta({
                          description:
                            'Whether the Reserved Instance is applied to instances in a Region or instances in a specific Availability Zone.',
                        }),
                    )
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Describes the configuration settings for the modified Reserved Instances.',
                }),
              z.any(),
            ),
          ),
        ),
        Action: z.literal('ModifyReservedInstances'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'text/xml': { schema: resolver(ModifyReservedInstancesResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ModifyReservedInstances'), Version: z.literal('2016-11-15') }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
