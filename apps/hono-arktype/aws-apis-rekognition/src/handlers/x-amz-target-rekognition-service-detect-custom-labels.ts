import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DetectCustomLabelsRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceDetectCustomLabelsHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DetectCustomLabels',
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
      'x-amz-target': "'RekognitionService.DetectCustomLabels'",
    }),
  ),
  sValidator('json', DetectCustomLabelsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
