import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateAudienceOptionsSchema } from '../components'

export const audiencesHandler = new Hono()
  .get('/audiences', (c) => { throw new Error('Not implemented') })
  .post('/audiences', sValidator('json', CreateAudienceOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get('/audiences/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/audiences/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
