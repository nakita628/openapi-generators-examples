import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SecurityGroupResourceSchema, InstanceSchema } from '../components'

export const securityGroupHandler = new Hono()
  .delete(
    '/security-group/:id/rules/:rule-id',
    sValidator('param', z.object({ id: z.uuid(), 'rule-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/security-group',
    sValidator('query', z.object({ visibility: z.enum(['private', 'public']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/security-group',
    sValidator(
      'json',
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'Security Group name' }),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Security Group description' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/security-group/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/security-group/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/security-group/:id:attach',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({ instance: InstanceSchema.meta({ description: 'Compute instance' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/security-group/:id/rules',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        'flow-direction': z
          .enum(['ingress', 'egress'])
          .meta({ description: 'Network flow direction to match' }),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Security Group rule description' })
          .exactOptional(),
        network: z.string().meta({ description: 'CIDR-formatted network allowed' }).exactOptional(),
        'security-group': SecurityGroupResourceSchema.meta({
          description: 'Security Group allowed',
        }).exactOptional(),
        protocol: z
          .enum(['tcp', 'esp', 'icmp', 'udp', 'gre', 'ah', 'ipip', 'icmpv6'])
          .meta({ description: 'Network protocol' }),
        icmp: z
          .object({
            code: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(-1n).max(254n))
              .nullable()
              .exactOptional(),
            type: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(-1n).max(254n))
              .nullable()
              .exactOptional(),
          })
          .meta({ description: 'ICMP details (default: -1 (ANY))' })
          .exactOptional(),
        'start-port': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({ description: 'Start port of the range' })
          .exactOptional(),
        'end-port': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({ description: 'End port of the range' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/security-group/:id:remove-source',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({ cidr: z.string().meta({ description: 'CIDR-formatted network to remove' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/security-group/:id:detach',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({ instance: InstanceSchema.meta({ description: 'Compute instance' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/security-group/:id:add-source',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({ cidr: z.string().meta({ description: 'CIDR-formatted network to add' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
