import { Elysia, t } from 'elysia'
import { ActionUntagpolicyModel } from './model'

export const actionUntagpolicy = new Elysia()
  .get('/#Action=UntagPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUntagpolicyModel.GET_UntagPolicyQuery,
    headers: ActionUntagpolicyModel.GET_UntagPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Removes the specified tags from the customer managed policy. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
      operationId: 'GET_UntagPolicy',
    },
  })
  .post('/#Action=UntagPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUntagpolicyModel.POST_UntagPolicyQuery,
    headers: ActionUntagpolicyModel.POST_UntagPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Removes the specified tags from the customer managed policy. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
      operationId: 'POST_UntagPolicy',
    },
  })
