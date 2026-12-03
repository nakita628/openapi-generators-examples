import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BlockedKeySchema,
  BoardFieldsSchema,
  ChannelSchema,
  TrelloIDSchema,
  MemberFieldsSchema,
  OrganizationFieldsSchema,
} from '../components'

export const membersHandler = new Hono()
  .get(
    '/members/:id',
    sValidator('param', z.object({ id: z.union([TrelloIDSchema, z.string()]) })),
    sValidator(
      'query',
      z.object({
        actions: z.string().exactOptional(),
        boards: z.string().exactOptional(),
        boardBackgrounds: z
          .enum(['all', 'custom', 'default', 'none', 'premium'])
          .default('none')
          .exactOptional(),
        boardsInvited: z
          .enum([
            'closed',
            'members',
            'open',
            'organization',
            'pinned',
            'public',
            'starred',
            'unpinned',
          ])
          .exactOptional(),
        boardsInvited_fields: BoardFieldsSchema.default(
          'name,closed,idOrganization,pinned',
        ).exactOptional(),
        boardStars: z.stringbool().default(false).exactOptional(),
        cards: z.string().default('none').exactOptional(),
        customBoardBackgrounds: z.enum(['all', 'none']).default('none').exactOptional(),
        customEmoji: z.enum(['all', 'none']).default('none').exactOptional(),
        customStickers: z.enum(['all', 'none']).default('none').exactOptional(),
        fields: MemberFieldsSchema.default('all').exactOptional(),
        notifications: z.string().exactOptional(),
        organizations: z.enum(['all', 'members', 'none', 'public']).default('none').exactOptional(),
        organization_fields: OrganizationFieldsSchema.default('all').exactOptional(),
        organization_paid_account: z.stringbool().default(false).exactOptional(),
        organizationsInvited: z
          .enum(['all', 'members', 'none', 'public'])
          .default('none')
          .exactOptional(),
        organizationsInvited_fields: OrganizationFieldsSchema.default('all').exactOptional(),
        paid_account: z.stringbool().default(false).exactOptional(),
        savedSearches: z.stringbool().default(false).exactOptional(),
        tokens: z.enum(['all', 'none']).default('none').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        fullName: z.string().exactOptional(),
        initials: z.string().min(1).max(4).exactOptional(),
        username: z.string().exactOptional(),
        bio: z.string().exactOptional(),
        avatarSource: z.enum(['gravatar', 'none', 'upload']).exactOptional(),
        'prefs/colorBlind': z.stringbool().exactOptional(),
        'prefs/locale': z.string().exactOptional(),
        'prefs/minutesBetweenSummaries': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/:field',
    sValidator('param', z.object({ id: TrelloIDSchema, field: MemberFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/actions',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ filter: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardBackgrounds',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        filter: z
          .enum(['all', 'custom', 'default', 'none', 'premium'])
          .default('all')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/boardBackgrounds',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ file: z.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardBackgrounds/:idBackground',
    sValidator('param', z.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        fields: z
          .enum(['all', 'brightness', 'fullSizeUrl', 'scaled', 'tile'])
          .default('all')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/boardBackgrounds/:idBackground',
    sValidator('param', z.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        brightness: z.enum(['dark', 'light', 'unknown']).exactOptional(),
        tile: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/boardBackgrounds/:idBackground',
    sValidator('param', z.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/members/:id/boardStars', sValidator('param', z.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/members/:id/boardStars',
    sValidator('param', z.object({ id: z.union([TrelloIDSchema, z.string()]) })),
    sValidator(
      'query',
      z.object({
        idBoard: TrelloIDSchema,
        pos: z.union([
          z.enum(['top', 'bottom']),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ examples: [1293.5] }),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardStars/:idStar',
    sValidator('param', z.object({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/boardStars/:idStar',
    sValidator('param', z.object({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        pos: z
          .union([
            z.enum(['top', 'bottom']),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ examples: [1293.5] }),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/boardStars/:idStar',
    sValidator('param', z.object({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boards',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        filter: z
          .enum(['all', 'closed', 'members', 'open', 'organization', 'public', 'starred'])
          .default('all')
          .exactOptional(),
        fields: BoardFieldsSchema.default('all').exactOptional(),
        lists: z.enum(['all', 'closed', 'none', 'open']).default('none').exactOptional(),
        organization: z.stringbool().default(false).exactOptional(),
        organization_fields: OrganizationFieldsSchema.default('name,displayName').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardsInvited',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ fields: BoardFieldsSchema.default('all').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/cards',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        filter: z
          .enum(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible'])
          .default('visible')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customBoardBackgrounds',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/customBoardBackgrounds',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ file: z.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customBoardBackgrounds/:idBackground',
    sValidator(
      'param',
      z.object({ id: z.union([TrelloIDSchema, z.string()]), idBackground: TrelloIDSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/customBoardBackgrounds/:idBackground',
    sValidator(
      'param',
      z.object({ id: z.union([TrelloIDSchema, z.string()]), idBackground: TrelloIDSchema }),
    ),
    sValidator(
      'query',
      z.object({
        brightness: z.enum(['dark', 'light', 'unknown']).exactOptional(),
        tile: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/customBoardBackgrounds/:idBackground',
    sValidator(
      'param',
      z.object({ id: z.union([TrelloIDSchema, z.string()]), idBackground: TrelloIDSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/members/:id/customEmoji', sValidator('param', z.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/members/:id/customEmoji',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ file: z.file(), name: z.string().min(2).max(64) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customEmoji/:idEmoji',
    sValidator('param', z.object({ id: TrelloIDSchema, idEmoji: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({ fields: z.enum(['name', 'url', 'all']).default('all').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customStickers',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/customStickers',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ file: z.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customStickers/:idSticker',
    sValidator('param', z.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({ fields: z.enum(['scaled', 'url', 'all']).default('all').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/customStickers/:idSticker',
    sValidator('param', z.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notifications',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        entities: z.stringbool().default(false).exactOptional(),
        display: z.stringbool().default(false).exactOptional(),
        filter: z.string().default('all').exactOptional(),
        read_filter: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        before: z.string().exactOptional(),
        since: z.string().exactOptional(),
        memberCreator: z.stringbool().default(true).exactOptional(),
        memberCreator_fields: z
          .string()
          .default('avatarHash,fullName,initials,username')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/organizations',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        filter: z.enum(['all', 'members', 'none', 'public']).default('all').exactOptional(),
        fields: OrganizationFieldsSchema.default('all').exactOptional(),
        paid_account: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/organizationsInvited',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({ fields: OrganizationFieldsSchema.default('all').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/savedSearches',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/savedSearches',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        name: z.string(),
        query: z.string(),
        pos: z.union([
          z.enum(['top', 'bottom']),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ examples: [1293.5] }),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/savedSearches/:idSearch',
    sValidator('param', z.object({ id: z.string(), idSearch: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/savedSearches/:idSearch',
    sValidator('param', z.object({ id: z.string(), idSearch: z.string() })),
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        query: z.string().exactOptional(),
        pos: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/savedSearches/:idSearch',
    sValidator('param', z.object({ id: z.string(), idSearch: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/tokens',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ webhooks: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/avatar',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ file: z.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/oneTimeMessagesDismissed',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notificationChannelSettings',
    sValidator('param', z.object({ id: z.union([TrelloIDSchema, z.string()]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/notificationChannelSettings',
    sValidator('param', z.object({ id: z.union([TrelloIDSchema, z.string()]) })),
    sValidator(
      'json',
      z.object({
        channel: ChannelSchema,
        blockedKeys: z
          .xor([BlockedKeySchema, z.array(BlockedKeySchema)])
          .meta({ description: 'Blocked key or array of blocked keys.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notificationChannelSettings/:channel',
    sValidator(
      'param',
      z.object({ id: z.union([TrelloIDSchema, z.string()]), channel: ChannelSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/notificationChannelSettings/:channel',
    sValidator(
      'param',
      z.object({ id: z.union([TrelloIDSchema, z.string()]), channel: ChannelSchema }),
    ),
    sValidator(
      'json',
      z.object({
        blockedKeys: z
          .xor([BlockedKeySchema, z.array(BlockedKeySchema)])
          .meta({ description: 'Singular key or array of notification keys' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/notificationChannelSettings/:channel/:blockedKeys',
    sValidator(
      'param',
      z.object({
        id: z.union([TrelloIDSchema, z.string()]),
        channel: ChannelSchema,
        blockedKeys: BlockedKeySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
