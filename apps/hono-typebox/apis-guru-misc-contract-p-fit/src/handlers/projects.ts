import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ProjectModelPatchSchema, ProjectModelPostSchema } from '../components'

export const projectsHandler = new Hono()
  .get('/projects', (c) => { throw new Error('Not implemented') })
  .post('/projects', tbValidator('json', ProjectModelPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/projects/:project_id',
    tbValidator('param', Type.Object({ project_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id',
    tbValidator('param', Type.Object({ project_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id',
    tbValidator('param', Type.Object({ project_id: Type.String() })),
    tbValidator('json', ProjectModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
