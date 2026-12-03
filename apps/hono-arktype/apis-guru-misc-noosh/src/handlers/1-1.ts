import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TeamMemberPOSchema, V1X1SpecUpdatingPOSchema } from '../components'

export const _11Handler = new Hono()
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/fileTags',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/files',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/files',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    sValidator('form', type('File')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/files/:file_id',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string', file_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string', spec_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string', spec_id: 'string' })),
    sValidator('json', V1X1SpecUpdatingPOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/teammembers',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    sValidator('json', TeamMemberPOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1.1/workgroups/:workgroup_id/specTypes/:spec_type_id/specTypeFields',
    sValidator('param', type({ workgroup_id: 'string', spec_type_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
