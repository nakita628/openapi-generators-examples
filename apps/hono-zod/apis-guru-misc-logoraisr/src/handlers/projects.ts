import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ProjectRequestSchema } from '../components'

export const projectsHandler = new Hono()
  .get('/projects/', (c) => { throw new Error('Not implemented') })
  .post('/projects/', sValidator('json', ProjectRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/projects/:project_number/',
    sValidator('param', z.object({ project_number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
