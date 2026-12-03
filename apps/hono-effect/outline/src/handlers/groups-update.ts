import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const groupsUpdateHandler = new Hono().post(
  '/groups.update',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()),
        name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['Designers'] }),
        icon: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'An icon or emoji to use as the group icon.',
          }),
        ),
        color: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/))).annotate({
            description: 'The color of the group icon in hex format.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
