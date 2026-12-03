import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SecurityGroupResourceSchema, InstanceSchema } from '../components'

export const securityGroupHandler = new Hono()
  .delete(
    '/security-group/:id/rules/:rule-id',
    sValidator('param', type({ id: 'string.uuid', 'rule-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/security-group',
    sValidator('query', type({ 'visibility?': "'private' | 'public'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/security-group',
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Security Group name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Security Group description'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/security-group/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/security-group/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/security-group/:id:attach',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', type({ instance: InstanceSchema.describe('Compute instance') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/security-group/:id/rules',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'flow-direction': type("'ingress' | 'egress'").describe('Network flow direction to match'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Security Group rule description'),
        'network?': type('string').describe('CIDR-formatted network allowed'),
        'security-group?': SecurityGroupResourceSchema.describe('Security Group allowed'),
        protocol: type(
          "'tcp' | 'esp' | 'icmp' | 'udp' | 'gre' | 'ah' | 'ipip' | 'icmpv6'",
        ).describe('Network protocol'),
        'icmp?': type({
          'code?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1'))
              .narrow((data, ctx) => data <= 254n || ctx.mustBe('at most 254')),
          ).or('null'),
          'type?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1'))
              .narrow((data, ctx) => data <= 254n || ctx.mustBe('at most 254')),
          ).or('null'),
        }).describe('ICMP details (default: -1 (ANY))'),
        'start-port?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe('Start port of the range'),
        'end-port?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe('End port of the range'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/security-group/:id:remove-source',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', type({ cidr: type('string').describe('CIDR-formatted network to remove') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/security-group/:id:detach',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', type({ instance: InstanceSchema.describe('Compute instance') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/security-group/:id:add-source',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', type({ cidr: type('string').describe('CIDR-formatted network to add') })),
    (c) => { throw new Error('Not implemented') },
  )
