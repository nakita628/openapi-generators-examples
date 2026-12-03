import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301DeleteDataRepositoryAssociationHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301DeleteDataRepositoryAssociationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteDataRepositoryAssociation',
    postXAmzTargetAWSSimbaAPIServiceV20180301DeleteDataRepositoryAssociationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
