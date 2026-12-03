import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ id: type(TrelloIDSchema).or('string') })),
    sValidator(
      'query',
      type({
        'actions?': 'string',
        'boards?': 'string',
        'boardBackgrounds?': "'all' | 'custom' | 'default' | 'none' | 'premium'",
        'boardsInvited?':
          "'closed' | 'members' | 'open' | 'organization' | 'pinned' | 'public' | 'starred' | 'unpinned'",
        'boardsInvited_fields?': BoardFieldsSchema,
        'boardStars?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cards?': 'string',
        'customBoardBackgrounds?': "'all' | 'none'",
        'customEmoji?': "'all' | 'none'",
        'customStickers?': "'all' | 'none'",
        'fields?': MemberFieldsSchema,
        'notifications?': 'string',
        'organizations?': "'all' | 'members' | 'none' | 'public'",
        'organization_fields?': OrganizationFieldsSchema,
        'organization_paid_account?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'organizationsInvited?': "'all' | 'members' | 'none' | 'public'",
        'organizationsInvited_fields?': OrganizationFieldsSchema,
        'paid_account?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'savedSearches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tokens?': "'all' | 'none'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'fullName?': 'string',
        'initials?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters')),
        'username?': 'string',
        'bio?': 'string',
        'avatarSource?': "'gravatar' | 'none' | 'upload'",
        'prefs/colorBlind?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'prefs/locale?': 'string',
        'prefs/minutesBetweenSummaries?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/:field',
    sValidator('param', type({ id: TrelloIDSchema, field: MemberFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/actions',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'filter?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardBackgrounds',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'filter?': "'all' | 'custom' | 'default' | 'none' | 'premium'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/boardBackgrounds',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ file: 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardBackgrounds/:idBackground',
    sValidator('param', type({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
    sValidator(
      'query',
      type({ 'fields?': "'all' | 'brightness' | 'fullSizeUrl' | 'scaled' | 'tile'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/boardBackgrounds/:idBackground',
    sValidator('param', type({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'brightness?': "'dark' | 'light' | 'unknown'",
        'tile?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/boardBackgrounds/:idBackground',
    sValidator('param', type({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/members/:id/boardStars', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/members/:id/boardStars',
    sValidator('param', type({ id: type(TrelloIDSchema).or('string') })),
    sValidator(
      'query',
      type({
        idBoard: TrelloIDSchema,
        pos: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'top' | 'bottom'"),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardStars/:idStar',
    sValidator('param', type({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/boardStars/:idStar',
    sValidator('param', type({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'pos?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'top' | 'bottom'"),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/boardStars/:idStar',
    sValidator('param', type({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boards',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'filter?': "'all' | 'closed' | 'members' | 'open' | 'organization' | 'public' | 'starred'",
        'fields?': BoardFieldsSchema,
        'lists?': "'all' | 'closed' | 'none' | 'open'",
        'organization?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'organization_fields?': OrganizationFieldsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardsInvited',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'fields?': BoardFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/cards',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'filter?': "'all' | 'closed' | 'complete' | 'incomplete' | 'none' | 'open' | 'visible'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customBoardBackgrounds',
    sValidator('param', type({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/customBoardBackgrounds',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ file: 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customBoardBackgrounds/:idBackground',
    sValidator(
      'param',
      type({ id: type(TrelloIDSchema).or('string'), idBackground: TrelloIDSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/customBoardBackgrounds/:idBackground',
    sValidator(
      'param',
      type({ id: type(TrelloIDSchema).or('string'), idBackground: TrelloIDSchema }),
    ),
    sValidator(
      'query',
      type({
        'brightness?': "'dark' | 'light' | 'unknown'",
        'tile?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/customBoardBackgrounds/:idBackground',
    sValidator(
      'param',
      type({ id: type(TrelloIDSchema).or('string'), idBackground: TrelloIDSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/members/:id/customEmoji', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/members/:id/customEmoji',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        file: 'File',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customEmoji/:idEmoji',
    sValidator('param', type({ id: TrelloIDSchema, idEmoji: TrelloIDSchema })),
    sValidator('query', type({ 'fields?': "'name' | 'url' | 'all'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/members/:id/customStickers', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/members/:id/customStickers',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ file: 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customStickers/:idSticker',
    sValidator('param', type({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    sValidator('query', type({ 'fields?': "'scaled' | 'url' | 'all'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/customStickers/:idSticker',
    sValidator('param', type({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notifications',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'entities?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'display?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter?': 'string',
        'read_filter?': 'string',
        'fields?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'before?': 'string',
        'since?': 'string',
        'memberCreator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memberCreator_fields?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/organizations',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'filter?': "'all' | 'members' | 'none' | 'public'",
        'fields?': OrganizationFieldsSchema,
        'paid_account?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/organizationsInvited',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'fields?': OrganizationFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/members/:id/savedSearches', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/members/:id/savedSearches',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        name: 'string',
        query: 'string',
        pos: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'top' | 'bottom'"),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/savedSearches/:idSearch',
    sValidator('param', type({ id: 'string', idSearch: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/savedSearches/:idSearch',
    sValidator('param', type({ id: 'string', idSearch: 'string' })),
    sValidator('query', type({ 'name?': 'string', 'query?': 'string', 'pos?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/savedSearches/:idSearch',
    sValidator('param', type({ id: 'string', idSearch: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/tokens',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'webhooks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/avatar',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ file: 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/oneTimeMessagesDismissed',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notificationChannelSettings',
    sValidator('param', type({ id: type(TrelloIDSchema).or('string') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/notificationChannelSettings',
    sValidator('param', type({ id: type(TrelloIDSchema).or('string') })),
    sValidator(
      'json',
      type({
        channel: ChannelSchema,
        blockedKeys: type(BlockedKeySchema)
          .or(type(BlockedKeySchema).array())
          .describe('Blocked key or array of blocked keys.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notificationChannelSettings/:channel',
    sValidator('param', type({ id: type(TrelloIDSchema).or('string'), channel: ChannelSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/notificationChannelSettings/:channel',
    sValidator('param', type({ id: type(TrelloIDSchema).or('string'), channel: ChannelSchema })),
    sValidator(
      'json',
      type({
        blockedKeys: type(BlockedKeySchema)
          .or(type(BlockedKeySchema).array())
          .describe('Singular key or array of notification keys'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/notificationChannelSettings/:channel/:blockedKeys',
    sValidator(
      'param',
      type({
        id: type(TrelloIDSchema).or('string'),
        channel: ChannelSchema,
        blockedKeys: BlockedKeySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
