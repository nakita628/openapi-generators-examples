import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const adminEmojiAddAliasHandler = new Hono().post(
  '/admin.emoji.addAlias',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        alias_for: Schema.String.annotate({ description: 'The alias of the emoji.' }),
        name: Schema.String.annotate({
          description:
            'The name of the emoji to be aliased. Colons (`:myemoji:`) around the value are not required, although they may be included.',
        }),
        token: Schema.String.annotate({
          description: 'Authentication token. Requires scope: `admin.teams:write`',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
