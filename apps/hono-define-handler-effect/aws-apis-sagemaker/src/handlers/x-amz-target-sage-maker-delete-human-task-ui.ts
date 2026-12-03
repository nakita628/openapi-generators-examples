import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteHumanTaskUiHandler } from '../routes'

export const xAmzTargetSageMakerDeleteHumanTaskUiHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteHumanTaskUi',
  postXAmzTargetSageMakerDeleteHumanTaskUiHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
