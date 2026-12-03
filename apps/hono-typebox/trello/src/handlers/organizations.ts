import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { BoardFieldsSchema, TrelloIDSchema, OrganizationFieldsSchema } from '../components'

export const organizationsHandler = new Hono()
  .post(
    '/organizations',
    tbValidator(
      'query',
      Type.Object({
        displayName: Type.String(),
        desc: Type.Optional(Type.String()),
        name: Type.Optional(Type.String({ minLength: 3 })),
        website: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organizations/:id', tbValidator('param', Type.Object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/organizations/:id',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        displayName: Type.Optional(Type.String()),
        desc: Type.Optional(Type.String()),
        website: Type.Optional(Type.String()),
        'prefs/associatedDomain': Type.Optional(Type.String()),
        'prefs/externalMembersDisabled': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'prefs/googleAppsVersion': Type.Optional(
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
        'prefs/boardVisibilityRestrict/org': Type.Optional(Type.String()),
        'prefs/boardVisibilityRestrict/private': Type.Optional(Type.String()),
        'prefs/boardVisibilityRestrict/public': Type.Optional(Type.String()),
        'prefs/orgInviteRestrict': Type.Optional(Type.String()),
        'prefs/permissionLevel': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/:field',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, field: OrganizationFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/actions',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/boards',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.Union(
            [
              Type.Literal('all'),
              Type.Literal('open'),
              Type.Literal('closed'),
              Type.Literal('members'),
              Type.Literal('organization'),
              Type.Literal('public'),
            ],
            { default: 'all' },
          ),
        ),
        fields: Type.Optional(Type.Intersect([BoardFieldsSchema], { default: 'all' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/exports',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:id/exports',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        attachments: Type.Optional(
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
  .get(
    '/organizations/:id/members',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:id/members',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        email: Type.String({ format: 'email' }),
        fullName: Type.String({ minLength: 1 }),
        type: Type.Optional(
          Type.Union([Type.Literal('admin'), Type.Literal('normal')], { default: 'normal' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/memberships',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.Union(
            [
              Type.Literal('all'),
              Type.Literal('active'),
              Type.Literal('admin'),
              Type.Literal('deactivated'),
              Type.Literal('me'),
              Type.Literal('normal'),
            ],
            { default: 'all' },
          ),
        ),
        member: Type.Optional(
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
    '/organizations/:id/memberships/:idMembership',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idMembership: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        member: Type.Optional(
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
    '/organizations/:id/pluginData',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/tags',
    tbValidator('param', Type.Object({ id: Type.Union([Type.String(), TrelloIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:id/tags',
    tbValidator('param', Type.Object({ id: Type.Union([Type.String(), TrelloIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:id/members/:idMember',
    tbValidator(
      'param',
      Type.Object({ id: TrelloIDSchema, idMember: Type.Union([Type.String(), TrelloIDSchema]) }),
    ),
    tbValidator(
      'query',
      Type.Object({ type: Type.Union([Type.Literal('admin'), Type.Literal('normal')]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/members/:idMember',
    tbValidator(
      'param',
      Type.Object({
        id: Type.Union([TrelloIDSchema, Type.String({ description: 'Name of the organization' })]),
        idMember: TrelloIDSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:id/members/:idMember/deactivated',
    tbValidator(
      'param',
      Type.Object({ id: TrelloIDSchema, idMember: Type.Union([TrelloIDSchema, Type.String()]) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        value: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:id/logo',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ file: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/logo',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/members/:idMember/all',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/prefs/associatedDomain',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/prefs/orgInviteRestrict',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/tags/:idTag',
    tbValidator('param', Type.Object({ id: Type.String(), idTag: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/newBillableGuests/:idBoard',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idBoard: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
