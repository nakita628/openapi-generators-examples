import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersHandler = new Hono()
  .get('/users/', (c) => { throw new Error('Not implemented') })
  .get('/users/:user_id/', sValidator('param', v.object({ user_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:user_id/',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          attributes: v.pipe(
            v.object({
              active: v.pipe(
                v.boolean(),
                v.description('Whether or not the user is an active user.'),
                v.metadata({ readOnly: true }),
              ),
              date_registered: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The time at which the user registered their account, as an iso8601 formatted timestamp.',
                ),
                v.metadata({ readOnly: true }),
              ),
              family_name: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The family name of the user, used for bibliographic citations.'),
                  v.metadata({ readOnly: false }),
                ),
              ),
              full_name: v.pipe(
                v.string(),
                v.description('The full name of the user, used for display on the OSF.'),
                v.metadata({ readOnly: false }),
              ),
              given_name: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The given name of the user, used for bibliographic citations.'),
                  v.metadata({ readOnly: false }),
                ),
              ),
              locale: v.optional(
                v.pipe(
                  v.string(),
                  v.description("The user's locale, e.g. 'en_US'."),
                  v.metadata({ readOnly: false }),
                ),
              ),
              middle_names: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The middle names of the user, used for bibliographic citations.'),
                  v.metadata({ readOnly: false }),
                ),
              ),
              suffix: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The suffix of the user, used for bibliographic citations.'),
                  v.metadata({ readOnly: false }),
                ),
              ),
              timezone: v.optional(
                v.pipe(
                  v.string(),
                  v.description("The user's timezone, e.g. 'Etc/UTC'."),
                  v.metadata({ readOnly: false }),
                ),
              ),
            }),
            v.description('The properties of the user entity.'),
            v.metadata({ readOnly: false }),
          ),
          id: v.pipe(
            v.string(),
            v.description('The unique identifier of the user entity.'),
            v.metadata({ readOnly: true }),
          ),
          links: v.pipe(
            v.partial(
              v.object({
                html: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description("A link to the user's profile page on the OSF."),
                  v.metadata({ readOnly: true }),
                ),
                profile_image: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description("A link to the user's profile image."),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('URLs to alternative representations of the user entity.'),
            v.metadata({ readOnly: true }),
          ),
          relationships: v.pipe(
            v.partial(
              v.object({
                institutions: v.pipe(
                  v.string(),
                  v.description('A link to the list of institutions the user is affiliated with.'),
                  v.metadata({ readOnly: true }),
                ),
                nodes: v.pipe(
                  v.string(),
                  v.description('A link to the list of nodes the user is a contributor to.'),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description(
              'URLs to other entities or entity collections that have a relationship to the user entity.',
            ),
            v.metadata({ readOnly: true }),
          ),
          type: v.pipe(
            v.string(),
            v.description('The type identifier of the user entity (`users`).'),
            v.metadata({ readOnly: true }),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:user_id/addons/', sValidator('param', v.object({ user_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:user_id/addons/:provider/',
    sValidator('param', v.object({ user_id: v.string(), provider: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/addons/:provider/accounts/',
    sValidator('param', v.object({ user_id: v.string(), provider: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/addons/:provider/accounts/:account_id/',
    sValidator(
      'param',
      v.object({ user_id: v.string(), provider: v.string(), account_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/institutions/',
    sValidator('param', v.object({ user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:user_id/nodes/', sValidator('param', v.object({ user_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:user_id/preprints/',
    sValidator('param', v.object({ user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/registrations/',
    sValidator('param', v.object({ user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
