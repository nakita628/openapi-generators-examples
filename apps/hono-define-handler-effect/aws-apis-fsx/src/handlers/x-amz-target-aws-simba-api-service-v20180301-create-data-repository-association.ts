import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryAssociationHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301CreateDataRepositoryAssociationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateDataRepositoryAssociation',
    postXAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryAssociationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
