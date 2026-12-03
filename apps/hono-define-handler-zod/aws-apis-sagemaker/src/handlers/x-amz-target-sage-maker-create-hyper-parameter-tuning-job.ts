import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateHyperParameterTuningJobHandler } from '../routes'

export const xAmzTargetSageMakerCreateHyperParameterTuningJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob',
  postXAmzTargetSageMakerCreateHyperParameterTuningJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
