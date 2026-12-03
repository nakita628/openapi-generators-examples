import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ActionFieldsSchema,
  BoardFieldsSchema,
  CardFieldsSchema,
  TrelloIDSchema,
  ListFieldsSchema,
  MemberFieldsSchema,
  OrganizationFieldsSchema,
} from '../components'

export const actionsHandler = new Hono()
  .get(
    '/actions/:id',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        display: z.stringbool().default(true).exactOptional(),
        entities: z.stringbool().default(false).exactOptional(),
        fields: z.string().default('all').exactOptional(),
        member: z.stringbool().default(true).exactOptional(),
        member_fields: z.string().default('avatarHash,fullName,initials,username').exactOptional(),
        memberCreator: z.stringbool().default(true).exactOptional(),
        memberCreator_fields: z
          .string()
          .default('avatarHash,fullName,initials,username')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:id',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ text: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/actions/:id', sValidator('param', z.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/actions/:id/:field',
    sValidator('param', z.object({ id: TrelloIDSchema, field: ActionFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/board',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ fields: BoardFieldsSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/card',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ fields: CardFieldsSchema.default('all').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/list',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ fields: ListFieldsSchema.default('all').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/member',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ fields: MemberFieldsSchema.default('all').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/memberCreator',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ fields: MemberFieldsSchema.default('all').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/organization',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({ fields: OrganizationFieldsSchema.default('all').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:id/text',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ value: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/reactions',
    sValidator('param', z.object({ idAction: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        member: z.stringbool().default(true).exactOptional(),
        emoji: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/actions/:idAction/reactions',
    sValidator('param', z.object({ idAction: TrelloIDSchema })),
    sValidator(
      'json',
      z.object({
        shortName: z
          .string()
          .meta({
            description: 'The primary `shortName` of the emoji to add. See [/emoji](#emoji)',
          })
          .exactOptional(),
        skinVariation: z
          .string()
          .meta({ description: 'The `skinVariation` of the emoji to add. See [/emoji](#emoji)' })
          .exactOptional(),
        native: z
          .string()
          .meta({ description: 'The emoji to add as a native unicode emoji. See [/emoji](#emoji)' })
          .exactOptional(),
        unified: z
          .string()
          .meta({ description: 'The `unified` value of the emoji to add. See [/emoji](#emoji)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/reactions/:id',
    sValidator('param', z.object({ idAction: TrelloIDSchema, id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        member: z.stringbool().default(true).exactOptional(),
        emoji: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actions/:idAction/reactions/:id',
    sValidator('param', z.object({ idAction: TrelloIDSchema, id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/reactionsSummary',
    sValidator('param', z.object({ idAction: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
