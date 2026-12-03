import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v1Handler = new Hono()
  .get(
    '/v1/verification/result',
    sValidator(
      'query',
      type({ tran_id: 'string', key: 'string', 'format?': "'json' | 'xml'", otp: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/verification/send',
    sValidator(
      'query',
      type({
        'country_code?': 'string',
        'format?': "'json' | 'xml'",
        tel: 'string',
        key: 'string',
        'mesg?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
