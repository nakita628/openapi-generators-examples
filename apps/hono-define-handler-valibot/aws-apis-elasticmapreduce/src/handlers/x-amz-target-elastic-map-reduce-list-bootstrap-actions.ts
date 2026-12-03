import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceListBootstrapActionsHandler } from '../routes'

export const xAmzTargetElasticMapReduceListBootstrapActionsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListBootstrapActions',
  postXAmzTargetElasticMapReduceListBootstrapActionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
