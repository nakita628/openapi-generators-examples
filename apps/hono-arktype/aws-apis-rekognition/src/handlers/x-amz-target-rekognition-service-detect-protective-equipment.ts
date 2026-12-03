import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DetectProtectiveEquipmentRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceDetectProtectiveEquipmentHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DetectProtectiveEquipment',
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
      'x-amz-target': "'RekognitionService.DetectProtectiveEquipment'",
    }),
  ),
  sValidator('json', DetectProtectiveEquipmentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
