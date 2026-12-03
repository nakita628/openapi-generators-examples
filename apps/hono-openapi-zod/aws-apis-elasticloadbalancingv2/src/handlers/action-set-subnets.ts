import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        LoadBalancerArn: z.string(),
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
        IpAddressType: z.enum(['ipv4', 'dualstack']).exactOptional(),
        Action: z.literal('SetSubnets'),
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
      z.object({ Action: z.literal('SetSubnets'), Version: z.literal('2015-12-01') }),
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
