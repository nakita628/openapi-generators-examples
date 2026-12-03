import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const camHandler = new Hono()
  .get(
    '/cam/activity',
    tbValidator(
      'query',
      Type.Object({
        title: Type.Optional(Type.String()),
        contributor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/instance/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        title: Type.Optional(Type.String()),
        contributor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/cam/instances', (c) => { throw new Error('Not implemented') })
  .get('/cam/model', (c) => { throw new Error('Not implemented') })
  .get('/cam/model/contributors', (c) => { throw new Error('Not implemented') })
  .get(
    '/cam/model/properties',
    tbValidator(
      'query',
      Type.Object({
        title: Type.Optional(Type.String()),
        contributor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/model/property_values',
    tbValidator(
      'query',
      Type.Object({
        title: Type.Optional(Type.String()),
        contributor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/model/query',
    tbValidator(
      'query',
      Type.Object({
        title: Type.Optional(Type.String()),
        contributor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/cam/model/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/cam/physical_interaction',
    tbValidator(
      'query',
      Type.Object({
        title: Type.Optional(Type.String()),
        contributor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
