import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AdditionalAttributesSchema,
  S3BucketNameSchema,
  AccessLogPrefixSchema,
} from '../components'

export const actionModifyLoadBalancerAttributesHandler = new Hono()
  .get(
    '/#Action=ModifyLoadBalancerAttributes',
    tbValidator(
      'query',
      Type.Object({
        LoadBalancerName: Type.String(),
        LoadBalancerAttributes: Type.Object(
          {
            CrossZoneLoadBalancing: Type.Optional(
              Type.Intersect([
                Type.Object(
                  {
                    Enabled: Type.Intersect([
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                      Type.Any({
                        description:
                          'Specifies whether cross-zone load balancing is enabled for the load balancer.',
                      }),
                    ]),
                  },
                  {
                    description:
                      'Information about the <code>CrossZoneLoadBalancing</code> attribute.',
                  },
                ),
                Type.Any({
                  description:
                    '<p>If enabled, the load balancer routes the request traffic evenly across all instances regardless of the Availability Zones.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-crosszone-lb.html">Configure Cross-Zone Load Balancing</a> in the <i>Classic Load Balancers Guide</i>.</p>',
                }),
              ]),
            ),
            AccessLog: Type.Optional(
              Type.Intersect([
                Type.Object(
                  {
                    Enabled: Type.Intersect([
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                      Type.Any({
                        description:
                          'Specifies whether access logs are enabled for the load balancer.',
                      }),
                    ]),
                    S3BucketName: Type.Optional(
                      Type.Intersect([
                        S3BucketNameSchema,
                        Type.Any({
                          description:
                            'The name of the Amazon S3 bucket where the access logs are stored.',
                        }),
                      ]),
                    ),
                    EmitInterval: Type.Optional(
                      Type.Intersect([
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
                            '<p>The interval for publishing the access logs. You can specify an interval of either 5 minutes or 60 minutes.</p> <p>Default: 60 minutes</p>',
                        }),
                      ]),
                    ),
                    S3BucketPrefix: Type.Optional(
                      Type.Intersect([
                        AccessLogPrefixSchema,
                        Type.Any({
                          description:
                            'The logical hierarchy you created for your Amazon S3 bucket, for example <code>my-bucket-prefix/prod</code>. If the prefix is not provided, the log is placed at the root level of the bucket.',
                        }),
                      ]),
                    ),
                  },
                  { description: 'Information about the <code>AccessLog</code> attribute.' },
                ),
                Type.Any({
                  description:
                    '<p>If enabled, the load balancer captures detailed information of all requests and delivers the information to the Amazon S3 bucket that you specify.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-access-logs.html">Enable Access Logs</a> in the <i>Classic Load Balancers Guide</i>.</p>',
                }),
              ]),
            ),
            ConnectionDraining: Type.Optional(
              Type.Intersect([
                Type.Object(
                  {
                    Enabled: Type.Intersect([
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                      Type.Any({
                        description:
                          'Specifies whether connection draining is enabled for the load balancer.',
                      }),
                    ]),
                    Timeout: Type.Optional(
                      Type.Intersect([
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
                            'The maximum time, in seconds, to keep the existing connections open before deregistering the instances.',
                        }),
                      ]),
                    ),
                  },
                  {
                    description: 'Information about the <code>ConnectionDraining</code> attribute.',
                  },
                ),
                Type.Any({
                  description:
                    '<p>If enabled, the load balancer allows existing requests to complete before the load balancer shifts traffic away from a deregistered or unhealthy instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-conn-drain.html">Configure Connection Draining</a> in the <i>Classic Load Balancers Guide</i>.</p>',
                }),
              ]),
            ),
            ConnectionSettings: Type.Optional(
              Type.Intersect([
                Type.Object(
                  {
                    IdleTimeout: Type.Intersect([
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
                          (value) => Number(value) <= 3600,
                          () => 'must be <= 3600',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Any({
                        description:
                          'The time, in seconds, that the connection is allowed to be idle (no data has been sent over the connection) before it is closed by the load balancer.',
                      }),
                    ]),
                  },
                  {
                    description: 'Information about the <code>ConnectionSettings</code> attribute.',
                  },
                ),
                Type.Any({
                  description:
                    '<p>If enabled, the load balancer allows the connections to remain idle (no data is sent over the connection) for the specified duration.</p> <p>By default, Elastic Load Balancing maintains a 60-second idle connection timeout for both front-end and back-end connections of your load balancer. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-idle-timeout.html">Configure Idle Connection Timeout</a> in the <i>Classic Load Balancers Guide</i>.</p>',
                }),
              ]),
            ),
            AdditionalAttributes: Type.Optional(
              Type.Intersect([
                AdditionalAttributesSchema,
                Type.Any({ description: 'Any additional attributes.' }),
              ]),
            ),
          },
          { description: 'The attributes for a load balancer.' },
        ),
        Action: Type.Literal('ModifyLoadBalancerAttributes'),
        Version: Type.Literal('2012-06-01'),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyLoadBalancerAttributes',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('ModifyLoadBalancerAttributes'),
        Version: Type.Literal('2012-06-01'),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
