import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CommentSchema)) },
          },
          description:
            'Returns the newly created comment object.\n\nNot all available fields are returned by default. Use the\n[fields](#param-fields) query parameter to explicitly request\nany specific fields.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create comment',
      tags: ['Comments'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          item: Schema.optionalKey(
            Schema.Struct({
              id: Schema.String.annotate({
                description: 'The ID of the item',
                jsonSchemaExamples: ['11446498'],
              }),
              type: Schema.Literals(['file', 'comment']).annotate({
                description: 'The type of the item that this comment will be placed on.',
                jsonSchemaExamples: ['file'],
              }),
            }).annotate({ description: 'The item to attach the comment to.' }),
          ),
          message: Schema.String.annotate({
            description:
              'The text of the comment.\n\nTo mention a user, use the `tagged_message`\nparameter instead.',
            jsonSchemaExamples: ['Review completed!'],
          }),
          tagged_message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The text of the comment, including `@[user_id:name]`\nsomewhere in the message to mention another user, which\nwill send them an email notification, letting them know\nthey have been mentioned.\n\nThe `user_id` is the target user's ID, where the `name`\ncan be any custom phrase. In the Box UI this name will\nlink to the user's profile.\n\nIf you are not mentioning another user, use `message`\ninstead.",
              jsonSchemaExamples: ['@[1234:John] Review completed!'],
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CommentSchema)) },
          },
          description: 'Returns a full comment object.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get comment',
      tags: ['Comments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ comment_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CommentSchema)) },
          },
          description: 'Returns the updated comment object.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update comment',
      tags: ['Comments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ comment_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The text of the comment to update',
              jsonSchemaExamples: ['Review completed!'],
            }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove comment',
      tags: ['Comments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ comment_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
