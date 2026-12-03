import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema } from '../components'

export const pinsListHandler = new Hono().get(
  '/pins.list',
  describeRoute({
    description: 'Lists items pinned to a channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/pins.list',
    },
    operationId: 'pins_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  items: [
                    {
                      channel: 'C2U86NC6H',
                      created: 1508881078,
                      created_by: 'U2U85N1RZ',
                      message: {
                        permalink:
                          'https://hitchhikers.slack.com/archives/C2U86NC6H/p1508197641000151',
                        pinned_to: ['C2U86NC6H'],
                        text: 'What is the meaning of life?',
                        ts: '1508197641.000151',
                        type: 'message',
                        user: 'U2U85N1RZ',
                      },
                      type: 'message',
                    },
                    {
                      channel: 'C2U86NC6H',
                      created: 1508880991,
                      created_by: 'U2U85N1RZ',
                      message: {
                        permalink:
                          'https://hitchhikers.slack.com/archives/C2U86NC6H/p1508284197000015',
                        pinned_to: ['C2U86NC6H'],
                        text: 'The meaning of life, the universe, and everything is 42.',
                        ts: '1503289197.000015',
                        type: 'message',
                        user: 'U2U85N1RZ',
                      },
                      type: 'message',
                    },
                  ],
                  ok: true,
                },
              },
            },
            schema: resolver(
              v.pipe(
                v.any(),
                v.description('Schema for successful response from pins.list method'),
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
                    'channel_not_found',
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
                  ]),
                  ok: DefsOkFalseSchema,
                }),
                v.description('Schema for error response from pins.list method'),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['pins:read'] }],
    tags: ['pins'],
  }),
  validator('query', v.object({ token: v.string(), channel: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
