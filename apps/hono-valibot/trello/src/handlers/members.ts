import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ id: v.union([TrelloIDSchema, v.string()]) })),
    sValidator(
      'query',
      v.object({
        actions: v.optional(v.string()),
        boards: v.optional(v.string()),
        boardBackgrounds: v.optional(
          v.picklist(['all', 'custom', 'default', 'none', 'premium']),
          'none',
        ),
        boardsInvited: v.optional(
          v.picklist([
            'closed',
            'members',
            'open',
            'organization',
            'pinned',
            'public',
            'starred',
            'unpinned',
          ]),
        ),
        boardsInvited_fields: v.optional(BoardFieldsSchema, 'name,closed,idOrganization,pinned'),
        boardStars: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cards: v.optional(v.string(), 'none'),
        customBoardBackgrounds: v.optional(v.picklist(['all', 'none']), 'none'),
        customEmoji: v.optional(v.picklist(['all', 'none']), 'none'),
        customStickers: v.optional(v.picklist(['all', 'none']), 'none'),
        fields: v.optional(MemberFieldsSchema, 'all'),
        notifications: v.optional(v.string()),
        organizations: v.optional(v.picklist(['all', 'members', 'none', 'public']), 'none'),
        organization_fields: v.optional(OrganizationFieldsSchema, 'all'),
        organization_paid_account: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        organizationsInvited: v.optional(v.picklist(['all', 'members', 'none', 'public']), 'none'),
        organizationsInvited_fields: v.optional(OrganizationFieldsSchema, 'all'),
        paid_account: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        savedSearches: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        tokens: v.optional(v.picklist(['all', 'none']), 'none'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fullName: v.string(),
          initials: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
          username: v.string(),
          bio: v.string(),
          avatarSource: v.picklist(['gravatar', 'none', 'upload']),
          'prefs/colorBlind': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'prefs/locale': v.string(),
          'prefs/minutesBetweenSummaries': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/:field',
    sValidator('param', v.object({ id: TrelloIDSchema, field: MemberFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/actions',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.partial(v.object({ filter: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardBackgrounds',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        filter: v.optional(v.picklist(['all', 'custom', 'default', 'none', 'premium']), 'all'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/boardBackgrounds',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ file: v.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardBackgrounds/:idBackground',
    sValidator('param', v.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(
          v.picklist(['all', 'brightness', 'fullSizeUrl', 'scaled', 'tile']),
          'all',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/boardBackgrounds/:idBackground',
    sValidator('param', v.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          brightness: v.picklist(['dark', 'light', 'unknown']),
          tile: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/boardBackgrounds/:idBackground',
    sValidator('param', v.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/members/:id/boardStars', sValidator('param', v.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/members/:id/boardStars',
    sValidator('param', v.object({ id: v.union([TrelloIDSchema, v.string()]) })),
    sValidator(
      'query',
      v.object({
        idBoard: TrelloIDSchema,
        pos: v.union([
          v.picklist(['top', 'bottom']),
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1293.5] }),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardStars/:idStar',
    sValidator('param', v.object({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/boardStars/:idStar',
    sValidator('param', v.object({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pos: v.union([
            v.picklist(['top', 'bottom']),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1293.5] }),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/boardStars/:idStar',
    sValidator('param', v.object({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boards',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        filter: v.optional(
          v.picklist(['all', 'closed', 'members', 'open', 'organization', 'public', 'starred']),
          'all',
        ),
        fields: v.optional(BoardFieldsSchema, 'all'),
        lists: v.optional(v.picklist(['all', 'closed', 'none', 'open']), 'none'),
        organization: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        organization_fields: v.optional(OrganizationFieldsSchema, 'name,displayName'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardsInvited',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ fields: v.optional(BoardFieldsSchema, 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/cards',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        filter: v.optional(
          v.picklist(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible']),
          'visible',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customBoardBackgrounds',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/customBoardBackgrounds',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ file: v.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customBoardBackgrounds/:idBackground',
    sValidator(
      'param',
      v.object({ id: v.union([TrelloIDSchema, v.string()]), idBackground: TrelloIDSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/customBoardBackgrounds/:idBackground',
    sValidator(
      'param',
      v.object({ id: v.union([TrelloIDSchema, v.string()]), idBackground: TrelloIDSchema }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          brightness: v.picklist(['dark', 'light', 'unknown']),
          tile: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/customBoardBackgrounds/:idBackground',
    sValidator(
      'param',
      v.object({ id: v.union([TrelloIDSchema, v.string()]), idBackground: TrelloIDSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/members/:id/customEmoji', sValidator('param', v.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/members/:id/customEmoji',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        file: v.file(),
        name: v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customEmoji/:idEmoji',
    sValidator('param', v.object({ id: TrelloIDSchema, idEmoji: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.picklist(['name', 'url', 'all']), 'all') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customStickers',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/customStickers',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ file: v.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customStickers/:idSticker',
    sValidator('param', v.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.picklist(['scaled', 'url', 'all']), 'all') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/customStickers/:idSticker',
    sValidator('param', v.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notifications',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        entities: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        display: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        filter: v.optional(v.string(), 'all'),
        read_filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'all'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        before: v.optional(v.string()),
        since: v.optional(v.string()),
        memberCreator: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        memberCreator_fields: v.optional(v.string(), 'avatarHash,fullName,initials,username'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/organizations',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        filter: v.optional(v.picklist(['all', 'members', 'none', 'public']), 'all'),
        fields: v.optional(OrganizationFieldsSchema, 'all'),
        paid_account: v.optional(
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
    '/members/:id/organizationsInvited',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ fields: v.optional(OrganizationFieldsSchema, 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/savedSearches',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/savedSearches',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        name: v.string(),
        query: v.string(),
        pos: v.union([
          v.picklist(['top', 'bottom']),
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1293.5] }),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/savedSearches/:idSearch',
    sValidator('param', v.object({ id: v.string(), idSearch: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/savedSearches/:idSearch',
    sValidator('param', v.object({ id: v.string(), idSearch: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ name: v.string(), query: v.string(), pos: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/savedSearches/:idSearch',
    sValidator('param', v.object({ id: v.string(), idSearch: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/tokens',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        webhooks: v.optional(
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
  .post(
    '/members/:id/avatar',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.object({ file: v.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/oneTimeMessagesDismissed',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notificationChannelSettings',
    sValidator('param', v.object({ id: v.union([TrelloIDSchema, v.string()]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/notificationChannelSettings',
    sValidator('param', v.object({ id: v.union([TrelloIDSchema, v.string()]) })),
    sValidator(
      'json',
      v.object({
        channel: ChannelSchema,
        blockedKeys: v.pipe(
          v.union([BlockedKeySchema, v.array(BlockedKeySchema)]),
          v.description('Blocked key or array of blocked keys.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notificationChannelSettings/:channel',
    sValidator(
      'param',
      v.object({ id: v.union([TrelloIDSchema, v.string()]), channel: ChannelSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/notificationChannelSettings/:channel',
    sValidator(
      'param',
      v.object({ id: v.union([TrelloIDSchema, v.string()]), channel: ChannelSchema }),
    ),
    sValidator(
      'json',
      v.object({
        blockedKeys: v.pipe(
          v.union([BlockedKeySchema, v.array(BlockedKeySchema)]),
          v.description('Singular key or array of notification keys'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/notificationChannelSettings/:channel/:blockedKeys',
    sValidator(
      'param',
      v.object({
        id: v.union([TrelloIDSchema, v.string()]),
        channel: ChannelSchema,
        blockedKeys: BlockedKeySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
