import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        ReservedInstancesId: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ReservationIdSchema).and('unknown')).array(),
        ),
        'ClientToken?': 'string',
        ReservedInstancesConfigurationSetItemType: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                'AvailabilityZone?': type(StringSchema).and(
                  type('unknown').describe(
                    'The Availability Zone for the modified Reserved Instances.',
                  ),
                ),
                'InstanceCount?': type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).and(
                  type('unknown').describe(
                    '<p>The number of modified Reserved Instances.</p> <note> <p>This is a required field for a request.</p> </note>',
                  ),
                ),
                'InstanceType?': type(InstanceTypeSchema).and(
                  type('unknown').describe(
                    'The instance type for the modified Reserved Instances.',
                  ),
                ),
                'Platform?': type(StringSchema).and(
                  type('unknown').describe(
                    'The network platform of the modified Reserved Instances, which is either EC2-Classic or EC2-VPC.',
                  ),
                ),
                'Scope?': type(ScopeSchema).and(
                  type('unknown').describe(
                    'Whether the Reserved Instance is applied to instances in a Region or instances in a specific Availability Zone.',
                  ),
                ),
              }).describe(
                'Describes the configuration settings for the modified Reserved Instances.',
              ),
            ).and('unknown'),
          ).array(),
        ),
        Action: "'ModifyReservedInstances'",
        Version: "'2016-11-15'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
    validator('query', type({ Action: "'ModifyReservedInstances'", Version: "'2016-11-15'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
