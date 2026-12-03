import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersHandler = new Hono()
  .get('/users', sValidator('query', z.object({ name: z.string().max(2048) })), (c) => { throw new Error('Not implemented') })
  .get('/users/labels', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/labels',
    sValidator(
      'form',
      z.object({ label: z.string().max(2048).meta({ description: 'The label value to add' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/labels/:labelId',
    sValidator('param', z.object({ labelId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/list',
    sValidator(
      'query',
      z.object({
        name: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(2048)),
        ),
        returnFullUserInfo: z.stringbool().default(false).exactOptional(),
        secondaryLookup: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/presence',
    sValidator(
      'query',
      z.object({
        userIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(6500)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/presence',
    sValidator(
      'form',
      z.object({
        clearDND: z
          .stringbool()
          .default(false)
          .meta({ description: 'Clear the DND of the user.' })
          .exactOptional(),
        dndUntil: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Timestamp until the DND state of the user is active. This field is mandatory when the state is set to DND.',
          })
          .exactOptional(),
        state: z.string().max(2048).meta({ description: "The user's presence." }),
        statusMessage: z
          .string()
          .max(2048)
          .meta({
            description: 'An optional status message that is displayed instead of the location',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/profile', (c) => { throw new Error('Not implemented') })
  .put(
    '/users/profile',
    sValidator(
      'form',
      z.object({
        firstname: z
          .string()
          .max(128)
          .meta({ description: 'The new firstname of the user' })
          .exactOptional(),
        jobTitle: z
          .string()
          .max(128)
          .meta({ description: 'The new job title of the user' })
          .exactOptional(),
        lastname: z
          .string()
          .max(128)
          .meta({ description: 'The new lastname of the user' })
          .exactOptional(),
        locale: z
          .enum([
            'EN_US',
            'DE_DE',
            'EN_GB',
            'ES_ES',
            'FR_FR',
            'IT_IT',
            'RU_RU',
            'ZH_HANS_CN',
            'PT_BR',
            'NL_NL',
            'CA_ES',
          ])
          .meta({
            description:
              'The new locale of the user. One of EN_US, DE_DE, EN_GB, ES_ES, FR_FR, IT_IT, RU_RU, ZH_HANS_CN.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/supportinfo', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:emailAddress/getUserByEmail',
    sValidator('param', z.object({ emailAddress: z.string().max(2048) })),
    sValidator('query', z.object({ secondaryLookup: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:id', sValidator('param', z.object({ id: z.string().max(2048) })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:id/presence',
    sValidator('param', z.object({ id: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
