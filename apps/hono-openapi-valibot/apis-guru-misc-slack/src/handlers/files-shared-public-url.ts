import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsFileSchema } from '../components'

export const filesSharedPublicUrlHandler = new Hono().post(
  '/files.sharedPublicURL',
  describeRoute({
    description: 'Enables a file for public/external sharing.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/files.sharedPublicURL',
    },
    operationId: 'files_sharedPublicURL',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              v.pipe(
                v.strictObject({ file: ObjsFileSchema, ok: DefsOkTrueSchema }),
                v.description('Schema for successful response from files.sharedPublicURL method'),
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
              v.pipe(
                v.strictObject({
                  callstack: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Note: PHP callstack is only visible in dev/qa'),
                    ),
                  ),
                  error: v.picklist([
                    'file_not_found',
                    'not_allowed',
                    'not_authed',
                    'invalid_auth',
                    'account_inactive',
                    'token_revoked',
                    'no_permission',
                    'org_login_required',
                    'user_is_bot',
                    'user_is_restricted',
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
                    'fatal_error',
                  ]),
                  ok: DefsOkFalseSchema,
                }),
                v.description('Schema for error response from files.sharedPublicURL method'),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['files:write:user'] }],
    tags: ['files'],
  }),
  validator('header', v.partial(v.object({ token: v.string() }))),
  validator(
    'form',
    v.partial(v.object({ file: v.pipe(v.string(), v.description('File to share')) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
