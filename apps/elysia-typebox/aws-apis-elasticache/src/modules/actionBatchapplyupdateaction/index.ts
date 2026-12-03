import { Elysia, t } from 'elysia'
import { ActionBatchapplyupdateactionModel } from './model'

export const actionBatchapplyupdateaction = new Elysia()
  .get('/#Action=BatchApplyUpdateAction', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionBatchapplyupdateactionModel.GET_BatchApplyUpdateActionQuery,
    headers: ActionBatchapplyupdateactionModel.GET_BatchApplyUpdateActionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Apply the service update. For more information on service updates and applying them, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/applying-updates.html">Applying Service Updates</a>.',
      operationId: 'GET_BatchApplyUpdateAction',
    },
  })
  .post('/#Action=BatchApplyUpdateAction', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionBatchapplyupdateactionModel.POST_BatchApplyUpdateActionQuery,
    headers: ActionBatchapplyupdateactionModel.POST_BatchApplyUpdateActionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Apply the service update. For more information on service updates and applying them, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/applying-updates.html">Applying Service Updates</a>.',
      operationId: 'POST_BatchApplyUpdateAction',
    },
  })
