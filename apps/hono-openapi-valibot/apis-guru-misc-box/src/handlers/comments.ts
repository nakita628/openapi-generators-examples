import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ClientErrorSchema, CommentSchema } from '../components'

export const commentsHandler = new Hono()
  .post(
    '/comments',
    describeRoute({
      description:
        'Adds a comment by the user to a specific file, or\nas a reply to an other comment.',
      operationId: 'post_comments',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CommentSchema) } },
          description:
            'Returns the newly created comment object.\n\nNot all available fields are returned by default. Use the\n[fields](#param-fields) query parameter to explicitly request\nany specific fields.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create comment',
      tags: ['Comments'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description:
        'Retrieves the message and metadata for a specific comment, as well\nas information on the user who created the comment.',
      operationId: 'get_comments_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommentSchema) } },
          description: 'Returns a full comment object.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get comment',
      tags: ['Comments'],
    }),
    validator('param', v.object({ comment_id: v.string() })),
    validator(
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
    describeRoute({
      description: 'Update the message of a comment.',
      operationId: 'put_comments_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommentSchema) } },
          description: 'Returns the updated comment object.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update comment',
      tags: ['Comments'],
    }),
    validator('param', v.object({ comment_id: v.string() })),
    validator(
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
    validator(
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
    describeRoute({
      description: 'Permanently deletes a comment.',
      operationId: 'delete_comments_id',
      responses: {
        '204': { description: 'Returns an empty response when the comment has been deleted.' },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove comment',
      tags: ['Comments'],
    }),
    validator('param', v.object({ comment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
