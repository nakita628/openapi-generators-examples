import { Elysia, t } from 'elysia'
import { IssueCommentSchema, UserSchema } from '../../components/schemas'
import { IssuecommentModel } from './model'

export const issuecomment = new Elysia()
  .model({ IssueComment: IssueCommentSchema, User: UserSchema })
  .get('/issueComment/:commentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: IssuecommentModel.getIssueCommentByCommentIdParams,
    response: { 200: 'IssueComment' },
    detail: {
      tags: ['issue'],
      summary: 'Get issue comment',
      description: 'Returns a single issue comment in JSON format.\n',
      operationId: 'getIssueCommentByCommentId',
    },
  })
  .put('/issueComment/:commentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IssuecommentModel.putIssueCommentByCommentIdParams,
    body: IssuecommentModel.putIssueCommentByCommentIdBody,
    response: { 200: 'IssueComment' },
    detail: {
      tags: ['issue'],
      summary: 'Update issue comment',
      description: 'Updates and returns a single issue comment in JSON format.\n',
      operationId: 'putIssueCommentByCommentId',
    },
  })
  .delete('/issueComment/:commentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: IssuecommentModel.deleteIssueCommentByCommentIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['issue'],
      summary: 'Delete issue comment',
      description:
        'Deletes an issue comment. Only users with `MANAGE_ISSUES` or the user who created the comment can perform this action.\n',
      operationId: 'deleteIssueCommentByCommentId',
    },
  })
