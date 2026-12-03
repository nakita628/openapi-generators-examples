import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessPointNotFoundExceptionSchema,
  ApplySecurityGroupsToLoadBalancerOutputSchema,
  SecurityGroupIdSchema,
  InvalidConfigurationRequestExceptionSchema,
  InvalidSecurityGroupExceptionSchema,
} from '../components'

export const actionApplySecurityGroupsToLoadBalancerHandler = new Hono()
  .get(
    '/#Action=ApplySecurityGroupsToLoadBalancer',
    describeRoute({
      operationId: 'GET_ApplySecurityGroupsToLoadBalancer',
      description:
        '<p>Associates one or more security groups with your load balancer in a virtual private cloud (VPC). The specified security groups override the previously associated security groups.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-security-groups.html#elb-vpc-security-groups">Security Groups for Load Balancers in a VPC</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ApplySecurityGroupsToLoadBalancerOutputSchema) },
          },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: { 'text/xml': { schema: resolver(AccessPointNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidConfigurationRequestException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationRequestExceptionSchema) } },
        },
        '482': {
          description: 'InvalidSecurityGroupException',
          content: { 'text/xml': { schema: resolver(InvalidSecurityGroupExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        LoadBalancerName: v.string(),
        SecurityGroups: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SecurityGroupIdSchema),
        ),
        Action: v.literal('ApplySecurityGroupsToLoadBalancer'),
        Version: v.literal('2012-06-01'),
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
    '/#Action=ApplySecurityGroupsToLoadBalancer',
    describeRoute({
      operationId: 'POST_ApplySecurityGroupsToLoadBalancer',
      description:
        '<p>Associates one or more security groups with your load balancer in a virtual private cloud (VPC). The specified security groups override the previously associated security groups.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-security-groups.html#elb-vpc-security-groups">Security Groups for Load Balancers in a VPC</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ApplySecurityGroupsToLoadBalancerOutputSchema) },
          },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: { 'text/xml': { schema: resolver(AccessPointNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidConfigurationRequestException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationRequestExceptionSchema) } },
        },
        '482': {
          description: 'InvalidSecurityGroupException',
          content: { 'text/xml': { schema: resolver(InvalidSecurityGroupExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('ApplySecurityGroupsToLoadBalancer'),
        Version: v.literal('2012-06-01'),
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
