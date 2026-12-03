import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const starsRemoveHandler = new Hono().post(
  '/stars.remove',
  describeRoute({
    description: 'Removes a star from an item.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/stars.remove',
    },
    operationId: 'stars_remove',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              v.pipe(
                v.strictObject({ ok: DefsOkTrueSchema }),
                v.description('Schema for successful response from stars.remove method'),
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
                    'bad_timestamp',
                    'message_not_found',
                    'file_not_found',
                    'file_comment_not_found',
                    'channel_not_found',
                    'no_item_specified',
                    'not_starred',
                    'not_authed',
                    'invalid_auth',
                    'account_inactive',
                    'token_revoked',
                    'no_permission',
                    'org_login_required',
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
                v.description('Schema for error response from stars.remove method'),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['stars:write'] }],
    tags: ['stars'],
  }),
  validator('header', v.object({ token: v.string() })),
  validator(
    'form',
    v.partial(
      v.object({
        channel: v.pipe(
          v.string(),
          v.description(
            'Channel to remove star from, or channel where the message to remove star from was posted (used with `timestamp`).',
          ),
        ),
        file: v.pipe(v.string(), v.description('File to remove star from.')),
        file_comment: v.pipe(v.string(), v.description('File comment to remove star from.')),
        timestamp: v.pipe(
          v.string(),
          v.description('Timestamp of the message to remove star from.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
