import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CreateAccessPointOutputSchema)),
            },
          },
        },
        '480': {
          description: 'DuplicateAccessPointNameException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DuplicateAccessPointNameExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TooManyAccessPointsException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TooManyAccessPointsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'CertificateNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CertificateNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidConfigurationRequestException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidConfigurationRequestExceptionSchema),
              ),
            },
          },
        },
        '484': {
          description: 'SubnetNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SubnetNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidSubnetException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSubnetExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidSecurityGroupException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSecurityGroupExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidSchemeException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSchemeExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'TooManyTagsException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TooManyTagsExceptionSchema)) },
          },
        },
        '489': {
          description: 'DuplicateTagKeysException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DuplicateTagKeysExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'UnsupportedProtocolException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedProtocolExceptionSchema)),
            },
          },
        },
        '491': {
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
          LoadBalancerName: Schema.String,
          Listeners: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  Protocol: (() => {
                    const M0 = ProtocolSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'The load balancer transport protocol to use for routing: HTTP, HTTPS, TCP, or SSL.',
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                  LoadBalancerPort: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt())
                    .check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              'The port on which the load balancer is listening. On EC2-VPC, you can specify any port from the range 1-65535. On EC2-Classic, you can specify any port from the following list: 25, 80, 443, 465, 587, 1024-65535.',
                          }),
                        )(input),
                      ),
                    ),
                  InstanceProtocol: Schema.optionalKey(
                    (() => {
                      const M0 = ProtocolSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          "<p>The protocol to use for routing traffic to instances: HTTP, HTTPS, TCP, or SSL.</p> <p>If the front-end protocol is TCP or SSL, the back-end protocol must be TCP or SSL. If the front-end protocol is HTTP or HTTPS, the back-end protocol must be HTTP or HTTPS.</p> <p>If there is another listener with the same <code>InstancePort</code> whose <code>InstanceProtocol</code> is secure, (HTTPS or SSL), the listener's <code>InstanceProtocol</code> must also be secure.</p> <p>If there is another listener with the same <code>InstancePort</code> whose <code>InstanceProtocol</code> is HTTP or TCP, the listener's <code>InstanceProtocol</code> must be HTTP or TCP.</p>",
                      })
                      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                        Schema.is(M0)(input) && Schema.is(M1)(input)
                      return Schema.Unknown.pipe(
                        Schema.decodeTo(Schema.declare(isAll), {
                          decode: SchemaGetter.transformEffect((input) =>
                            Effect.all([
                              Schema.decodeUnknownEffect(M0)(input),
                              Schema.decodeUnknownEffect(M1)(input),
                            ]).pipe(
                              Effect.mapError((error) => error.issue),
                              Effect.flatMap((values) => {
                                const merged = values.every(
                                  (value) =>
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
                                )
                                  ? Object.assign({}, ...values)
                                  : values[0]
                                return isAll(merged)
                                  ? Effect.succeed(merged)
                                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                              }),
                            ),
                          ),
                          encode: SchemaGetter.passthrough({ strict: false }),
                        }),
                      )
                    })(),
                  ),
                  InstancePort: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(65535),
                    )
                    .check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description: 'The port on which the instance is listening.',
                          }),
                        )(input),
                      ),
                    ),
                  SSLCertificateId: Schema.optionalKey(
                    (() => {
                      const M0 = SSLCertificateIdSchema
                      const M1 = Schema.Unknown.annotate({
                        description: 'The Amazon Resource Name (ARN) of the server certificate.',
                      })
                      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                        Schema.is(M0)(input) && Schema.is(M1)(input)
                      return Schema.Unknown.pipe(
                        Schema.decodeTo(Schema.declare(isAll), {
                          decode: SchemaGetter.transformEffect((input) =>
                            Effect.all([
                              Schema.decodeUnknownEffect(M0)(input),
                              Schema.decodeUnknownEffect(M1)(input),
                            ]).pipe(
                              Effect.mapError((error) => error.issue),
                              Effect.flatMap((values) => {
                                const merged = values.every(
                                  (value) =>
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
                                )
                                  ? Object.assign({}, ...values)
                                  : values[0]
                                return isAll(merged)
                                  ? Effect.succeed(merged)
                                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                              }),
                            ),
                          ),
                          encode: SchemaGetter.passthrough({ strict: false }),
                        }),
                      )
                    })(),
                  ),
                }).annotate({
                  description:
                    '<p>Information about a listener.</p> <p>For information about the protocols and the ports supported by Elastic Load Balancing, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
                }),
              ),
            ),
          ),
          AvailabilityZones: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AvailabilityZoneSchema)),
            ),
          ),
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
          Scheme: Schema.optionalKey(Schema.String),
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
          Action: Schema.Literal('CreateLoadBalancer'),
          Version: Schema.Literal('2012-06-01'),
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
        '<p>Creates a Classic Load Balancer.</p> <p>You can add listeners, security groups, subnets, and tags when you create your load balancer, or you can add them later using <a>CreateLoadBalancerListeners</a>, <a>ApplySecurityGroupsToLoadBalancer</a>, <a>AttachLoadBalancerToSubnets</a>, and <a>AddTags</a>.</p> <p>To describe your current load balancers, see <a>DescribeLoadBalancers</a>. When you are finished with a load balancer, you can delete it using <a>DeleteLoadBalancer</a>.</p> <p>You can create up to 20 load balancers per region per account. You can request an increase for the number of load balancers for your account. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-limits.html">Limits for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CreateAccessPointOutputSchema)),
            },
          },
        },
        '480': {
          description: 'DuplicateAccessPointNameException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DuplicateAccessPointNameExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TooManyAccessPointsException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TooManyAccessPointsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'CertificateNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CertificateNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidConfigurationRequestException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidConfigurationRequestExceptionSchema),
              ),
            },
          },
        },
        '484': {
          description: 'SubnetNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SubnetNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidSubnetException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSubnetExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidSecurityGroupException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSecurityGroupExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidSchemeException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSchemeExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'TooManyTagsException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TooManyTagsExceptionSchema)) },
          },
        },
        '489': {
          description: 'DuplicateTagKeysException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DuplicateTagKeysExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'UnsupportedProtocolException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedProtocolExceptionSchema)),
            },
          },
        },
        '491': {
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
          Version: Schema.Literal('2012-06-01'),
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
