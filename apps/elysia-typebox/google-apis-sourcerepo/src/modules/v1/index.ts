import { Elysia } from 'elysia'
import {
  EmptySchema,
  ListReposResponseSchema,
  MirrorConfigSchema,
  ProjectConfigSchema,
  PubsubConfigSchema,
  RepoSchema,
  UpdateProjectConfigRequestSchema,
  UpdateRepoRequestSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Empty: EmptySchema,
    ListReposResponse: ListReposResponseSchema,
    MirrorConfig: MirrorConfigSchema,
    ProjectConfig: ProjectConfigSchema,
    PubsubConfig: PubsubConfigSchema,
    Repo: RepoSchema,
    UpdateProjectConfigRequest: UpdateProjectConfigRequestSchema,
    UpdateRepoRequest: UpdateRepoRequestSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sourcerepoProjectsReposGetParams,
    query: V1Model.sourcerepoProjectsReposGetQuery,
    response: { 200: 'Repo' },
    detail: {
      tags: ['projects'],
      description: 'Returns information about a repo.',
      operationId: 'sourcerepo.projects.repos.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/source.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/source.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/source.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/source.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/source.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/source.read_write'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sourcerepoProjectsReposDeleteParams,
    query: V1Model.sourcerepoProjectsReposDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a repo.',
      operationId: 'sourcerepo.projects.repos.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/source.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/source.full_control'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.sourcerepoProjectsReposPatchParams,
    query: V1Model.sourcerepoProjectsReposPatchQuery,
    body: 'UpdateRepoRequest',
    response: { 200: 'Repo' },
    detail: {
      tags: ['projects'],
      description: 'Updates information about a repo.',
      operationId: 'sourcerepo.projects.repos.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/config', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sourcerepoProjectsGetConfigParams,
    query: V1Model.sourcerepoProjectsGetConfigQuery,
    response: { 200: 'ProjectConfig' },
    detail: {
      tags: ['projects'],
      description: 'Returns the Cloud Source Repositories configuration of the project.',
      operationId: 'sourcerepo.projects.getConfig',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:parent/config', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.sourcerepoProjectsUpdateConfigParams,
    query: V1Model.sourcerepoProjectsUpdateConfigQuery,
    body: 'UpdateProjectConfigRequest',
    response: { 200: 'ProjectConfig' },
    detail: {
      tags: ['projects'],
      description: 'Updates the Cloud Source Repositories configuration of the project.',
      operationId: 'sourcerepo.projects.updateConfig',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/repos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sourcerepoProjectsReposListParams,
    query: V1Model.sourcerepoProjectsReposListQuery,
    response: { 200: 'ListReposResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Returns all repos belonging to a project. The sizes of the repos are not set by ListRepos. To get the size of a repo, use GetRepo.',
      operationId: 'sourcerepo.projects.repos.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/source.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/source.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/source.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/source.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/source.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/source.read_write'],
        },
      ],
    },
  })
  .post('/v1/:parent/repos', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.sourcerepoProjectsReposCreateParams,
    query: V1Model.sourcerepoProjectsReposCreateQuery,
    body: 'Repo',
    response: { 200: 'Repo' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a repo in the given project with the given name. If the named repository already exists, `CreateRepo` returns `ALREADY_EXISTS`.',
      operationId: 'sourcerepo.projects.repos.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/source.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/source.full_control'],
        },
      ],
    },
  })
