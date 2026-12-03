import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const savedSnippetsHandler = new Hono()
  .get('/saved_snippets', (c) => { throw new Error('Not implemented') })
  .post(
    '/saved_snippets',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.String.annotate({
            description: 'The title of the saved snippet.\n',
            jsonSchemaExamples: ['Example title'],
          }),
          content: Schema.String.annotate({
            description:
              'The content of the saved snippet in [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n\nClients should insert this content into a message when using\na saved snippet.\n',
            jsonSchemaExamples: ['Welcome to the organization.'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/saved_snippets/:saved_snippet_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved_snippet_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/saved_snippets/:saved_snippet_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved_snippet_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The title of the saved snippet.\n',
              jsonSchemaExamples: ['Welcome message'],
            }),
          ),
          content: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The content of the saved snippet in the original [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n\nClients should insert this content into a message when using\na saved snippet.\n',
              jsonSchemaExamples: ['Welcome to the organization.'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
