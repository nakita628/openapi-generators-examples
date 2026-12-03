import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { HealthCheckTargetSchema } from '../components'

export const actionConfigureHealthCheckHandler = new Hono()
  .get(
    '/#Action=ConfigureHealthCheck',
    tbValidator(
      'query',
      Type.Object({
        LoadBalancerName: Type.String(),
        HealthCheck: Type.Object(
          {
            Target: Type.Intersect([
              HealthCheckTargetSchema,
              Type.Any({
                description:
                  '<p>The instance being checked. The protocol is either TCP, HTTP, HTTPS, or SSL. The range of valid ports is one (1) through 65535.</p> <p>TCP is the default, specified as a TCP: port pair, for example "TCP:5000". In this case, a health check simply attempts to open a TCP connection to the instance on the specified port. Failure to connect within the configured timeout is considered unhealthy.</p> <p>SSL is also specified as SSL: port pair, for example, SSL:5000.</p> <p>For HTTP/HTTPS, you must include a ping path in the string. HTTP is specified as a HTTP:port;/;PathToPing; grouping, for example "HTTP:80/weather/us/wa/seattle". In this case, a HTTP GET request is issued to the instance on the given port and path. Any answer other than "200 OK" within the timeout period is considered unhealthy.</p> <p>The total length of the HTTP ping target must be 1024 16-bit Unicode characters or less.</p>',
              }),
            ]),
            Interval: Type.Intersect([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 5,
                    () => 'must be >= 5',
                  ),
                  (value) => Number(value) <= 300,
                  () => 'must be <= 300',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Any({
                description:
                  'The approximate interval, in seconds, between health checks of an individual instance.',
              }),
            ]),
            Timeout: Type.Intersect([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 2,
                    () => 'must be >= 2',
                  ),
                  (value) => Number(value) <= 60,
                  () => 'must be <= 60',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Any({
                description:
                  '<p>The amount of time, in seconds, during which no response means a failed health check.</p> <p>This value must be less than the <code>Interval</code> value.</p>',
              }),
            ]),
            UnhealthyThreshold: Type.Intersect([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 2,
                    () => 'must be >= 2',
                  ),
                  (value) => Number(value) <= 10,
                  () => 'must be <= 10',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Any({
                description:
                  'The number of consecutive health check failures required before moving the instance to the <code>Unhealthy</code> state.',
              }),
            ]),
            HealthyThreshold: Type.Intersect([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 2,
                    () => 'must be >= 2',
                  ),
                  (value) => Number(value) <= 10,
                  () => 'must be <= 10',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Any({
                description:
                  'The number of consecutive health checks successes required before moving the instance to the <code>Healthy</code> state.',
              }),
            ]),
          },
          { description: 'Information about a health check.' },
        ),
        Action: Type.Literal('ConfigureHealthCheck'),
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
    '/#Action=ConfigureHealthCheck',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('ConfigureHealthCheck'),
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
