import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const jsonHandler = new Hono()
  .get(
    '/json/email/:YOUR_API_KEY_HERE/:USER_EMAIL_HERE',
    sValidator(
      'param',
      z.object({
        YOUR_API_KEY_HERE: z.string().meta({ examples: ['asd24#sdfs322#'] }),
        USER_EMAIL_HERE: z.string().meta({ examples: ['example@example.com'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/json/phone/:YOUR_API_KEY_HERE/:USER_PHONE_HERE',
    sValidator(
      'param',
      z.object({
        YOUR_API_KEY_HERE: z.string().meta({ examples: ['asd24#sdfs322#'] }),
        USER_PHONE_HERE: z.string().meta({ examples: ['18007132618'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        country: z
          .string()
          .meta({ examples: ['UK'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/json/url/:YOUR_API_KEY_HERE/:URL_HERE',
    sValidator(
      'param',
      z.object({
        YOUR_API_KEY_HERE: z.string().meta({ examples: ['asd24#sdfs322#'] }),
        URL_HERE: z.string().meta({ examples: ['https%3A%2F%2Fgoogle.com'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
