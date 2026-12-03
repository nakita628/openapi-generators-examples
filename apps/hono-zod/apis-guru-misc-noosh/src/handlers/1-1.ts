import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TeamMemberPOSchema, V1X1SpecUpdatingPOSchema } from '../components'

export const _11Handler = new Hono()
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/fileTags',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/files',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/files',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    sValidator('form', z.file()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/files/:file_id',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), project_id: z.string(), file_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), project_id: z.string(), spec_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), project_id: z.string(), spec_id: z.string() }),
    ),
    sValidator('json', V1X1SpecUpdatingPOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/teammembers',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    sValidator('json', TeamMemberPOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1.1/workgroups/:workgroup_id/specTypes/:spec_type_id/specTypeFields',
    sValidator('param', z.object({ workgroup_id: z.string(), spec_type_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
