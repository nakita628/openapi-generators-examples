import { Elysia, t } from 'elysia'
import { ActionDescribepoliciesModel } from './model'

export const actionDescribepolicies = new Elysia()
  .get('/#Action=DescribePolicies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribepoliciesModel.GET_DescribePoliciesQuery,
    headers: ActionDescribepoliciesModel.GET_DescribePoliciesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Gets information about the scaling policies in the account and Region.',
      operationId: 'GET_DescribePolicies',
    },
  })
  .post('/#Action=DescribePolicies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribepoliciesModel.POST_DescribePoliciesQuery,
    headers: ActionDescribepoliciesModel.POST_DescribePoliciesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Gets information about the scaling policies in the account and Region.',
      operationId: 'POST_DescribePolicies',
    },
  })
