import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127StopTrainingEntityRecognizerHandler } from '../routes'

export const xAmzTargetComprehend20171127StopTrainingEntityRecognizerHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.StopTrainingEntityRecognizer',
  postXAmzTargetComprehend20171127StopTrainingEntityRecognizerHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
