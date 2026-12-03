import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        TargetGroupArn: 'string',
        'Targets?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              Id: type(TargetIdSchema).and(
                type('unknown').describe(
                  'The ID of the target. If the target type of the target group is <code>instance</code>, specify an instance ID. If the target type is <code>ip</code>, specify an IP address. If the target type is <code>lambda</code>, specify the ARN of the Lambda function. If the target type is <code>alb</code>, specify the ARN of the Application Load Balancer target. ',
                ),
              ),
              'Port?': type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 1 & number.integer <= 65535'),
              ).and(
                type('unknown').describe(
                  'The port on which the target is listening. If the target group protocol is GENEVE, the supported port is 6081. If the target type is <code>alb</code>, the targeted Application Load Balancer must have at least one listener whose port matches the target group port. Not used if the target is a Lambda function.',
                ),
              ),
              'AvailabilityZone?': type(ZoneNameSchema).and(
                type('unknown').describe(
                  '<p>An Availability Zone or <code>all</code>. This determines whether the target receives traffic from the load balancer nodes in the specified Availability Zone or from all enabled Availability Zones for the load balancer.</p> <p>For Application Load Balancer target groups, the specified Availability Zone value is only applicable when cross-zone load balancing is off. Otherwise the parameter is ignored and treated as <code>all</code>.</p> <p>This parameter is not supported if the target type of the target group is <code>instance</code> or <code>alb</code>.</p> <p>If the target type is <code>ip</code> and the IP address is in a subnet of the VPC for the target group, the Availability Zone is automatically detected and this parameter is optional. If the IP address is outside the VPC, this parameter is required.</p> <p>For Application Load Balancer target groups with cross-zone load balancing off, if the target type is <code>ip</code> and the IP address is outside of the VPC for the target group, this should be an Availability Zone inside the VPC for the target group.</p> <p>If the target type is <code>lambda</code>, this parameter is optional and the only supported value is <code>all</code>.</p>',
                ),
              ),
            }).describe('Information about a target.'),
          ).array(),
        ),
        Action: "'DescribeTargetHealth'",
        Version: "'2015-12-01'",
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
    validator('query', type({ Action: "'DescribeTargetHealth'", Version: "'2015-12-01'" })),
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
