import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsTeamProfileFieldSchema } from '../components'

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
              toStandardSchemaV1(
                Type.Object(
                  {
                    ok: DefsOkTrueSchema,
                    profile: Type.Object(
                      { fields: Type.Array(ObjsTeamProfileFieldSchema, { uniqueItems: true }) },
                      { additionalProperties: false },
                    ),
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response from team.profile.get method',
                  },
                ),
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
              toStandardSchemaV1(
                Type.Object(
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
                      Type.Literal('not_authed'),
                      Type.Literal('invalid_auth'),
                      Type.Literal('account_inactive'),
                      Type.Literal('no_permission'),
                      Type.Literal('user_is_bot'),
                      Type.Literal('invalid_arg_name'),
                      Type.Literal('invalid_array_arg'),
                      Type.Literal('invalid_charset'),
                      Type.Literal('invalid_form_data'),
                      Type.Literal('invalid_post_typ'),
                      Type.Literal('missing_post_type'),
                      Type.Literal('team_added_to_org'),
                      Type.Literal('invalid_json'),
                      Type.Literal('json_not_object'),
                      Type.Literal('request_timeou'),
                      Type.Literal('upgrade_required'),
                    ]),
                    ok: DefsOkFalseSchema,
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for error response from team.profile.get method',
                  },
                ),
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
    toStandardSchemaV1(
      Type.Object({ token: Type.String(), visibility: Type.Optional(Type.String()) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
