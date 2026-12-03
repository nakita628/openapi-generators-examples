import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsTeamSchema } from '../components'

export const teamInfoHandler = new Hono().get(
  '/team.info',
  describeRoute({
    description: 'Gets information about the current team.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/team.info',
    },
    operationId: 'team_info',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  team: {
                    domain: 'example',
                    email_domain: 'example.com',
                    enterprise_id: 'E1234A12AB',
                    enterprise_name: 'Umbrella Corporation',
                    icon: {
                      image_102: 'https://...',
                      image_132: 'https://...',
                      image_34: 'https://...',
                      image_44: 'https://...',
                      image_68: 'https://...',
                      image_88: 'https://...',
                      image_default: true,
                    },
                    id: 'T12345',
                    name: 'My Team',
                  },
                },
              },
            },
            schema: resolver(
              v.pipe(
                v.strictObject({ ok: DefsOkTrueSchema, team: ObjsTeamSchema }),
                v.description('Schema for successful response from team.info method'),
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
                    'not_authed',
                    'invalid_auth',
                    'account_inactive',
                    'token_revoked',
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
                    'fatal_error',
                  ]),
                  ok: DefsOkFalseSchema,
                }),
                v.description('Schema for error response from team.info method'),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['team:read'] }],
    tags: ['team'],
  }),
  validator('query', v.object({ token: v.string(), team: v.optional(v.string()) })),
  (c) => { throw new Error('Not implemented') },
)
