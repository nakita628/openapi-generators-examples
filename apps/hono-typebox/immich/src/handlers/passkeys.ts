import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  PasskeyAuthenticationFinishDtoSchema,
  PasskeyRegistrationFinishDtoSchema,
  PasskeyUpdateDtoSchema,
} from '../components'

export const passkeysHandler = new Hono()
  .get(
    '/passkeys',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(
          Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/passkeys/authentication/finish',
    tbValidator('json', PasskeyAuthenticationFinishDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/passkeys/authentication/start', (c) => { throw new Error('Not implemented') })
  .post(
    '/passkeys/registration/finish',
    tbValidator('json', PasskeyRegistrationFinishDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/passkeys/registration/start', (c) => { throw new Error('Not implemented') })
  .get(
    '/passkeys/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/passkeys/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/passkeys/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    tbValidator('json', PasskeyUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
