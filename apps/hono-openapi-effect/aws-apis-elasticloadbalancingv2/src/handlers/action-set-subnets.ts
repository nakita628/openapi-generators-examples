import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SetSubnetsOutputSchema)) },
          },
        },
        '480': {
          description: 'LoadBalancerNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(LoadBalancerNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidConfigurationRequestException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidConfigurationRequestExceptionSchema),
              ),
            },
          },
        },
        '482': {
          description: 'SubnetNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SubnetNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidSubnetException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSubnetExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'AllocationIdNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AllocationIdNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AvailabilityZoneNotSupportedException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(AvailabilityZoneNotSupportedExceptionSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerArn: Schema.String,
          Subnets: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(SubnetIdSchema)),
            ),
          ),
          SubnetMappings: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(SubnetMappingSchema)),
            ),
          ),
          IpAddressType: Schema.optionalKey(Schema.Literals(['ipv4', 'dualstack'])),
          Action: Schema.Literal('SetSubnets'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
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
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SetSubnetsOutputSchema)) },
          },
        },
        '480': {
          description: 'LoadBalancerNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(LoadBalancerNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidConfigurationRequestException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidConfigurationRequestExceptionSchema),
              ),
            },
          },
        },
        '482': {
          description: 'SubnetNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SubnetNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidSubnetException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSubnetExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'AllocationIdNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AllocationIdNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AvailabilityZoneNotSupportedException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(AvailabilityZoneNotSupportedExceptionSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SetSubnets'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
