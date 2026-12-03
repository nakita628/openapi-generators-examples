import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  UserUserSearchPrefixRequestSchema,
  UserGeneralUserResponse,
  CEDictionaryOfBungieCredentialTypeAndstringResponse,
  ListOfGetCredentialTypesForAccountResponseResponse,
  ListOfUserThemeResponse,
  UserUserMembershipDataResponse,
  UserHardLinkedUserMembershipResponse,
  UserUserSearchResponseResponse,
} from '../components'

export const userHandler = new Hono()
  .get(
    '/User/GetBungieNetUserById/:id/',
    describeRoute({
      tags: ['User'],
      description: 'Loads a bungienet user by membership id.',
      operationId: 'User.GetBungieNetUserById',
      responses: { '200': UserGeneralUserResponse },
      deprecated: false,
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
    '/User/GetSanitizedPlatformDisplayNames/:membershipId/',
    describeRoute({
      tags: ['User'],
      description:
        'Gets a list of all display names linked to this membership id but sanitized (profanity filtered). Obeys all visibility rules of calling user and is heavily cached.',
      operationId: 'User.GetSanitizedPlatformDisplayNames',
      responses: { '200': CEDictionaryOfBungieCredentialTypeAndstringResponse },
      deprecated: false,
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
    '/User/GetCredentialTypesForTargetAccount/:membershipId/',
    describeRoute({
      tags: ['User'],
      description: 'Returns a list of credential types attached to the requested account',
      operationId: 'User.GetCredentialTypesForTargetAccount',
      responses: { '200': ListOfGetCredentialTypesForAccountResponseResponse },
      deprecated: false,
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
    '/User/GetAvailableThemes/',
    describeRoute({
      tags: ['User'],
      description: 'Returns a list of all available user themes.',
      operationId: 'User.GetAvailableThemes',
      responses: { '200': ListOfUserThemeResponse },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/User/GetMembershipsById/:membershipId/:membershipType/',
    describeRoute({
      tags: ['User'],
      description:
        'Returns a list of accounts associated with the supplied membership ID and membership type. This will include all linked accounts (even when hidden) if supplied credentials permit it.',
      operationId: 'User.GetMembershipDataById',
      responses: { '200': UserUserMembershipDataResponse },
      deprecated: false,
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
            .check(Schema.isInt32())
            .annotate({
              description:
                'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/User/GetMembershipsForCurrentUser/',
    describeRoute({
      tags: ['User'],
      description:
        'Returns a list of accounts associated with signed in user. This is useful for OAuth implementations that do not give you access to the token response.',
      operationId: 'User.GetMembershipDataForCurrentUser',
      responses: { '200': UserUserMembershipDataResponse },
      deprecated: false,
      security: [{ oauth2: ['ReadBasicUserProfile'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/User/GetMembershipFromHardLinkedCredential/:crType/:credential/',
    describeRoute({
      tags: ['User'],
      description:
        'Gets any hard linked membership given a credential. Only works for credentials that are public (just SteamID64 right now). Cross Save aware.',
      operationId: 'User.GetMembershipFromHardLinkedCredential',
      responses: { '200': UserHardLinkedUserMembershipResponse },
      deprecated: false,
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
            .check(Schema.isInt())
            .annotate({
              description:
                'The types of credentials the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.CredentialType.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/User/Search/Prefix/:displayNamePrefix/:page/',
    describeRoute({
      tags: ['User'],
      description:
        '[OBSOLETE] Do not use this to search users, use SearchByGlobalNamePost instead.',
      operationId: 'User.SearchByGlobalNamePrefix',
      responses: { '200': UserUserSearchResponseResponse },
      deprecated: false,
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
  .post(
    '/User/Search/GlobalName/:page/',
    describeRoute({
      tags: ['User'],
      description:
        'Given the prefix of a global display name, returns all users who share that name.',
      operationId: 'User.SearchByGlobalNamePost',
      responses: { '200': UserUserSearchResponseResponse },
      deprecated: false,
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
    validator('json', Schema.toStandardSchemaV1(UserUserSearchPrefixRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
