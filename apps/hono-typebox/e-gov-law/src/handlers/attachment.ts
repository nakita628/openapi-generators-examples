import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const attachmentHandler = new Hono().get(
  '/attachment/:law_revision_id',
  tbValidator('param', Type.Object({ law_revision_id: Type.String() })),
  tbValidator('query', Type.Object({ src: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
