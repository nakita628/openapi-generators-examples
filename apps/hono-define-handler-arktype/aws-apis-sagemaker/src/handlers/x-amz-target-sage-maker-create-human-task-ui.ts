import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateHumanTaskUiHandler } from '../routes'

export const xAmzTargetSageMakerCreateHumanTaskUiHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateHumanTaskUi',
  postXAmzTargetSageMakerCreateHumanTaskUiHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
