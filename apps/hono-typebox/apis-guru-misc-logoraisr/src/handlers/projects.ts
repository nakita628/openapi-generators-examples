import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ProjectRequestSchema } from '../components'

export const projectsHandler = new Hono()
  .get('/projects/', (c) => { throw new Error('Not implemented') })
  .post('/projects/', tbValidator('json', ProjectRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/projects/:project_number/',
    tbValidator('param', Type.Object({ project_number: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
