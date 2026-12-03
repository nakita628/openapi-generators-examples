import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const timePeriodsHandler = new Hono()
  .get(
    '/time_periods/:time_period_gid',
    tbValidator('param', Type.Object({ time_period_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('display_name'),
              Type.Literal('end_on'),
              Type.Literal('parent'),
              Type.Literal('parent.display_name'),
              Type.Literal('parent.end_on'),
              Type.Literal('parent.period'),
              Type.Literal('parent.start_on'),
              Type.Literal('period'),
              Type.Literal('start_on'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/time_periods',
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(Type.String()),
        start_on: Type.Optional(Type.String({ format: 'date' })),
        end_on: Type.Optional(Type.String({ format: 'date' })),
        workspace: Type.String(),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('display_name'),
              Type.Literal('end_on'),
              Type.Literal('offset'),
              Type.Literal('parent'),
              Type.Literal('parent.display_name'),
              Type.Literal('parent.end_on'),
              Type.Literal('parent.period'),
              Type.Literal('parent.start_on'),
              Type.Literal('path'),
              Type.Literal('period'),
              Type.Literal('start_on'),
              Type.Literal('uri'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
