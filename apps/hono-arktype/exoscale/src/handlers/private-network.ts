import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LabelsSchema, PrivateNetworkOptionsSchema, InstanceSchema } from '../components'

export const privateNetworkHandler = new Hono()
  .put(
    '/private-network/:id:attach',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'ip?': type('string.ip.v4').describe(
          'Static IP address lease for the corresponding network interface',
        ),
        instance: type({ 'id?': type('string.uuid').describe('Instance ID') }).describe(
          'Compute instance',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/private-network/:id:update-ip',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'ip?': type('string.ip.v4').describe(
          'Static IP address lease for the corresponding network interface',
        ),
        'instance?': type({ id: type('string.uuid').describe('Instance ID') }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/private-network', (c) => { throw new Error('Not implemented') })
  .post(
    '/private-network',
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Private Network name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Private Network description'),
        'netmask?': type('string.ip.v4').describe('Private Network netmask'),
        'start-ip?': type('string.ip.v4').describe('Private Network start IP address'),
        'end-ip?': type('string.ip.v4').describe('Private Network end IP address'),
        'labels?': LabelsSchema.describe('Resource labels'),
        'options?': PrivateNetworkOptionsSchema.describe('DHCP options'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/private-network/:id:detach',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', type({ instance: InstanceSchema.describe('Compute instance') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/private-network/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/private-network/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Private Network name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Private Network description'),
        'netmask?': type('string.ip.v4').describe('Private Network netmask'),
        'start-ip?': type('string.ip.v4').describe('Private Network start IP address'),
        'end-ip?': type('string.ip.v4').describe('Private Network end IP address'),
        'labels?': LabelsSchema.describe('Resource labels'),
        'options?': PrivateNetworkOptionsSchema.describe('DHCP options'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/private-network/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/private-network/:id/:field',
    sValidator('param', type({ id: 'string.uuid', field: "'labels'" })),
    (c) => { throw new Error('Not implemented') },
  )
