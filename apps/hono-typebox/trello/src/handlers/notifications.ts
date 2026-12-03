import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        board: Type.Optional(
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
        board_fields: Type.Optional(Type.Intersect([BoardFieldsSchema], { default: 'name' })),
        card: Type.Optional(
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
        card_fields: Type.Optional(Type.Intersect([CardFieldsSchema], { default: 'name' })),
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
        fields: Type.Optional(Type.Intersect([NotificationFieldsSchema], { default: 'all' })),
        list: Type.Optional(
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
          Type.Intersect([MemberFieldsSchema], {
            default: 'avatarHash,fullName,initials,username',
          }),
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
          Type.Intersect([MemberFieldsSchema], {
            default: 'avatarHash,fullName,initials,username',
          }),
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
          Type.Intersect([OrganizationFieldsSchema], { default: 'displayName' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/:id',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        unread: Type.Optional(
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
  .get(
    '/notifications/:id/:field',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, field: NotificationFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/all/read',
    tbValidator(
      'query',
      Type.Object({
        read: Type.Optional(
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
        ids: Type.Optional(Type.Array(TrelloIDSchema)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/:id/unread',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ value: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/board',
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
    '/notifications/:id/card',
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
    '/notifications/:id/list',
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
    '/notifications/:id/member',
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
    '/notifications/:id/memberCreator',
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
    '/notifications/:id/organization',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Intersect([OrganizationFieldsSchema], { default: 'all' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
