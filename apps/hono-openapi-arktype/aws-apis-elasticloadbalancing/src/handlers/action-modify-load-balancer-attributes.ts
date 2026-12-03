import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessPointNotFoundExceptionSchema,
  InvalidConfigurationRequestExceptionSchema,
  LoadBalancerAttributeNotFoundExceptionSchema,
  ModifyLoadBalancerAttributesOutputSchema,
  S3BucketNameSchema,
  AccessLogPrefixSchema,
  AdditionalAttributeSchema,
} from '../components'

export const actionModifyLoadBalancerAttributesHandler = new Hono()
  .get(
    '/#Action=ModifyLoadBalancerAttributes',
    describeRoute({
      operationId: 'GET_ModifyLoadBalancerAttributes',
      description:
        '<p>Modifies the attributes of the specified load balancer.</p> <p>You can modify the load balancer attributes, such as <code>AccessLogs</code>, <code>ConnectionDraining</code>, and <code>CrossZoneLoadBalancing</code> by either enabling or disabling them. Or, you can modify the load balancer attribute <code>ConnectionSettings</code> by specifying an idle connection timeout value for your load balancer.</p> <p>For more information, see the following in the <i>Classic Load Balancers Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-crosszone-lb.html">Cross-Zone Load Balancing</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-conn-drain.html">Connection Draining</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/access-log-collection.html">Access Logs</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-idle-timeout.html">Idle Connection Timeout</a> </p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyLoadBalancerAttributesOutputSchema) } },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: { 'text/xml': { schema: resolver(AccessPointNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'LoadBalancerAttributeNotFoundException',
          content: {
            'text/xml': { schema: resolver(LoadBalancerAttributeNotFoundExceptionSchema) },
          },
        },
        '482': {
          description: 'InvalidConfigurationRequestException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        LoadBalancerName: 'string',
        LoadBalancerAttributes: type({
          'CrossZoneLoadBalancing?': type(
            type({
              Enabled: type(
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
              ).and(
                type('unknown').describe(
                  'Specifies whether cross-zone load balancing is enabled for the load balancer.',
                ),
              ),
            }).describe('Information about the <code>CrossZoneLoadBalancing</code> attribute.'),
          ).and(
            type('unknown').describe(
              '<p>If enabled, the load balancer routes the request traffic evenly across all instances regardless of the Availability Zones.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-crosszone-lb.html">Configure Cross-Zone Load Balancing</a> in the <i>Classic Load Balancers Guide</i>.</p>',
            ),
          ),
          'AccessLog?': type(
            type({
              Enabled: type(
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
              ).and(
                type('unknown').describe(
                  'Specifies whether access logs are enabled for the load balancer.',
                ),
              ),
              'S3BucketName?': type(S3BucketNameSchema).and(
                type('unknown').describe(
                  'The name of the Amazon S3 bucket where the access logs are stored.',
                ),
              ),
              'EmitInterval?': type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).and(
                type('unknown').describe(
                  '<p>The interval for publishing the access logs. You can specify an interval of either 5 minutes or 60 minutes.</p> <p>Default: 60 minutes</p>',
                ),
              ),
              'S3BucketPrefix?': type(AccessLogPrefixSchema).and(
                type('unknown').describe(
                  'The logical hierarchy you created for your Amazon S3 bucket, for example <code>my-bucket-prefix/prod</code>. If the prefix is not provided, the log is placed at the root level of the bucket.',
                ),
              ),
            }).describe('Information about the <code>AccessLog</code> attribute.'),
          ).and(
            type('unknown').describe(
              '<p>If enabled, the load balancer captures detailed information of all requests and delivers the information to the Amazon S3 bucket that you specify.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-access-logs.html">Enable Access Logs</a> in the <i>Classic Load Balancers Guide</i>.</p>',
            ),
          ),
          'ConnectionDraining?': type(
            type({
              Enabled: type(
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
              ).and(
                type('unknown').describe(
                  'Specifies whether connection draining is enabled for the load balancer.',
                ),
              ),
              'Timeout?': type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).and(
                type('unknown').describe(
                  'The maximum time, in seconds, to keep the existing connections open before deregistering the instances.',
                ),
              ),
            }).describe('Information about the <code>ConnectionDraining</code> attribute.'),
          ).and(
            type('unknown').describe(
              '<p>If enabled, the load balancer allows existing requests to complete before the load balancer shifts traffic away from a deregistered or unhealthy instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-conn-drain.html">Configure Connection Draining</a> in the <i>Classic Load Balancers Guide</i>.</p>',
            ),
          ),
          'ConnectionSettings?': type(
            type({
              IdleTimeout: type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 1 & number.integer <= 3600'),
              ).and(
                type('unknown').describe(
                  'The time, in seconds, that the connection is allowed to be idle (no data has been sent over the connection) before it is closed by the load balancer.',
                ),
              ),
            }).describe('Information about the <code>ConnectionSettings</code> attribute.'),
          ).and(
            type('unknown').describe(
              '<p>If enabled, the load balancer allows the connections to remain idle (no data is sent over the connection) for the specified duration.</p> <p>By default, Elastic Load Balancing maintains a 60-second idle connection timeout for both front-end and back-end connections of your load balancer. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-idle-timeout.html">Configure Idle Connection Timeout</a> in the <i>Classic Load Balancers Guide</i>.</p>',
            ),
          ),
          'AdditionalAttributes?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(AdditionalAttributeSchema).array()).and(type('unknown[] <= 10')),
            ),
          ).and(type('unknown').describe('Any additional attributes.')),
        }).describe('The attributes for a load balancer.'),
        Action: "'ModifyLoadBalancerAttributes'",
        Version: "'2012-06-01'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyLoadBalancerAttributes',
    describeRoute({
      operationId: 'POST_ModifyLoadBalancerAttributes',
      description:
        '<p>Modifies the attributes of the specified load balancer.</p> <p>You can modify the load balancer attributes, such as <code>AccessLogs</code>, <code>ConnectionDraining</code>, and <code>CrossZoneLoadBalancing</code> by either enabling or disabling them. Or, you can modify the load balancer attribute <code>ConnectionSettings</code> by specifying an idle connection timeout value for your load balancer.</p> <p>For more information, see the following in the <i>Classic Load Balancers Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-crosszone-lb.html">Cross-Zone Load Balancing</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-conn-drain.html">Connection Draining</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/access-log-collection.html">Access Logs</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-idle-timeout.html">Idle Connection Timeout</a> </p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyLoadBalancerAttributesOutputSchema) } },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: { 'text/xml': { schema: resolver(AccessPointNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'LoadBalancerAttributeNotFoundException',
          content: {
            'text/xml': { schema: resolver(LoadBalancerAttributeNotFoundExceptionSchema) },
          },
        },
        '482': {
          description: 'InvalidConfigurationRequestException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationRequestExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ModifyLoadBalancerAttributes'", Version: "'2012-06-01'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
