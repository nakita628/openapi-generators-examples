import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const jsonHandler = new Hono()
  .get(
    '/json/email/:YOUR_API_KEY_HERE/:USER_EMAIL_HERE',
    sValidator(
      'param',
      v.object({
        YOUR_API_KEY_HERE: v.pipe(v.string(), v.metadata({ examples: ['asd24#sdfs322#'] })),
        USER_EMAIL_HERE: v.pipe(v.string(), v.metadata({ examples: ['example@example.com'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/json/phone/:YOUR_API_KEY_HERE/:USER_PHONE_HERE',
    sValidator(
      'param',
      v.object({
        YOUR_API_KEY_HERE: v.pipe(v.string(), v.metadata({ examples: ['asd24#sdfs322#'] })),
        USER_PHONE_HERE: v.pipe(v.string(), v.metadata({ examples: ['18007132618'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ country: v.pipe(v.string(), v.metadata({ examples: ['UK'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/json/url/:YOUR_API_KEY_HERE/:URL_HERE',
    sValidator(
      'param',
      v.object({
        YOUR_API_KEY_HERE: v.pipe(v.string(), v.metadata({ examples: ['asd24#sdfs322#'] })),
        URL_HERE: v.pipe(v.string(), v.metadata({ examples: ['https%3A%2F%2Fgoogle.com'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
