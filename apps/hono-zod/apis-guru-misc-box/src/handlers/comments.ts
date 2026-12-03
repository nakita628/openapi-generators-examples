import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const commentsHandler = new Hono()
  .post(
    '/comments',
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        item: z
          .object({
            id: z.string().meta({ description: 'The ID of the item', examples: ['11446498'] }),
            type: z
              .enum(['file', 'comment'])
              .meta({
                description: 'The type of the item that this comment will be placed on.',
                examples: ['file'],
              }),
          })
          .meta({ description: 'The item to attach the comment to.' })
          .exactOptional(),
        message: z
          .string()
          .meta({
            description:
              'The text of the comment.\n\nTo mention a user, use the `tagged_message`\nparameter instead.',
            examples: ['Review completed!'],
          }),
        tagged_message: z
          .string()
          .meta({
            description:
              "The text of the comment, including `@[user_id:name]`\nsomewhere in the message to mention another user, which\nwill send them an email notification, letting them know\nthey have been mentioned.\n\nThe `user_id` is the target user's ID, where the `name`\ncan be any custom phrase. In the Box UI this name will\nlink to the user's profile.\n\nIf you are not mentioning another user, use `message`\ninstead.",
            examples: ['@[1234:John] Review completed!'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:comment_id',
    sValidator('param', z.object({ comment_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/comments/:comment_id',
    sValidator('param', z.object({ comment_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        message: z
          .string()
          .meta({
            description: 'The text of the comment to update',
            examples: ['Review completed!'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/comments/:comment_id',
    sValidator('param', z.object({ comment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
