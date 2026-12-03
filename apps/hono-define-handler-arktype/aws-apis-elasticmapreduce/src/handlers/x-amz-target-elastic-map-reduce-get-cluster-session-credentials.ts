import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceGetClusterSessionCredentialsHandler } from '../routes'

export const xAmzTargetElasticMapReduceGetClusterSessionCredentialsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials',
  postXAmzTargetElasticMapReduceGetClusterSessionCredentialsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
