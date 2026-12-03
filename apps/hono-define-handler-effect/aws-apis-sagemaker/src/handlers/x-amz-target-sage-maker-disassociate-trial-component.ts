import { Hono } from 'hono'
import { postXAmzTargetSageMakerDisassociateTrialComponentHandler } from '../routes'

export const xAmzTargetSageMakerDisassociateTrialComponentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DisassociateTrialComponent',
  postXAmzTargetSageMakerDisassociateTrialComponentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
