import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127StopTrainingDocumentClassifierHandler } from '../routes'

export const xAmzTargetComprehend20171127StopTrainingDocumentClassifierHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.StopTrainingDocumentClassifier',
  postXAmzTargetComprehend20171127StopTrainingDocumentClassifierHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
