import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  AccessLevelNameSchema,
  CodeSearchResultItemSchema,
  CodeSearchResultsSchema,
  CodeSearchTextMatchSchema,
  CodeSearchTextMatchTermSchema,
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
import { SearchModel } from './model'

export const search = new Elysia()
  .model({
    APIError: APIErrorSchema,
    AccessLevelName: AccessLevelNameSchema,
    CodeSearchResultItem: CodeSearchResultItemSchema,
    CodeSearchResults: CodeSearchResultsSchema,
    CodeSearchTextMatch: CodeSearchTextMatchSchema,
    CodeSearchTextMatchTerm: CodeSearchTextMatchTermSchema,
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
  .get('/search/code', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.codeSearchQuery,
    response: { 200: 'CodeSearchResults', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Search the code of all repositories',
      description:
        'Authentication is required. The default branches are searched with the code indexer. Regular expressions are not supported. The result window is limited to 1000 files (page * limit).',
      operationId: 'codeSearch',
    },
  })
