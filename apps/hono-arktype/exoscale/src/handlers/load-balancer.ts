import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  LoadBalancerServiceHealthcheckSchema,
  LabelsSchema,
  InstancePoolSchema,
} from '../components'

export const loadBalancerHandler = new Hono()
  .get(
    '/load-balancer/:id/service/:service-id',
    sValidator('param', type({ id: 'string.uuid', 'service-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/load-balancer/:id/service/:service-id',
    sValidator('param', type({ id: 'string.uuid', 'service-id': 'string.uuid' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/load-balancer/:id/service/:service-id',
    sValidator('param', type({ id: 'string.uuid', 'service-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/load-balancer', (c) => { throw new Error('Not implemented') })
  .post(
    '/load-balancer',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/load-balancer/:id/:field',
    sValidator('param', type({ id: 'string.uuid', field: "'description' | 'labels'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/load-balancer/:id/service/:service-id/:field',
    sValidator(
      'param',
      type({ id: 'string.uuid', 'service-id': 'string.uuid', field: "'description'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/load-balancer/:id/service',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/load-balancer/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/load-balancer/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer description'),
        'labels?': LabelsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/load-balancer/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
