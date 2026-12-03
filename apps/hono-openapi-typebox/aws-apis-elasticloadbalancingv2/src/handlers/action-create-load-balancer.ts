import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateLoadBalancerOutputSchema)) },
          },
        },
        '480': {
          description: 'DuplicateLoadBalancerNameException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DuplicateLoadBalancerNameExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TooManyLoadBalancersException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TooManyLoadBalancersExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidConfigurationRequestException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidConfigurationRequestExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'SubnetNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SubnetNotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidSubnetException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetExceptionSchema)) },
          },
        },
        '485': {
          description: 'InvalidSecurityGroupException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidSecurityGroupExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidSchemeException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSchemeExceptionSchema)) },
          },
        },
        '487': {
          description: 'TooManyTagsException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TooManyTagsExceptionSchema)) },
          },
        },
        '488': {
          description: 'DuplicateTagKeysException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DuplicateTagKeysExceptionSchema)) },
          },
        },
        '489': {
          description: 'ResourceInUseException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ResourceInUseExceptionSchema)) },
          },
        },
        '490': {
          description: 'AllocationIdNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(AllocationIdNotFoundExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'AvailabilityZoneNotSupportedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(AvailabilityZoneNotSupportedExceptionSchema)),
            },
          },
        },
        '492': {
          description: 'OperationNotPermittedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String(),
          Subnets: Type.Optional(Type.Array(SubnetIdSchema)),
          SubnetMappings: Type.Optional(Type.Array(SubnetMappingSchema)),
          SecurityGroups: Type.Optional(Type.Array(SecurityGroupIdSchema)),
          Scheme: Type.Optional(
            Type.Union([Type.Literal('internet-facing'), Type.Literal('internal')]),
          ),
          Tags: Type.Optional(Type.Array(TagSchema, { minItems: 1 })),
          Type: Type.Optional(
            Type.Union([
              Type.Literal('application'),
              Type.Literal('network'),
              Type.Literal('gateway'),
            ]),
          ),
          IpAddressType: Type.Optional(
            Type.Union([Type.Literal('ipv4'), Type.Literal('dualstack')]),
          ),
          CustomerOwnedIpv4Pool: Type.Optional(
            Type.String({ pattern: '^(ipv4pool-coip-)[a-zA-Z0-9]+$', maxLength: 256 }),
          ),
          Action: Type.Literal('CreateLoadBalancer'),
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
    '/#Action=CreateLoadBalancer',
    describeRoute({
      operationId: 'POST_CreateLoadBalancer',
      description:
        '<p>Creates an Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html">Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html">Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-load-balancers.html">Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple load balancers with the same settings, each call succeeds.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateLoadBalancerOutputSchema)) },
          },
        },
        '480': {
          description: 'DuplicateLoadBalancerNameException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DuplicateLoadBalancerNameExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TooManyLoadBalancersException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TooManyLoadBalancersExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidConfigurationRequestException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidConfigurationRequestExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'SubnetNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SubnetNotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidSubnetException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetExceptionSchema)) },
          },
        },
        '485': {
          description: 'InvalidSecurityGroupException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidSecurityGroupExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidSchemeException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSchemeExceptionSchema)) },
          },
        },
        '487': {
          description: 'TooManyTagsException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TooManyTagsExceptionSchema)) },
          },
        },
        '488': {
          description: 'DuplicateTagKeysException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DuplicateTagKeysExceptionSchema)) },
          },
        },
        '489': {
          description: 'ResourceInUseException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ResourceInUseExceptionSchema)) },
          },
        },
        '490': {
          description: 'AllocationIdNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(AllocationIdNotFoundExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'AvailabilityZoneNotSupportedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(AvailabilityZoneNotSupportedExceptionSchema)),
            },
          },
        },
        '492': {
          description: 'OperationNotPermittedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateLoadBalancer'),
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
