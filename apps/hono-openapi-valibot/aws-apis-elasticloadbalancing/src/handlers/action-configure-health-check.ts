import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessPointNotFoundExceptionSchema,
  ConfigureHealthCheckOutputSchema,
  HealthCheckTargetSchema,
} from '../components'

export const actionConfigureHealthCheckHandler = new Hono()
  .get(
    '/#Action=ConfigureHealthCheck',
    describeRoute({
      operationId: 'GET_ConfigureHealthCheck',
      description:
        '<p>Specifies the health check settings to use when evaluating the health state of your EC2 instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-healthchecks.html">Configure Health Checks for Your Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ConfigureHealthCheckOutputSchema) } },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: { 'text/xml': { schema: resolver(AccessPointNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        LoadBalancerName: v.string(),
        HealthCheck: v.pipe(
          v.object({
            Target: v.intersect([
              HealthCheckTargetSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The instance being checked. The protocol is either TCP, HTTP, HTTPS, or SSL. The range of valid ports is one (1) through 65535.</p> <p>TCP is the default, specified as a TCP: port pair, for example "TCP:5000". In this case, a health check simply attempts to open a TCP connection to the instance on the specified port. Failure to connect within the configured timeout is considered unhealthy.</p> <p>SSL is also specified as SSL: port pair, for example, SSL:5000.</p> <p>For HTTP/HTTPS, you must include a ping path in the string. HTTP is specified as a HTTP:port;/;PathToPing; grouping, for example "HTTP:80/weather/us/wa/seattle". In this case, a HTTP GET request is issued to the instance on the given port and path. Any answer other than "200 OK" within the timeout period is considered unhealthy.</p> <p>The total length of the HTTP ping target must be 1024 16-bit Unicode characters or less.</p>',
                ),
              ),
            ]),
            Interval: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 5, maximum: 300 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(5),
                v.maxValue(300),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The approximate interval, in seconds, between health checks of an individual instance.',
                ),
              ),
            ]),
            Timeout: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 2, maximum: 60 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(2),
                v.maxValue(60),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>The amount of time, in seconds, during which no response means a failed health check.</p> <p>This value must be less than the <code>Interval</code> value.</p>',
                ),
              ),
            ]),
            UnhealthyThreshold: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 2, maximum: 10 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(2),
                v.maxValue(10),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The number of consecutive health check failures required before moving the instance to the <code>Unhealthy</code> state.',
                ),
              ),
            ]),
            HealthyThreshold: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 2, maximum: 10 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(2),
                v.maxValue(10),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The number of consecutive health checks successes required before moving the instance to the <code>Healthy</code> state.',
                ),
              ),
            ]),
          }),
          v.description('Information about a health check.'),
        ),
        Action: v.literal('ConfigureHealthCheck'),
        Version: v.literal('2012-06-01'),
      }),
    ),
    validator(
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
    '/#Action=ConfigureHealthCheck',
    describeRoute({
      operationId: 'POST_ConfigureHealthCheck',
      description:
        '<p>Specifies the health check settings to use when evaluating the health state of your EC2 instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-healthchecks.html">Configure Health Checks for Your Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ConfigureHealthCheckOutputSchema) } },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: { 'text/xml': { schema: resolver(AccessPointNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('ConfigureHealthCheck'), Version: v.literal('2012-06-01') }),
    ),
    validator(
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
