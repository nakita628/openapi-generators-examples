import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LabelsSchema, PrivateNetworkOptionsSchema, InstanceSchema } from '../components'

export const privateNetworkHandler = new Hono()
  .put(
    '/private-network/:id:attach',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        ip: z
          .ipv4()
          .meta({ description: 'Static IP address lease for the corresponding network interface' })
          .exactOptional(),
        instance: z
          .object({ id: z.uuid().meta({ description: 'Instance ID' }).exactOptional() })
          .meta({ description: 'Compute instance' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/private-network/:id:update-ip',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        ip: z
          .ipv4()
          .meta({ description: 'Static IP address lease for the corresponding network interface' })
          .exactOptional(),
        instance: z.object({ id: z.uuid().meta({ description: 'Instance ID' }) }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/private-network', (c) => { throw new Error('Not implemented') })
  .post(
    '/private-network',
    sValidator(
      'json',
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'Private Network name' }),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Private Network description' })
          .exactOptional(),
        netmask: z.ipv4().meta({ description: 'Private Network netmask' }).exactOptional(),
        'start-ip': z
          .ipv4()
          .meta({ description: 'Private Network start IP address' })
          .exactOptional(),
        'end-ip': z.ipv4().meta({ description: 'Private Network end IP address' }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
        options: PrivateNetworkOptionsSchema.meta({ description: 'DHCP options' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/private-network/:id:detach',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({ instance: InstanceSchema.meta({ description: 'Compute instance' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/private-network/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/private-network/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Private Network name' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Private Network description' })
          .exactOptional(),
        netmask: z.ipv4().meta({ description: 'Private Network netmask' }).exactOptional(),
        'start-ip': z
          .ipv4()
          .meta({ description: 'Private Network start IP address' })
          .exactOptional(),
        'end-ip': z.ipv4().meta({ description: 'Private Network end IP address' }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
        options: PrivateNetworkOptionsSchema.meta({ description: 'DHCP options' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/private-network/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/private-network/:id/:field',
    sValidator('param', z.object({ id: z.uuid(), field: z.literal('labels') })),
    (c) => { throw new Error('Not implemented') },
  )
