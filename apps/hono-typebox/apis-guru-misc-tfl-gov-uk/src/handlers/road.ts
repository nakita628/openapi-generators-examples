import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const roadHandler = new Hono()
  .get('/Road', (c) => { throw new Error('Not implemented') })
  .get('/Road/Meta/Categories', (c) => { throw new Error('Not implemented') })
  .get('/Road/Meta/Severities', (c) => { throw new Error('Not implemented') })
  .get(
    '/Road/all/Disruption/:disruptionIds',
    tbValidator('param', Type.Object({ disruptionIds: Type.Array(Type.String()) })),
    tbValidator(
      'query',
      Type.Object({
        stripContent: Type.Optional(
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
    '/Road/all/Street/Disruption',
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.String({ format: 'date-time' }),
        endDate: Type.String({ format: 'date-time' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Road/:ids',
    tbValidator('param', Type.Object({ ids: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Road/:ids/Disruption',
    tbValidator('param', Type.Object({ ids: Type.Array(Type.String()) })),
    tbValidator(
      'query',
      Type.Object({
        stripContent: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        severities: Type.Optional(Type.Array(Type.String())),
        categories: Type.Optional(Type.Array(Type.String())),
        closures: Type.Optional(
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
    '/Road/:ids/Status',
    tbValidator('param', Type.Object({ ids: Type.Array(Type.String()) })),
    tbValidator(
      'query',
      Type.Object({
        'dateRangeNullable.startDate': Type.Optional(Type.String({ format: 'date-time' })),
        'dateRangeNullable.endDate': Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
