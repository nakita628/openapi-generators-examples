import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        display: Type.Optional(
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
        fields: Type.Optional(Type.String({ default: 'all' })),
        member: Type.Optional(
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
        member_fields: Type.Optional(
          Type.String({ default: 'avatarHash,fullName,initials,username' }),
        ),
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
  .put(
    '/actions/:id',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ text: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/actions/:id', tbValidator('param', Type.Object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/actions/:id/:field',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, field: ActionFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/board',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ fields: Type.Optional(BoardFieldsSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/card',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Intersect([CardFieldsSchema], { default: 'all' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/list',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Intersect([ListFieldsSchema], { default: 'all' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/member',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Intersect([MemberFieldsSchema], { default: 'all' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/memberCreator',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Intersect([MemberFieldsSchema], { default: 'all' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/organization',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Intersect([OrganizationFieldsSchema], { default: 'all' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:id/text',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ value: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/reactions',
    tbValidator('param', Type.Object({ idAction: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        member: Type.Optional(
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
        emoji: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/actions/:idAction/reactions',
    tbValidator('param', Type.Object({ idAction: TrelloIDSchema })),
    tbValidator(
      'json',
      Type.Object({
        shortName: Type.Optional(
          Type.String({
            description: 'The primary `shortName` of the emoji to add. See [/emoji](#emoji)',
          }),
        ),
        skinVariation: Type.Optional(
          Type.String({
            description: 'The `skinVariation` of the emoji to add. See [/emoji](#emoji)',
          }),
        ),
        native: Type.Optional(
          Type.String({
            description: 'The emoji to add as a native unicode emoji. See [/emoji](#emoji)',
          }),
        ),
        unified: Type.Optional(
          Type.String({
            description: 'The `unified` value of the emoji to add. See [/emoji](#emoji)',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/reactions/:id',
    tbValidator('param', Type.Object({ idAction: TrelloIDSchema, id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        member: Type.Optional(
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
        emoji: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actions/:idAction/reactions/:id',
    tbValidator('param', Type.Object({ idAction: TrelloIDSchema, id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/reactionsSummary',
    tbValidator('param', Type.Object({ idAction: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
