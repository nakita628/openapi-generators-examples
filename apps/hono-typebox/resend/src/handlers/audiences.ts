import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateAudienceOptionsSchema } from '../components'

export const audiencesHandler = new Hono()
  .get('/audiences', (c) => { throw new Error('Not implemented') })
  .post('/audiences', tbValidator('json', CreateAudienceOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get('/audiences/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/audiences/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
