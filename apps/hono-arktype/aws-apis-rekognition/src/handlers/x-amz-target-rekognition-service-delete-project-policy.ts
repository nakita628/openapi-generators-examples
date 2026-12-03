import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteProjectPolicyRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceDeleteProjectPolicyHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DeleteProjectPolicy',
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
      'x-amz-target': "'RekognitionService.DeleteProjectPolicy'",
    }),
  ),
  sValidator('json', DeleteProjectPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
