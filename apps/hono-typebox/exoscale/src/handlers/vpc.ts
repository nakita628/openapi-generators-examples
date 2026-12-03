import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { InstanceRefSchema, LabelsSchema } from '../components'

export const vpcHandler = new Hono()
  .put(
    '/vpc/:vpc-id/subnet/:subnet-id/attach',
    tbValidator(
      'param',
      Type.Object({
        'vpc-id': Type.String({ format: 'uuid' }),
        'subnet-id': Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        instance: InstanceRefSchema,
        ipv4: Type.Optional(Type.String({ format: 'ipv4', description: 'Instance IPv4' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vpc/:vpc-id/route',
    tbValidator('param', Type.Object({ 'vpc-id': Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/vpc', (c) => { throw new Error('Not implemented') })
  .post(
    '/vpc',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ minLength: 1, maxLength: 255, description: 'VPC name' }),
        description: Type.Optional(
          Type.String({ maxLength: 4096, description: 'VPC description' }),
        ),
        labels: Type.Optional(LabelsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vpc/:vpc-id/subnet/:subnet-id/route',
    tbValidator(
      'param',
      Type.Object({
        'vpc-id': Type.String({ format: 'uuid' }),
        'subnet-id': Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vpc/:vpc-id/subnet/:subnet-id/route',
    tbValidator(
      'param',
      Type.Object({
        'vpc-id': Type.String({ format: 'uuid' }),
        'subnet-id': Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({ maxLength: 4096, description: 'Route description' }),
        ),
        destination: Type.String({ description: 'Route destination CIDR' }),
        target: Type.String({ description: 'Route target' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vpc/:vpc-id/subnet',
    tbValidator('param', Type.Object({ 'vpc-id': Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vpc/:vpc-id/subnet',
    tbValidator('param', Type.Object({ 'vpc-id': Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ minLength: 1, maxLength: 255, description: 'Subnet name' }),
        description: Type.Optional(
          Type.String({ maxLength: 4096, description: 'Subnet description' }),
        ),
        labels: Type.Optional(LabelsSchema),
        addressfamily: Type.Literal('inet4', { description: 'Subnet address family' }),
        'address-space': Type.Literal('private', { description: 'Subnet address space' }),
        'ipv4-block': Type.Optional(Type.String({ description: 'Subnet ipv4 CIDR' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vpc/:vpc-id/subnet/:subnet-id/route/:id',
    tbValidator(
      'param',
      Type.Object({
        'vpc-id': Type.String({ format: 'uuid' }),
        'subnet-id': Type.String({ format: 'uuid' }),
        id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vpc/:vpc-id/subnet/:id',
    tbValidator(
      'param',
      Type.Object({
        'vpc-id': Type.String({ format: 'uuid' }),
        id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vpc/:vpc-id/subnet/:id',
    tbValidator(
      'param',
      Type.Object({
        'vpc-id': Type.String({ format: 'uuid' }),
        id: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.Union([
            Type.String({ minLength: 1, maxLength: 255, description: 'Subnet name' }),
            Type.Null(),
          ]),
        ),
        description: Type.Optional(
          Type.Union([
            Type.String({ maxLength: 4096, description: 'Subnet description' }),
            Type.Null(),
          ]),
        ),
        labels: Type.Optional(Type.Union([LabelsSchema, Type.Null()])),
        'ipv4-block': Type.Optional(
          Type.Union([Type.String({ description: 'Subnet CIDR' }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vpc/:vpc-id/subnet/:id',
    tbValidator(
      'param',
      Type.Object({
        'vpc-id': Type.String({ format: 'uuid' }),
        id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vpc/:vpc-id/subnet/:subnet-id/detach',
    tbValidator(
      'param',
      Type.Object({
        'vpc-id': Type.String({ format: 'uuid' }),
        'subnet-id': Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', Type.Object({ instance: InstanceRefSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vpc/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vpc/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.Union([
            Type.String({ minLength: 1, maxLength: 255, description: 'VPC name' }),
            Type.Null(),
          ]),
        ),
        description: Type.Optional(
          Type.Union([
            Type.String({ maxLength: 4096, description: 'VPC description' }),
            Type.Null(),
          ]),
        ),
        labels: Type.Optional(Type.Union([LabelsSchema, Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vpc/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
