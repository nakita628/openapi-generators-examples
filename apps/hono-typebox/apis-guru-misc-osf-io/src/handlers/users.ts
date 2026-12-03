import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const usersHandler = new Hono()
  .get('/users/', (c) => { throw new Error('Not implemented') })
  .get('/users/:user_id/', tbValidator('param', Type.Object({ user_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:user_id/',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          attributes: Type.Object(
            {
              active: Type.Boolean({
                description: 'Whether or not the user is an active user.',
                readOnly: true,
              }),
              date_registered: Type.String({
                format: 'date-time',
                description:
                  'The time at which the user registered their account, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
              family_name: Type.Optional(
                Type.String({
                  description: 'The family name of the user, used for bibliographic citations.',
                  readOnly: false,
                }),
              ),
              full_name: Type.String({
                description: 'The full name of the user, used for display on the OSF.',
                readOnly: false,
              }),
              given_name: Type.Optional(
                Type.String({
                  description: 'The given name of the user, used for bibliographic citations.',
                  readOnly: false,
                }),
              ),
              locale: Type.Optional(
                Type.String({ description: "The user's locale, e.g. 'en_US'.", readOnly: false }),
              ),
              middle_names: Type.Optional(
                Type.String({
                  description: 'The middle names of the user, used for bibliographic citations.',
                  readOnly: false,
                }),
              ),
              suffix: Type.Optional(
                Type.String({
                  description: 'The suffix of the user, used for bibliographic citations.',
                  readOnly: false,
                }),
              ),
              timezone: Type.Optional(
                Type.String({
                  description: "The user's timezone, e.g. 'Etc/UTC'.",
                  readOnly: false,
                }),
              ),
            },
            { description: 'The properties of the user entity.', readOnly: false },
          ),
          id: Type.String({
            description: 'The unique identifier of the user entity.',
            readOnly: true,
          }),
          links: Type.Object(
            {
              html: Type.Optional(
                Type.String({
                  description: "A link to the user's profile page on the OSF.",
                  readOnly: true,
                }),
              ),
              profile_image: Type.Optional(
                Type.String({ description: "A link to the user's profile image.", readOnly: true }),
              ),
            },
            {
              description: 'URLs to alternative representations of the user entity.',
              readOnly: true,
            },
          ),
          relationships: Type.Object(
            {
              institutions: Type.Optional(
                Type.String({
                  description: 'A link to the list of institutions the user is affiliated with.',
                  readOnly: true,
                }),
              ),
              nodes: Type.Optional(
                Type.String({
                  description: 'A link to the list of nodes the user is a contributor to.',
                  readOnly: true,
                }),
              ),
            },
            {
              description:
                'URLs to other entities or entity collections that have a relationship to the user entity.',
              readOnly: true,
            },
          ),
          type: Type.String({
            description: 'The type identifier of the user entity (`users`).',
            readOnly: true,
          }),
        },
        {
          examples: [
            {
              data: {
                attributes: { full_name: 'Casey M. Rollins', middle_names: 'Marie' },
                id: '{user_id}',
                type: 'users',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/addons/',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/addons/:provider/',
    tbValidator('param', Type.Object({ user_id: Type.String(), provider: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/addons/:provider/accounts/',
    tbValidator('param', Type.Object({ user_id: Type.String(), provider: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/addons/:provider/accounts/:account_id/',
    tbValidator(
      'param',
      Type.Object({ user_id: Type.String(), provider: Type.String(), account_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/institutions/',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/nodes/',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/preprints/',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/registrations/',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
