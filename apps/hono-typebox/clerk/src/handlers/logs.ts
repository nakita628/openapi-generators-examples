import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const logsHandler = new Hono()
  .get(
    '/logs',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        starting_after: Type.Optional(Type.String()),
        ending_before: Type.Optional(Type.String()),
        subject: Type.Optional(Type.String()),
        actor: Type.Optional(Type.String()),
        user_id: Type.Optional(Type.String({ examples: ['user_2abcDEF'] })),
        identifier: Type.Optional(Type.String({ examples: ['ana@example.com'] })),
        trace_id: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{32}$',
            examples: ['1234567890abcdef1234567890abcdef'],
          }),
        ),
        type: Type.Optional(Type.String()),
        client_id: Type.Optional(Type.String()),
        session_id: Type.Optional(Type.String({ examples: ['sess_2abcDEF'] })),
        impersonator_user_id: Type.Optional(Type.String()),
        ip_address: Type.Optional(Type.String()),
        payload_filter: Type.Optional(Type.Record(Type.String(), Type.String())),
        payload_fields: Type.Optional(Type.String()),
        filter_match: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('any')], { default: 'all' }),
        ),
        event_time_after: Type.Optional(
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
        event_time_before: Type.Optional(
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
        end_user_facing_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        view: Type.Optional(
          Type.Union([Type.Literal('flat'), Type.Literal('grouped')], { default: 'grouped' }),
        ),
        group_type: Type.Optional(Type.Array(Type.String())),
        status: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/schemas',
    tbValidator('query', Type.Object({ type: Type.String({ examples: ['sign_in.*'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/logs/types', (c) => { throw new Error('Not implemented') })
  .get(
    '/logs/groups/:group_id/events',
    tbValidator('param', Type.Object({ group_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        started_at: Type.Optional(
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
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        starting_after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:event_time_and_id',
    tbValidator(
      'param',
      Type.Object({
        event_time_and_id: Type.String({
          examples: ['1776207110588:019d8e31-a1bc-7e07-9347-0fd20b25c475'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
