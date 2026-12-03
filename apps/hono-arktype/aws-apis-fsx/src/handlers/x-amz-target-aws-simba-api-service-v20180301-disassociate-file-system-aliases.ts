import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DisassociateFileSystemAliasesRequestSchema } from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301DisassociateFileSystemAliasesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DisassociateFileSystemAliases',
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
        'x-amz-target': "'AWSSimbaAPIService_v20180301.DisassociateFileSystemAliases'",
      }),
    ),
    sValidator('json', DisassociateFileSystemAliasesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
