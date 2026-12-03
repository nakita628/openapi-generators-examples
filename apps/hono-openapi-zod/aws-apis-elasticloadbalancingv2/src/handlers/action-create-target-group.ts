import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TagSchema,
  TooManyTagsExceptionSchema,
  InvalidConfigurationRequestExceptionSchema,
  TooManyTargetGroupsExceptionSchema,
  CreateTargetGroupOutputSchema,
  HttpCodeSchema,
  GrpcCodeSchema,
  DuplicateTargetGroupNameExceptionSchema,
} from '../components'

export const actionCreateTargetGroupHandler = new Hono()
  .get(
    '/#Action=CreateTargetGroup',
    describeRoute({
      operationId: 'GET_CreateTargetGroup',
      description:
        '<p>Creates a target group.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html">Target groups for your Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html">Target groups for your Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/target-groups.html">Target groups for your Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple target groups with the same settings, each call succeeds.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateTargetGroupOutputSchema) } },
        },
        '480': {
          description: 'DuplicateTargetGroupNameException',
          content: { 'text/xml': { schema: resolver(DuplicateTargetGroupNameExceptionSchema) } },
        },
        '481': {
          description: 'TooManyTargetGroupsException',
          content: { 'text/xml': { schema: resolver(TooManyTargetGroupsExceptionSchema) } },
        },
        '482': {
          description: 'InvalidConfigurationRequestException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationRequestExceptionSchema) } },
        },
        '483': {
          description: 'TooManyTagsException',
          content: { 'text/xml': { schema: resolver(TooManyTagsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Name: z.string(),
        Protocol: z
          .enum(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE'])
          .exactOptional(),
        ProtocolVersion: z.string().exactOptional(),
        Port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(65535),
          )
          .exactOptional(),
        VpcId: z.string().exactOptional(),
        HealthCheckProtocol: z
          .enum(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE'])
          .exactOptional(),
        HealthCheckPort: z.string().exactOptional(),
        HealthCheckEnabled: z.stringbool().exactOptional(),
        HealthCheckPath: z.string().min(1).max(1024).exactOptional(),
        HealthCheckIntervalSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(5).max(300),
          )
          .exactOptional(),
        HealthCheckTimeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2).max(120),
          )
          .exactOptional(),
        HealthyThresholdCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2).max(10),
          )
          .exactOptional(),
        UnhealthyThresholdCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2).max(10),
          )
          .exactOptional(),
        Matcher: z
          .object({
            HttpCode: z
              .intersection(
                HttpCodeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>For Application Load Balancers, you can specify values between 200 and 499, with the default value being 200. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Network Load Balancers, you can specify values between 200 and 599, with the default value being 200-399. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Gateway Load Balancers, this must be "200–399".</p> <p>Note that when using shorthand syntax, some values such as commas need to be escaped.</p>',
                  }),
              )
              .exactOptional(),
            GrpcCode: z
              .intersection(
                GrpcCodeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'You can specify values between 0 and 99. You can specify multiple values (for example, "0,1") or a range of values (for example, "0-5"). The default value is 12.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The codes to use when checking for a successful response from a target. If the protocol version is gRPC, these are gRPC codes. Otherwise, these are HTTP codes. ',
          })
          .exactOptional(),
        TargetType: z.enum(['instance', 'ip', 'lambda', 'alb']).exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TagSchema).min(1),
          )
          .exactOptional(),
        IpAddressType: z.enum(['ipv4', 'ipv6']).exactOptional(),
        Action: z.literal('CreateTargetGroup'),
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
    '/#Action=CreateTargetGroup',
    describeRoute({
      operationId: 'POST_CreateTargetGroup',
      description:
        '<p>Creates a target group.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html">Target groups for your Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html">Target groups for your Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/target-groups.html">Target groups for your Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple target groups with the same settings, each call succeeds.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateTargetGroupOutputSchema) } },
        },
        '480': {
          description: 'DuplicateTargetGroupNameException',
          content: { 'text/xml': { schema: resolver(DuplicateTargetGroupNameExceptionSchema) } },
        },
        '481': {
          description: 'TooManyTargetGroupsException',
          content: { 'text/xml': { schema: resolver(TooManyTargetGroupsExceptionSchema) } },
        },
        '482': {
          description: 'InvalidConfigurationRequestException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationRequestExceptionSchema) } },
        },
        '483': {
          description: 'TooManyTagsException',
          content: { 'text/xml': { schema: resolver(TooManyTagsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateTargetGroup'), Version: z.literal('2015-12-01') }),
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
