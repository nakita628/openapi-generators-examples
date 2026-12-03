import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301AssociateFileSystemAliasesHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301AssociateFileSystemAliasesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.AssociateFileSystemAliases',
    postXAmzTargetAWSSimbaAPIServiceV20180301AssociateFileSystemAliasesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
