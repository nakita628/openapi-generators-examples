import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AuthTokenInputSchema, UserUpdateInputSchema } from '../components'

export const userHandler = new Hono()
  .get(
    '/user',
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user',
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', UserUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/api-keys',
    sValidator(
      'query',
      type({
        'search?': 'string',
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/api-keys',
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', AuthTokenInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/api-keys/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post('/user/otp/app', (c) => { throw new Error('Not implemented') })
  .delete('/user/otp/app', (c) => { throw new Error('Not implemented') })
  .get('/user/otp/recovery-codes', (c) => { throw new Error('Not implemented') })
  .post('/user/otp/recovery-codes', (c) => { throw new Error('Not implemented') })
  .post('/user/otp/sms', (c) => { throw new Error('Not implemented') })
  .delete('/user/otp/sms', (c) => { throw new Error('Not implemented') })
  .post('/user/otp/sms/receive', (c) => { throw new Error('Not implemented') })
  .post('/user/otp/verify/:otp', sValidator('param', type({ otp: 'string' })), (c) => { throw new Error('Not implemented') })
