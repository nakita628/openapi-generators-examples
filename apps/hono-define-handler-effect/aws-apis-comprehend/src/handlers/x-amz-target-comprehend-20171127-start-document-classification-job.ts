import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127StartDocumentClassificationJobHandler } from '../routes'

export const xAmzTargetComprehend20171127StartDocumentClassificationJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.StartDocumentClassificationJob',
  postXAmzTargetComprehend20171127StartDocumentClassificationJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
