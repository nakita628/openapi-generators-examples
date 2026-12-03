import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { InstanceRefSchema, ElasticIpHealthcheckSchema, LabelsSchema } from '../components'

export const elasticIpHandler = new Hono()
  .get('/elastic-ip', (c) => { throw new Error('Not implemented') })
  .post(
    '/elastic-ip',
    sValidator(
      'json',
      z.object({
        addressfamily: z
          .enum(['inet4', 'inet6'])
          .meta({ description: 'Elastic IP address family (default: :inet4)' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Elastic IP description' })
          .exactOptional(),
        healthcheck: ElasticIpHealthcheckSchema.meta({
          description: 'Elastic IP healthcheck',
        }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/elastic-ip/:id/:field',
    sValidator('param', z.object({ id: z.uuid(), field: z.literal('description') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/elastic-ip/:id:detach',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({ instance: InstanceRefSchema.meta({ description: 'Compute instance' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/elastic-ip/:id:attach',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({ instance: InstanceRefSchema.meta({ description: 'Compute instance' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/elastic-ip/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/elastic-ip/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .max(255)
          .meta({ description: 'Elastic IP description' })
          .exactOptional(),
        healthcheck: ElasticIpHealthcheckSchema.meta({
          description: 'Elastic IP healthcheck',
        }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/elastic-ip/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
