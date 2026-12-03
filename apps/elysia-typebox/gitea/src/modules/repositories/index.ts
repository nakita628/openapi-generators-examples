import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  AccessLevelNameSchema,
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
import { RepositoriesModel } from './model'

export const repositories = new Elysia()
  .model({
    APIError: APIErrorSchema,
    AccessLevelName: AccessLevelNameSchema,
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
  .get('/repositories/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.repoGetByIDParams,
    response: { 200: 'Repository', default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Get a repository by id', operationId: 'repoGetByID' },
  })
