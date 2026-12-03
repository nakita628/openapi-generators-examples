import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateProjectRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceCreateProjectHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.CreateProject',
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
      'x-amz-target': "'RekognitionService.CreateProject'",
    }),
  ),
  sValidator('json', CreateProjectRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
