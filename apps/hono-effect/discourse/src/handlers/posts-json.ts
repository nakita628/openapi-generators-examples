import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const postsJsonHandler = new Hono()
  .get(
    '/posts.json',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/posts.json',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            title: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Required if creating a new topic or new private message.',
              }),
            ),
            raw: Schema.String,
            topic_id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Required if creating a new post.',
              }),
            ),
            category: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Optional if creating a new topic, and ignored if creating\na new post.',
              }),
            ),
            target_recipients: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Required for private message, comma separated.',
                jsonSchemaExamples: ['blake,sam'],
              }),
            ),
            target_usernames: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Deprecated. Use target_recipients instead.',
                jsonSchemaDeprecated: true,
              }),
            ),
            archetype: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Required for new private message.',
                jsonSchemaExamples: ['private_message'],
              }),
            ),
            created_at: Schema.optionalKey(Schema.String),
            reply_to_post_number: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Optional, the post number to reply to inside a topic.',
              }),
            ),
            embed_url: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Provide a URL from a remote system to associate a forum\ntopic with that URL, typically for using Discourse as a comments\nsystem for an external blog.',
              }),
            ),
            external_id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Provide an external_id from a remote system to associate\na forum topic with that id.',
              }),
            ),
            auto_track: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If false, the user will not track the topic. By default,\nthe user will track the topic.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'title',
                'raw',
                'topic_id',
                'category',
                'target_recipients',
                'target_usernames',
                'archetype',
                'created_at',
                'reply_to_post_number',
                'embed_url',
                'external_id',
                'auto_track',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
