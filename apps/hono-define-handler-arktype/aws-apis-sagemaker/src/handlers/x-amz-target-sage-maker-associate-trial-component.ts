import { Hono } from 'hono'
import { postXAmzTargetSageMakerAssociateTrialComponentHandler } from '../routes'

export const xAmzTargetSageMakerAssociateTrialComponentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.AssociateTrialComponent',
  postXAmzTargetSageMakerAssociateTrialComponentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
