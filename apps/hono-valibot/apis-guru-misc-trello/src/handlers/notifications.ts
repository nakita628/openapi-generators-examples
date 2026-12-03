import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { NotificationsSchema, NotificationsUnreadSchema } from '../components'

export const notificationsHandler = new Hono()
  .post(
    '/notifications/all/read',
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification',
    sValidator('param', v.object({ idNotification: v.string() })),
    sValidator(
      'query',
      v.object({
        display: v.optional(v.string()),
        entities: v.optional(v.string()),
        fields: v.optional(v.string(), 'all'),
        memberCreator: v.optional(v.string()),
        memberCreator_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        board: v.optional(v.string()),
        board_fields: v.optional(v.string(), 'name'),
        list: v.optional(v.string()),
        card: v.optional(v.string()),
        card_fields: v.optional(v.string(), 'name'),
        organization: v.optional(v.string()),
        organization_fields: v.optional(v.string(), 'displayName'),
        member: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        key: v.string(),
        token: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/:idNotification',
    sValidator('param', v.object({ idNotification: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', NotificationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/board',
    sValidator('param', v.object({ idNotification: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/board/:field',
    sValidator('param', v.object({ idNotification: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/card',
    sValidator('param', v.object({ idNotification: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/card/:field',
    sValidator('param', v.object({ idNotification: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/display',
    sValidator('param', v.object({ idNotification: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/entities',
    sValidator('param', v.object({ idNotification: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/list',
    sValidator('param', v.object({ idNotification: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/list/:field',
    sValidator('param', v.object({ idNotification: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/member',
    sValidator('param', v.object({ idNotification: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/member/:field',
    sValidator('param', v.object({ idNotification: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/memberCreator',
    sValidator('param', v.object({ idNotification: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/memberCreator/:field',
    sValidator('param', v.object({ idNotification: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/organization',
    sValidator('param', v.object({ idNotification: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/organization/:field',
    sValidator('param', v.object({ idNotification: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/:idNotification/unread',
    sValidator('param', v.object({ idNotification: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', NotificationsUnreadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/:field',
    sValidator('param', v.object({ idNotification: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
