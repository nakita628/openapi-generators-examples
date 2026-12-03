import { Elysia, t } from 'elysia'
import {
  IssueSchema,
  IssueCommentSchema,
  MediaInfoSchema,
  MediaRequestSchema,
  PageInfoSchema,
  UserSchema,
} from '../../components/schemas'
import { IssueModel } from './model'

export const issue = new Elysia()
  .model({
    Issue: IssueSchema,
    IssueComment: IssueCommentSchema,
    MediaInfo: MediaInfoSchema,
    MediaRequest: MediaRequestSchema,
    PageInfo: PageInfoSchema,
    User: UserSchema,
  })
  .get('/issue', ({ query }) => { throw new Error('Not implemented') }, {
    query: IssueModel.getIssueQuery,
    response: { 200: IssueModel.getIssueResponse200 },
    detail: {
      tags: ['issue'],
      summary: 'Get all issues',
      description: 'Returns a list of issues in JSON format.\n',
      operationId: 'getIssue',
    },
  })
  .post('/issue', ({ body }) => { throw new Error('Not implemented') }, {
    body: IssueModel.postIssueBody,
    response: { 201: 'Issue' },
    detail: {
      tags: ['issue'],
      summary: 'Create new issue',
      description: 'Creates a new issue\n',
      operationId: 'postIssue',
    },
  })
  .get('/issue/count', () => { throw new Error('Not implemented') }, {
    response: { 200: IssueModel.getIssueCountResponse200 },
    detail: {
      tags: ['issue'],
      summary: 'Gets issue counts',
      description:
        'Returns the number of open and closed issues, as well as the number of issues of each type.\n',
      operationId: 'getIssueCount',
    },
  })
  .get('/issue/:issueId', ({ params }) => { throw new Error('Not implemented') }, {
    params: IssueModel.getIssueByIssueIdParams,
    response: { 200: 'Issue' },
    detail: {
      tags: ['issue'],
      summary: 'Get issue',
      description: 'Returns a single issue in JSON format.\n',
      operationId: 'getIssueByIssueId',
    },
  })
  .delete('/issue/:issueId', ({ params }) => { throw new Error('Not implemented') }, {
    params: IssueModel.deleteIssueByIssueIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['issue'],
      summary: 'Delete issue',
      description:
        'Removes an issue. If the user has the `MANAGE_ISSUES` permission, any issue can be removed. Otherwise, only a users own issues can be removed.',
      operationId: 'deleteIssueByIssueId',
    },
  })
  .post('/issue/:issueId/comment', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IssueModel.postIssueByIssueIdCommentParams,
    body: IssueModel.postIssueByIssueIdCommentBody,
    response: { 200: 'Issue' },
    detail: {
      tags: ['issue'],
      summary: 'Create a comment',
      description: 'Creates a comment and returns associated issue in JSON format.\n',
      operationId: 'postIssueByIssueIdComment',
    },
  })
  .post('/issue/:issueId/:status', ({ params }) => { throw new Error('Not implemented') }, {
    params: IssueModel.postIssueByIssueIdByStatusParams,
    response: { 200: 'Issue' },
    detail: {
      tags: ['issue'],
      summary: "Update an issue's status",
      description:
        "Updates an issue's status to approved or declined. Also returns the issue in a JSON object.\n\nRequires the `MANAGE_ISSUES` permission or `ADMIN`.\n",
      operationId: 'postIssueByIssueIdByStatus',
    },
  })
