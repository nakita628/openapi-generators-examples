import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AssociateFileSystemAliasesRequestSchema } from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301AssociateFileSystemAliasesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.AssociateFileSystemAliases',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSSimbaAPIService_v20180301.AssociateFileSystemAliases'",
      }),
    ),
    sValidator('json', AssociateFileSystemAliasesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
