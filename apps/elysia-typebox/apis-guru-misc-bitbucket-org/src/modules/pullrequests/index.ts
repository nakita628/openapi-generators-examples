import { Elysia } from 'elysia'
import {
  AccountSchema,
  AccountLinksSchema,
  AuthorSchema,
  BaseCommitSchema,
  BranchSchema,
  CommitSchema,
  ErrorSchema,
  LinkSchema,
  ObjectSchema,
  PaginatedPullrequestsSchema,
  ParticipantSchema,
  ProjectSchema,
  PullrequestSchema,
  PullrequestEndpointSchema,
  RefSchema,
  RepositorySchema,
  TeamSchema,
  TeamLinksSchema,
} from '../../components/schemas'
import { PullrequestsModel } from './model'

export const pullrequests = new Elysia()
  .model({
    Account: AccountSchema,
    AccountLinks: AccountLinksSchema,
    Author: AuthorSchema,
    BaseCommit: BaseCommitSchema,
    Branch: BranchSchema,
    Commit: CommitSchema,
    Error: ErrorSchema,
    Link: LinkSchema,
    Object: ObjectSchema,
    PaginatedPullrequests: PaginatedPullrequestsSchema,
    Participant: ParticipantSchema,
    Project: ProjectSchema,
    Pullrequest: PullrequestSchema,
    PullrequestEndpoint: PullrequestEndpointSchema,
    Ref: RefSchema,
    Repository: RepositorySchema,
    Team: TeamSchema,
    TeamLinks: TeamLinksSchema,
  })
  .get('/pullrequests/:selected_user', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PullrequestsModel.getPullrequestsBySelected_userParams,
    query: PullrequestsModel.getPullrequestsBySelected_userQuery,
    response: { 200: 'PaginatedPullrequests', 404: 'Error' },
    detail: {
      tags: ['Pullrequests'],
      summary: 'List pull requests for a user',
      description:
        'Returns all pull requests authored by the specified user.\n\nBy default only open pull requests are returned. This can be controlled\nusing the `state` query parameter. To retrieve pull requests that are\nin one of multiple states, repeat the `state` parameter for each\nindividual state.\n\nThis endpoint also supports filtering and sorting of the results. See\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering) for more details.',
      operationId: 'getPullrequestsBySelected_user',
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    },
  })
