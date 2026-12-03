import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const jsonHandler = new Hono()
  .get(
    '/json/email/:YOUR_API_KEY_HERE/:USER_EMAIL_HERE',
    tbValidator(
      'param',
      Type.Object({
        YOUR_API_KEY_HERE: Type.String({ examples: ['asd24#sdfs322#'] }),
        USER_EMAIL_HERE: Type.String({ examples: ['example@example.com'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/json/phone/:YOUR_API_KEY_HERE/:USER_PHONE_HERE',
    tbValidator(
      'param',
      Type.Object({
        YOUR_API_KEY_HERE: Type.String({ examples: ['asd24#sdfs322#'] }),
        USER_PHONE_HERE: Type.String({ examples: ['18007132618'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ country: Type.Optional(Type.String({ examples: ['UK'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/json/url/:YOUR_API_KEY_HERE/:URL_HERE',
    tbValidator(
      'param',
      Type.Object({
        YOUR_API_KEY_HERE: Type.String({ examples: ['asd24#sdfs322#'] }),
        URL_HERE: Type.String({ examples: ['https%3A%2F%2Fgoogle.com'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
