import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateAudienceOptionsSchema } from '../components'

export const audiencesHandler = new Hono()
  .get('/audiences', (c) => { throw new Error('Not implemented') })
  .post('/audiences', sValidator('json', CreateAudienceOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get('/audiences/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/audiences/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
