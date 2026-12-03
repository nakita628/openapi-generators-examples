import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SearchUsersRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceSearchUsersHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.SearchUsers',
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
      'x-amz-target': "'RekognitionService.SearchUsers'",
    }),
  ),
  sValidator('json', SearchUsersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
