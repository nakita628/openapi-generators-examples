import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const commentsHandler = new Hono()
  .post(
    '/comments',
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'json',
      Type.Object({
        item: Type.Optional(
          Type.Object(
            {
              id: Type.String({ description: 'The ID of the item', examples: ['11446498'] }),
              type: Type.Union([Type.Literal('file'), Type.Literal('comment')], {
                description: 'The type of the item that this comment will be placed on.',
                examples: ['file'],
              }),
            },
            { description: 'The item to attach the comment to.' },
          ),
        ),
        message: Type.String({
          description:
            'The text of the comment.\n\nTo mention a user, use the `tagged_message`\nparameter instead.',
          examples: ['Review completed!'],
        }),
        tagged_message: Type.Optional(
          Type.String({
            description:
              "The text of the comment, including `@[user_id:name]`\nsomewhere in the message to mention another user, which\nwill send them an email notification, letting them know\nthey have been mentioned.\n\nThe `user_id` is the target user's ID, where the `name`\ncan be any custom phrase. In the Box UI this name will\nlink to the user's profile.\n\nIf you are not mentioning another user, use `message`\ninstead.",
            examples: ['@[1234:John] Review completed!'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:comment_id',
    tbValidator('param', Type.Object({ comment_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/comments/:comment_id',
    tbValidator('param', Type.Object({ comment_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'json',
      Type.Object({
        message: Type.Optional(
          Type.String({
            description: 'The text of the comment to update',
            examples: ['Review completed!'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/comments/:comment_id',
    tbValidator('param', Type.Object({ comment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
