import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutQueryDefinitionRequestSchema } from '../components'

export const xAmzTargetLogs20140328PutQueryDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.PutQueryDefinition',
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
      'x-amz-target': "'Logs_20140328.PutQueryDefinition'",
    }),
  ),
  sValidator('json', PutQueryDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
