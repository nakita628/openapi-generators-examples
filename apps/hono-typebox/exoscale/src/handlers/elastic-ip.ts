import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { InstanceRefSchema, ElasticIpHealthcheckSchema, LabelsSchema } from '../components'

export const elasticIpHandler = new Hono()
  .get('/elastic-ip', (c) => { throw new Error('Not implemented') })
  .post(
    '/elastic-ip',
    tbValidator(
      'json',
      Type.Object({
        addressfamily: Type.Optional(
          Type.Union([Type.Literal('inet4'), Type.Literal('inet6')], {
            description: 'Elastic IP address family (default: :inet4)',
          }),
        ),
        description: Type.Optional(
          Type.String({ maxLength: 255, description: 'Elastic IP description' }),
        ),
        healthcheck: Type.Optional(ElasticIpHealthcheckSchema),
        labels: Type.Optional(LabelsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/elastic-ip/:id/:field',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ format: 'uuid' }), field: Type.Literal('description') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/elastic-ip/:id:detach',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', Type.Object({ instance: InstanceRefSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/elastic-ip/:id:attach',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', Type.Object({ instance: InstanceRefSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/elastic-ip/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/elastic-ip/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({ maxLength: 255, description: 'Elastic IP description' }),
        ),
        healthcheck: Type.Optional(ElasticIpHealthcheckSchema),
        labels: Type.Optional(LabelsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/elastic-ip/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
