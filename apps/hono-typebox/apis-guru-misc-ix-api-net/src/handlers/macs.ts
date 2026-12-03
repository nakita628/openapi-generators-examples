import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { MacAddressRequestSchema } from '../components'

export const macsHandler = new Hono()
  .get(
    '/macs',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String(), { examples: ['id1,id2,id3'] })),
        managing_account: Type.Optional(Type.String()),
        consuming_account: Type.Optional(Type.String()),
        external_ref: Type.Optional(Type.String()),
        network_service_config: Type.Optional(Type.String()),
        address: Type.Optional(Type.String()),
        assigned_at: Type.Optional(Type.String()),
        valid_not_before: Type.Optional(Type.String()),
        valid_not_after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/macs', tbValidator('json', MacAddressRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/macs/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/macs/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
