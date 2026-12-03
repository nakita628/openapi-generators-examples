import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301DisassociateFileSystemAliasesHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301DisassociateFileSystemAliasesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DisassociateFileSystemAliases',
    postXAmzTargetAWSSimbaAPIServiceV20180301DisassociateFileSystemAliasesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
