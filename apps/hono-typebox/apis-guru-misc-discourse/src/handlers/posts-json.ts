import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const postsJsonHandler = new Hono()
  .get(
    '/posts.json',
    tbValidator('query', Type.Object({ before: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/posts.json',
    tbValidator(
      'json',
      Type.Object(
        {
          archetype: Type.Optional(
            Type.String({
              description: 'Required for new private message.',
              examples: ['private_message'],
            }),
          ),
          category: Type.Optional(
            Type.Integer({
              description: 'Optional if creating a new topic, and ignored if creating\na new post.',
            }),
          ),
          created_at: Type.Optional(Type.String()),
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
          raw: Type.String(),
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
          title: Type.Optional(
            Type.String({
              description: 'Required if creating a new topic or new private message.',
            }),
          ),
          topic_id: Type.Optional(
            Type.Integer({ description: 'Required if creating a new post.' }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
