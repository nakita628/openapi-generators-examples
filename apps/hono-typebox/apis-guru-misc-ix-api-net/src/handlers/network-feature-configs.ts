import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  NetworkFeatureConfigRequestSchema,
  NetworkFeatureConfigUpdateSchema,
  NetworkFeatureConfigUpdatePartialSchema,
} from '../components'

export const networkFeatureConfigsHandler = new Hono()
  .get(
    '/network-feature-configs',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String(), { examples: ['id1,id2,id3'] })),
        state: Type.Optional(Type.String()),
        state__is_not: Type.Optional(Type.String()),
        managing_account: Type.Optional(Type.String()),
        consuming_account: Type.Optional(Type.String()),
        external_ref: Type.Optional(Type.String()),
        type: Type.Optional(Type.Literal('route_server')),
        service_config: Type.Optional(Type.String()),
        network_feature: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/network-feature-configs',
    tbValidator('json', NetworkFeatureConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-feature-configs/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/network-feature-configs/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('json', NetworkFeatureConfigUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-feature-configs/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/network-feature-configs/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('json', NetworkFeatureConfigUpdatePartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
