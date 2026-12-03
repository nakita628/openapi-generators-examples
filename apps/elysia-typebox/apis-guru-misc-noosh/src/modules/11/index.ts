import { Elysia } from 'elysia'
import {
  BigDecimalSchema,
  FileResponseVOSchema,
  FileTagResponseVOSchema,
  FileVOSchema,
  HTTPStatusVOSchema,
  ObjectSchema,
  PersonVOSchema,
  ProductTypeVOSchema,
  RoleSimpleVOSchema,
  SpecHTTPStatusVOSchema,
  SpecSimpleVOSchema,
  SpecSimplestVOSchema,
  SpecTypeFieldsListVOSchema,
  SpecTypeFieldsVOSchema,
  SpecTypeVOSchema,
  SpecVersionPersistVOSchema,
  TagRepoVOSchema,
  TagVOSchema,
  TeamMemberPOSchema,
  UofmSimpleVOSchema,
  UserPersonVOSchema,
  V1X1SpecUpdatingPOSchema,
  V1x1InvitedTeamMemberResultsVOSchema,
  V1x1InvitedTeamMemberVOSchema,
  V1x1ProperyPOSchema,
  V1x1ProperyVOSchema,
  V1x1SpecDetailVOSchema,
  V1x1SpecExpandVOSchema,
  V1x1SpecPamAndAttPOSchema,
  V1x1SpecPamAndAttVOSchema,
} from '../../components/schemas'
import { _11Model } from './model'

export const _11 = new Elysia()
  .model({
    BigDecimal: BigDecimalSchema,
    FileResponseVO: FileResponseVOSchema,
    FileTagResponseVO: FileTagResponseVOSchema,
    FileVO: FileVOSchema,
    HTTPStatusVO: HTTPStatusVOSchema,
    Object: ObjectSchema,
    PersonVO: PersonVOSchema,
    ProductTypeVO: ProductTypeVOSchema,
    RoleSimpleVO: RoleSimpleVOSchema,
    SpecHTTPStatusVO: SpecHTTPStatusVOSchema,
    SpecSimpleVO: SpecSimpleVOSchema,
    SpecSimplestVO: SpecSimplestVOSchema,
    SpecTypeFieldsListVO: SpecTypeFieldsListVOSchema,
    SpecTypeFieldsVO: SpecTypeFieldsVOSchema,
    SpecTypeVO: SpecTypeVOSchema,
    SpecVersionPersistVO: SpecVersionPersistVOSchema,
    TagRepoVO: TagRepoVOSchema,
    TagVO: TagVOSchema,
    TeamMemberPO: TeamMemberPOSchema,
    UofmSimpleVO: UofmSimpleVOSchema,
    UserPersonVO: UserPersonVOSchema,
    V1X1SpecUpdatingPO: V1X1SpecUpdatingPOSchema,
    V1x1InvitedTeamMemberResultsVO: V1x1InvitedTeamMemberResultsVOSchema,
    V1x1InvitedTeamMemberVO: V1x1InvitedTeamMemberVOSchema,
    V1x1ProperyPO: V1x1ProperyPOSchema,
    V1x1ProperyVO: V1x1ProperyVOSchema,
    V1x1SpecDetailVO: V1x1SpecDetailVOSchema,
    V1x1SpecExpandVO: V1x1SpecExpandVOSchema,
    V1x1SpecPamAndAttPO: V1x1SpecPamAndAttPOSchema,
    V1x1SpecPamAndAttVO: V1x1SpecPamAndAttVOSchema,
  })
  .get('/1.1/workgroups/:workgroup_id/projects/:project_id/fileTags', ({ params }) => { throw new Error('Not implemented') }, {
    params: _11Model.getFileTagsParams,
    response: { 200: 'FileTagResponseVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['File'],
      summary: 'List Tags from Workgroup and Project.',
      description: 'List Tags from Workgroup and Project.',
      operationId: 'getFileTags',
    },
  })
  .get('/1.1/workgroups/:workgroup_id/projects/:project_id/files', ({ params }) => { throw new Error('Not implemented') }, {
    params: _11Model.getFilesParams,
    response: { 200: 'FileResponseVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['File'],
      summary: 'List Files from Project.  Works for Regular and Remote Files',
      description: 'List Files from Project.  Works for Regular and Remote Files',
      operationId: 'getFiles',
    },
  })
  .post('/1.1/workgroups/:workgroup_id/projects/:project_id/files', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: _11Model.uploadFileParams,
    body: _11Model.uploadFileBody,
    response: { 200: 'FileResponseVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['File'],
      summary: 'Upload File to Project.  A multipart/form-data request with a name "file"',
      description: 'Upload File to Project.  A multipart/form-data request with a name "file"',
      operationId: 'uploadFile',
    },
  })
  .get('/1.1/workgroups/:workgroup_id/projects/:project_id/files/:file_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: _11Model.getFileParams,
    response: { 200: 'FileResponseVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['File'],
      summary: 'Get File from Project.  Works for Regular and Remote Files',
      description: 'Get File from Project.  Works for Regular and Remote Files',
      operationId: 'getFile',
    },
  })
  .get('/1.1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: _11Model.getSpecParams,
    response: { 200: 'V1x1SpecExpandVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Spec'],
      summary: 'List a specific spec of project Level',
      description: 'List a specific spec of project Level',
      operationId: 'getSpec',
    },
  })
  .put(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: _11Model.putSpecParams,
      body: 'V1X1SpecUpdatingPO',
      response: { 200: 'SpecHTTPStatusVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
      detail: {
        tags: ['Spec'],
        summary: 'Update a specific Spec',
        description: 'Update a specific Spec',
        operationId: 'putSpec',
      },
    },
  )
  .post(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/teammembers',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: _11Model.postTeamMemberOfProjectParams,
      body: 'TeamMemberPO',
      response: { 200: 'V1x1InvitedTeamMemberResultsVO', 422: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
      detail: {
        tags: ['Team Member'],
        summary:
          'Invite a team member or all the members of team template for the specific project.',
        description:
          'Invite a team member or all the members of team template for the specific project.',
        operationId: 'postTeamMemberOfProject',
      },
    },
  )
  .get('/1.1/workgroups/:workgroup_id/specTypes/:spec_type_id/specTypeFields', ({ params }) => { throw new Error('Not implemented') }, {
    params: _11Model.getSpecTypeFieldsParams,
    response: { 200: 'SpecTypeFieldsListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Spec'],
      summary: 'Get Spec Type Fields',
      description: 'Get Spec Type Fields',
      operationId: 'getSpecTypeFields',
    },
  })
