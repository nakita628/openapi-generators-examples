import { Elysia, t } from 'elysia'
import { ActionUntaguserModel } from './model'

export const actionUntaguser = new Elysia()
  .get('/#Action=UntagUser', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUntaguserModel.GET_UntagUserQuery,
    headers: ActionUntaguserModel.GET_UntagUserHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Removes the specified tags from the user. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
      operationId: 'GET_UntagUser',
    },
  })
  .post('/#Action=UntagUser', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUntaguserModel.POST_UntagUserQuery,
    headers: ActionUntaguserModel.POST_UntagUserHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Removes the specified tags from the user. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
      operationId: 'POST_UntagUser',
    },
  })
