import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        LoadBalancerArn: v.string(),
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
        IpAddressType: v.optional(v.picklist(['ipv4', 'dualstack'])),
        Action: v.literal('SetSubnets'),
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
    validator(
      'query',
      v.object({ Action: v.literal('SetSubnets'), Version: v.literal('2015-12-01') }),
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
