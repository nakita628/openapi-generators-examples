import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateImageVersionHandler } from '../routes'

export const xAmzTargetSageMakerCreateImageVersionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateImageVersion',
  postXAmzTargetSageMakerCreateImageVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
