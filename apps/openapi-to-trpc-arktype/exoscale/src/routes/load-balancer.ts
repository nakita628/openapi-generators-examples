import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  InstancePoolSchema,
  LabelsSchema,
  LoadBalancerSchema,
  LoadBalancerServiceHealthcheckSchema,
  LoadBalancerServiceSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const loadBalancerRouter = t.router({
  getLoadBalancerIdServiceServiceId: t.procedure
    .input(type({ id: 'string.uuid', 'service-id': 'string.uuid' }))
    .output(LoadBalancerServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLoadBalancerIdServiceServiceId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'service-id': 'string.uuid',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer Service name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer Service description'),
        'protocol?': type("'tcp' | 'udp'").describe('Network traffic protocol'),
        'strategy?': type("'round-robin' | 'maglev-hash' | 'source-hash'").describe(
          'Load balancing strategy',
        ),
        'port?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe("Port exposed on the Load Balancer's public IP"),
        'target-port?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe(
            'Port on which the network traffic will be forwarded to on the receiving instance',
          ),
        'healthcheck?': LoadBalancerServiceHealthcheckSchema.describe('Healthcheck configuration'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLoadBalancerIdServiceServiceId: t.procedure
    .input(type({ id: 'string.uuid', 'service-id': 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLoadBalancer: t.procedure
    .output(type({ 'load-balancers?': type(LoadBalancerSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLoadBalancer: t.procedure
    .input(
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer description'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer name'),
        'labels?': LabelsSchema.describe('Load balancer labels'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLoadBalancerIdField: t.procedure
    .input(type({ id: 'string.uuid', field: "'description' | 'labels'" }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLoadBalancerIdServiceServiceIdField: t.procedure
    .input(type({ id: 'string.uuid', 'service-id': 'string.uuid', field: "'description'" }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLoadBalancerIdService: t.procedure
    .input(
      type({
        id: 'string.uuid',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer Service name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer Service description'),
        'instance-pool': InstancePoolSchema.describe('Instance Pool to forward traffic to'),
        protocol: type("'tcp' | 'udp'").describe('Network traffic protocol'),
        strategy: type("'round-robin' | 'maglev-hash' | 'source-hash'").describe(
          'Load balancing strategy',
        ),
        port: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe("Port exposed on the Load Balancer's public IP"),
        'target-port': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe(
            'Port on which the network traffic will be forwarded to on the receiving instance',
          ),
        healthcheck: LoadBalancerServiceHealthcheckSchema.describe('Healthcheck configuration'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLoadBalancerId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(LoadBalancerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLoadBalancerId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer description'),
        'labels?': LabelsSchema,
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLoadBalancerId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
