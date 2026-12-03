import { Hono } from 'hono'
import { postXAmzTargetSageMakerStopHyperParameterTuningJobHandler } from '../routes'

export const xAmzTargetSageMakerStopHyperParameterTuningJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopHyperParameterTuningJob',
  postXAmzTargetSageMakerStopHyperParameterTuningJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
