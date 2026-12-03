import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TargetGroupNotFoundExceptionSchema,
  InvalidTargetExceptionSchema,
  DescribeTargetHealthOutputSchema,
  HealthUnavailableExceptionSchema,
  ZoneNameSchema,
  TargetIdSchema,
} from '../components'

export const actionDescribeTargetHealthHandler = new Hono()
  .get(
    '/#Action=DescribeTargetHealth',
    describeRoute({
      operationId: 'GET_DescribeTargetHealth',
      description: 'Describes the health of the specified targets or all of your targets.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeTargetHealthOutputSchema) } },
        },
        '480': {
          description: 'InvalidTargetException',
          content: { 'text/xml': { schema: resolver(InvalidTargetExceptionSchema) } },
        },
        '481': {
          description: 'TargetGroupNotFoundException',
          content: { 'text/xml': { schema: resolver(TargetGroupNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'HealthUnavailableException',
          content: { 'text/xml': { schema: resolver(HealthUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        TargetGroupArn: z.string(),
        Targets: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  Id: z.intersection(
                    TargetIdSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'The ID of the target. If the target type of the target group is <code>instance</code>, specify an instance ID. If the target type is <code>ip</code>, specify an IP address. If the target type is <code>lambda</code>, specify the ARN of the Lambda function. If the target type is <code>alb</code>, specify the ARN of the Application Load Balancer target. ',
                      }),
                  ),
                  Port: z
                    .intersection(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(1).max(65535),
                      ),
                      z
                        .any()
                        .meta({
                          description:
                            'The port on which the target is listening. If the target group protocol is GENEVE, the supported port is 6081. If the target type is <code>alb</code>, the targeted Application Load Balancer must have at least one listener whose port matches the target group port. Not used if the target is a Lambda function.',
                        }),
                    )
                    .exactOptional(),
                  AvailabilityZone: z
                    .intersection(
                      ZoneNameSchema,
                      z
                        .any()
                        .meta({
                          description:
                            '<p>An Availability Zone or <code>all</code>. This determines whether the target receives traffic from the load balancer nodes in the specified Availability Zone or from all enabled Availability Zones for the load balancer.</p> <p>For Application Load Balancer target groups, the specified Availability Zone value is only applicable when cross-zone load balancing is off. Otherwise the parameter is ignored and treated as <code>all</code>.</p> <p>This parameter is not supported if the target type of the target group is <code>instance</code> or <code>alb</code>.</p> <p>If the target type is <code>ip</code> and the IP address is in a subnet of the VPC for the target group, the Availability Zone is automatically detected and this parameter is optional. If the IP address is outside the VPC, this parameter is required.</p> <p>For Application Load Balancer target groups with cross-zone load balancing off, if the target type is <code>ip</code> and the IP address is outside of the VPC for the target group, this should be an Availability Zone inside the VPC for the target group.</p> <p>If the target type is <code>lambda</code>, this parameter is optional and the only supported value is <code>all</code>.</p>',
                        }),
                    )
                    .exactOptional(),
                })
                .meta({ description: 'Information about a target.' }),
            ),
          )
          .exactOptional(),
        Action: z.literal('DescribeTargetHealth'),
        Version: z.literal('2015-12-01'),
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
    '/#Action=DescribeTargetHealth',
    describeRoute({
      operationId: 'POST_DescribeTargetHealth',
      description: 'Describes the health of the specified targets or all of your targets.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeTargetHealthOutputSchema) } },
        },
        '480': {
          description: 'InvalidTargetException',
          content: { 'text/xml': { schema: resolver(InvalidTargetExceptionSchema) } },
        },
        '481': {
          description: 'TargetGroupNotFoundException',
          content: { 'text/xml': { schema: resolver(TargetGroupNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'HealthUnavailableException',
          content: { 'text/xml': { schema: resolver(HealthUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DescribeTargetHealth'), Version: z.literal('2015-12-01') }),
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
