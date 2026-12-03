import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const teamsHandler = new Hono()
  .get(
    '/teams',
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:teamId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/memberships',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, membershipId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:teamId/memberships/:membershipId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, membershipId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/teams/:teamId/memberships/:membershipId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, membershipId: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, membershipId: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:teamId/prefs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefs: Schema.Struct({}).annotate({ description: 'Prefs key-value JSON object.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
