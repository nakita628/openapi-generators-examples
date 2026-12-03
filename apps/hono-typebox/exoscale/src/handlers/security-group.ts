import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SecurityGroupResourceSchema, InstanceSchema } from '../components'

export const securityGroupHandler = new Hono()
  .delete(
    '/security-group/:id/rules/:rule-id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        'rule-id': Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/security-group',
    tbValidator(
      'query',
      Type.Object({
        visibility: Type.Optional(Type.Union([Type.Literal('private'), Type.Literal('public')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/security-group',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ minLength: 1, maxLength: 255, description: 'Security Group name' }),
        description: Type.Optional(
          Type.String({ maxLength: 255, description: 'Security Group description' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/security-group/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/security-group/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/security-group/:id:attach',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', Type.Object({ instance: InstanceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/security-group/:id/rules',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        'flow-direction': Type.Union([Type.Literal('ingress'), Type.Literal('egress')], {
          description: 'Network flow direction to match',
        }),
        description: Type.Optional(
          Type.String({ maxLength: 255, description: 'Security Group rule description' }),
        ),
        network: Type.Optional(Type.String({ description: 'CIDR-formatted network allowed' })),
        'security-group': Type.Optional(SecurityGroupResourceSchema),
        protocol: Type.Union(
          [
            Type.Literal('tcp'),
            Type.Literal('esp'),
            Type.Literal('icmp'),
            Type.Literal('udp'),
            Type.Literal('gre'),
            Type.Literal('ah'),
            Type.Literal('ipip'),
            Type.Literal('icmpv6'),
          ],
          { description: 'Network protocol' },
        ),
        icmp: Type.Optional(
          Type.Object(
            {
              code: Type.Optional(
                Type.Union([Type.Integer({ minimum: -1, maximum: 254 }), Type.Null()]),
              ),
              type: Type.Optional(
                Type.Union([Type.Integer({ minimum: -1, maximum: 254 }), Type.Null()]),
              ),
            },
            { description: 'ICMP details (default: -1 (ANY))' },
          ),
        ),
        'start-port': Type.Optional(
          Type.Integer({ minimum: 1, maximum: 65535, description: 'Start port of the range' }),
        ),
        'end-port': Type.Optional(
          Type.Integer({ minimum: 1, maximum: 65535, description: 'End port of the range' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/security-group/:id:remove-source',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({ cidr: Type.String({ description: 'CIDR-formatted network to remove' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/security-group/:id:detach',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', Type.Object({ instance: InstanceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/security-group/:id:add-source',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({ cidr: Type.String({ description: 'CIDR-formatted network to add' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
