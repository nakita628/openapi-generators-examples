import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AuthTokenInputSchema, UserUpdateInputSchema } from '../components'

export const userHandler = new Hono()
  .get(
    '/user',
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user',
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', UserUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/api-keys',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/api-keys',
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', AuthTokenInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/api-keys/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post('/user/otp/app', (c) => { throw new Error('Not implemented') })
  .delete('/user/otp/app', (c) => { throw new Error('Not implemented') })
  .get('/user/otp/recovery-codes', (c) => { throw new Error('Not implemented') })
  .post('/user/otp/recovery-codes', (c) => { throw new Error('Not implemented') })
  .post('/user/otp/sms', (c) => { throw new Error('Not implemented') })
  .delete('/user/otp/sms', (c) => { throw new Error('Not implemented') })
  .post('/user/otp/sms/receive', (c) => { throw new Error('Not implemented') })
  .post('/user/otp/verify/:otp', sValidator('param', z.object({ otp: z.string() })), (c) => { throw new Error('Not implemented') })
