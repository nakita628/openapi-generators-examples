import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const forgotPasswordHandler = new Hono()
  .put(
    '/forgot-password',
    tbValidator(
      'json',
      Type.Object(
        { username: Type.String({ description: 'Your username.' }) },
        { examples: [{ username: '0F6pKiiuca' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/forgot-password/verify',
    tbValidator(
      'json',
      Type.Object(
        {
          activation_token: Type.String({ description: 'Your email activation token.' }),
          password: Type.String({ description: 'Your new password.' }),
          subaccount_id: Type.Number({ description: 'Your subaccount id.' }),
        },
        {
          examples: [
            {
              activation_token: '9C648BAD-EB7F-4E7E-96BC-B433140C4F1F',
              password: '0F6pKiiuca',
              subaccount_id: 54,
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
