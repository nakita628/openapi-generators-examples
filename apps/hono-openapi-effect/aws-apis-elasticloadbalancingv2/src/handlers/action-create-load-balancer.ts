import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CreateLoadBalancerOutputSchema)),
            },
          },
        },
        '480': {
          description: 'DuplicateLoadBalancerNameException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DuplicateLoadBalancerNameExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TooManyLoadBalancersException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TooManyLoadBalancersExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidConfigurationRequestException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidConfigurationRequestExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'SubnetNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SubnetNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidSubnetException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSubnetExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidSecurityGroupException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSecurityGroupExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidSchemeException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSchemeExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'TooManyTagsException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TooManyTagsExceptionSchema)) },
          },
        },
        '488': {
          description: 'DuplicateTagKeysException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DuplicateTagKeysExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'ResourceInUseException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceInUseExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'AllocationIdNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AllocationIdNotFoundExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'AvailabilityZoneNotSupportedException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(AvailabilityZoneNotSupportedExceptionSchema),
              ),
            },
          },
        },
        '492': {
          description: 'OperationNotPermittedException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String,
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
          SecurityGroups: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(SecurityGroupIdSchema)),
            ),
          ),
          Scheme: Schema.optionalKey(Schema.Literals(['internet-facing', 'internal'])),
          Tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TagSchema).check(Schema.isMinLength(1))),
            ),
          ),
          Type: Schema.optionalKey(Schema.Literals(['application', 'network', 'gateway'])),
          IpAddressType: Schema.optionalKey(Schema.Literals(['ipv4', 'dualstack'])),
          CustomerOwnedIpv4Pool: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(ipv4pool-coip-)[a-zA-Z0-9]+$/),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          Action: Schema.Literal('CreateLoadBalancer'),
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
    '/#Action=CreateLoadBalancer',
    describeRoute({
      operationId: 'POST_CreateLoadBalancer',
      description:
        '<p>Creates an Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html">Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html">Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-load-balancers.html">Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple load balancers with the same settings, each call succeeds.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CreateLoadBalancerOutputSchema)),
            },
          },
        },
        '480': {
          description: 'DuplicateLoadBalancerNameException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DuplicateLoadBalancerNameExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TooManyLoadBalancersException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TooManyLoadBalancersExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidConfigurationRequestException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidConfigurationRequestExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'SubnetNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SubnetNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidSubnetException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSubnetExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidSecurityGroupException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSecurityGroupExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidSchemeException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSchemeExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'TooManyTagsException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TooManyTagsExceptionSchema)) },
          },
        },
        '488': {
          description: 'DuplicateTagKeysException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DuplicateTagKeysExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'ResourceInUseException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceInUseExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'AllocationIdNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AllocationIdNotFoundExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'AvailabilityZoneNotSupportedException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(AvailabilityZoneNotSupportedExceptionSchema),
              ),
            },
          },
        },
        '492': {
          description: 'OperationNotPermittedException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateLoadBalancer'),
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
