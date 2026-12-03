import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersHandler = new Hono()
  .get('/users/', (c) => { throw new Error('Not implemented') })
  .get('/users/:user_id/', sValidator('param', type({ user_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:user_id/',
    sValidator('param', type({ user_id: 'string' })),
    sValidator(
      'json',
      type({
        attributes: type({
          active: type('boolean').describe('Whether or not the user is an active user.'),
          date_registered: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the user registered their account, as an iso8601 formatted timestamp.',
          ),
          'family_name?': type('string').describe(
            'The family name of the user, used for bibliographic citations.',
          ),
          full_name: type('string').describe(
            'The full name of the user, used for display on the OSF.',
          ),
          'given_name?': type('string').describe(
            'The given name of the user, used for bibliographic citations.',
          ),
          'locale?': type('string').describe("The user's locale, e.g. 'en_US'."),
          'middle_names?': type('string').describe(
            'The middle names of the user, used for bibliographic citations.',
          ),
          'suffix?': type('string').describe(
            'The suffix of the user, used for bibliographic citations.',
          ),
          'timezone?': type('string').describe("The user's timezone, e.g. 'Etc/UTC'."),
        }).describe('The properties of the user entity.'),
        id: type('string').describe('The unique identifier of the user entity.'),
        links: type({
          'html?': type('string.url').describe("A link to the user's profile page on the OSF."),
          'profile_image?': type('string.url').describe("A link to the user's profile image."),
        }).describe('URLs to alternative representations of the user entity.'),
        relationships: type({
          'institutions?': type('string').describe(
            'A link to the list of institutions the user is affiliated with.',
          ),
          'nodes?': type('string').describe(
            'A link to the list of nodes the user is a contributor to.',
          ),
        }).describe(
          'URLs to other entities or entity collections that have a relationship to the user entity.',
        ),
        type: type('string').describe('The type identifier of the user entity (`users`).'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:user_id/addons/', sValidator('param', type({ user_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:user_id/addons/:provider/',
    sValidator('param', type({ user_id: 'string', provider: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/addons/:provider/accounts/',
    sValidator('param', type({ user_id: 'string', provider: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/addons/:provider/accounts/:account_id/',
    sValidator('param', type({ user_id: 'string', provider: 'string', account_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:user_id/institutions/', sValidator('param', type({ user_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/users/:user_id/nodes/', sValidator('param', type({ user_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/users/:user_id/preprints/', sValidator('param', type({ user_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:user_id/registrations/',
    sValidator('param', type({ user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
