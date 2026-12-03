import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsTeamProfileFieldSchema } from '../components'

export const teamProfileGetHandler = new Hono().get(
  '/team.profile.get',
  describeRoute({
    description: "Retrieve a team's profile.",
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/team.profile.get',
    },
    operationId: 'team_profile_get',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  profile: {
                    fields: [
                      {
                        hint: 'Enter the extension to reach your desk',
                        id: 'Xf06054AAA',
                        is_hidden: 1,
                        label: 'Phone extension',
                        options: null,
                        ordering: 0,
                        possible_values: null,
                        type: 'text',
                      },
                      {
                        hint: 'When you were born',
                        id: 'Xf06054BBB',
                        label: 'Date of birth',
                        options: null,
                        ordering: 1,
                        possible_values: null,
                        type: 'date',
                      },
                      {
                        hint: 'Enter a link to your Facebook profile',
                        id: 'Xf06054CCC',
                        label: 'Facebook',
                        options: null,
                        ordering: 2,
                        possible_values: null,
                        type: 'link',
                      },
                      {
                        hint: 'Hogwarts, obviously',
                        id: 'Xf06054DDD',
                        label: 'House',
                        options: null,
                        ordering: 3,
                        possible_values: ['Gryffindor', 'Hufflepuff', 'Ravenclaw', 'Slytherin'],
                        type: 'options_list',
                      },
                      {
                        hint: 'Office location (LDAP)',
                        id: 'Xf06054EEE',
                        label: 'Location',
                        options: { is_protected: 1 },
                        ordering: 4,
                        possible_values: null,
                        type: 'text',
                      },
                      {
                        hint: 'The boss',
                        id: 'Xf06054FFF',
                        label: 'Manager',
                        options: null,
                        ordering: 5,
                        possible_values: null,
                        type: 'user',
                      },
                    ],
                  },
                },
              },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    ok: DefsOkTrueSchema,
                    profile: Schema.StructWithRest(
                      Schema.Struct({
                        fields: Schema.Array(ObjsTeamProfileFieldSchema).check(Schema.isUnique()),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['fields'].includes(key)),
                      ),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['ok', 'profile'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'Schema for successful response from team.profile.get method',
                  }),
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
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    callstack: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Note: PHP callstack is only visible in dev/qa',
                      }),
                    ),
                    error: Schema.Literals([
                      'not_authed',
                      'invalid_auth',
                      'account_inactive',
                      'no_permission',
                      'user_is_bot',
                      'invalid_arg_name',
                      'invalid_array_arg',
                      'invalid_charset',
                      'invalid_form_data',
                      'invalid_post_typ',
                      'missing_post_type',
                      'team_added_to_org',
                      'invalid_json',
                      'json_not_object',
                      'request_timeou',
                      'upgrade_required',
                    ]),
                    ok: DefsOkFalseSchema,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['callstack', 'error', 'ok'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'Schema for error response from team.profile.get method',
                  }),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['users.profile:read'] }],
    tags: ['team.profile', 'team'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ token: Schema.String, visibility: Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
