import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClientErrorSchema, CommentFullSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const commentsHandler = new Hono()
  .get(
    '/comments/:comment_id',
    describeRoute({
      operationId: 'get_comments_id',
      summary: 'Get comment',
      description:
        'Retrieves the message and metadata for a specific comment, as well\nas information on the user who created the comment.',
      responses: {
        '200': {
          description: 'Returns a full comment object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CommentFullSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Comments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ comment_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/comments/:comment_id',
    describeRoute({
      operationId: 'put_comments_id',
      summary: 'Update comment',
      description: 'Update the message of a comment.',
      responses: {
        '200': {
          description: 'Returns the updated comment object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CommentFullSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Comments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ comment_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          message: Type.Optional(
            Type.String({
              description: 'The text of the comment to update.',
              examples: ['Review completed!'],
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
      operationId: 'delete_comments_id',
      summary: 'Remove comment',
      description: 'Permanently deletes a comment.',
      responses: {
        '204': { description: 'Returns an empty response when the comment has been deleted.' },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Comments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ comment_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/comments',
    describeRoute({
      operationId: 'post_comments',
      summary: 'Create comment',
      description:
        'Adds a comment by the user to a specific file, or\nas a reply to an other comment.',
      responses: {
        '201': {
          description:
            'Returns the newly created comment object.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CommentFullSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Comments'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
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
          item: Type.Object(
            {
              id: Type.String({ description: 'The ID of the item.', examples: ['11446498'] }),
              type: Type.Union([Type.Literal('file'), Type.Literal('comment')], {
                description: 'The type of the item that this comment will be placed on.',
                examples: ['file'],
              }),
            },
            { description: 'The item to attach the comment to.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
