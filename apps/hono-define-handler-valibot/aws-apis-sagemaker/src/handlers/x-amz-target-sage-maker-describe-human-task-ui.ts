import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeHumanTaskUiHandler } from '../routes'

export const xAmzTargetSageMakerDescribeHumanTaskUiHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeHumanTaskUi',
  postXAmzTargetSageMakerDescribeHumanTaskUiHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
