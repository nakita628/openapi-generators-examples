import { Elysia, t } from 'elysia'
import {
  APIErrorSchema,
  AccessLevelNameSchema,
  ActivitySchema,
  AttachmentSchema,
  CommentSchema,
  EditTeamOptionSchema,
  ExternalTrackerSchema,
  ExternalWikiSchema,
  InternalTrackerSchema,
  ObjectFormatNameSchema,
  OrganizationSchema,
  PermissionSchema,
  RepoTransferSchema,
  RepoWritePermissionSchema,
  RepositorySchema,
  TeamSchema,
  TeamVisibilitySchema,
  UserSchema,
  UserTypeStringSchema,
  VisibilityStringSchema,
} from '../../components/schemas'
import { TeamsModel } from './model'

export const teams = new Elysia()
  .model({
    APIError: APIErrorSchema,
    AccessLevelName: AccessLevelNameSchema,
    Activity: ActivitySchema,
    Attachment: AttachmentSchema,
    Comment: CommentSchema,
    EditTeamOption: EditTeamOptionSchema,
    ExternalTracker: ExternalTrackerSchema,
    ExternalWiki: ExternalWikiSchema,
    InternalTracker: InternalTrackerSchema,
    ObjectFormatName: ObjectFormatNameSchema,
    Organization: OrganizationSchema,
    Permission: PermissionSchema,
    RepoTransfer: RepoTransferSchema,
    RepoWritePermission: RepoWritePermissionSchema,
    Repository: RepositorySchema,
    Team: TeamSchema,
    TeamVisibility: TeamVisibilitySchema,
    User: UserSchema,
    UserTypeString: UserTypeStringSchema,
    VisibilityString: VisibilityStringSchema,
  })
  .get('/teams/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.orgGetTeamParams,
    response: { 200: 'Team', default: 'APIError' },
    detail: { tags: ['organization'], summary: 'Get a team', operationId: 'orgGetTeam' },
  })
  .delete('/teams/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.orgDeleteTeamParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['organization'], summary: 'Delete a team', operationId: 'orgDeleteTeam' },
  })
  .patch('/teams/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.orgEditTeamParams,
    body: 'EditTeamOption',
    response: { 200: 'Team', default: 'APIError' },
    detail: { tags: ['organization'], summary: 'Edit a team', operationId: 'orgEditTeam' },
  })
  .get('/teams/:id/activities/feeds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.orgListTeamActivityFeedsParams,
    query: TeamsModel.orgListTeamActivityFeedsQuery,
    response: { 200: TeamsModel.orgListTeamActivityFeedsResponse200, default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: "List a team's activity feeds",
      operationId: 'orgListTeamActivityFeeds',
    },
  })
  .get('/teams/:id/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.orgListTeamMembersParams,
    query: TeamsModel.orgListTeamMembersQuery,
    response: { 200: TeamsModel.orgListTeamMembersResponse200, default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: "List a team's members",
      operationId: 'orgListTeamMembers',
    },
  })
  .get('/teams/:id/members/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.orgListTeamMemberParams,
    response: { 200: 'User', default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'List a particular member of team',
      operationId: 'orgListTeamMember',
    },
  })
  .put('/teams/:id/members/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.orgAddTeamMemberParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Add a team member',
      operationId: 'orgAddTeamMember',
    },
  })
  .delete('/teams/:id/members/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.orgRemoveTeamMemberParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Remove a team member',
      operationId: 'orgRemoveTeamMember',
    },
  })
  .get('/teams/:id/repos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.orgListTeamReposParams,
    query: TeamsModel.orgListTeamReposQuery,
    response: { 200: TeamsModel.orgListTeamReposResponse200, default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: "List a team's repos",
      operationId: 'orgListTeamRepos',
    },
  })
  .get('/teams/:id/repos/:org/:repo', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.orgListTeamRepoParams,
    response: { 200: 'Repository', default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'List a particular repo of team',
      operationId: 'orgListTeamRepo',
    },
  })
  .put('/teams/:id/repos/:org/:repo', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.orgAddTeamRepositoryParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Add a repository to a team',
      operationId: 'orgAddTeamRepository',
    },
  })
  .delete('/teams/:id/repos/:org/:repo', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.orgRemoveTeamRepositoryParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Remove a repository from a team',
      description:
        'This does not delete the repository, it only removes the repository from the team.',
      operationId: 'orgRemoveTeamRepository',
    },
  })
