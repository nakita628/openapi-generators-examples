import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.pipe(
                v.strictObject({ ok: DefsOkTrueSchema }),
                v.description('Schema for successful response files.comments.delete method'),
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
              v.pipe(
                v.strictObject({
                  callstack: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Note: PHP callstack is only visible in dev/qa'),
                    ),
                  ),
                  error: v.picklist([
                    'cant_delete',
                    'comment_not_found',
                    'not_authed',
                    'invalid_auth',
                    'account_inactive',
                    'no_permission',
                    'invalid_arg_name',
                    'invalid_array_arg',
                    'invalid_charset',
                    'invalid_form_data',
                    'invalid_post_type',
                    'missing_post_type',
                    'invalid_json',
                    'json_not_object',
                    'request_timeout',
                    'upgrade_required',
                  ]),
                  ok: DefsOkFalseSchema,
                }),
                v.description('Schema for error response files.comments.delete method'),
              ),
            ),
          },
        },
        description: 'Standard failure response when used with an invalid token',
      },
    },
    security: [{ slackAuth: ['files:write:user'] }],
    tags: ['files.comments', 'files'],
  }),
  validator('header', v.partial(v.object({ token: v.string() }))),
  validator(
    'form',
    v.partial(
      v.object({
        file: v.pipe(v.string(), v.description('File to delete a comment from.')),
        id: v.pipe(v.string(), v.description('The comment to delete.')),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
