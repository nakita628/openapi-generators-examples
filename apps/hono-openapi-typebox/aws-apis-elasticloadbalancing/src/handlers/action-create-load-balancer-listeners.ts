import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccessPointNotFoundExceptionSchema,
  InvalidConfigurationRequestExceptionSchema,
  CertificateNotFoundExceptionSchema,
  UnsupportedProtocolExceptionSchema,
  CreateLoadBalancerListenerOutputSchema,
  DuplicateListenerExceptionSchema,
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

export const actionCreateLoadBalancerListenersHandler = new Hono()
  .get(
    '/#Action=CreateLoadBalancerListeners',
    describeRoute({
      operationId: 'GET_CreateLoadBalancerListeners',
      description:
        '<p>Creates one or more listeners for the specified load balancer. If a listener with the specified port does not already exist, it is created; otherwise, the properties of the new listener must match the properties of the existing listener.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateLoadBalancerListenerOutputSchema)),
            },
          },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(AccessPointNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DuplicateListenerException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DuplicateListenerExceptionSchema)) },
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
          description: 'UnsupportedProtocolException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UnsupportedProtocolExceptionSchema)),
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
          Action: Type.Literal('CreateLoadBalancerListeners'),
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
    '/#Action=CreateLoadBalancerListeners',
    describeRoute({
      operationId: 'POST_CreateLoadBalancerListeners',
      description:
        '<p>Creates one or more listeners for the specified load balancer. If a listener with the specified port does not already exist, it is created; otherwise, the properties of the new listener must match the properties of the existing listener.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateLoadBalancerListenerOutputSchema)),
            },
          },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(AccessPointNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DuplicateListenerException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DuplicateListenerExceptionSchema)) },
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
          description: 'UnsupportedProtocolException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UnsupportedProtocolExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateLoadBalancerListeners'),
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
