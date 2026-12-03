import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateTrainingJobHandler } from '../routes'

export const xAmzTargetSageMakerCreateTrainingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateTrainingJob',
  postXAmzTargetSageMakerCreateTrainingJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
