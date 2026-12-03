import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateProjectVersionRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceCreateProjectVersionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.CreateProjectVersion',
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
      'x-amz-target': "'RekognitionService.CreateProjectVersion'",
    }),
  ),
  sValidator('json', CreateProjectVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
