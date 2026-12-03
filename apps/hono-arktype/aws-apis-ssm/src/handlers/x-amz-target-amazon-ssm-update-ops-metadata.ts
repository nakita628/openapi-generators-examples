import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateOpsMetadataRequestSchema } from '../components'

export const xAmzTargetAmazonSsmUpdateOpsMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateOpsMetadata',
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
      'x-amz-target': "'AmazonSSM.UpdateOpsMetadata'",
    }),
  ),
  sValidator('json', UpdateOpsMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
