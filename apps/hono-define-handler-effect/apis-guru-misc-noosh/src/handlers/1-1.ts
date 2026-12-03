import { Hono } from 'hono'
import {
  get11WorkgroupsWorkgroupIdProjectsProjectIdFileTagsHandler,
  get11WorkgroupsWorkgroupIdProjectsProjectIdFilesHandler,
  post11WorkgroupsWorkgroupIdProjectsProjectIdFilesHandler,
  get11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileIdHandler,
  get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdHandler,
  put11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdHandler,
  post11WorkgroupsWorkgroupIdProjectsProjectIdTeammembersHandler,
  get11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsHandler,
} from '../routes'

export const _11Handler = new Hono()
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/fileTags',
    get11WorkgroupsWorkgroupIdProjectsProjectIdFileTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/files',
    get11WorkgroupsWorkgroupIdProjectsProjectIdFilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/files',
    post11WorkgroupsWorkgroupIdProjectsProjectIdFilesHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/files/:file_id',
    get11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    put11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/teammembers',
    post11WorkgroupsWorkgroupIdProjectsProjectIdTeammembersHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/1.1/workgroups/:workgroup_id/specTypes/:spec_type_id/specTypeFields',
    get11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
