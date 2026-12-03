import { Elysia, t } from 'elysia'
import { PullrequestSchema, RepositorySchema, UserSchema } from '../../components/schemas'
import { _20Model } from './model'

export const _20 = new Elysia()
  .model({ Pullrequest: PullrequestSchema, Repository: RepositorySchema, User: UserSchema })
  .get('/2.0/users/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: _20Model.getUserByNameParams,
    response: { 200: 'User' },
    detail: { tags: [], operationId: 'getUserByName' },
  })
  .get('/2.0/repositories/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: _20Model.getRepositoriesByOwnerParams,
    response: { 200: _20Model.getRepositoriesByOwnerResponse200 },
    detail: { tags: [], operationId: 'getRepositoriesByOwner' },
  })
  .get('/2.0/repositories/:username/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: _20Model.getRepositoryParams,
    response: { 200: 'Repository' },
    detail: { tags: [], operationId: 'getRepository' },
  })
  .get('/2.0/repositories/:username/:slug/pullrequests', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _20Model.getPullRequestsByRepositoryParams,
    query: _20Model.getPullRequestsByRepositoryQuery,
    response: { 200: _20Model.getPullRequestsByRepositoryResponse200 },
    detail: { tags: [], operationId: 'getPullRequestsByRepository' },
  })
  .get('/2.0/repositories/:username/:slug/pullrequests/:pid', ({ params }) => { throw new Error('Not implemented') }, {
    params: _20Model.getPullRequestsByIdParams,
    response: { 200: 'Pullrequest' },
    detail: { tags: [], operationId: 'getPullRequestsById' },
  })
  .post('/2.0/repositories/:username/:slug/pullrequests/:pid/merge', ({ params }) => { throw new Error('Not implemented') }, {
    params: _20Model.mergePullRequestParams,
    response: { 204: t.Void() },
    detail: { tags: [], operationId: 'mergePullRequest' },
  })
