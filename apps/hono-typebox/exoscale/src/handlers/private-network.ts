import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { LabelsSchema, PrivateNetworkOptionsSchema, InstanceSchema } from '../components'

export const privateNetworkHandler = new Hono()
  .put(
    '/private-network/:id:attach',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        ip: Type.Optional(
          Type.String({
            format: 'ipv4',
            description: 'Static IP address lease for the corresponding network interface',
          }),
        ),
        instance: Type.Object(
          { id: Type.Optional(Type.String({ format: 'uuid', description: 'Instance ID' })) },
          { description: 'Compute instance' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/private-network/:id:update-ip',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        ip: Type.Optional(
          Type.String({
            format: 'ipv4',
            description: 'Static IP address lease for the corresponding network interface',
          }),
        ),
        instance: Type.Optional(
          Type.Object({ id: Type.String({ format: 'uuid', description: 'Instance ID' }) }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/private-network', (c) => { throw new Error('Not implemented') })
  .post(
    '/private-network',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ minLength: 1, maxLength: 255, description: 'Private Network name' }),
        description: Type.Optional(
          Type.String({ maxLength: 255, description: 'Private Network description' }),
        ),
        netmask: Type.Optional(
          Type.String({ format: 'ipv4', description: 'Private Network netmask' }),
        ),
        'start-ip': Type.Optional(
          Type.String({ format: 'ipv4', description: 'Private Network start IP address' }),
        ),
        'end-ip': Type.Optional(
          Type.String({ format: 'ipv4', description: 'Private Network end IP address' }),
        ),
        labels: Type.Optional(LabelsSchema),
        options: Type.Optional(PrivateNetworkOptionsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/private-network/:id:detach',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', Type.Object({ instance: InstanceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/private-network/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/private-network/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({ minLength: 1, maxLength: 255, description: 'Private Network name' }),
        ),
        description: Type.Optional(
          Type.String({ maxLength: 255, description: 'Private Network description' }),
        ),
        netmask: Type.Optional(
          Type.String({ format: 'ipv4', description: 'Private Network netmask' }),
        ),
        'start-ip': Type.Optional(
          Type.String({ format: 'ipv4', description: 'Private Network start IP address' }),
        ),
        'end-ip': Type.Optional(
          Type.String({ format: 'ipv4', description: 'Private Network end IP address' }),
        ),
        labels: Type.Optional(LabelsSchema),
        options: Type.Optional(PrivateNetworkOptionsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/private-network/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/private-network/:id/:field',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ format: 'uuid' }), field: Type.Literal('labels') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
