import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TeamListSchema,
  MembershipListSchema,
  PreferencesSchema,
  TeamSchema,
  MembershipSchema,
} from '../components'

export const teamsHandler = new Hono()
  .get(
    '/teams',
    describeRoute({
      summary: 'List teams',
      operationId: 'teamsList',
      tags: ['teams'],
      description:
        'Get a list of all the teams in which the current user is a member. You can use the parameters to filter your results.',
      responses: {
        '200': {
          description: 'Teams List',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TeamListSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queries: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams',
    describeRoute({
      summary: 'Create team',
      operationId: 'teamsCreate',
      tags: ['teams'],
      description:
        'Create a new team. The user who creates the team will automatically be assigned as the owner of the team. Only the users with the owner role can invite new members, add new owners and delete or update the team.',
      responses: {
        '201': {
          description: 'Team',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TeamSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String.annotate({
            description:
              "Team ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          name: Schema.String.annotate({ description: 'Team name. Max length: 128 chars.' }),
          roles: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Array of strings. Use this param to set the roles in the team for the user who created it. The default role is **owner**. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId',
    describeRoute({
      summary: 'Get team',
      operationId: 'teamsGet',
      tags: ['teams'],
      description: 'Get a team by its ID. All team members have read access for this resource.',
      responses: {
        '200': {
          description: 'Team',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TeamSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:teamId',
    describeRoute({
      summary: 'Update name',
      operationId: 'teamsUpdateName',
      tags: ['teams'],
      description: "Update the team's name by its unique ID.",
      responses: {
        '200': {
          description: 'Team',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TeamSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'New team name. Max length: 128 chars.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:teamId',
    describeRoute({
      summary: 'Delete team',
      operationId: 'teamsDelete',
      tags: ['teams'],
      description:
        'Delete a team using its ID. Only team members with the owner role can delete the team.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/memberships',
    describeRoute({
      summary: 'List team memberships',
      operationId: 'teamsListMemberships',
      tags: ['teams'],
      description:
        "Use this endpoint to list a team's members using the team's ID. All team members have read access to this endpoint. Hide sensitive attributes from the response by toggling membership privacy in the Console.",
      responses: {
        '200': {
          description: 'Memberships List',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MembershipListSchema)),
            },
          },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queries: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/memberships',
    describeRoute({
      summary: 'Create team membership',
      operationId: 'teamsCreateMembership',
      tags: ['teams'],
      description:
        "Invite a new member to join your team. Provide an ID for existing users, or invite unregistered users using an email or phone number. If initiated from a Client SDK, Appwrite will send an email or sms with a link to join the team to the invited user, and an account will be created for them if one doesn't exist. If initiated from a Server SDK, the new member will be added automatically to the team.\n\nYou only need to provide one of a user ID, email, or phone number. Appwrite will prioritize accepting the user ID > email > phone number if you provide more than one of these parameters.\n\nUse the `url` parameter to redirect the user from the invitation email to your app. After the user is redirected, use the [Update Team Membership Status](https://appwrite.io/docs/references/cloud/client-web/teams#updateMembershipStatus) endpoint to allow the user to accept the invitation to the team. \n\nPlease note that to avoid a [Redirect Attack](https://github.com/OWASP/CheatSheetSeries/blob/master/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.md) Appwrite will accept the only redirect URLs under the domains you have added as a platform on the Appwrite Console.\n",
      responses: {
        '201': {
          description: 'Membership',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MembershipSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ description: 'Email of the new team member.' }),
          ),
          userId: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of the user to be added to a team.' }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            }),
          ),
          roles: Schema.Array(Schema.String).annotate({
            description:
              'Array of strings. Use this param to set the user roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
          }),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL to redirect the user back to your app from the invitation email. This parameter is not required when an API key is supplied. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the new team member. Max length: 128 chars.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/memberships/:membershipId',
    describeRoute({
      summary: 'Get team membership',
      operationId: 'teamsGetMembership',
      tags: ['teams'],
      description:
        'Get a team member by the membership unique id. All team members have read access for this resource. Hide sensitive attributes from the response by toggling membership privacy in the Console.',
      responses: {
        '200': {
          description: 'Membership',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MembershipSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, membershipId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:teamId/memberships/:membershipId',
    describeRoute({
      summary: 'Delete team membership',
      operationId: 'teamsDeleteMembership',
      tags: ['teams'],
      description:
        'This endpoint allows a user to leave a team or for a team owner to delete the membership of any other team member. You can also use this endpoint to delete a user membership even if it is not accepted.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, membershipId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/teams/:teamId/memberships/:membershipId',
    describeRoute({
      summary: 'Update membership',
      operationId: 'teamsUpdateMembership',
      tags: ['teams'],
      description:
        'Modify the roles of a team member. Only team members with the owner role have access to this endpoint. Learn more about [roles and permissions](https://appwrite.io/docs/permissions).\n',
      responses: {
        '200': {
          description: 'Membership',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MembershipSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, membershipId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roles: Schema.Array(Schema.String).annotate({
            description:
              "An array of strings. Use this param to set the user's roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/teams/:teamId/memberships/:membershipId/status',
    describeRoute({
      summary: 'Update team membership status',
      operationId: 'teamsUpdateMembershipStatus',
      tags: ['teams'],
      description:
        'Use this endpoint to allow a user to accept an invitation to join a team after being redirected back to your app from the invitation email received by the user.\n\nIf the request is successful, a session for the user is automatically created.\n',
      responses: {
        '200': {
          description: 'Membership',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MembershipSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, membershipId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ description: 'User ID.' }),
          secret: Schema.String.annotate({ description: 'Secret key.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/prefs',
    describeRoute({
      summary: 'Get team preferences',
      operationId: 'teamsGetPrefs',
      tags: ['teams'],
      description:
        "Get the team's shared preferences by its unique ID. If a preference doesn't need to be shared by all team members, prefer storing them in [user preferences](https://appwrite.io/docs/references/cloud/client-web/account#getPrefs).",
      responses: {
        '200': {
          description: 'Preferences',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PreferencesSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:teamId/prefs',
    describeRoute({
      summary: 'Update preferences',
      operationId: 'teamsUpdatePrefs',
      tags: ['teams'],
      description:
        "Update the team's preferences by its unique ID. The object you pass is stored as is and replaces any previous value. The maximum allowed prefs size is 64kB and throws an error if exceeded.",
      responses: {
        '200': {
          description: 'Preferences',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PreferencesSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefs: Schema.Struct({}).annotate({ description: 'Prefs key-value JSON object.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
