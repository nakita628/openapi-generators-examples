import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        ReservedInstancesId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([ReservationIdSchema, v.any()])),
        ),
        ClientToken: v.optional(v.string()),
        ReservedInstancesConfigurationSetItemType: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.intersect([
              v.pipe(
                v.partial(
                  v.object({
                    AvailabilityZone: v.intersect([
                      StringSchema,
                      v.pipe(
                        v.any(),
                        v.description('The Availability Zone for the modified Reserved Instances.'),
                      ),
                    ]),
                    InstanceCount: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          '<p>The number of modified Reserved Instances.</p> <note> <p>This is a required field for a request.</p> </note>',
                        ),
                      ),
                    ]),
                    InstanceType: v.intersect([
                      InstanceTypeSchema,
                      v.pipe(
                        v.any(),
                        v.description('The instance type for the modified Reserved Instances.'),
                      ),
                    ]),
                    Platform: v.intersect([
                      StringSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'The network platform of the modified Reserved Instances, which is either EC2-Classic or EC2-VPC.',
                        ),
                      ),
                    ]),
                    Scope: v.intersect([
                      ScopeSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'Whether the Reserved Instance is applied to instances in a Region or instances in a specific Availability Zone.',
                        ),
                      ),
                    ]),
                  }),
                ),
                v.description(
                  'Describes the configuration settings for the modified Reserved Instances.',
                ),
              ),
              v.any(),
            ]),
          ),
        ),
        Action: v.literal('ModifyReservedInstances'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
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
          content: { 'text/xml': { schema: resolver(ModifyReservedInstancesResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('ModifyReservedInstances'), Version: v.literal('2016-11-15') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
