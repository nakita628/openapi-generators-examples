import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EndpointGetUsersSchema,
  EndpointGetUsers2Schema,
  EndpointGetUsersIDSchema,
  EndpointGetUsersIDGroupsSchema,
  EndpointGetUsersIDGroupsMessagesSchema,
  EndpointGetUsersIDMetadataSchema,
  EndpointGetUsersIDMetadataCollectionsSchema,
  EndpointGetUsersIDPositionsSchema,
  EndpointGetUsersIDSynergiesSchema,
  EndpointGetUsersNearbySchema,
  EndpointPatchUsersSchema,
  EndpointPatchUsersIDSynergiesSchema,
  EndpointPostUsersIDMessagesSchema,
  EndpointPostUsersIDMetadataSchema,
  EndpointPostUsersInvitesSchema,
  EndpointPostUsersMetadataFiltersSchema,
  EndpointPostUsersSearchesSchema,
} from '../components'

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

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      description:
        "Fetch an array of users that you've been matched with, connected with, skipped, or muted. You can only retrieve users existing within the current access token's bubble. This report may be limited to the last ~500-1000 users you've communicated with within the access token's bubble. Matches are always ordered by synergy, and the order_by parameter is ignored. You can only retrieve bubbled users when retrieving matches, and the bubbled parameter is ignored otherwise. Your 100 best algorithmic matches are based on: Complementary data submitted to Profiles, CVs, and Metadata; Complementary data acquired from third-parties; Location information; Many behavioral data points, such as how responsive users are to connections; Degrees of separation (mutual connections); etc. You may connect with 3 of these algorithmic matches per day for free. However, new members are allowed a grace period of additional daily matches. Each time you choose to meet or mute one of your algorithmic matches, a new match is introduced.",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndpointGetUsersSchema)) },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['profile_read'] }, { implicit_flow: ['profile_read'] }],
      tags: ['users'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(
            Type.Union(
              [
                Type.Literal('connections'),
                Type.Literal('matches'),
                Type.Literal('skipped'),
                Type.Literal('muted'),
              ],
              { default: 'connections' },
            ),
          ),
          order_by: Type.Optional(
            Type.Union(
              [
                Type.Literal('id'),
                Type.Literal('last_activity'),
                Type.Literal('first_name'),
                Type.Literal('last_name'),
                Type.Literal('industry'),
              ],
              { default: 'id' },
            ),
          ),
          bubbled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/invites',
    describeRoute({
      description:
        "Invite users to into your current access token's bubble by having Dazah send out email invitations on your behalf. The invitation sends users to begin the OAuth flow for the current application (based on the settings specified in the application's profile), and therefore they will be redirected to the application upon signing up / logging in. Upon doing so, if they aren't already, they will automatically be connected with you as well. If your current access token does not escape the bubble, the invitation will specify you wish to connect within the application's name. If your current access token escapes the bubble, the invitation will specify you wish to connect within Dazah. Submit either a list of emails, or a LinkedIn or Outlook CSV file. You can retrieve your LinkedIn CSV file by exporting your LinkedIn Connections at https://www.linkedin.com/people/export-settings. You can retrieve your Outlook CSV file by using the Outlook Import and Export Wizard. This endpoint buckets the invitations into four categories: Existing invites are existing users who are already connected with you within the current bubble, and are therefore not emailed; Discovered invites are existing Dazah users who are available to be connected with within the current bubble, and are therefore not emailed. Now that they have been discovered, the users/{:ID}/meet API endpoint may be used to connect with them; Invalid invites are existing Dazah users who are unavailable to be connected with, because they have deactivated accounts, are muting you, etc., and are therefore not emailed; Emailed invites are queued to receive an invitation within approximately 1 hour. Note that if you are attempting to invite an existing Dazah user who does not currently exist within your current access token's bubble, they will fall within the Discovered bucket if your current access token escapes the bubble, but will be emailed an invitation to join the application if your current access token does not escape the bubble.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointPostUsersInvitesSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['profile_read', 'conversations_write'] },
        { implicit_flow: ['profile_read', 'conversations_write'] },
      ],
      tags: ['users'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          csv: Type.Optional(Type.String()),
          'emails[]': Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/metadata/filters',
    describeRoute({
      description:
        'Paginated listing of users filtered by arbitrary metadata criteria. Users must match on all key/value pairs passed in. Users may only match on one value of an array passed in. However, users are sorted based on how many distinct values they match on (most matches first).',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointPostUsersMetadataFiltersSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['users'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          metadata_0_key: Type.Optional(Type.String()),
          'metadata_0_values[]': Type.Optional(Type.Array(Type.String())),
          metadata_1_key: Type.Optional(Type.String()),
          'metadata_1_values[]': Type.Optional(Type.Array(Type.String())),
          metadata_2_key: Type.Optional(Type.String()),
          'metadata_2_values[]': Type.Optional(Type.Array(Type.String())),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/nearby',
    describeRoute({
      description:
        "Fetch an array of users that are geographically close to a set of coordinates. You can only retrieve users existing within the current access token's bubble.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointGetUsersNearbySchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['profile_read'] }, { implicit_flow: ['profile_read'] }],
      tags: ['users'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          latitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          longitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/searches',
    describeRoute({
      description:
        "Filter and perform a weighted search against user profile fields, CV fields, and metadata by specifying a string to search on for each individual field. By default, results are filtered such that all words in the string must exist, unless you seprate the words with OR. To perform a weighted search (as opposed to filtering), specify the weight (from 0-100) the search algorithm should assign to the field. You can optionally exclude users who you are already in or not in conversations with, exclude users who you previously skipped, or exclude users who you are muting. By doing so, you can effectively customize your own matching algorithm. You can specify geo coordinates to only find users a certain distance away from a specific location, or only find users within a certain distance from the OAuth'ed end-user's last known location. If your app utilizes multiple audience segments, you can specify which audiences you would like to search. You can also limit users to just those who have been recently active. You can also choose to only receive users originating from the current access token's bubble. Only users existing within the current access token's bubble will be matched, and you can only search within a group created by a bubbled user.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointPostUsersSearchesSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['users'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          active_within_x_days: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'audience_ids[]': Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          bubbled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          exclude_connections: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          exclude_matches: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          exclude_muted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          exclude_skipped: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          geo_latitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          geo_longitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          geo_miles_away: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          group_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          location_city_query: Type.Optional(Type.String()),
          location_city_weight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          location_country_query: Type.Optional(Type.String()),
          location_country_weight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          location_region_query: Type.Optional(Type.String()),
          location_region_weight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          metadata_0_key: Type.Optional(Type.String()),
          metadata_0_query: Type.Optional(Type.String()),
          metadata_0_weight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          metadata_1_key: Type.Optional(Type.String()),
          metadata_1_query: Type.Optional(Type.String()),
          metadata_1_weight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          metadata_2_key: Type.Optional(Type.String()),
          metadata_2_query: Type.Optional(Type.String()),
          metadata_2_weight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          position_organization_query: Type.Optional(Type.String()),
          position_organization_weight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          position_role_query: Type.Optional(Type.String()),
          position_role_weight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          position_summary_query: Type.Optional(Type.String()),
          position_summary_weight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          profile_first_name_query: Type.Optional(Type.String()),
          profile_first_name_weight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          profile_goals_query: Type.Optional(Type.String()),
          profile_goals_weight: Type.Optional(Type.String()),
          profile_headline_query: Type.Optional(Type.String()),
          profile_headline_weight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          profile_industry_query: Type.Optional(Type.String()),
          profile_industry_weight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          profile_last_name_query: Type.Optional(Type.String()),
          profile_last_name_weight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          profile_pitch_query: Type.Optional(Type.String()),
          profile_pitch_weight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:ID',
    describeRoute({
      description:
        "Fetch an array of users. You can only retrieve users existing within the current access token's bubble.",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndpointGetUsersIDSchema)) },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Type.Array(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { maxItems: 100 },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:ID/groups',
    describeRoute({
      description:
        "You can only retrieve groups that were created by users existing within the current access token's bubble.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointGetUsersIDGroupsSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:ID/groups/messages',
    describeRoute({
      description:
        "Paginated transcript of group messages authored by an individual user who exists within the current access token's bubble. Messages are sorted oldest to newest.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointGetUsersIDGroupsMessagesSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:ID/messages',
    describeRoute({
      description:
        "Initiate a conversation with a user who exists within the current access token's bubble by sending them an introductory message. If you aren't already in a conversation with them, this endpoint meets them first, and then sends the message. Note that if you aren't in an existing conversation, you still must meet the criteria to meet them, meaning the user must currently be free for you to meet. You will receive an error message unless it is currently free for you to meet the user. You can use the users/{:IDS}/synergies endpoint to first determine if the user isn't already in a conversation with you and is free for you to meet and, if they aren't, how to pay to meet them. If you don't specify a message, it defaults to your custom introductory message defined in your settings.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointPostUsersIDMessagesSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['profile_read', 'conversations_write'] },
        { implicit_flow: ['profile_read', 'conversations_write'] },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          bubbled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          metadata_0_key: Type.Optional(Type.String()),
          metadata_0_privacy: Type.Optional(
            Type.Union([
              Type.Literal('Public'),
              Type.Literal('Private'),
              Type.Literal('Bubbled'),
              Type.Literal('User'),
            ]),
          ),
          'metadata_0_values[]': Type.Optional(Type.Array(Type.String())),
          metadata_1_key: Type.Optional(Type.String()),
          metadata_1_privacy: Type.Optional(
            Type.Union([
              Type.Literal('Public'),
              Type.Literal('Private'),
              Type.Literal('Bubbled'),
              Type.Literal('User'),
            ]),
          ),
          'metadata_1_values[]': Type.Optional(Type.Array(Type.String())),
          metadata_2_key: Type.Optional(Type.String()),
          metadata_2_privacy: Type.Optional(
            Type.Union([
              Type.Literal('Public'),
              Type.Literal('Private'),
              Type.Literal('Bubbled'),
              Type.Literal('User'),
            ]),
          ),
          'metadata_2_values[]': Type.Optional(Type.Array(Type.String())),
          text_emoticons: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          text_raw: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:ID/metadata',
    describeRoute({
      description:
        "Retrieve all key/value pairs attached to the current user that you have access to, so long as the user exists within the current access token's bubble. This includes all public metadata, bubbled metadata that was created by an access token existing within the current bubble, user metadata that was created by you, or private metadata created by you from an access token existing within the current bubble. You will receive an error message unless either the current access token is bubbled, the user is an algorithmic match for you and you have not reached your quota of new introductions for the day, or you have paid to meet them. However, you can always use the /users/metadata/filters endpoint to filter across all users, including those that are unmatched, existing within the current access token's bubble based on preknown metadata key/value pairs.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointGetUsersIDMetadataSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:ID/metadata',
    describeRoute({
      description:
        "Attach one-to-many key/value pairs of metadata to a user, so long as the user exists within the current access token's bubble. You can set one key at a time, with one or many values. A key is unique for each author/bubble combination. Attaching metadata with an existing key that was previously created by you, from within the same bubble, overwrites the key with the new value or set of values. The privacy setting allows you to specify who will have access to the metadata: Public metadata by anyone using an access token which grants them access to the user; Bubbled metadata by anyone using an access token existing within the current bubble; User metadata by you, so long as you are using an access token which grants you access to the user; Private metadata by you, so long as you are using an access token existing within the current bubble.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointPostUsersIDMetadataSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          metadata_0_key: Type.Optional(Type.String()),
          metadata_0_privacy: Type.Optional(
            Type.Union([
              Type.Literal('Public'),
              Type.Literal('Private'),
              Type.Literal('Bubbled'),
              Type.Literal('User'),
            ]),
          ),
          'metadata_0_values[]': Type.Optional(Type.Array(Type.String())),
          metadata_1_key: Type.Optional(Type.String()),
          metadata_1_privacy: Type.Optional(
            Type.Union([
              Type.Literal('Public'),
              Type.Literal('Private'),
              Type.Literal('Bubbled'),
              Type.Literal('User'),
            ]),
          ),
          'metadata_1_values[]': Type.Optional(Type.Array(Type.String())),
          metadata_2_key: Type.Optional(Type.String()),
          metadata_2_privacy: Type.Optional(
            Type.Union([
              Type.Literal('Public'),
              Type.Literal('Private'),
              Type.Literal('Bubbled'),
              Type.Literal('User'),
            ]),
          ),
          'metadata_2_values[]': Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:ID/metadata/collections',
    describeRoute({
      description:
        "Retrieve all key/value pairs attached to the current user that you have access to, so long as the user exists within the current access token's bubble. This includes all public metadata, bubbled metadata that was created by an access token existing within the current bubble, user metadata that was created by you, or private metadata created by you from an access token existing within the current bubble. You will receive an error message unless either the current access token is bubbled, the user is an algorithmic match for you and you have not reached your quota of new introductions for the day, or you have paid to meet them. However, you can always use the /users/metadata/filters endpoint to filter across all users, including those that are unmatched, existing within the current access token's bubble based on preknown metadata key/value pairs. Metadata will be grouped by key.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointGetUsersIDMetadataCollectionsSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:ID/positions',
    describeRoute({
      description:
        "Retrieve the CV of a user who exists within the current access token's bubble. You will receive an error message unless either the current access token is bubbled, the user is an algorithmic match for you and you have not reached your quota of new introductions for the day, or you have paid to meet them. You can only record CV data to your own account. However, any app that you have OAuth'ed against can do so. By default, you will receive CV data that all apps have recorded for the user. Optionally, you can choose to only receive data that the current access token's bubble has recorded.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointGetUsersIDPositionsSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['profile_read'] }, { implicit_flow: ['profile_read'] }],
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          bubbled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:ID/synergies',
    describeRoute({
      description:
        "Determine your match relationship with one or more users who exist within the current access token's bubble. Under some conditions, the price to meet the user will be $0. However, if this is not the case, the PayPal URL payment method will be provided along with the price to meet the user. The PayPal API can be leveraged to send payments programatically, provided the parameters passed in remain the same to ensure that the payment is correctly recorded. Once the payment has been recorded via PayPal IPN, the price to meet the user changes to $0. You can then call the users/{:ID}/meet endpoint to meet the user.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointGetUsersIDSynergiesSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['profile_read'] }, { implicit_flow: ['profile_read'] }],
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Type.Array(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { maxItems: 100 },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:ID/synergies',
    describeRoute({
      description:
        "Skip, mute or unmute a user you've been matched with. Skipped matches are only presented as algorithmic matches after all other candidates have been exhausted. You cannot be matched with or meet muted users. You can only skip, mute or unmute users existing within the same bubble.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointPatchUsersIDSynergiesSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          relationship_muted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          relationship_skipped: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/~',
    describeRoute({
      description:
        "Retrieve the currently OAuth'ed end-user, based on the access token being used, including private information and settings such as their email address.",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndpointGetUsers2Schema)) },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['profile_read'] }, { implicit_flow: ['profile_read'] }],
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/~',
    describeRoute({
      description:
        "Update the OAuth'ed end user's account profile. At this time, for anti-spam reasons, restrictions preclude the ability to update email address and some other settings via the API.",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndpointPatchUsersSchema)) },
          },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['profile_read', 'profile_write'] },
        { implicit_flow: ['profile_read', 'profile_write'] },
      ],
      tags: ['users'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          company: Type.Optional(Type.String()),
          company_size: Type.Optional(
            Type.Union([
              Type.Literal('Self-employed'),
              Type.Literal('2 - 9 Employees'),
              Type.Literal('10 - 49 Employees'),
              Type.Literal('50 - 99 Employees'),
              Type.Literal('100 - 499 Employees'),
              Type.Literal('500 - 999 Employees'),
              Type.Literal('1000 - 4999 Employees'),
              Type.Literal('5000+ Employees'),
              Type.Literal("Don't Know"),
            ]),
          ),
          first_name: Type.Optional(Type.String()),
          'goals[]': Type.Optional(
            Type.Union([
              Type.Literal('Find business partnerships'),
              Type.Literal('Find prospective clients'),
              Type.Literal('Hire employees'),
              Type.Literal('Find a job'),
              Type.Literal('Find a co-founder'),
              Type.Literal('Receive mentorship from others'),
              Type.Literal('Mentor others'),
            ]),
          ),
          headline: Type.Optional(Type.String()),
          industry: Type.Optional(
            Type.Union([
              Type.Literal('Accounting'),
              Type.Literal('Airlines/Aviation'),
              Type.Literal('Alternative Dispute Resolution'),
              Type.Literal('Alternative Medicine'),
              Type.Literal('Animation'),
              Type.Literal('Apparel & Fashion'),
              Type.Literal('Architecture & Planning'),
              Type.Literal('Arts and Crafts'),
              Type.Literal('Automotive'),
              Type.Literal('Aviation & Aerospace'),
              Type.Literal('Banking'),
              Type.Literal('Biotechnology'),
              Type.Literal('Broadcast Media'),
              Type.Literal('Building Materials'),
              Type.Literal('Business Supplies and Equipment'),
              Type.Literal('Capital Markets'),
              Type.Literal('Chemicals'),
              Type.Literal('Civic & Social Organization'),
              Type.Literal('Civil Engineering'),
              Type.Literal('Commercial Real Estate'),
              Type.Literal('Computer & Network Security'),
              Type.Literal('Computer Games'),
              Type.Literal('Computer Hardware'),
              Type.Literal('Computer Networking'),
              Type.Literal('Computer Software'),
              Type.Literal('Construction'),
              Type.Literal('Consumer Electronics'),
              Type.Literal('Consumer Goods'),
              Type.Literal('Consumer Services'),
              Type.Literal('Cosmetics'),
              Type.Literal('Dairy'),
              Type.Literal('Defense & Space'),
              Type.Literal('Design'),
              Type.Literal('E-Learning'),
              Type.Literal('Education Management'),
              Type.Literal('Electrical/Electronic Manufacturing'),
              Type.Literal('Entertainment'),
              Type.Literal('Environmental Services'),
              Type.Literal('Events Services'),
              Type.Literal('Executive Office'),
              Type.Literal('Facilities Services'),
              Type.Literal('Farming'),
              Type.Literal('Financial Services'),
              Type.Literal('Fine Art'),
              Type.Literal('Fishery'),
              Type.Literal('Food & Beverages'),
              Type.Literal('Food Production'),
              Type.Literal('Fund-Raising'),
              Type.Literal('Furniture'),
              Type.Literal('Gambling & Casinos'),
              Type.Literal('Glass, Ceramics & Concrete'),
              Type.Literal('Government Administration'),
              Type.Literal('Government Relations'),
              Type.Literal('Graphic Design'),
              Type.Literal('Health, Wellness and Fitness'),
              Type.Literal('Higher Education'),
              Type.Literal('Hospital & Health Care'),
              Type.Literal('Hospitality'),
              Type.Literal('Human Resources'),
              Type.Literal('Import and Export'),
              Type.Literal('Individual & Family Services'),
              Type.Literal('Industrial Automation'),
              Type.Literal('Information Services'),
              Type.Literal('Information Technology and Services'),
              Type.Literal('Insurance'),
              Type.Literal('International Affairs'),
              Type.Literal('International Trade and Development'),
              Type.Literal('Internet'),
              Type.Literal('Investment Banking'),
              Type.Literal('Investment Management'),
              Type.Literal('Judiciary'),
              Type.Literal('Law Enforcement'),
              Type.Literal('Law Practice'),
              Type.Literal('Legal Services'),
              Type.Literal('Legislative Office'),
              Type.Literal('Leisure, Travel & Tourism'),
              Type.Literal('Libraries'),
              Type.Literal('Logistics and Supply Chain'),
              Type.Literal('Luxury Goods & Jewelry'),
              Type.Literal('Machinery'),
              Type.Literal('Management Consulting'),
              Type.Literal('Maritime'),
              Type.Literal('Market Research'),
              Type.Literal('Marketing and Advertising'),
              Type.Literal('Mechanical or Industrial Engineering'),
              Type.Literal('Media Production'),
              Type.Literal('Medical Devices'),
              Type.Literal('Medical Practice'),
              Type.Literal('Mental Health Care'),
              Type.Literal('Military'),
              Type.Literal('Mining & Metals'),
              Type.Literal('Motion Pictures and Film'),
              Type.Literal('Museums and Institutions'),
              Type.Literal('Music'),
              Type.Literal('Nanotechnology'),
              Type.Literal('Newspapers'),
              Type.Literal('Non-Profit Organization Management'),
              Type.Literal('Oil & Energy'),
              Type.Literal('Online Media'),
              Type.Literal('Outsourcing/Offshoring'),
              Type.Literal('Package/Freight Delivery'),
              Type.Literal('Packaging and Containers'),
              Type.Literal('Paper & Forest Products'),
              Type.Literal('Performing Arts'),
              Type.Literal('Pharmaceuticals'),
              Type.Literal('Philanthropy'),
              Type.Literal('Photography'),
              Type.Literal('Plastics'),
              Type.Literal('Political Organization'),
              Type.Literal('Primary/Secondary Education'),
              Type.Literal('Printing'),
              Type.Literal('Professional Training & Coaching'),
              Type.Literal('Program Development'),
              Type.Literal('Public Policy'),
              Type.Literal('Public Relations and Communications'),
              Type.Literal('Public Safety'),
              Type.Literal('Publishing'),
              Type.Literal('Railroad Manufacture'),
              Type.Literal('Ranching'),
              Type.Literal('Real Estate'),
              Type.Literal('Recreational Facilities and Services'),
              Type.Literal('Religious Institutions'),
              Type.Literal('Renewables & Environment'),
              Type.Literal('Research'),
              Type.Literal('Restaurants'),
              Type.Literal('Retail'),
              Type.Literal('Security and Investigations'),
              Type.Literal('Semiconductors'),
              Type.Literal('Shipbuilding'),
              Type.Literal('Sporting Goods'),
              Type.Literal('Sports'),
              Type.Literal('Staffing and Recruiting'),
              Type.Literal('Supermarkets'),
              Type.Literal('Telecommunications'),
              Type.Literal('Textiles'),
              Type.Literal('Think Tanks'),
              Type.Literal('Tobacco'),
              Type.Literal('Translation and Localization'),
              Type.Literal('Transportation/Trucking/Railroad'),
              Type.Literal('Utilities'),
              Type.Literal('Venture Capital & Private Equity'),
              Type.Literal('Veterinary'),
              Type.Literal('Warehousing'),
              Type.Literal('Wholesale'),
              Type.Literal('Wine and Spirits'),
              Type.Literal('Wireless'),
              Type.Literal('Writing and Editing'),
            ]),
          ),
          introduction: Type.Optional(Type.String()),
          job_position: Type.Optional(
            Type.Union([
              Type.Literal('Executive Management (C-level)'),
              Type.Literal('VP-level Executive'),
              Type.Literal('Manager / Director / Supervisor'),
              Type.Literal('Systems Development'),
              Type.Literal('Software Development'),
              Type.Literal('Web Developer'),
              Type.Literal('IT Consultant'),
              Type.Literal('Technical Support'),
              Type.Literal('Sales'),
              Type.Literal('Other technology related'),
              Type.Literal('Other non-technology related'),
              Type.Literal('Student'),
              Type.Literal('Retired'),
            ]),
          ),
          last_name: Type.Optional(Type.String()),
          location_importance: Type.Optional(
            Type.Union([Type.Literal('Yes'), Type.Literal('Somewhat'), Type.Literal('No')]),
          ),
          'match_tags[]': Type.Optional(Type.Array(Type.String())),
          pitch: Type.Optional(Type.String()),
          'tags[]': Type.Optional(Type.Array(Type.String())),
          targeted_industry: Type.Optional(
            Type.Union([
              Type.Literal('Accounting'),
              Type.Literal('Airlines/Aviation'),
              Type.Literal('Alternative Dispute Resolution'),
              Type.Literal('Alternative Medicine'),
              Type.Literal('Animation'),
              Type.Literal('Apparel & Fashion'),
              Type.Literal('Architecture & Planning'),
              Type.Literal('Arts and Crafts'),
              Type.Literal('Automotive'),
              Type.Literal('Aviation & Aerospace'),
              Type.Literal('Banking'),
              Type.Literal('Biotechnology'),
              Type.Literal('Broadcast Media'),
              Type.Literal('Building Materials'),
              Type.Literal('Business Supplies and Equipment'),
              Type.Literal('Capital Markets'),
              Type.Literal('Chemicals'),
              Type.Literal('Civic & Social Organization'),
              Type.Literal('Civil Engineering'),
              Type.Literal('Commercial Real Estate'),
              Type.Literal('Computer & Network Security'),
              Type.Literal('Computer Games'),
              Type.Literal('Computer Hardware'),
              Type.Literal('Computer Networking'),
              Type.Literal('Computer Software'),
              Type.Literal('Construction'),
              Type.Literal('Consumer Electronics'),
              Type.Literal('Consumer Goods'),
              Type.Literal('Consumer Services'),
              Type.Literal('Cosmetics'),
              Type.Literal('Dairy'),
              Type.Literal('Defense & Space'),
              Type.Literal('Design'),
              Type.Literal('E-Learning'),
              Type.Literal('Education Management'),
              Type.Literal('Electrical/Electronic Manufacturing'),
              Type.Literal('Entertainment'),
              Type.Literal('Environmental Services'),
              Type.Literal('Events Services'),
              Type.Literal('Executive Office'),
              Type.Literal('Facilities Services'),
              Type.Literal('Farming'),
              Type.Literal('Financial Services'),
              Type.Literal('Fine Art'),
              Type.Literal('Fishery'),
              Type.Literal('Food & Beverages'),
              Type.Literal('Food Production'),
              Type.Literal('Fund-Raising'),
              Type.Literal('Furniture'),
              Type.Literal('Gambling & Casinos'),
              Type.Literal('Glass, Ceramics & Concrete'),
              Type.Literal('Government Administration'),
              Type.Literal('Government Relations'),
              Type.Literal('Graphic Design'),
              Type.Literal('Health, Wellness and Fitness'),
              Type.Literal('Higher Education'),
              Type.Literal('Hospital & Health Care'),
              Type.Literal('Hospitality'),
              Type.Literal('Human Resources'),
              Type.Literal('Import and Export'),
              Type.Literal('Individual & Family Services'),
              Type.Literal('Industrial Automation'),
              Type.Literal('Information Services'),
              Type.Literal('Information Technology and Services'),
              Type.Literal('Insurance'),
              Type.Literal('International Affairs'),
              Type.Literal('International Trade and Development'),
              Type.Literal('Internet'),
              Type.Literal('Investment Banking'),
              Type.Literal('Investment Management'),
              Type.Literal('Judiciary'),
              Type.Literal('Law Enforcement'),
              Type.Literal('Law Practice'),
              Type.Literal('Legal Services'),
              Type.Literal('Legislative Office'),
              Type.Literal('Leisure, Travel & Tourism'),
              Type.Literal('Libraries'),
              Type.Literal('Logistics and Supply Chain'),
              Type.Literal('Luxury Goods & Jewelry'),
              Type.Literal('Machinery'),
              Type.Literal('Management Consulting'),
              Type.Literal('Maritime'),
              Type.Literal('Market Research'),
              Type.Literal('Marketing and Advertising'),
              Type.Literal('Mechanical or Industrial Engineering'),
              Type.Literal('Media Production'),
              Type.Literal('Medical Devices'),
              Type.Literal('Medical Practice'),
              Type.Literal('Mental Health Care'),
              Type.Literal('Military'),
              Type.Literal('Mining & Metals'),
              Type.Literal('Motion Pictures and Film'),
              Type.Literal('Museums and Institutions'),
              Type.Literal('Music'),
              Type.Literal('Nanotechnology'),
              Type.Literal('Newspapers'),
              Type.Literal('Non-Profit Organization Management'),
              Type.Literal('Oil & Energy'),
              Type.Literal('Online Media'),
              Type.Literal('Outsourcing/Offshoring'),
              Type.Literal('Package/Freight Delivery'),
              Type.Literal('Packaging and Containers'),
              Type.Literal('Paper & Forest Products'),
              Type.Literal('Performing Arts'),
              Type.Literal('Pharmaceuticals'),
              Type.Literal('Philanthropy'),
              Type.Literal('Photography'),
              Type.Literal('Plastics'),
              Type.Literal('Political Organization'),
              Type.Literal('Primary/Secondary Education'),
              Type.Literal('Printing'),
              Type.Literal('Professional Training & Coaching'),
              Type.Literal('Program Development'),
              Type.Literal('Public Policy'),
              Type.Literal('Public Relations and Communications'),
              Type.Literal('Public Safety'),
              Type.Literal('Publishing'),
              Type.Literal('Railroad Manufacture'),
              Type.Literal('Ranching'),
              Type.Literal('Real Estate'),
              Type.Literal('Recreational Facilities and Services'),
              Type.Literal('Religious Institutions'),
              Type.Literal('Renewables & Environment'),
              Type.Literal('Research'),
              Type.Literal('Restaurants'),
              Type.Literal('Retail'),
              Type.Literal('Security and Investigations'),
              Type.Literal('Semiconductors'),
              Type.Literal('Shipbuilding'),
              Type.Literal('Sporting Goods'),
              Type.Literal('Sports'),
              Type.Literal('Staffing and Recruiting'),
              Type.Literal('Supermarkets'),
              Type.Literal('Telecommunications'),
              Type.Literal('Textiles'),
              Type.Literal('Think Tanks'),
              Type.Literal('Tobacco'),
              Type.Literal('Translation and Localization'),
              Type.Literal('Transportation/Trucking/Railroad'),
              Type.Literal('Utilities'),
              Type.Literal('Venture Capital & Private Equity'),
              Type.Literal('Veterinary'),
              Type.Literal('Warehousing'),
              Type.Literal('Wholesale'),
              Type.Literal('Wine and Spirits'),
              Type.Literal('Wireless'),
              Type.Literal('Writing and Editing'),
            ]),
          ),
          url: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
