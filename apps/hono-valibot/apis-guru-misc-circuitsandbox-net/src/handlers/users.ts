import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator('query', v.object({ name: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/labels', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/labels',
    sValidator(
      'form',
      v.object({
        label: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description('The label value to add'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/labels/:labelId',
    sValidator('param', v.object({ labelId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/list',
    sValidator(
      'query',
      v.object({
        name: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
        ),
        returnFullUserInfo: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        secondaryLookup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/presence',
    sValidator(
      'query',
      v.object({
        userIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.maxCodePoints(6500))),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/presence',
    sValidator(
      'form',
      v.object({
        clearDND: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Clear the DND of the user.'),
        ),
        dndUntil: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Timestamp until the DND state of the user is active. This field is mandatory when the state is set to DND.',
            ),
          ),
        ),
        state: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description("The user's presence."),
        ),
        statusMessage: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('An optional status message that is displayed instead of the location'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/profile', (c) => { throw new Error('Not implemented') })
  .put(
    '/users/profile',
    sValidator(
      'form',
      v.partial(
        v.object({
          firstname: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('The new firstname of the user'),
          ),
          jobTitle: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('The new job title of the user'),
          ),
          lastname: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('The new lastname of the user'),
          ),
          locale: v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'The new locale of the user. One of EN_US, DE_DE, EN_GB, ES_ES, FR_FR, IT_IT, RU_RU, ZH_HANS_CN.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/supportinfo', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:emailAddress/getUserByEmail',
    sValidator('param', v.object({ emailAddress: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          secondaryLookup: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/presence',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
