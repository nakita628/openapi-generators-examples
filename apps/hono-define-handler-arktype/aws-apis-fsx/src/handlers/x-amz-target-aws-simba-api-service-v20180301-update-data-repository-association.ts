import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301UpdateDataRepositoryAssociationHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301UpdateDataRepositoryAssociationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.UpdateDataRepositoryAssociation',
    postXAmzTargetAWSSimbaAPIServiceV20180301UpdateDataRepositoryAssociationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
