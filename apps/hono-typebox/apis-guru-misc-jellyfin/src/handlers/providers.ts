import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const providersHandler = new Hono().get(
  '/Providers/Subtitles/Subtitles/:id',
  tbValidator('param', Type.Object({ id: Type.String({ description: 'The item id.' }) })),
  (c) => { throw new Error('Not implemented') },
)
