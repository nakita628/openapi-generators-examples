import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  AccessLevelNameSchema,
  CreateRepoOptionSchema,
  ExternalTrackerSchema,
  ExternalWikiSchema,
  InternalTrackerSchema,
  ObjectFormatNameSchema,
  OrganizationSchema,
  PermissionSchema,
  RepoTransferSchema,
  RepositorySchema,
  TeamSchema,
  TeamVisibilitySchema,
  UserSchema,
  UserTypeStringSchema,
  VisibilityStringSchema,
} from '../../components/schemas'
import { OrgModel } from './model'

export const org = new Elysia()
  .model({
    APIError: APIErrorSchema,
    AccessLevelName: AccessLevelNameSchema,
    CreateRepoOption: CreateRepoOptionSchema,
    ExternalTracker: ExternalTrackerSchema,
    ExternalWiki: ExternalWikiSchema,
    InternalTracker: InternalTrackerSchema,
    ObjectFormatName: ObjectFormatNameSchema,
    Organization: OrganizationSchema,
    Permission: PermissionSchema,
    RepoTransfer: RepoTransferSchema,
    Repository: RepositorySchema,
    Team: TeamSchema,
    TeamVisibility: TeamVisibilitySchema,
    User: UserSchema,
    UserTypeString: UserTypeStringSchema,
    VisibilityString: VisibilityStringSchema,
  })
  .post('/org/:org/repos', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.createOrgRepoDeprecatedParams,
    body: 'CreateRepoOption',
    response: { 201: 'Repository', default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Create a repository in an organization',
      operationId: 'createOrgRepoDeprecated',
    },
  })
