import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const requestApiKeyHandler = new Hono().post(
  '/requestApiKey',
  sValidator(
    'form',
    z.object({
      apiKey_l1: z.string().meta({ description: 'Api Key for client', examples: ['qNahlSrEaduQ'] }),
      apiKey_l2: z
        .string()
        .meta({ description: 'Integration Partner Api Key', examples: ['eCqMeAfaDBWG'] }),
      email: z.string().meta({ description: 'User email', examples: ['abcd@gmail.com'] }),
      password: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'User password', examples: [234] }),
      userFirstName: z.string().meta({ description: 'User first name', examples: ['usman'] }),
      userLastName: z.string().meta({ description: 'User last name', examples: ['ch'] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
