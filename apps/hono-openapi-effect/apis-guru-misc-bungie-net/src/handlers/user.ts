import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ConfigUserThemeSchema,
  UserGeneralUserSchema,
  UserHardLinkedUserMembershipSchema,
  UserModelsGetCredentialTypesForAccountResponseSchema,
  UserUserMembershipDataSchema,
  UserUserSearchResponseSchema,
} from '../components'

export const userHandler = new Hono()
  .get(
    '/User/GetAvailableThemes/',
    describeRoute({
      deprecated: false,
      description: 'Returns a list of all available user themes.',
      operationId: 'User.GetAvailableThemes',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(Schema.Array(ConfigUserThemeSchema)),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/User/GetBungieNetUserById/:id/',
    describeRoute({
      deprecated: false,
      description: 'Loads a bungienet user by membership id.',
      operationId: 'User.GetBungieNetUserById',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(UserGeneralUserSchema),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['User'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/User/GetCredentialTypesForTargetAccount/:membershipId/',
    describeRoute({
      deprecated: false,
      description: 'Returns a list of credential types attached to the requested account',
      operationId: 'User.GetCredentialTypesForTargetAccount',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(
                      Schema.Array(UserModelsGetCredentialTypesForAccountResponseSchema),
                    ),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['User'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          membershipId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/User/GetMembershipFromHardLinkedCredential/:crType/:credential/',
    describeRoute({
      deprecated: false,
      description:
        'Gets any hard linked membership given a credential. Only works for credentials that are public (just SteamID64 right now). Cross Save aware.',
      operationId: 'User.GetMembershipFromHardLinkedCredential',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(UserHardLinkedUserMembershipSchema),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['User'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credential: Schema.String,
          crType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/User/GetMembershipsById/:membershipId/:membershipType/',
    describeRoute({
      deprecated: false,
      description:
        'Returns a list of accounts associated with the supplied membership ID and membership type. This will include all linked accounts (even when hidden) if supplied credentials permit it.',
      operationId: 'User.GetMembershipDataById',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(UserUserMembershipDataSchema),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['User'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          membershipId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          membershipType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/User/GetMembershipsForCurrentUser/',
    describeRoute({
      deprecated: false,
      description:
        'Returns a list of accounts associated with signed in user. This is useful for OAuth implementations that do not give you access to the token response.',
      operationId: 'User.GetMembershipDataForCurrentUser',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(UserUserMembershipDataSchema),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['ReadBasicUserProfile'] }],
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/User/GetSanitizedPlatformDisplayNames/:membershipId/',
    describeRoute({
      deprecated: false,
      description:
        'Gets a list of all display names linked to this membership id but sanitized (profanity filtered). Obeys all visibility rules of calling user and is heavily cached.',
      operationId: 'User.GetSanitizedPlatformDisplayNames',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['User'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          membershipId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/User/Search/GlobalName/:page/',
    describeRoute({
      deprecated: false,
      description:
        'Given the prefix of a global display name, returns all users who share that name.',
      operationId: 'User.SearchByGlobalNamePost',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(UserUserSearchResponseSchema),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['User'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/User/Search/Prefix/:displayNamePrefix/:page/',
    describeRoute({
      deprecated: false,
      description:
        '[OBSOLETE] Do not use this to search users, use SearchByGlobalNamePost instead.',
      operationId: 'User.SearchByGlobalNamePrefix',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(UserUserSearchResponseSchema),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['User'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayNamePrefix: Schema.String,
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
