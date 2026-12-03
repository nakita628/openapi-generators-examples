import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EventSchema } from '../components'

export const _20140605Handler = new Hono().post(
  '/2014-06-05/events#x-amz-Client-Context',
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
      'x-amz-client-context': 'string',
      'x-amz-client-context-encoding?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({ events: type(EventSchema).array().describe('An array of Event JSON objects') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
