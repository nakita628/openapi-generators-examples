import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { S3BucketNameSchema, AccessLogPrefixSchema, AdditionalAttributeSchema } from '../components'

export const actionModifyLoadBalancerAttributesHandler = new Hono()
  .get(
    '/#Action=ModifyLoadBalancerAttributes',
    sValidator(
      'query',
      v.object({
        LoadBalancerName: v.string(),
        LoadBalancerAttributes: v.pipe(
          v.partial(
            v.object({
              CrossZoneLoadBalancing: v.intersect([
                v.pipe(
                  v.object({
                    Enabled: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          'Specifies whether cross-zone load balancing is enabled for the load balancer.',
                        ),
                      ),
                    ]),
                  }),
                  v.description(
                    'Information about the <code>CrossZoneLoadBalancing</code> attribute.',
                  ),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>If enabled, the load balancer routes the request traffic evenly across all instances regardless of the Availability Zones.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-crosszone-lb.html">Configure Cross-Zone Load Balancing</a> in the <i>Classic Load Balancers Guide</i>.</p>',
                  ),
                ),
              ]),
              AccessLog: v.intersect([
                v.pipe(
                  v.object({
                    Enabled: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          'Specifies whether access logs are enabled for the load balancer.',
                        ),
                      ),
                    ]),
                    S3BucketName: v.optional(
                      v.intersect([
                        S3BucketNameSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The name of the Amazon S3 bucket where the access logs are stored.',
                          ),
                        ),
                      ]),
                    ),
                    EmitInterval: v.optional(
                      v.intersect([
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            '<p>The interval for publishing the access logs. You can specify an interval of either 5 minutes or 60 minutes.</p> <p>Default: 60 minutes</p>',
                          ),
                        ),
                      ]),
                    ),
                    S3BucketPrefix: v.optional(
                      v.intersect([
                        AccessLogPrefixSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The logical hierarchy you created for your Amazon S3 bucket, for example <code>my-bucket-prefix/prod</code>. If the prefix is not provided, the log is placed at the root level of the bucket.',
                          ),
                        ),
                      ]),
                    ),
                  }),
                  v.description('Information about the <code>AccessLog</code> attribute.'),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>If enabled, the load balancer captures detailed information of all requests and delivers the information to the Amazon S3 bucket that you specify.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-access-logs.html">Enable Access Logs</a> in the <i>Classic Load Balancers Guide</i>.</p>',
                  ),
                ),
              ]),
              ConnectionDraining: v.intersect([
                v.pipe(
                  v.object({
                    Enabled: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          'Specifies whether connection draining is enabled for the load balancer.',
                        ),
                      ),
                    ]),
                    Timeout: v.optional(
                      v.intersect([
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            'The maximum time, in seconds, to keep the existing connections open before deregistering the instances.',
                          ),
                        ),
                      ]),
                    ),
                  }),
                  v.description('Information about the <code>ConnectionDraining</code> attribute.'),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>If enabled, the load balancer allows existing requests to complete before the load balancer shifts traffic away from a deregistered or unhealthy instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-conn-drain.html">Configure Connection Draining</a> in the <i>Classic Load Balancers Guide</i>.</p>',
                  ),
                ),
              ]),
              ConnectionSettings: v.intersect([
                v.pipe(
                  v.object({
                    IdleTimeout: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1, maximum: 3600 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                        v.maxValue(3600),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          'The time, in seconds, that the connection is allowed to be idle (no data has been sent over the connection) before it is closed by the load balancer.',
                        ),
                      ),
                    ]),
                  }),
                  v.description('Information about the <code>ConnectionSettings</code> attribute.'),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>If enabled, the load balancer allows the connections to remain idle (no data is sent over the connection) for the specified duration.</p> <p>By default, Elastic Load Balancing maintains a 60-second idle connection timeout for both front-end and back-end connections of your load balancer. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-idle-timeout.html">Configure Idle Connection Timeout</a> in the <i>Classic Load Balancers Guide</i>.</p>',
                  ),
                ),
              ]),
              AdditionalAttributes: v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(AdditionalAttributeSchema),
                  v.maxLength(10),
                ),
                v.pipe(v.any(), v.description('Any additional attributes.')),
              ]),
            }),
          ),
          v.description('The attributes for a load balancer.'),
        ),
        Action: v.literal('ModifyLoadBalancerAttributes'),
        Version: v.literal('2012-06-01'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyLoadBalancerAttributes',
    sValidator(
      'query',
      v.object({
        Action: v.literal('ModifyLoadBalancerAttributes'),
        Version: v.literal('2012-06-01'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
