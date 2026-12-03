import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const filesCommentsDeleteHandler = new Hono().post(
  '/files.comments.delete',
  describeRoute({
    description: 'Deletes an existing comment on a file.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/files.comments.delete',
    },
    operationId: 'files_comments_delete',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
                'Schema for successful response files.comments.delete method',
              ),
            ),
          },
        },
        description: 'Standard success response is very simple',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'file_not_found', ok: false } } },
            schema: resolver(
              type({
                'callstack?': type('string').describe(
                  'Note: PHP callstack is only visible in dev/qa',
                ),
                error:
                  "'cant_delete' | 'comment_not_found' | 'not_authed' | 'invalid_auth' | 'account_inactive' | 'no_permission' | 'invalid_arg_name' | 'invalid_array_arg' | 'invalid_charset' | 'invalid_form_data' | 'invalid_post_type' | 'missing_post_type' | 'invalid_json' | 'json_not_object' | 'request_timeout' | 'upgrade_required'",
                ok: DefsOkFalseSchema,
                '+': 'reject',
              }).describe('Schema for error response files.comments.delete method'),
            ),
          },
        },
        description: 'Standard failure response when used with an invalid token',
      },
    },
    security: [{ slackAuth: ['files:write:user'] }],
    tags: ['files.comments', 'files'],
  }),
  validator('header', type({ 'token?': 'string' })),
  validator(
    'form',
    type({
      'file?': type('string').describe('File to delete a comment from.'),
      'id?': type('string').describe('The comment to delete.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
