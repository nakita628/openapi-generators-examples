import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const commentsHandler = new Hono()
  .post(
    '/comments',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        item: v.optional(
          v.pipe(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The ID of the item'),
                v.metadata({ examples: ['11446498'] }),
              ),
              type: v.pipe(
                v.picklist(['file', 'comment']),
                v.description('The type of the item that this comment will be placed on.'),
                v.metadata({ examples: ['file'] }),
              ),
            }),
            v.description('The item to attach the comment to.'),
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            'The text of the comment.\n\nTo mention a user, use the `tagged_message`\nparameter instead.',
          ),
          v.metadata({ examples: ['Review completed!'] }),
        ),
        tagged_message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The text of the comment, including `@[user_id:name]`\nsomewhere in the message to mention another user, which\nwill send them an email notification, letting them know\nthey have been mentioned.\n\nThe `user_id` is the target user's ID, where the `name`\ncan be any custom phrase. In the Box UI this name will\nlink to the user's profile.\n\nIf you are not mentioning another user, use `message`\ninstead.",
            ),
            v.metadata({ examples: ['@[1234:John] Review completed!'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:comment_id',
    sValidator('param', v.object({ comment_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/comments/:comment_id',
    sValidator('param', v.object({ comment_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          message: v.pipe(
            v.string(),
            v.description('The text of the comment to update'),
            v.metadata({ examples: ['Review completed!'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/comments/:comment_id',
    sValidator('param', v.object({ comment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
