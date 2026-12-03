import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const usersHandler = new Hono()
  .get(
    '/users',
    tbValidator('query', Type.Object({ name: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/labels', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/labels',
    tbValidator(
      'form',
      Type.Object({
        label: Type.String({ maxLength: 2048, description: 'The label value to add' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/labels/:labelId',
    tbValidator('param', Type.Object({ labelId: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/list',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Array(Type.String({ maxLength: 2048 })),
        returnFullUserInfo: Type.Optional(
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
        secondaryLookup: Type.Optional(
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
    '/users/presence',
    tbValidator('query', Type.Object({ userIds: Type.Array(Type.String({ maxLength: 6500 })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/presence',
    tbValidator(
      'form',
      Type.Object({
        clearDND: Type.Optional(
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
        dndUntil: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Timestamp until the DND state of the user is active. This field is mandatory when the state is set to DND.',
          }),
        ),
        state: Type.String({ maxLength: 2048, description: "The user's presence." }),
        statusMessage: Type.Optional(
          Type.String({
            maxLength: 2048,
            description: 'An optional status message that is displayed instead of the location',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/profile', (c) => { throw new Error('Not implemented') })
  .put(
    '/users/profile',
    tbValidator(
      'form',
      Type.Object({
        firstname: Type.Optional(
          Type.String({ maxLength: 128, description: 'The new firstname of the user' }),
        ),
        jobTitle: Type.Optional(
          Type.String({ maxLength: 128, description: 'The new job title of the user' }),
        ),
        lastname: Type.Optional(
          Type.String({ maxLength: 128, description: 'The new lastname of the user' }),
        ),
        locale: Type.Optional(
          Type.Union(
            [
              Type.Literal('EN_US'),
              Type.Literal('DE_DE'),
              Type.Literal('EN_GB'),
              Type.Literal('ES_ES'),
              Type.Literal('FR_FR'),
              Type.Literal('IT_IT'),
              Type.Literal('RU_RU'),
              Type.Literal('ZH_HANS_CN'),
              Type.Literal('PT_BR'),
              Type.Literal('NL_NL'),
              Type.Literal('CA_ES'),
            ],
            {
              description:
                'The new locale of the user. One of EN_US, DE_DE, EN_GB, ES_ES, FR_FR, IT_IT, RU_RU, ZH_HANS_CN.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/supportinfo', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:emailAddress/getUserByEmail',
    tbValidator('param', Type.Object({ emailAddress: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'query',
      Type.Object({
        secondaryLookup: Type.Optional(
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
    '/users/:id',
    tbValidator('param', Type.Object({ id: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/presence',
    tbValidator('param', Type.Object({ id: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
