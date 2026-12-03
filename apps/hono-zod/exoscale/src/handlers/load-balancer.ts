import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  LoadBalancerServiceHealthcheckSchema,
  LabelsSchema,
  InstancePoolSchema,
} from '../components'

export const loadBalancerHandler = new Hono()
  .get(
    '/load-balancer/:id/service/:service-id',
    sValidator('param', z.object({ id: z.uuid(), 'service-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/load-balancer/:id/service/:service-id',
    sValidator('param', z.object({ id: z.uuid(), 'service-id': z.uuid() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .max(255)
          .meta({ description: 'Load Balancer Service name' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Load Balancer Service description' })
          .exactOptional(),
        protocol: z
          .enum(['tcp', 'udp'])
          .meta({ description: 'Network traffic protocol' })
          .exactOptional(),
        strategy: z
          .enum(['round-robin', 'maglev-hash', 'source-hash'])
          .meta({ description: 'Load balancing strategy' })
          .exactOptional(),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({ description: "Port exposed on the Load Balancer's public IP" })
          .exactOptional(),
        'target-port': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({
            description:
              'Port on which the network traffic will be forwarded to on the receiving instance',
          })
          .exactOptional(),
        healthcheck: LoadBalancerServiceHealthcheckSchema.meta({
          description: 'Healthcheck configuration',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/load-balancer/:id/service/:service-id',
    sValidator('param', z.object({ id: z.uuid(), 'service-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/load-balancer', (c) => { throw new Error('Not implemented') })
  .post(
    '/load-balancer',
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .max(255)
          .meta({ description: 'Load Balancer description' })
          .exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'Load Balancer name' }),
        labels: LabelsSchema.meta({ description: 'Load balancer labels' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/load-balancer/:id/:field',
    sValidator('param', z.object({ id: z.uuid(), field: z.enum(['description', 'labels']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/load-balancer/:id/service/:service-id/:field',
    sValidator(
      'param',
      z.object({ id: z.uuid(), 'service-id': z.uuid(), field: z.literal('description') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/load-balancer/:id/service',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'Load Balancer Service name' }),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Load Balancer Service description' })
          .exactOptional(),
        'instance-pool': InstancePoolSchema.meta({
          description: 'Instance Pool to forward traffic to',
        }),
        protocol: z.enum(['tcp', 'udp']).meta({ description: 'Network traffic protocol' }),
        strategy: z
          .enum(['round-robin', 'maglev-hash', 'source-hash'])
          .meta({ description: 'Load balancing strategy' }),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({ description: "Port exposed on the Load Balancer's public IP" }),
        'target-port': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({
            description:
              'Port on which the network traffic will be forwarded to on the receiving instance',
          }),
        healthcheck: LoadBalancerServiceHealthcheckSchema.meta({
          description: 'Healthcheck configuration',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/load-balancer/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/load-balancer/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Load Balancer name' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Load Balancer description' })
          .exactOptional(),
        labels: LabelsSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/load-balancer/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
