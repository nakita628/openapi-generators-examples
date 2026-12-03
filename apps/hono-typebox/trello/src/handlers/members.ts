import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ id: Type.Union([TrelloIDSchema, Type.String()]) })),
    tbValidator(
      'query',
      Type.Object({
        actions: Type.Optional(Type.String()),
        boards: Type.Optional(Type.String()),
        boardBackgrounds: Type.Optional(
          Type.Union(
            [
              Type.Literal('all'),
              Type.Literal('custom'),
              Type.Literal('default'),
              Type.Literal('none'),
              Type.Literal('premium'),
            ],
            { default: 'none' },
          ),
        ),
        boardsInvited: Type.Optional(
          Type.Union([
            Type.Literal('closed'),
            Type.Literal('members'),
            Type.Literal('open'),
            Type.Literal('organization'),
            Type.Literal('pinned'),
            Type.Literal('public'),
            Type.Literal('starred'),
            Type.Literal('unpinned'),
          ]),
        ),
        boardsInvited_fields: Type.Optional(
          Type.Intersect([BoardFieldsSchema], { default: 'name,closed,idOrganization,pinned' }),
        ),
        boardStars: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        cards: Type.Optional(Type.String({ default: 'none' })),
        customBoardBackgrounds: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('none')], { default: 'none' }),
        ),
        customEmoji: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('none')], { default: 'none' }),
        ),
        customStickers: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('none')], { default: 'none' }),
        ),
        fields: Type.Optional(Type.Intersect([MemberFieldsSchema], { default: 'all' })),
        notifications: Type.Optional(Type.String()),
        organizations: Type.Optional(
          Type.Union(
            [
              Type.Literal('all'),
              Type.Literal('members'),
              Type.Literal('none'),
              Type.Literal('public'),
            ],
            { default: 'none' },
          ),
        ),
        organization_fields: Type.Optional(
          Type.Intersect([OrganizationFieldsSchema], { default: 'all' }),
        ),
        organization_paid_account: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        organizationsInvited: Type.Optional(
          Type.Union(
            [
              Type.Literal('all'),
              Type.Literal('members'),
              Type.Literal('none'),
              Type.Literal('public'),
            ],
            { default: 'none' },
          ),
        ),
        organizationsInvited_fields: Type.Optional(
          Type.Intersect([OrganizationFieldsSchema], { default: 'all' }),
        ),
        paid_account: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        savedSearches: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        tokens: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('none')], { default: 'none' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        fullName: Type.Optional(Type.String()),
        initials: Type.Optional(Type.String({ minLength: 1, maxLength: 4 })),
        username: Type.Optional(Type.String()),
        bio: Type.Optional(Type.String()),
        avatarSource: Type.Optional(
          Type.Union([Type.Literal('gravatar'), Type.Literal('none'), Type.Literal('upload')]),
        ),
        'prefs/colorBlind': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'prefs/locale': Type.Optional(Type.String()),
        'prefs/minutesBetweenSummaries': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/:field',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, field: MemberFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/actions',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ filter: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardBackgrounds',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.Union(
            [
              Type.Literal('all'),
              Type.Literal('custom'),
              Type.Literal('default'),
              Type.Literal('none'),
              Type.Literal('premium'),
            ],
            { default: 'all' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/boardBackgrounds',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ file: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardBackgrounds/:idBackground',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(
          Type.Union(
            [
              Type.Literal('all'),
              Type.Literal('brightness'),
              Type.Literal('fullSizeUrl'),
              Type.Literal('scaled'),
              Type.Literal('tile'),
            ],
            { default: 'all' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/boardBackgrounds/:idBackground',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        brightness: Type.Optional(
          Type.Union([Type.Literal('dark'), Type.Literal('light'), Type.Literal('unknown')]),
        ),
        tile: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/boardBackgrounds/:idBackground',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardStars',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/boardStars',
    tbValidator('param', Type.Object({ id: Type.Union([TrelloIDSchema, Type.String()]) })),
    tbValidator(
      'query',
      Type.Object({
        idBoard: TrelloIDSchema,
        pos: Type.Union([
          Type.Union([Type.Literal('top'), Type.Literal('bottom')]),
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardStars/:idStar',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/boardStars/:idStar',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        pos: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('top'), Type.Literal('bottom')]),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/boardStars/:idStar',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boards',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.Union(
            [
              Type.Literal('all'),
              Type.Literal('closed'),
              Type.Literal('members'),
              Type.Literal('open'),
              Type.Literal('organization'),
              Type.Literal('public'),
              Type.Literal('starred'),
            ],
            { default: 'all' },
          ),
        ),
        fields: Type.Optional(Type.Intersect([BoardFieldsSchema], { default: 'all' })),
        lists: Type.Optional(
          Type.Union(
            [
              Type.Literal('all'),
              Type.Literal('closed'),
              Type.Literal('none'),
              Type.Literal('open'),
            ],
            { default: 'none' },
          ),
        ),
        organization: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        organization_fields: Type.Optional(
          Type.Intersect([OrganizationFieldsSchema], { default: 'name,displayName' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardsInvited',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Intersect([BoardFieldsSchema], { default: 'all' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/cards',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.Union(
            [
              Type.Literal('all'),
              Type.Literal('closed'),
              Type.Literal('complete'),
              Type.Literal('incomplete'),
              Type.Literal('none'),
              Type.Literal('open'),
              Type.Literal('visible'),
            ],
            { default: 'visible' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customBoardBackgrounds',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/customBoardBackgrounds',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ file: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customBoardBackgrounds/:idBackground',
    tbValidator(
      'param',
      Type.Object({
        id: Type.Union([TrelloIDSchema, Type.String()]),
        idBackground: TrelloIDSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/customBoardBackgrounds/:idBackground',
    tbValidator(
      'param',
      Type.Object({
        id: Type.Union([TrelloIDSchema, Type.String()]),
        idBackground: TrelloIDSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        brightness: Type.Optional(
          Type.Union([Type.Literal('dark'), Type.Literal('light'), Type.Literal('unknown')]),
        ),
        tile: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/customBoardBackgrounds/:idBackground',
    tbValidator(
      'param',
      Type.Object({
        id: Type.Union([TrelloIDSchema, Type.String()]),
        idBackground: TrelloIDSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customEmoji',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/customEmoji',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({ file: Type.String(), name: Type.String({ minLength: 2, maxLength: 64 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customEmoji/:idEmoji',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idEmoji: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(
          Type.Union([Type.Literal('name'), Type.Literal('url'), Type.Literal('all')], {
            default: 'all',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customStickers',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/customStickers',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ file: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customStickers/:idSticker',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(
          Type.Union([Type.Literal('scaled'), Type.Literal('url'), Type.Literal('all')], {
            default: 'all',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/customStickers/:idSticker',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notifications',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        entities: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        display: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        filter: Type.Optional(Type.String({ default: 'all' })),
        read_filter: Type.Optional(Type.String({ default: 'all' })),
        fields: Type.Optional(Type.String({ default: 'all' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(Type.String()),
        since: Type.Optional(Type.String()),
        memberCreator: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        memberCreator_fields: Type.Optional(
          Type.String({ default: 'avatarHash,fullName,initials,username' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/organizations',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.Union(
            [
              Type.Literal('all'),
              Type.Literal('members'),
              Type.Literal('none'),
              Type.Literal('public'),
            ],
            { default: 'all' },
          ),
        ),
        fields: Type.Optional(Type.Intersect([OrganizationFieldsSchema], { default: 'all' })),
        paid_account: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/organizationsInvited',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Intersect([OrganizationFieldsSchema], { default: 'all' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/savedSearches',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/savedSearches',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.String(),
        query: Type.String(),
        pos: Type.Union([
          Type.Union([Type.Literal('top'), Type.Literal('bottom')]),
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/savedSearches/:idSearch',
    tbValidator('param', Type.Object({ id: Type.String(), idSearch: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/savedSearches/:idSearch',
    tbValidator('param', Type.Object({ id: Type.String(), idSearch: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        query: Type.Optional(Type.String()),
        pos: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/savedSearches/:idSearch',
    tbValidator('param', Type.Object({ id: Type.String(), idSearch: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/tokens',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        webhooks: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/avatar',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ file: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/oneTimeMessagesDismissed',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notificationChannelSettings',
    tbValidator('param', Type.Object({ id: Type.Union([TrelloIDSchema, Type.String()]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/notificationChannelSettings',
    tbValidator('param', Type.Object({ id: Type.Union([TrelloIDSchema, Type.String()]) })),
    tbValidator(
      'json',
      Type.Object({
        channel: ChannelSchema,
        blockedKeys: Type.Union([BlockedKeySchema, Type.Array(BlockedKeySchema)], {
          description: 'Blocked key or array of blocked keys.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notificationChannelSettings/:channel',
    tbValidator(
      'param',
      Type.Object({ id: Type.Union([TrelloIDSchema, Type.String()]), channel: ChannelSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/notificationChannelSettings/:channel',
    tbValidator(
      'param',
      Type.Object({ id: Type.Union([TrelloIDSchema, Type.String()]), channel: ChannelSchema }),
    ),
    tbValidator(
      'json',
      Type.Object({
        blockedKeys: Type.Union([BlockedKeySchema, Type.Array(BlockedKeySchema)], {
          description: 'Singular key or array of notification keys',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/notificationChannelSettings/:channel/:blockedKeys',
    tbValidator(
      'param',
      Type.Object({
        id: Type.Union([TrelloIDSchema, Type.String()]),
        channel: ChannelSchema,
        blockedKeys: BlockedKeySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
