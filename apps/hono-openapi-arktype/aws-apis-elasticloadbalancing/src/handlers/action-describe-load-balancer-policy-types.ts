import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PolicyTypeNotFoundExceptionSchema,
  DescribeLoadBalancerPolicyTypesOutputSchema,
  PolicyTypeNameSchema,
} from '../components'

export const actionDescribeLoadBalancerPolicyTypesHandler = new Hono()
  .get(
    '/#Action=DescribeLoadBalancerPolicyTypes',
    describeRoute({
      operationId: 'GET_DescribeLoadBalancerPolicyTypes',
      description:
        '<p>Describes the specified load balancer policy types or all load balancer policy types.</p> <p>The description of each type indicates how it can be used. For example, some policies can be used only with layer 7 listeners, some policies can be used only with layer 4 listeners, and some policies can be used only with your EC2 instances.</p> <p>You can use <a>CreateLoadBalancerPolicy</a> to create a policy configuration for any of these policy types. Then, depending on the policy type, use either <a>SetLoadBalancerPoliciesOfListener</a> or <a>SetLoadBalancerPoliciesForBackendServer</a> to set the policy.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DescribeLoadBalancerPolicyTypesOutputSchema) },
          },
        },
        '480': {
          description: 'PolicyTypeNotFoundException',
          content: { 'text/xml': { schema: resolver(PolicyTypeNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'PolicyTypeNames?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PolicyTypeNameSchema).array(),
        ),
        Action: "'DescribeLoadBalancerPolicyTypes'",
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
    '/#Action=DescribeLoadBalancerPolicyTypes',
    describeRoute({
      operationId: 'POST_DescribeLoadBalancerPolicyTypes',
      description:
        '<p>Describes the specified load balancer policy types or all load balancer policy types.</p> <p>The description of each type indicates how it can be used. For example, some policies can be used only with layer 7 listeners, some policies can be used only with layer 4 listeners, and some policies can be used only with your EC2 instances.</p> <p>You can use <a>CreateLoadBalancerPolicy</a> to create a policy configuration for any of these policy types. Then, depending on the policy type, use either <a>SetLoadBalancerPoliciesOfListener</a> or <a>SetLoadBalancerPoliciesForBackendServer</a> to set the policy.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DescribeLoadBalancerPolicyTypesOutputSchema) },
          },
        },
        '480': {
          description: 'PolicyTypeNotFoundException',
          content: { 'text/xml': { schema: resolver(PolicyTypeNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DescribeLoadBalancerPolicyTypes'", Version: "'2012-06-01'" }),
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
