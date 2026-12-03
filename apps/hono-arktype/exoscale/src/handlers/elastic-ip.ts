import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { InstanceRefSchema, ElasticIpHealthcheckSchema, LabelsSchema } from '../components'

export const elasticIpHandler = new Hono()
  .get('/elastic-ip', (c) => { throw new Error('Not implemented') })
  .post(
    '/elastic-ip',
    sValidator(
      'json',
      type({
        'addressfamily?': type("'inet4' | 'inet6'").describe(
          'Elastic IP address family (default: :inet4)',
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Elastic IP description'),
        'healthcheck?': ElasticIpHealthcheckSchema.describe('Elastic IP healthcheck'),
        'labels?': LabelsSchema.describe('Resource labels'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/elastic-ip/:id/:field',
    sValidator('param', type({ id: 'string.uuid', field: "'description'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/elastic-ip/:id:detach',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', type({ instance: InstanceRefSchema.describe('Compute instance') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/elastic-ip/:id:attach',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', type({ instance: InstanceRefSchema.describe('Compute instance') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/elastic-ip/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/elastic-ip/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Elastic IP description'),
        'healthcheck?': ElasticIpHealthcheckSchema.describe('Elastic IP healthcheck'),
        'labels?': LabelsSchema.describe('Resource labels'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/elastic-ip/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
