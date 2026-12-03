import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        LoadBalancerName: 'string',
        PolicyName: 'string',
        PolicyTypeName: 'string',
        'PolicyAttributes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PolicyAttributeSchema).array(),
        ),
        Action: "'CreateLoadBalancerPolicy'",
        Version: "'2012-06-01'",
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
    validator('query', type({ Action: "'CreateLoadBalancerPolicy'", Version: "'2012-06-01'" })),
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
