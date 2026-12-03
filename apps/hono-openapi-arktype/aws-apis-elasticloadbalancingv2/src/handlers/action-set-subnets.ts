import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LoadBalancerNotFoundExceptionSchema,
  InvalidConfigurationRequestExceptionSchema,
  SubnetIdSchema,
  SubnetMappingSchema,
  SubnetNotFoundExceptionSchema,
  InvalidSubnetExceptionSchema,
  AllocationIdNotFoundExceptionSchema,
  AvailabilityZoneNotSupportedExceptionSchema,
  SetSubnetsOutputSchema,
} from '../components'

export const actionSetSubnetsHandler = new Hono()
  .get(
    '/#Action=SetSubnets',
    describeRoute({
      operationId: 'GET_SetSubnets',
      description:
        '<p>Enables the Availability Zones for the specified public subnets for the specified Application Load Balancer or Network Load Balancer. The specified subnets replace the previously enabled subnets.</p> <p>When you specify subnets for a Network Load Balancer, you must include all subnets that were enabled previously, with their existing configurations, plus any additional subnets.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SetSubnetsOutputSchema) } },
        },
        '480': {
          description: 'LoadBalancerNotFoundException',
          content: { 'text/xml': { schema: resolver(LoadBalancerNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidConfigurationRequestException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationRequestExceptionSchema) } },
        },
        '482': {
          description: 'SubnetNotFoundException',
          content: { 'text/xml': { schema: resolver(SubnetNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InvalidSubnetException',
          content: { 'text/xml': { schema: resolver(InvalidSubnetExceptionSchema) } },
        },
        '484': {
          description: 'AllocationIdNotFoundException',
          content: { 'text/xml': { schema: resolver(AllocationIdNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'AvailabilityZoneNotSupportedException',
          content: {
            'text/xml': { schema: resolver(AvailabilityZoneNotSupportedExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        LoadBalancerArn: 'string',
        'Subnets?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubnetIdSchema).array(),
        ),
        'SubnetMappings?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubnetMappingSchema).array(),
        ),
        'IpAddressType?': "'ipv4' | 'dualstack'",
        Action: "'SetSubnets'",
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
    '/#Action=SetSubnets',
    describeRoute({
      operationId: 'POST_SetSubnets',
      description:
        '<p>Enables the Availability Zones for the specified public subnets for the specified Application Load Balancer or Network Load Balancer. The specified subnets replace the previously enabled subnets.</p> <p>When you specify subnets for a Network Load Balancer, you must include all subnets that were enabled previously, with their existing configurations, plus any additional subnets.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SetSubnetsOutputSchema) } },
        },
        '480': {
          description: 'LoadBalancerNotFoundException',
          content: { 'text/xml': { schema: resolver(LoadBalancerNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidConfigurationRequestException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationRequestExceptionSchema) } },
        },
        '482': {
          description: 'SubnetNotFoundException',
          content: { 'text/xml': { schema: resolver(SubnetNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InvalidSubnetException',
          content: { 'text/xml': { schema: resolver(InvalidSubnetExceptionSchema) } },
        },
        '484': {
          description: 'AllocationIdNotFoundException',
          content: { 'text/xml': { schema: resolver(AllocationIdNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'AvailabilityZoneNotSupportedException',
          content: {
            'text/xml': { schema: resolver(AvailabilityZoneNotSupportedExceptionSchema) },
          },
        },
      },
    }),
    validator('query', type({ Action: "'SetSubnets'", Version: "'2015-12-01'" })),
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
