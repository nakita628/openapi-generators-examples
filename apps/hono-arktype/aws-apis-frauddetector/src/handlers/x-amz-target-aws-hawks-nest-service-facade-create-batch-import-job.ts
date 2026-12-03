import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateBatchImportJobRequestSchema } from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeCreateBatchImportJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateBatchImportJob',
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
      'x-amz-target': "'AWSHawksNestServiceFacade.CreateBatchImportJob'",
    }),
  ),
  sValidator('json', CreateBatchImportJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
