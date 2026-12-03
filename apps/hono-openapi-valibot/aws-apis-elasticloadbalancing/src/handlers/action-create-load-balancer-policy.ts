import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessPointNotFoundExceptionSchema,
  InvalidConfigurationRequestExceptionSchema,
  DuplicatePolicyNameExceptionSchema,
  TooManyPoliciesExceptionSchema,
  CreateLoadBalancerPolicyOutputSchema,
  PolicyAttributeSchema,
  PolicyTypeNotFoundExceptionSchema,
} from '../components'

export const actionCreateLoadBalancerPolicyHandler = new Hono()
  .get(
    '/#Action=CreateLoadBalancerPolicy',
    describeRoute({
      operationId: 'GET_CreateLoadBalancerPolicy',
      description:
        '<p>Creates a policy with the specified attributes for the specified load balancer.</p> <p>Policies are settings that are saved for your load balancer and that can be applied to the listener or the application server, depending on the policy type.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateLoadBalancerPolicyOutputSchema) } },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: { 'text/xml': { schema: resolver(AccessPointNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'PolicyTypeNotFoundException',
          content: { 'text/xml': { schema: resolver(PolicyTypeNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'DuplicatePolicyNameException',
          content: { 'text/xml': { schema: resolver(DuplicatePolicyNameExceptionSchema) } },
        },
        '483': {
          description: 'TooManyPoliciesException',
          content: { 'text/xml': { schema: resolver(TooManyPoliciesExceptionSchema) } },
        },
        '484': {
          description: 'InvalidConfigurationRequestException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        LoadBalancerName: v.string(),
        PolicyName: v.string(),
        PolicyTypeName: v.string(),
        PolicyAttributes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PolicyAttributeSchema),
          ),
        ),
        Action: v.literal('CreateLoadBalancerPolicy'),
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
    '/#Action=CreateLoadBalancerPolicy',
    describeRoute({
      operationId: 'POST_CreateLoadBalancerPolicy',
      description:
        '<p>Creates a policy with the specified attributes for the specified load balancer.</p> <p>Policies are settings that are saved for your load balancer and that can be applied to the listener or the application server, depending on the policy type.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateLoadBalancerPolicyOutputSchema) } },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: { 'text/xml': { schema: resolver(AccessPointNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'PolicyTypeNotFoundException',
          content: { 'text/xml': { schema: resolver(PolicyTypeNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'DuplicatePolicyNameException',
          content: { 'text/xml': { schema: resolver(DuplicatePolicyNameExceptionSchema) } },
        },
        '483': {
          description: 'TooManyPoliciesException',
          content: { 'text/xml': { schema: resolver(TooManyPoliciesExceptionSchema) } },
        },
        '484': {
          description: 'InvalidConfigurationRequestException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('CreateLoadBalancerPolicy'), Version: v.literal('2012-06-01') }),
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
