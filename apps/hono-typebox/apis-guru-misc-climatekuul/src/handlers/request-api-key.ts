import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const requestApiKeyHandler = new Hono().post(
  '/requestApiKey',
  tbValidator(
    'form',
    Type.Object({
      apiKey_l1: Type.String({ description: 'Api Key for client', examples: ['qNahlSrEaduQ'] }),
      apiKey_l2: Type.String({
        description: 'Integration Partner Api Key',
        examples: ['eCqMeAfaDBWG'],
      }),
      email: Type.String({ description: 'User email', examples: ['abcd@gmail.com'] }),
      password: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      userFirstName: Type.String({ description: 'User first name', examples: ['usman'] }),
      userLastName: Type.String({ description: 'User last name', examples: ['ch'] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
