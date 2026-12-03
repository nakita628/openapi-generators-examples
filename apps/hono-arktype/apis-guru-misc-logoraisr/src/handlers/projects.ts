import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ProjectRequestSchema } from '../components'

export const projectsHandler = new Hono()
  .get('/projects/', (c) => { throw new Error('Not implemented') })
  .post('/projects/', sValidator('json', ProjectRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/projects/:project_number/',
    sValidator('param', type({ project_number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
