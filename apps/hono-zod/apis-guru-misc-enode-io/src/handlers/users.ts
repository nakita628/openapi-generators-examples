import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersHandler = new Hono()
  .delete('/users/:userId', sValidator('param', z.object({ userId: z.string().min(1) })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/users/:userId/authorization',
    sValidator('param', z.object({ userId: z.string().min(1) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/link',
    sValidator('param', z.object({ userId: z.string().min(1) })),
    sValidator(
      'json',
      z.object({
        forceLanguage: z
          .string()
          .meta({
            description:
              "BCP47 language code - Force the Link UI to prefer the specified language. If omitted, the UI will default to the user's browser default language.",
            examples: ['nb-NO'],
          })
          .exactOptional(),
        linkMultiple: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Allow multiple car vendors to be linked during a single Link session. Automatically disabled if `vendor` is set.',
          })
          .exactOptional(),
        userImage: z
          .string()
          .meta({
            description:
              'Full URL to an image that the user would recognize as being their own. This URL is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.',
            examples: ['https://cdn.website.example/user/x/profile.jpg'],
          })
          .exactOptional(),
        userName: z
          .string()
          .meta({
            description:
              "The User's first name, full name, or other identifier that the user would recognize as being their own. This name is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.",
            examples: ['Ola'],
          })
          .exactOptional(),
        vendor: z
          .enum(['TESLA', 'BMW', 'AUDI', 'VOLKSWAGEN', 'HYUNDAI', 'PEUGEOT', 'NISSAN'])
          .meta({
            description:
              'Automatically skip to the credential input screen for this vendor, skipping the Vendor selection menu.',
            examples: ['TESLA'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
