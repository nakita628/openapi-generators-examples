import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateAgentRequestSchema } from '../components'

export const xAmzTargetFmrsServiceCreateAgentHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateAgent',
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
      'x-amz-target': "'FmrsService.CreateAgent'",
    }),
  ),
  sValidator('json', CreateAgentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
