import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const schedulesHandler = new Hono().get(
  '/schedules',
  tbValidator(
    'query',
    Type.Object({
      filter: Type.Optional(
        Type.Union([
          Type.Literal('monday'),
          Type.Literal('tuesday'),
          Type.Literal('wednesday'),
          Type.Literal('thursday'),
          Type.Literal('friday'),
          Type.Literal('saturday'),
          Type.Literal('sunday'),
          Type.Literal('unknown'),
          Type.Literal('other'),
        ]),
      ),
      kids: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
      sfw: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
      unapproved: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      page: Type.Optional(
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
