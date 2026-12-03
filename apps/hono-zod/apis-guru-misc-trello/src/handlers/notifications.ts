import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { NotificationsSchema, NotificationsUnreadSchema } from '../components'

export const notificationsHandler = new Hono()
  .post(
    '/notifications/all/read',
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification',
    sValidator('param', z.object({ idNotification: z.string() })),
    sValidator(
      'query',
      z.object({
        display: z.string().exactOptional(),
        entities: z.string().exactOptional(),
        fields: z.string().default('all').exactOptional(),
        memberCreator: z.string().exactOptional(),
        memberCreator_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        board: z.string().exactOptional(),
        board_fields: z.string().default('name').exactOptional(),
        list: z.string().exactOptional(),
        card: z.string().exactOptional(),
        card_fields: z.string().default('name').exactOptional(),
        organization: z.string().exactOptional(),
        organization_fields: z.string().default('displayName').exactOptional(),
        member: z.string().exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/:idNotification',
    sValidator('param', z.object({ idNotification: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', NotificationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/board',
    sValidator('param', z.object({ idNotification: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/board/:field',
    sValidator('param', z.object({ idNotification: z.string(), field: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/card',
    sValidator('param', z.object({ idNotification: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/card/:field',
    sValidator('param', z.object({ idNotification: z.string(), field: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/display',
    sValidator('param', z.object({ idNotification: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/entities',
    sValidator('param', z.object({ idNotification: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/list',
    sValidator('param', z.object({ idNotification: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/list/:field',
    sValidator('param', z.object({ idNotification: z.string(), field: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/member',
    sValidator('param', z.object({ idNotification: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/member/:field',
    sValidator('param', z.object({ idNotification: z.string(), field: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/memberCreator',
    sValidator('param', z.object({ idNotification: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/memberCreator/:field',
    sValidator('param', z.object({ idNotification: z.string(), field: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/organization',
    sValidator('param', z.object({ idNotification: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/organization/:field',
    sValidator('param', z.object({ idNotification: z.string(), field: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/:idNotification/unread',
    sValidator('param', z.object({ idNotification: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', NotificationsUnreadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/:field',
    sValidator('param', z.object({ idNotification: z.string(), field: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
