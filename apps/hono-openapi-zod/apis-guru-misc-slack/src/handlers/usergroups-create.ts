import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

export const usergroupsCreateHandler = new Hono().post(
  '/usergroups.create',
  describeRoute({
    description: 'Create a User Group',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/usergroups.create',
    },
    operationId: 'usergroups_create',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              z
                .strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema })
                .meta({
                  description: 'Schema for successful response from usergroups.create method',
                }),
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
              z
                .strictObject({
                  callstack: z
                    .string()
                    .meta({ description: 'Note: PHP callstack is only visible in dev/qa' })
                    .exactOptional(),
                  error: z.enum([
                    'permission_denied',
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
                })
                .meta({ description: 'Schema for error response from usergroups.create method' }),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['usergroups:write'] }],
    tags: ['usergroups'],
  }),
  validator('header', z.object({ token: z.string() })),
  validator(
    'form',
    z.object({
      channels: z
        .string()
        .meta({
          description:
            'A comma separated string of encoded channel IDs for which the User Group uses as a default.',
        })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'A short description of the User Group.' })
        .exactOptional(),
      handle: z
        .string()
        .meta({
          description: 'A mention handle. Must be unique among channels, users and User Groups.',
        })
        .exactOptional(),
      include_count: z
        .stringbool()
        .meta({ description: 'Include the number of users in each User Group.' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'A name for the User Group. Must be unique among User Groups.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
