import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateDataRepositoryAssociationRequestSchema } from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301CreateDataRepositoryAssociationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateDataRepositoryAssociation',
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
        'x-amz-target': "'AWSSimbaAPIService_v20180301.CreateDataRepositoryAssociation'",
      }),
    ),
    sValidator('json', CreateDataRepositoryAssociationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
