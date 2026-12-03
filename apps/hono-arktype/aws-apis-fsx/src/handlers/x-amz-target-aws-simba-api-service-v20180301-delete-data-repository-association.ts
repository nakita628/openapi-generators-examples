import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteDataRepositoryAssociationRequestSchema } from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301DeleteDataRepositoryAssociationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteDataRepositoryAssociation',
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
        'x-amz-target': "'AWSSimbaAPIService_v20180301.DeleteDataRepositoryAssociation'",
      }),
    ),
    sValidator('json', DeleteDataRepositoryAssociationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
