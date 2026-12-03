import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  PasskeyAuthenticationFinishDtoSchema,
  PasskeyRegistrationFinishDtoSchema,
  PasskeyUpdateDtoSchema,
} from '../components'

export const passkeysHandler = new Hono()
  .get(
    '/passkeys',
    sValidator(
      'query',
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/passkeys/authentication/finish',
    sValidator('json', PasskeyAuthenticationFinishDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/passkeys/authentication/start', (c) => { throw new Error('Not implemented') })
  .post(
    '/passkeys/registration/finish',
    sValidator('json', PasskeyRegistrationFinishDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/passkeys/registration/start', (c) => { throw new Error('Not implemented') })
  .get(
    '/passkeys/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/passkeys/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/passkeys/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    ),
    sValidator('json', PasskeyUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
