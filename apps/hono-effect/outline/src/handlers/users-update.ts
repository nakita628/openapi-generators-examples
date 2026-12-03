import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const usersUpdateHandler = new Hono().post(
  '/users.update',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        ),
        language: Schema.optionalKey(Schema.String),
        avatarUrl: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
        preferences: Schema.optionalKey(
          Schema.Struct({
            sidebarSectionOrder: Schema.optionalKey(
              Schema.Array(Schema.Literals(['starred', 'shared', 'collections'])).annotate({
                description:
                  'The order in which the top-level sections appear in the sidebar of the app UI.',
              }),
            ),
          }).annotate({
            description:
              'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
