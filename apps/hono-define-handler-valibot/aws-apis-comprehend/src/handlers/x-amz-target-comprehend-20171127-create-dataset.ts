import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127CreateDatasetHandler } from '../routes'

export const xAmzTargetComprehend20171127CreateDatasetHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.CreateDataset',
  postXAmzTargetComprehend20171127CreateDatasetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
