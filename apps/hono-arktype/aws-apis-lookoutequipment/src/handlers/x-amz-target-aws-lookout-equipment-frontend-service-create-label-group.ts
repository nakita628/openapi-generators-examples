import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateLabelGroupRequestSchema } from '../components'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceCreateLabelGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabelGroup',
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
      'x-amz-target': "'AWSLookoutEquipmentFrontendService.CreateLabelGroup'",
    }),
  ),
  sValidator('json', CreateLabelGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
