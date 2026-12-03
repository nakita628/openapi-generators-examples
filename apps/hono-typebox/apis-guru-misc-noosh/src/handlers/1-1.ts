import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TeamMemberPOSchema, V1X1SpecUpdatingPOSchema } from '../components'

export const _11Handler = new Hono()
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/fileTags',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/files',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/files',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    tbValidator('form', Type.String()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/files/:file_id',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        file_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        spec_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        spec_id: Type.String(),
      }),
    ),
    tbValidator('json', V1X1SpecUpdatingPOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/teammembers',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    tbValidator('json', TeamMemberPOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1.1/workgroups/:workgroup_id/specTypes/:spec_type_id/specTypeFields',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), spec_type_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
