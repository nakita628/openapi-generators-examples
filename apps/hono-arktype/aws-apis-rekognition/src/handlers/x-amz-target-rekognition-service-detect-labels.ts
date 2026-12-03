import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DetectLabelsRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceDetectLabelsHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DetectLabels',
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
      'x-amz-target': "'RekognitionService.DetectLabels'",
    }),
  ),
  sValidator('json', DetectLabelsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
