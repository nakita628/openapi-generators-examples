import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { IdSchema } from '../components'

export const eventsHandler = new Hono()
  .get('/events/', (c) => { throw new Error('Not implemented') })
  .get('/events/:id/', sValidator('param', v.object({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
