import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(SetSubnetsOutputSchema)) } },
        },
        '480': {
          description: 'LoadBalancerNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(LoadBalancerNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidConfigurationRequestException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidConfigurationRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'SubnetNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SubnetNotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'InvalidSubnetException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetExceptionSchema)) },
          },
        },
        '484': {
          description: 'AllocationIdNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(AllocationIdNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AvailabilityZoneNotSupportedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(AvailabilityZoneNotSupportedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          LoadBalancerArn: Type.String(),
          Subnets: Type.Optional(Type.Array(SubnetIdSchema)),
          SubnetMappings: Type.Optional(Type.Array(SubnetMappingSchema)),
          IpAddressType: Type.Optional(
            Type.Union([Type.Literal('ipv4'), Type.Literal('dualstack')]),
          ),
          Action: Type.Literal('SetSubnets'),
          Version: Type.Literal('2015-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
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
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(SetSubnetsOutputSchema)) } },
        },
        '480': {
          description: 'LoadBalancerNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(LoadBalancerNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidConfigurationRequestException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidConfigurationRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'SubnetNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SubnetNotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'InvalidSubnetException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetExceptionSchema)) },
          },
        },
        '484': {
          description: 'AllocationIdNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(AllocationIdNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AvailabilityZoneNotSupportedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(AvailabilityZoneNotSupportedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ Action: Type.Literal('SetSubnets'), Version: Type.Literal('2015-12-01') }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
