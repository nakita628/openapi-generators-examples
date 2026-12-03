import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ProjectModelPatchSchema, ProjectModelPostSchema } from '../components'

export const projectsHandler = new Hono()
  .get('/projects', (c) => { throw new Error('Not implemented') })
  .post('/projects', sValidator('json', ProjectModelPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/projects/:project_id',
    sValidator('param', v.object({ project_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id',
    sValidator('param', v.object({ project_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id',
    sValidator('param', v.object({ project_id: v.string() })),
    sValidator('json', ProjectModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
