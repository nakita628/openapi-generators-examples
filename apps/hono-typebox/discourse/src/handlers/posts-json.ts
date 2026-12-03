import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const postsJsonHandler = new Hono()
  .get(
    '/posts.json',
    tbValidator(
      'query',
      Type.Object({
        before: Type.Optional(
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
  .post(
    '/posts.json',
    tbValidator(
      'json',
      Type.Object(
        {
          title: Type.Optional(
            Type.String({
              description: 'Required if creating a new topic or new private message.',
            }),
          ),
          raw: Type.String(),
          topic_id: Type.Optional(
            Type.Integer({ description: 'Required if creating a new post.' }),
          ),
          category: Type.Optional(
            Type.Integer({
              description: 'Optional if creating a new topic, and ignored if creating\na new post.',
            }),
          ),
          target_recipients: Type.Optional(
            Type.String({
              description: 'Required for private message, comma separated.',
              examples: ['blake,sam'],
            }),
          ),
          target_usernames: Type.Optional(
            Type.String({
              description: 'Deprecated. Use target_recipients instead.',
              deprecated: true,
            }),
          ),
          archetype: Type.Optional(
            Type.String({
              description: 'Required for new private message.',
              examples: ['private_message'],
            }),
          ),
          created_at: Type.Optional(Type.String()),
          reply_to_post_number: Type.Optional(
            Type.Integer({ description: 'Optional, the post number to reply to inside a topic.' }),
          ),
          embed_url: Type.Optional(
            Type.String({
              description:
                'Provide a URL from a remote system to associate a forum\ntopic with that URL, typically for using Discourse as a comments\nsystem for an external blog.',
            }),
          ),
          external_id: Type.Optional(
            Type.String({
              description:
                'Provide an external_id from a remote system to associate\na forum topic with that id.',
            }),
          ),
          auto_track: Type.Optional(
            Type.Boolean({
              description:
                'If false, the user will not track the topic. By default,\nthe user will track the topic.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
