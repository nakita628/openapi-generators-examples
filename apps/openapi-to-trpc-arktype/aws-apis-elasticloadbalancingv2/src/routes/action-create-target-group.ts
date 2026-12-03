import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GrpcCodeSchema, HttpCodeSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTargetGroupRouter = t.router({
  getActionCreateTargetGroup: t.procedure
    .input(
      type({
        Name: 'string',
        'Protocol?': "'HTTP' | 'HTTPS' | 'TCP' | 'TLS' | 'UDP' | 'TCP_UDP' | 'GENEVE'",
        'ProtocolVersion?': 'string',
        'Port?': 'number.integer >= 1 & number.integer <= 65535',
        'VpcId?': 'string',
        'HealthCheckProtocol?': "'HTTP' | 'HTTPS' | 'TCP' | 'TLS' | 'UDP' | 'TCP_UDP' | 'GENEVE'",
        'HealthCheckPort?': 'string',
        'HealthCheckEnabled?': 'boolean',
        'HealthCheckPath?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'HealthCheckIntervalSeconds?': 'number.integer >= 5 & number.integer <= 300',
        'HealthCheckTimeoutSeconds?': 'number.integer >= 2 & number.integer <= 120',
        'HealthyThresholdCount?': 'number.integer >= 2 & number.integer <= 10',
        'UnhealthyThresholdCount?': 'number.integer >= 2 & number.integer <= 10',
        'Matcher?': type({
          'HttpCode?': type(HttpCodeSchema).and(
            type('unknown').describe(
              '<p>For Application Load Balancers, you can specify values between 200 and 499, with the default value being 200. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Network Load Balancers, you can specify values between 200 and 599, with the default value being 200-399. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Gateway Load Balancers, this must be "200–399".</p> <p>Note that when using shorthand syntax, some values such as commas need to be escaped.</p>',
            ),
          ),
          'GrpcCode?': type(GrpcCodeSchema).and(
            type('unknown').describe(
              'You can specify values between 0 and 99. You can specify multiple values (for example, "0,1") or a range of values (for example, "0-5"). The default value is 12.',
            ),
          ),
        }).describe(
          'The codes to use when checking for a successful response from a target. If the protocol version is gRPC, these are gRPC codes. Otherwise, these are HTTP codes. ',
        ),
        'TargetType?': "'instance' | 'ip' | 'lambda' | 'alb'",
        'Tags?': type(type(TagSchema).array()).and(type('unknown[] >= 1')),
        'IpAddressType?': "'ipv4' | 'ipv6'",
        Action: "'CreateTargetGroup'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTargetGroup: t.procedure
    .input(type({ Action: "'CreateTargetGroup'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
