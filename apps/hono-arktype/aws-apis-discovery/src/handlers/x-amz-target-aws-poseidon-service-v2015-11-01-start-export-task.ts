import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartExportTaskRequestSchema } from '../components'

export const xAmzTargetAwsPoseidonServiceV20151101StartExportTaskHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask',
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
      'x-amz-target': "'AWSPoseidonService_V2015_11_01.StartExportTask'",
    }),
  ),
  sValidator('json', StartExportTaskRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
