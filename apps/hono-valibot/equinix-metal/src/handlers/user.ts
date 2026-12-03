import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AuthTokenInputSchema, UserUpdateInputSchema } from '../components'

export const userHandler = new Hono()
  .get(
    '/user',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          exclude: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          exclude: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator('json', UserUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/api-keys',
    sValidator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/api-keys',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator('json', AuthTokenInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/api-keys/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/user/otp/app', (c) => { throw new Error('Not implemented') })
  .delete('/user/otp/app', (c) => { throw new Error('Not implemented') })
  .get('/user/otp/recovery-codes', (c) => { throw new Error('Not implemented') })
  .post('/user/otp/recovery-codes', (c) => { throw new Error('Not implemented') })
  .post('/user/otp/sms', (c) => { throw new Error('Not implemented') })
  .delete('/user/otp/sms', (c) => { throw new Error('Not implemented') })
  .post('/user/otp/sms/receive', (c) => { throw new Error('Not implemented') })
  .post('/user/otp/verify/:otp', sValidator('param', v.object({ otp: v.string() })), (c) => { throw new Error('Not implemented') })
