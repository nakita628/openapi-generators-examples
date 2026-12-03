import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersHandler = new Hono()
  .get('/users/', (c) => { throw new Error('Not implemented') })
  .get('/users/:user_id/', sValidator('param', z.object({ user_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:user_id/',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          attributes: z
            .object({
              active: z
                .boolean()
                .meta({
                  description: 'Whether or not the user is an active user.',
                  readOnly: true,
                }),
              date_registered: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the user registered their account, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              family_name: z
                .string()
                .meta({
                  description: 'The family name of the user, used for bibliographic citations.',
                  readOnly: false,
                })
                .exactOptional(),
              full_name: z
                .string()
                .meta({
                  description: 'The full name of the user, used for display on the OSF.',
                  readOnly: false,
                }),
              given_name: z
                .string()
                .meta({
                  description: 'The given name of the user, used for bibliographic citations.',
                  readOnly: false,
                })
                .exactOptional(),
              locale: z
                .string()
                .meta({ description: "The user's locale, e.g. 'en_US'.", readOnly: false })
                .exactOptional(),
              middle_names: z
                .string()
                .meta({
                  description: 'The middle names of the user, used for bibliographic citations.',
                  readOnly: false,
                })
                .exactOptional(),
              suffix: z
                .string()
                .meta({
                  description: 'The suffix of the user, used for bibliographic citations.',
                  readOnly: false,
                })
                .exactOptional(),
              timezone: z
                .string()
                .meta({ description: "The user's timezone, e.g. 'Etc/UTC'.", readOnly: false })
                .exactOptional(),
            })
            .meta({ description: 'The properties of the user entity.', readOnly: false }),
          id: z
            .string()
            .meta({ description: 'The unique identifier of the user entity.', readOnly: true }),
          links: z
            .object({
              html: z
                .url()
                .meta({
                  description: "A link to the user's profile page on the OSF.",
                  readOnly: true,
                })
                .exactOptional(),
              profile_image: z
                .url()
                .meta({ description: "A link to the user's profile image.", readOnly: true })
                .exactOptional(),
            })
            .meta({
              description: 'URLs to alternative representations of the user entity.',
              readOnly: true,
            }),
          relationships: z
            .object({
              institutions: z
                .string()
                .meta({
                  description: 'A link to the list of institutions the user is affiliated with.',
                  readOnly: true,
                })
                .exactOptional(),
              nodes: z
                .string()
                .meta({
                  description: 'A link to the list of nodes the user is a contributor to.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description:
                'URLs to other entities or entity collections that have a relationship to the user entity.',
              readOnly: true,
            }),
          type: z
            .string()
            .meta({
              description: 'The type identifier of the user entity (`users`).',
              readOnly: true,
            }),
        })
        .meta({
          examples: [
            {
              data: {
                attributes: { full_name: 'Casey M. Rollins', middle_names: 'Marie' },
                id: '{user_id}',
                type: 'users',
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:user_id/addons/', sValidator('param', z.object({ user_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:user_id/addons/:provider/',
    sValidator('param', z.object({ user_id: z.string(), provider: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/addons/:provider/accounts/',
    sValidator('param', z.object({ user_id: z.string(), provider: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/addons/:provider/accounts/:account_id/',
    sValidator(
      'param',
      z.object({ user_id: z.string(), provider: z.string(), account_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/institutions/',
    sValidator('param', z.object({ user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:user_id/nodes/', sValidator('param', z.object({ user_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:user_id/preprints/',
    sValidator('param', z.object({ user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/registrations/',
    sValidator('param', z.object({ user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
