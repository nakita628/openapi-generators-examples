import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const navigationViewsHandler = new Hono()
  .get('/navigation_views', (c) => { throw new Error('Not implemented') })
  .post(
    '/navigation_views',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            fragment: Schema.String.annotate({
              description:
                'A unique identifier for the view, used to determine navigation\nbehavior when clicked.\n\nClients should use this value to navigate to the corresponding URL hash.\n',
              jsonSchemaExamples: ['narrow/is/alerted'],
            }),
            is_pinned: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Determines whether the view appears directly in the sidebar or\nis hidden in the "More Views" menu.\n\n- `true` - Pinned and visible in the sidebar.\n- `false` - Hidden and accessible via the "More Views" menu.\n',
                jsonSchemaExamples: [true],
              }),
            name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The user-facing name for custom navigation views. Omit this\nfield for built-in views.\n',
                jsonSchemaExamples: ['Alert Words'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['fragment', 'is_pinned', 'name'].includes(key)),
            ),
          )
          .annotate({
            description:
              "Represents a user's personal configuration for a specific\nnavigation view (displayed most visibly at the top of the web\napplication's left sidebar).\n\nNavigation views can be either an override to the default\nbehavior of a built-in view, or a custom view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n",
          }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/navigation_views/:fragment',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fragment: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/navigation_views/:fragment',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fragment: Schema.String }))),
    sValidator('form', Schema.toStandardSchemaV1(Schema.Union([Schema.Unknown, Schema.Unknown]))),
    (c) => { throw new Error('Not implemented') },
  )
