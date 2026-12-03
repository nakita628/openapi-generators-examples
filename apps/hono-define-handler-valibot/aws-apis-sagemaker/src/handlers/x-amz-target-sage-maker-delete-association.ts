import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteAssociationHandler } from '../routes'

export const xAmzTargetSageMakerDeleteAssociationHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteAssociation',
  postXAmzTargetSageMakerDeleteAssociationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
