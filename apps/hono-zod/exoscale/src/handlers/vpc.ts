import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { InstanceRefSchema, LabelsSchema } from '../components'

export const vpcHandler = new Hono()
  .put(
    '/vpc/:vpc-id/subnet/:subnet-id/attach',
    sValidator('param', z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid() })),
    sValidator(
      'json',
      z.object({
        instance: InstanceRefSchema.meta({ description: 'Compute instance' }),
        ipv4: z.ipv4().meta({ description: 'Instance IPv4' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/vpc/:vpc-id/route', sValidator('param', z.object({ 'vpc-id': z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/vpc', (c) => { throw new Error('Not implemented') })
  .post(
    '/vpc',
    sValidator(
      'json',
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'VPC name' }),
        description: z.string().max(4096).meta({ description: 'VPC description' }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vpc/:vpc-id/subnet/:subnet-id/route',
    sValidator('param', z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vpc/:vpc-id/subnet/:subnet-id/route',
    sValidator('param', z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid() })),
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .max(4096)
          .meta({ description: 'Route description' })
          .exactOptional(),
        destination: z.string().meta({ description: 'Route destination CIDR' }),
        target: z.string().meta({ description: 'Route target' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/vpc/:vpc-id/subnet', sValidator('param', z.object({ 'vpc-id': z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/vpc/:vpc-id/subnet',
    sValidator('param', z.object({ 'vpc-id': z.uuid() })),
    sValidator(
      'json',
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'Subnet name' }),
        description: z
          .string()
          .max(4096)
          .meta({ description: 'Subnet description' })
          .exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
        addressfamily: z.literal('inet4').meta({ description: 'Subnet address family' }),
        'address-space': z.literal('private').meta({ description: 'Subnet address space' }),
        'ipv4-block': z.string().meta({ description: 'Subnet ipv4 CIDR' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vpc/:vpc-id/subnet/:subnet-id/route/:id',
    sValidator('param', z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vpc/:vpc-id/subnet/:id',
    sValidator('param', z.object({ 'vpc-id': z.uuid(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vpc/:vpc-id/subnet/:id',
    sValidator('param', z.object({ 'vpc-id': z.uuid(), id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .min(1)
          .max(255)
          .nullable()
          .meta({ description: 'Subnet name' })
          .exactOptional(),
        description: z
          .string()
          .max(4096)
          .nullable()
          .meta({ description: 'Subnet description' })
          .exactOptional(),
        labels: LabelsSchema.nullable().meta({ description: 'Resource labels' }).exactOptional(),
        'ipv4-block': z.string().nullable().meta({ description: 'Subnet CIDR' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vpc/:vpc-id/subnet/:id',
    sValidator('param', z.object({ 'vpc-id': z.uuid(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vpc/:vpc-id/subnet/:subnet-id/detach',
    sValidator('param', z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid() })),
    sValidator(
      'json',
      z.object({ instance: InstanceRefSchema.meta({ description: 'Compute instance' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/vpc/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/vpc/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .min(1)
          .max(255)
          .nullable()
          .meta({ description: 'VPC name' })
          .exactOptional(),
        description: z
          .string()
          .max(4096)
          .nullable()
          .meta({ description: 'VPC description' })
          .exactOptional(),
        labels: LabelsSchema.nullable().meta({ description: 'Resource labels' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/vpc/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
