import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateLabelGroupRequestSchema } from '../components'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceUpdateLabelGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateLabelGroup',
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
      'x-amz-target': "'AWSLookoutEquipmentFrontendService.UpdateLabelGroup'",
    }),
  ),
  sValidator('json', UpdateLabelGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
