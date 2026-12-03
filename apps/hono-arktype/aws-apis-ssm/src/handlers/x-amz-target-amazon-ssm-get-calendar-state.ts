import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetCalendarStateRequestSchema } from '../components'

export const xAmzTargetAmazonSsmGetCalendarStateHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetCalendarState',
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
      'x-amz-target': "'AmazonSSM.GetCalendarState'",
    }),
  ),
  sValidator('json', GetCalendarStateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
