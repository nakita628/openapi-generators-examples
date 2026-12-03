import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TagSchema,
  DuplicateTagKeysExceptionSchema,
  TooManyTagsExceptionSchema,
  InvalidConfigurationRequestExceptionSchema,
  CreateLoadBalancerOutputSchema,
  SubnetIdSchema,
  SubnetMappingSchema,
  SecurityGroupIdSchema,
  DuplicateLoadBalancerNameExceptionSchema,
  TooManyLoadBalancersExceptionSchema,
  SubnetNotFoundExceptionSchema,
  InvalidSubnetExceptionSchema,
  InvalidSecurityGroupExceptionSchema,
  InvalidSchemeExceptionSchema,
  ResourceInUseExceptionSchema,
  AllocationIdNotFoundExceptionSchema,
  AvailabilityZoneNotSupportedExceptionSchema,
  OperationNotPermittedExceptionSchema,
} from '../components'

export const actionCreateLoadBalancerHandler = new Hono()
  .get(
    '/#Action=CreateLoadBalancer',
    describeRoute({
      operationId: 'GET_CreateLoadBalancer',
      description:
        '<p>Creates an Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html">Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html">Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-load-balancers.html">Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple load balancers with the same settings, each call succeeds.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateLoadBalancerOutputSchema) } },
        },
        '480': {
          description: 'DuplicateLoadBalancerNameException',
          content: { 'text/xml': { schema: resolver(DuplicateLoadBalancerNameExceptionSchema) } },
        },
        '481': {
          description: 'TooManyLoadBalancersException',
          content: { 'text/xml': { schema: resolver(TooManyLoadBalancersExceptionSchema) } },
        },
        '482': {
          description: 'InvalidConfigurationRequestException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationRequestExceptionSchema) } },
        },
        '483': {
          description: 'SubnetNotFoundException',
          content: { 'text/xml': { schema: resolver(SubnetNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'InvalidSubnetException',
          content: { 'text/xml': { schema: resolver(InvalidSubnetExceptionSchema) } },
        },
        '485': {
          description: 'InvalidSecurityGroupException',
          content: { 'text/xml': { schema: resolver(InvalidSecurityGroupExceptionSchema) } },
        },
        '486': {
          description: 'InvalidSchemeException',
          content: { 'text/xml': { schema: resolver(InvalidSchemeExceptionSchema) } },
        },
        '487': {
          description: 'TooManyTagsException',
          content: { 'text/xml': { schema: resolver(TooManyTagsExceptionSchema) } },
        },
        '488': {
          description: 'DuplicateTagKeysException',
          content: { 'text/xml': { schema: resolver(DuplicateTagKeysExceptionSchema) } },
        },
        '489': {
          description: 'ResourceInUseException',
          content: { 'text/xml': { schema: resolver(ResourceInUseExceptionSchema) } },
        },
        '490': {
          description: 'AllocationIdNotFoundException',
          content: { 'text/xml': { schema: resolver(AllocationIdNotFoundExceptionSchema) } },
        },
        '491': {
          description: 'AvailabilityZoneNotSupportedException',
          content: {
            'text/xml': { schema: resolver(AvailabilityZoneNotSupportedExceptionSchema) },
          },
        },
        '492': {
          description: 'OperationNotPermittedException',
          content: { 'text/xml': { schema: resolver(OperationNotPermittedExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Name: z.string(),
        Subnets: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubnetIdSchema),
          )
          .exactOptional(),
        SubnetMappings: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubnetMappingSchema),
          )
          .exactOptional(),
        SecurityGroups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SecurityGroupIdSchema),
          )
          .exactOptional(),
        Scheme: z.enum(['internet-facing', 'internal']).exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TagSchema).min(1),
          )
          .exactOptional(),
        Type: z.enum(['application', 'network', 'gateway']).exactOptional(),
        IpAddressType: z.enum(['ipv4', 'dualstack']).exactOptional(),
        CustomerOwnedIpv4Pool: z
          .string()
          .regex(/^(ipv4pool-coip-)[a-zA-Z0-9]+$/)
          .max(256)
          .exactOptional(),
        Action: z.literal('CreateLoadBalancer'),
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
    '/#Action=CreateLoadBalancer',
    describeRoute({
      operationId: 'POST_CreateLoadBalancer',
      description:
        '<p>Creates an Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html">Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html">Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-load-balancers.html">Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple load balancers with the same settings, each call succeeds.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateLoadBalancerOutputSchema) } },
        },
        '480': {
          description: 'DuplicateLoadBalancerNameException',
          content: { 'text/xml': { schema: resolver(DuplicateLoadBalancerNameExceptionSchema) } },
        },
        '481': {
          description: 'TooManyLoadBalancersException',
          content: { 'text/xml': { schema: resolver(TooManyLoadBalancersExceptionSchema) } },
        },
        '482': {
          description: 'InvalidConfigurationRequestException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationRequestExceptionSchema) } },
        },
        '483': {
          description: 'SubnetNotFoundException',
          content: { 'text/xml': { schema: resolver(SubnetNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'InvalidSubnetException',
          content: { 'text/xml': { schema: resolver(InvalidSubnetExceptionSchema) } },
        },
        '485': {
          description: 'InvalidSecurityGroupException',
          content: { 'text/xml': { schema: resolver(InvalidSecurityGroupExceptionSchema) } },
        },
        '486': {
          description: 'InvalidSchemeException',
          content: { 'text/xml': { schema: resolver(InvalidSchemeExceptionSchema) } },
        },
        '487': {
          description: 'TooManyTagsException',
          content: { 'text/xml': { schema: resolver(TooManyTagsExceptionSchema) } },
        },
        '488': {
          description: 'DuplicateTagKeysException',
          content: { 'text/xml': { schema: resolver(DuplicateTagKeysExceptionSchema) } },
        },
        '489': {
          description: 'ResourceInUseException',
          content: { 'text/xml': { schema: resolver(ResourceInUseExceptionSchema) } },
        },
        '490': {
          description: 'AllocationIdNotFoundException',
          content: { 'text/xml': { schema: resolver(AllocationIdNotFoundExceptionSchema) } },
        },
        '491': {
          description: 'AvailabilityZoneNotSupportedException',
          content: {
            'text/xml': { schema: resolver(AvailabilityZoneNotSupportedExceptionSchema) },
          },
        },
        '492': {
          description: 'OperationNotPermittedException',
          content: { 'text/xml': { schema: resolver(OperationNotPermittedExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateLoadBalancer'), Version: z.literal('2015-12-01') }),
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
