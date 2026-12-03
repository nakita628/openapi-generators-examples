import { t, type UnwrapSchema } from 'elysia'

export const _11Model = {
  getFileTagsParams: t.Object({ workgroup_id: t.String(), project_id: t.String() }),
  getFilesParams: t.Object({ workgroup_id: t.String(), project_id: t.String() }),
  uploadFileParams: t.Object({ workgroup_id: t.String(), project_id: t.String() }),
  uploadFileBody: t.File(),
  getFileParams: t.Object({
    workgroup_id: t.String(),
    project_id: t.String(),
    file_id: t.String(),
  }),
  getSpecParams: t.Object({
    workgroup_id: t.String(),
    project_id: t.String(),
    spec_id: t.String(),
  }),
  putSpecParams: t.Object({
    workgroup_id: t.String(),
    project_id: t.String(),
    spec_id: t.String(),
  }),
  postTeamMemberOfProjectParams: t.Object({ workgroup_id: t.String(), project_id: t.String() }),
  getSpecTypeFieldsParams: t.Object({ workgroup_id: t.String(), spec_type_id: t.String() }),
} as const

export type _11Model = { [k in keyof typeof _11Model]: UnwrapSchema<(typeof _11Model)[k]> }
