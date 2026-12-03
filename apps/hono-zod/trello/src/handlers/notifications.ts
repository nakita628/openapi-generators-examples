import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BoardFieldsSchema,
  CardFieldsSchema,
  TrelloIDSchema,
  ListFieldsSchema,
  MemberFieldsSchema,
  NotificationFieldsSchema,
  OrganizationFieldsSchema,
} from '../components'

export const notificationsHandler = new Hono()
  .get(
    '/notifications/:id',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        board: z.stringbool().default(false).exactOptional(),
        board_fields: BoardFieldsSchema.default('name').exactOptional(),
        card: z.stringbool().default(false).exactOptional(),
        card_fields: CardFieldsSchema.default('name').exactOptional(),
        display: z.stringbool().default(false).exactOptional(),
        entities: z.stringbool().default(false).exactOptional(),
        fields: NotificationFieldsSchema.default('all').exactOptional(),
        list: z.stringbool().default(false).exactOptional(),
        member: z.stringbool().default(true).exactOptional(),
        member_fields: MemberFieldsSchema.default(
          'avatarHash,fullName,initials,username',
        ).exactOptional(),
        memberCreator: z.stringbool().default(true).exactOptional(),
        memberCreator_fields: MemberFieldsSchema.default(
          'avatarHash,fullName,initials,username',
        ).exactOptional(),
        organization: z.stringbool().default(false).exactOptional(),
        organization_fields: OrganizationFieldsSchema.default('displayName').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/:id',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ unread: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/:field',
    sValidator('param', z.object({ id: TrelloIDSchema, field: NotificationFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/all/read',
    sValidator(
      'query',
      z.object({
        read: z.stringbool().default(true).exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TrelloIDSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/:id/unread',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ value: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/board',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ fields: BoardFieldsSchema.default('all').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/card',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ fields: CardFieldsSchema.default('all').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/list',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ fields: ListFieldsSchema.default('all').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/member',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ fields: MemberFieldsSchema.default('all').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/memberCreator',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ fields: MemberFieldsSchema.default('all').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/organization',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({ fields: OrganizationFieldsSchema.default('all').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
