import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DistributeDatasetEntriesRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceDistributeDatasetEntriesHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DistributeDatasetEntries',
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
      'x-amz-target': "'RekognitionService.DistributeDatasetEntries'",
    }),
  ),
  sValidator('json', DistributeDatasetEntriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
