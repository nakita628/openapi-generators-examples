import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteTaskRequestSchema } from '../components'

export const xAmzTargetFmrsServiceDeleteTaskHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DeleteTask',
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
      'x-amz-target': "'FmrsService.DeleteTask'",
    }),
  ),
  sValidator('json', DeleteTaskRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
