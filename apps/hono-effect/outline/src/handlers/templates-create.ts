import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const templatesCreateHandler = new Hono().post(
  '/templates.create',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Optionally provide a specific UUID for the template.',
          }),
        ),
        title: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The title of the template. Required when publishing.' }),
        ),
        data: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'The body of the template as a Prosemirror document. Required when publishing.',
          }),
        ),
        icon: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'An emoji to use as the template icon.',
          }),
        ),
        color: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/))).annotate({
            description: 'The color of the template icon in hex format.',
          }),
        ),
        collectionId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier for the collection to which the template belongs.',
          }),
        ),
        publish: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
          description:
            'Whether the template is available to other members. Set to false to create a draft that is only visible to its creator.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
