import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceListStudiosHandler } from '../routes'

export const xAmzTargetElasticMapReduceListStudiosHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListStudios',
  postXAmzTargetElasticMapReduceListStudiosHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
