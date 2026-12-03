import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartReportCreationInputSchema } from '../components'

export const xAmzTargetResourceGroupsTaggingApi20170126StartReportCreationHandler = new Hono().post(
  '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation',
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
      'x-amz-target': "'ResourceGroupsTaggingAPI_20170126.StartReportCreation'",
    }),
  ),
  sValidator('json', StartReportCreationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
