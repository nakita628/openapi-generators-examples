import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteLabelGroupRequestSchema } from '../components'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceDeleteLabelGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabelGroup',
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
      'x-amz-target': "'AWSLookoutEquipmentFrontendService.DeleteLabelGroup'",
    }),
  ),
  sValidator('json', DeleteLabelGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
