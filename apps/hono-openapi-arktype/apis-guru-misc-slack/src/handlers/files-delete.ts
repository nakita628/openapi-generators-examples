import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const filesDeleteHandler = new Hono().post(
  '/files.delete',
  describeRoute({
    description: 'Deletes a file.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/files.delete',
    },
    operationId: 'files_delete',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
                'Schema for successful response files.delete method',
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              type({
                'callstack?': type('string').describe(
                  'Note: PHP callstack is only visible in dev/qa',
                ),
                error: type.enumerated(
                  'file_not_found',
                  'file_deleted',
                  'cant_delete_file',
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
                  'team_added_to_org',
                  'invalid_json',
                  'json_not_object',
                  'request_timeout',
                  'upgrade_required',
                ),
                ok: DefsOkFalseSchema,
                '+': 'reject',
              }).describe('Schema for error response files.delete method'),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['files:write:user'] }],
    tags: ['files'],
  }),
  validator('header', type({ 'token?': 'string' })),
  validator('form', type({ 'file?': type('string').describe('ID of file to delete.') })),
  (c) => { throw new Error('Not implemented') },
)
