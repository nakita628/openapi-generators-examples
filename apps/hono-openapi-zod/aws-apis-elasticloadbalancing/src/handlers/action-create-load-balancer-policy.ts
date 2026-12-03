import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        LoadBalancerName: z.string(),
        PolicyName: z.string(),
        PolicyTypeName: z.string(),
        PolicyAttributes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PolicyAttributeSchema),
          )
          .exactOptional(),
        Action: z.literal('CreateLoadBalancerPolicy'),
        Version: z.literal('2012-06-01'),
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
      z.object({ Action: z.literal('CreateLoadBalancerPolicy'), Version: z.literal('2012-06-01') }),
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
