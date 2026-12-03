import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { EventIncludeSchema } from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
    tbValidator(
      'query',
      Type.Object({
        jurisdiction: Type.Optional(
          Type.String({ description: 'Filter by jurisdiction name or ID.' }),
        ),
        deleted: Type.Optional(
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
        before: Type.Optional(
          Type.String({ description: 'Limit results to those starting before a given datetime.' }),
        ),
        after: Type.Optional(
          Type.String({ description: 'Limit results to those starting before a given datetime.' }),
        ),
        require_bills: Type.Optional(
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
        include: Type.Optional(
          Type.Array(EventIncludeSchema, {
            description: 'Additional includes for the Event response.',
            default: [],
          }),
        ),
        apikey: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:event_id',
    tbValidator('param', Type.Object({ event_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(
          Type.Array(EventIncludeSchema, {
            description: 'Additional includes for the Event response.',
            default: [],
          }),
        ),
        apikey: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
