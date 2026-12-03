import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagSchema,
  TooManyTagsExceptionSchema,
  DuplicateTagKeysExceptionSchema,
  SecurityGroupIdSchema,
  InvalidConfigurationRequestExceptionSchema,
  InvalidSecurityGroupExceptionSchema,
  SubnetIdSchema,
  SubnetNotFoundExceptionSchema,
  InvalidSubnetExceptionSchema,
  CreateAccessPointOutputSchema,
  AvailabilityZoneSchema,
  DuplicateAccessPointNameExceptionSchema,
  TooManyAccessPointsExceptionSchema,
  CertificateNotFoundExceptionSchema,
  InvalidSchemeExceptionSchema,
  UnsupportedProtocolExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ProtocolSchema,
  SSLCertificateIdSchema,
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
        '<p>Creates a Classic Load Balancer.</p> <p>You can add listeners, security groups, subnets, and tags when you create your load balancer, or you can add them later using <a>CreateLoadBalancerListeners</a>, <a>ApplySecurityGroupsToLoadBalancer</a>, <a>AttachLoadBalancerToSubnets</a>, and <a>AddTags</a>.</p> <p>To describe your current load balancers, see <a>DescribeLoadBalancers</a>. When you are finished with a load balancer, you can delete it using <a>DeleteLoadBalancer</a>.</p> <p>You can create up to 20 load balancers per region per account. You can request an increase for the number of load balancers for your account. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-limits.html">Limits for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateAccessPointOutputSchema)) },
          },
        },
        '480': {
          description: 'DuplicateAccessPointNameException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DuplicateAccessPointNameExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TooManyAccessPointsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TooManyAccessPointsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'CertificateNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CertificateNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidConfigurationRequestException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidConfigurationRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'SubnetNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SubnetNotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'InvalidSubnetException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetExceptionSchema)) },
          },
        },
        '486': {
          description: 'InvalidSecurityGroupException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidSecurityGroupExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidSchemeException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSchemeExceptionSchema)) },
          },
        },
        '488': {
          description: 'TooManyTagsException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TooManyTagsExceptionSchema)) },
          },
        },
        '489': {
          description: 'DuplicateTagKeysException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DuplicateTagKeysExceptionSchema)) },
          },
        },
        '490': {
          description: 'UnsupportedProtocolException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UnsupportedProtocolExceptionSchema)),
            },
          },
        },
        '491': {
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
          LoadBalancerName: Type.String(),
          Listeners: Type.Array(
            Type.Object(
              {
                Protocol: Type.Intersect([
                  ProtocolSchema,
                  Type.Any({
                    description:
                      'The load balancer transport protocol to use for routing: HTTP, HTTPS, TCP, or SSL.',
                  }),
                ]),
                LoadBalancerPort: Type.Intersect([
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  Type.Any({
                    description:
                      'The port on which the load balancer is listening. On EC2-VPC, you can specify any port from the range 1-65535. On EC2-Classic, you can specify any port from the following list: 25, 80, 443, 465, 587, 1024-65535.',
                  }),
                ]),
                InstanceProtocol: Type.Optional(
                  Type.Intersect([
                    ProtocolSchema,
                    Type.Any({
                      description:
                        "<p>The protocol to use for routing traffic to instances: HTTP, HTTPS, TCP, or SSL.</p> <p>If the front-end protocol is TCP or SSL, the back-end protocol must be TCP or SSL. If the front-end protocol is HTTP or HTTPS, the back-end protocol must be HTTP or HTTPS.</p> <p>If there is another listener with the same <code>InstancePort</code> whose <code>InstanceProtocol</code> is secure, (HTTPS or SSL), the listener's <code>InstanceProtocol</code> must also be secure.</p> <p>If there is another listener with the same <code>InstancePort</code> whose <code>InstanceProtocol</code> is HTTP or TCP, the listener's <code>InstanceProtocol</code> must be HTTP or TCP.</p>",
                    }),
                  ]),
                ),
                InstancePort: Type.Intersect([
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                      (value) => Number(value) <= 65535,
                      () => 'must be <= 65535',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  Type.Any({ description: 'The port on which the instance is listening.' }),
                ]),
                SSLCertificateId: Type.Optional(
                  Type.Intersect([
                    SSLCertificateIdSchema,
                    Type.Any({
                      description: 'The Amazon Resource Name (ARN) of the server certificate.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  '<p>Information about a listener.</p> <p>For information about the protocols and the ports supported by Elastic Load Balancing, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
              },
            ),
          ),
          AvailabilityZones: Type.Optional(Type.Array(AvailabilityZoneSchema)),
          Subnets: Type.Optional(Type.Array(SubnetIdSchema)),
          SecurityGroups: Type.Optional(Type.Array(SecurityGroupIdSchema)),
          Scheme: Type.Optional(Type.String()),
          Tags: Type.Optional(Type.Array(TagSchema, { minItems: 1 })),
          Action: Type.Literal('CreateLoadBalancer'),
          Version: Type.Literal('2012-06-01'),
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
        '<p>Creates a Classic Load Balancer.</p> <p>You can add listeners, security groups, subnets, and tags when you create your load balancer, or you can add them later using <a>CreateLoadBalancerListeners</a>, <a>ApplySecurityGroupsToLoadBalancer</a>, <a>AttachLoadBalancerToSubnets</a>, and <a>AddTags</a>.</p> <p>To describe your current load balancers, see <a>DescribeLoadBalancers</a>. When you are finished with a load balancer, you can delete it using <a>DeleteLoadBalancer</a>.</p> <p>You can create up to 20 load balancers per region per account. You can request an increase for the number of load balancers for your account. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-limits.html">Limits for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateAccessPointOutputSchema)) },
          },
        },
        '480': {
          description: 'DuplicateAccessPointNameException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DuplicateAccessPointNameExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TooManyAccessPointsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TooManyAccessPointsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'CertificateNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CertificateNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidConfigurationRequestException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidConfigurationRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'SubnetNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SubnetNotFoundExceptionSchema)) },
          },
        },
        '485': {
          description: 'InvalidSubnetException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetExceptionSchema)) },
          },
        },
        '486': {
          description: 'InvalidSecurityGroupException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidSecurityGroupExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidSchemeException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSchemeExceptionSchema)) },
          },
        },
        '488': {
          description: 'TooManyTagsException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TooManyTagsExceptionSchema)) },
          },
        },
        '489': {
          description: 'DuplicateTagKeysException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DuplicateTagKeysExceptionSchema)) },
          },
        },
        '490': {
          description: 'UnsupportedProtocolException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UnsupportedProtocolExceptionSchema)),
            },
          },
        },
        '491': {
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
          Version: Type.Literal('2012-06-01'),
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
