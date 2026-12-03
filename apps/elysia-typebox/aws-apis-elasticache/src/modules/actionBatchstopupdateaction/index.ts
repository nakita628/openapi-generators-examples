import { Elysia, t } from 'elysia'
import { ActionBatchstopupdateactionModel } from './model'

export const actionBatchstopupdateaction = new Elysia()
  .get('/#Action=BatchStopUpdateAction', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionBatchstopupdateactionModel.GET_BatchStopUpdateActionQuery,
    headers: ActionBatchstopupdateactionModel.GET_BatchStopUpdateActionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Stop the service update. For more information on service updates and stopping them, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/stopping-self-service-updates.html">Stopping Service Updates</a>.',
      operationId: 'GET_BatchStopUpdateAction',
    },
  })
  .post('/#Action=BatchStopUpdateAction', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionBatchstopupdateactionModel.POST_BatchStopUpdateActionQuery,
    headers: ActionBatchstopupdateactionModel.POST_BatchStopUpdateActionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Stop the service update. For more information on service updates and stopping them, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/stopping-self-service-updates.html">Stopping Service Updates</a>.',
      operationId: 'POST_BatchStopUpdateAction',
    },
  })
