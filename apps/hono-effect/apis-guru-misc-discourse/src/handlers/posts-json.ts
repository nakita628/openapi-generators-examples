import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const postsJsonHandler = new Hono()
  .get(
    '/posts.json',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ before: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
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
            archetype: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Required for new private message.',
                jsonSchemaExamples: ['private_message'],
              }),
            ),
            category: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Optional if creating a new topic, and ignored if creating\na new post.',
              }),
            ),
            created_at: Schema.optionalKey(Schema.String),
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
            raw: Schema.String,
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
            title: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Required if creating a new topic or new private message.',
              }),
            ),
            topic_id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Required if creating a new post.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'archetype',
                'category',
                'created_at',
                'embed_url',
                'external_id',
                'raw',
                'target_recipients',
                'target_usernames',
                'title',
                'topic_id',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
