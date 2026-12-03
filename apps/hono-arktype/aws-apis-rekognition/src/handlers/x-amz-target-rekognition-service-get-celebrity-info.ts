import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetCelebrityInfoRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceGetCelebrityInfoHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.GetCelebrityInfo',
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
      'x-amz-target': "'RekognitionService.GetCelebrityInfo'",
    }),
  ),
  sValidator('json', GetCelebrityInfoRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
