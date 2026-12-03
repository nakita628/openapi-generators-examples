import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  ConvertVisitorRequestSchema,
  IntercomVersionSchema,
  UpdateVisitorRequestSchema,
} from '../components'

export const visitorsHandler = new Hono()
  .get(
    '/visitors',
    tbValidator('query', Type.Object({ user_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/visitors',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', UpdateVisitorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/visitors/convert',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', ConvertVisitorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
