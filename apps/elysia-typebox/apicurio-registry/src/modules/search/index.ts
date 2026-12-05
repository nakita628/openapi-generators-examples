import { Elysia } from 'elysia'
import {
  ArtifactIdSchema,
  ArtifactSearchResultsSchema,
  ArtifactStateSchema,
  ArtifactTypeSchema,
  AuthErrorSchema,
  ErrorSchema,
  GroupIdSchema,
  SearchedArtifactSchema,
} from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({
    ArtifactId: ArtifactIdSchema,
    ArtifactSearchResults: ArtifactSearchResultsSchema,
    ArtifactState: ArtifactStateSchema,
    ArtifactType: ArtifactTypeSchema,
    AuthError: AuthErrorSchema,
    Error: ErrorSchema,
    GroupId: GroupIdSchema,
    SearchedArtifact: SearchedArtifactSchema,
  })
  .get('/search/artifacts', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.searchArtifactsQuery,
    response: { 200: 'ArtifactSearchResults', 401: 'AuthError', 403: 'AuthError', 500: 'Error' },
    detail: {
      tags: ['Search', 'Artifacts'],
      summary: 'Search for artifacts',
      description:
        'Returns a paginated list of all artifacts that match the provided filter criteria.\n',
      operationId: 'searchArtifacts',
    },
  })
  .post('/search/artifacts', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.searchArtifactsByContentQuery,
    response: { 200: 'ArtifactSearchResults', 401: 'AuthError', 403: 'AuthError', 500: 'Error' },
    detail: {
      tags: ['Search', 'Artifacts'],
      summary: 'Search for artifacts by content',
      description:
        'Returns a paginated list of all artifacts with at least one version that matches the\nposted content.\n',
      operationId: 'searchArtifactsByContent',
    },
  })
