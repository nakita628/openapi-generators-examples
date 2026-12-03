import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateTaskRequestSchema } from '../components'

export const xAmzTargetFmrsServiceCreateTaskHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateTask',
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
      'x-amz-target': "'FmrsService.CreateTask'",
    }),
  ),
  sValidator('json', CreateTaskRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
