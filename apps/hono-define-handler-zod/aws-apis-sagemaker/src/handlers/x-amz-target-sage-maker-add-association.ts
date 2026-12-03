import { Hono } from 'hono'
import { postXAmzTargetSageMakerAddAssociationHandler } from '../routes'

export const xAmzTargetSageMakerAddAssociationHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.AddAssociation',
  postXAmzTargetSageMakerAddAssociationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
