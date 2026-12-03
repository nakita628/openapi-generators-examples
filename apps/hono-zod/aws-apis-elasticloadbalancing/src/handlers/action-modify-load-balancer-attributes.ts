import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { S3BucketNameSchema, AccessLogPrefixSchema, AdditionalAttributeSchema } from '../components'

export const actionModifyLoadBalancerAttributesHandler = new Hono()
  .get(
    '/#Action=ModifyLoadBalancerAttributes',
    sValidator(
      'query',
      z.object({
        LoadBalancerName: z.string(),
        LoadBalancerAttributes: z
          .object({
            CrossZoneLoadBalancing: z
              .intersection(
                z
                  .object({
                    Enabled: z.intersection(
                      z.stringbool(),
                      z
                        .any()
                        .meta({
                          description:
                            'Specifies whether cross-zone load balancing is enabled for the load balancer.',
                        }),
                    ),
                  })
                  .meta({
                    description:
                      'Information about the <code>CrossZoneLoadBalancing</code> attribute.',
                  }),
                z
                  .any()
                  .meta({
                    description:
                      '<p>If enabled, the load balancer routes the request traffic evenly across all instances regardless of the Availability Zones.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-crosszone-lb.html">Configure Cross-Zone Load Balancing</a> in the <i>Classic Load Balancers Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            AccessLog: z
              .intersection(
                z
                  .object({
                    Enabled: z.intersection(
                      z.stringbool(),
                      z
                        .any()
                        .meta({
                          description:
                            'Specifies whether access logs are enabled for the load balancer.',
                        }),
                    ),
                    S3BucketName: z
                      .intersection(
                        S3BucketNameSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'The name of the Amazon S3 bucket where the access logs are stored.',
                          }),
                      )
                      .exactOptional(),
                    EmitInterval: z
                      .intersection(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        z
                          .any()
                          .meta({
                            description:
                              '<p>The interval for publishing the access logs. You can specify an interval of either 5 minutes or 60 minutes.</p> <p>Default: 60 minutes</p>',
                          }),
                      )
                      .exactOptional(),
                    S3BucketPrefix: z
                      .intersection(
                        AccessLogPrefixSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'The logical hierarchy you created for your Amazon S3 bucket, for example <code>my-bucket-prefix/prod</code>. If the prefix is not provided, the log is placed at the root level of the bucket.',
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: 'Information about the <code>AccessLog</code> attribute.' }),
                z
                  .any()
                  .meta({
                    description:
                      '<p>If enabled, the load balancer captures detailed information of all requests and delivers the information to the Amazon S3 bucket that you specify.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-access-logs.html">Enable Access Logs</a> in the <i>Classic Load Balancers Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            ConnectionDraining: z
              .intersection(
                z
                  .object({
                    Enabled: z.intersection(
                      z.stringbool(),
                      z
                        .any()
                        .meta({
                          description:
                            'Specifies whether connection draining is enabled for the load balancer.',
                        }),
                    ),
                    Timeout: z
                      .intersection(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        z
                          .any()
                          .meta({
                            description:
                              'The maximum time, in seconds, to keep the existing connections open before deregistering the instances.',
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Information about the <code>ConnectionDraining</code> attribute.',
                  }),
                z
                  .any()
                  .meta({
                    description:
                      '<p>If enabled, the load balancer allows existing requests to complete before the load balancer shifts traffic away from a deregistered or unhealthy instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-conn-drain.html">Configure Connection Draining</a> in the <i>Classic Load Balancers Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            ConnectionSettings: z
              .intersection(
                z
                  .object({
                    IdleTimeout: z.intersection(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(1).max(3600),
                      ),
                      z
                        .any()
                        .meta({
                          description:
                            'The time, in seconds, that the connection is allowed to be idle (no data has been sent over the connection) before it is closed by the load balancer.',
                        }),
                    ),
                  })
                  .meta({
                    description: 'Information about the <code>ConnectionSettings</code> attribute.',
                  }),
                z
                  .any()
                  .meta({
                    description:
                      '<p>If enabled, the load balancer allows the connections to remain idle (no data is sent over the connection) for the specified duration.</p> <p>By default, Elastic Load Balancing maintains a 60-second idle connection timeout for both front-end and back-end connections of your load balancer. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-idle-timeout.html">Configure Idle Connection Timeout</a> in the <i>Classic Load Balancers Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            AdditionalAttributes: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(AdditionalAttributeSchema).max(10),
                ),
                z.any().meta({ description: 'Any additional attributes.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The attributes for a load balancer.' }),
        Action: z.literal('ModifyLoadBalancerAttributes'),
        Version: z.literal('2012-06-01'),
      }),
    ),
    sValidator(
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
    '/#Action=ModifyLoadBalancerAttributes',
    sValidator(
      'query',
      z.object({
        Action: z.literal('ModifyLoadBalancerAttributes'),
        Version: z.literal('2012-06-01'),
      }),
    ),
    sValidator(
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
