import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { IdSchema } from '../components'

export const eventsHandler = new Hono()
  .get('/events/', (c) => { throw new Error('Not implemented') })
  .get('/events/:id/', tbValidator('param', Type.Object({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
