import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127ListDatasetsHandler } from '../routes'

export const xAmzTargetComprehend20171127ListDatasetsHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListDatasets',
  postXAmzTargetComprehend20171127ListDatasetsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
