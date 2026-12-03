import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  LoadBalancerServiceHealthcheckSchema,
  LabelsSchema,
  InstancePoolSchema,
} from '../components'

export const loadBalancerHandler = new Hono()
  .get(
    '/load-balancer/:id/service/:service-id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        'service-id': Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/load-balancer/:id/service/:service-id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        'service-id': Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({ maxLength: 255, description: 'Load Balancer Service name' }),
        ),
        description: Type.Optional(
          Type.String({ maxLength: 255, description: 'Load Balancer Service description' }),
        ),
        protocol: Type.Optional(
          Type.Union([Type.Literal('tcp'), Type.Literal('udp')], {
            description: 'Network traffic protocol',
          }),
        ),
        strategy: Type.Optional(
          Type.Union(
            [Type.Literal('round-robin'), Type.Literal('maglev-hash'), Type.Literal('source-hash')],
            { description: 'Load balancing strategy' },
          ),
        ),
        port: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 65535,
            description: "Port exposed on the Load Balancer's public IP",
          }),
        ),
        'target-port': Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 65535,
            description:
              'Port on which the network traffic will be forwarded to on the receiving instance',
          }),
        ),
        healthcheck: Type.Optional(LoadBalancerServiceHealthcheckSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/load-balancer/:id/service/:service-id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        'service-id': Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/load-balancer', (c) => { throw new Error('Not implemented') })
  .post(
    '/load-balancer',
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({ maxLength: 255, description: 'Load Balancer description' }),
        ),
        name: Type.String({ minLength: 1, maxLength: 255, description: 'Load Balancer name' }),
        labels: Type.Optional(LabelsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/load-balancer/:id/:field',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        field: Type.Union([Type.Literal('description'), Type.Literal('labels')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/load-balancer/:id/service/:service-id/:field',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        'service-id': Type.String({ format: 'uuid' }),
        field: Type.Literal('description'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/load-balancer/:id/service',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'Load Balancer Service name',
        }),
        description: Type.Optional(
          Type.String({ maxLength: 255, description: 'Load Balancer Service description' }),
        ),
        'instance-pool': InstancePoolSchema,
        protocol: Type.Union([Type.Literal('tcp'), Type.Literal('udp')], {
          description: 'Network traffic protocol',
        }),
        strategy: Type.Union(
          [Type.Literal('round-robin'), Type.Literal('maglev-hash'), Type.Literal('source-hash')],
          { description: 'Load balancing strategy' },
        ),
        port: Type.Integer({
          minimum: 1,
          maximum: 65535,
          description: "Port exposed on the Load Balancer's public IP",
        }),
        'target-port': Type.Integer({
          minimum: 1,
          maximum: 65535,
          description:
            'Port on which the network traffic will be forwarded to on the receiving instance',
        }),
        healthcheck: LoadBalancerServiceHealthcheckSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/load-balancer/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/load-balancer/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({ minLength: 1, maxLength: 255, description: 'Load Balancer name' }),
        ),
        description: Type.Optional(
          Type.String({ maxLength: 255, description: 'Load Balancer description' }),
        ),
        labels: Type.Optional(LabelsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/load-balancer/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
