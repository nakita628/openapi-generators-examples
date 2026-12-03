import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        Name: v.string(),
        Subnets: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SubnetIdSchema),
          ),
        ),
        SubnetMappings: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SubnetMappingSchema),
          ),
        ),
        SecurityGroups: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SecurityGroupIdSchema),
          ),
        ),
        Scheme: v.optional(v.picklist(['internet-facing', 'internal'])),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
            v.minLength(1),
          ),
        ),
        Type: v.optional(v.picklist(['application', 'network', 'gateway'])),
        IpAddressType: v.optional(v.picklist(['ipv4', 'dualstack'])),
        CustomerOwnedIpv4Pool: v.optional(
          v.pipe(v.string(), v.regex(/^(ipv4pool-coip-)[a-zA-Z0-9]+$/), v.maxCodePoints(256)),
        ),
        Action: v.literal('CreateLoadBalancer'),
        Version: v.literal('2015-12-01'),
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
      v.object({ Action: v.literal('CreateLoadBalancer'), Version: v.literal('2015-12-01') }),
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
