import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TeamMemberPOSchema, V1X1SpecUpdatingPOSchema } from '../components'

export const _11Handler = new Hono()
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/fileTags',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/files',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/files',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    sValidator('form', v.file()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/files/:file_id',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), file_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), spec_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), spec_id: v.string() }),
    ),
    sValidator('json', V1X1SpecUpdatingPOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/teammembers',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    sValidator('json', TeamMemberPOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1.1/workgroups/:workgroup_id/specTypes/:spec_type_id/specTypeFields',
    sValidator('param', v.object({ workgroup_id: v.string(), spec_type_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
