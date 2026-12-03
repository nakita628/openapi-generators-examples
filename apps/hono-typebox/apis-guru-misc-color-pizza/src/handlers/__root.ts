import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PossibleListsSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  tbValidator(
    'query',
    Type.Object({
      list: Type.Optional(PossibleListsSchema),
      values: Type.Optional(Type.String()),
      noduplicates: Type.Optional(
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
