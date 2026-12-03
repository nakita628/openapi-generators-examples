import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { InstanceRefSchema, LabelsSchema } from '../components'

export const vpcHandler = new Hono()
  .put(
    '/vpc/:vpc-id/subnet/:subnet-id/attach',
    sValidator('param', type({ 'vpc-id': 'string.uuid', 'subnet-id': 'string.uuid' })),
    sValidator(
      'json',
      type({
        instance: InstanceRefSchema.describe('Compute instance'),
        'ipv4?': type('string.ip.v4').describe('Instance IPv4'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/vpc/:vpc-id/route', sValidator('param', type({ 'vpc-id': 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/vpc', (c) => { throw new Error('Not implemented') })
  .post(
    '/vpc',
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('VPC name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('VPC description'),
        'labels?': LabelsSchema.describe('Resource labels'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vpc/:vpc-id/subnet/:subnet-id/route',
    sValidator('param', type({ 'vpc-id': 'string.uuid', 'subnet-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vpc/:vpc-id/subnet/:subnet-id/route',
    sValidator('param', type({ 'vpc-id': 'string.uuid', 'subnet-id': 'string.uuid' })),
    sValidator(
      'json',
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Route description'),
        destination: type('string').describe('Route destination CIDR'),
        target: type('string').describe('Route target'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/vpc/:vpc-id/subnet', sValidator('param', type({ 'vpc-id': 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/vpc/:vpc-id/subnet',
    sValidator('param', type({ 'vpc-id': 'string.uuid' })),
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Subnet name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Subnet description'),
        'labels?': LabelsSchema.describe('Resource labels'),
        addressfamily: type("'inet4'").describe('Subnet address family'),
        'address-space': type("'private'").describe('Subnet address space'),
        'ipv4-block?': type('string').describe('Subnet ipv4 CIDR'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vpc/:vpc-id/subnet/:subnet-id/route/:id',
    sValidator(
      'param',
      type({ 'vpc-id': 'string.uuid', 'subnet-id': 'string.uuid', id: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vpc/:vpc-id/subnet/:id',
    sValidator('param', type({ 'vpc-id': 'string.uuid', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vpc/:vpc-id/subnet/:id',
    sValidator('param', type({ 'vpc-id': 'string.uuid', id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        )
          .or('null')
          .describe('Subnet name'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        )
          .or('null')
          .describe('Subnet description'),
        'labels?': type(LabelsSchema).or('null').describe('Resource labels'),
        'ipv4-block?': type('string | null').describe('Subnet CIDR'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vpc/:vpc-id/subnet/:id',
    sValidator('param', type({ 'vpc-id': 'string.uuid', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vpc/:vpc-id/subnet/:subnet-id/detach',
    sValidator('param', type({ 'vpc-id': 'string.uuid', 'subnet-id': 'string.uuid' })),
    sValidator('json', type({ instance: InstanceRefSchema.describe('Compute instance') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/vpc/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/vpc/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        )
          .or('null')
          .describe('VPC name'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        )
          .or('null')
          .describe('VPC description'),
        'labels?': type(LabelsSchema).or('null').describe('Resource labels'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/vpc/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
