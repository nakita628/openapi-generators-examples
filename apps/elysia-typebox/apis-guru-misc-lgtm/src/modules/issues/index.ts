import { Elysia, t } from 'elysia'
import { IssuesModel } from './model'

export const issues = new Elysia().get('/issues/:project-id/:alert-key', ({ params }) => { throw new Error('Not implemented') }, {
  params: IssuesModel.getIssueParams,
  response: { 200: t.Void() },
  detail: {
    tags: ['Issues'],
    summary: 'Get detailed alert information for an issue',
    description:
      'Fetch the alert information for an issue in [SARIF](https://lgtm.com/help/lgtm/sarif-results-file) format.\n',
    operationId: 'getIssue',
    security: [{ 'access-token': [] }],
  },
})
