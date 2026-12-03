import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AccountSchema,
  AnalyticsResponseSchema,
  BoardSchema,
  FollowUserSchema,
  FollowUserCreateSchema,
  LinkedBusinessSchema,
  PinterestLibErrorSchema,
  QuerymetrictypesItemsSchema,
  QueryvideopinmetrictypesItemsSchema,
  TopPinsAnalyticsResponseSchema,
  TopPinsSortBySchema,
  TopVideoPinsAnalyticsResponseSchema,
  TopVideoPinsSortBySchema,
  UserWebsiteSchema,
  UserWebsiteCreateSchema,
  UserWebsiteVerificationSchema,
} from '../components'

export const userAccountHandler = new Hono()
  .get(
    '/user_account',
    describeRoute({
      operationId: 'user_account/get',
      summary: 'Get user account',
      description:
        'Get account information for the "operation user_account"\n- By default, the "operation user_account" is the token user_account.\n\n[Understanding Business Access]: https://developers.pinterest.com/docs/getting-started/using-business-access/ "Understanding Business Access"\nIf using Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". See [Understanding Business Access] for more information.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccountSchema)) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
      },
      security: [
        { pinterest_oauth2: ['user_accounts:read'] },
        { client_credentials: ['user_accounts:read'] },
      ],
      tags: ['user_account'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/analytics',
    describeRoute({
      operationId: 'user_account/analytics',
      summary: 'Get user account analytics',
      description:
        'Get analytics for the "operation user_account"\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
      },
      security: [{ pinterest_oauth2: ['user_accounts:read'] }],
      tags: ['user_account'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          from_claimed_content: Schema.Literals(['OTHER', 'CLAIMED', 'BOTH']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('BOTH')),
          ),
          pin_format: Schema.Literals([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          app_types: Schema.Literals(['ALL', 'MOBILE', 'TABLET', 'WEB']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ALL')),
          ),
          content_type: Schema.Literals(['ALL', 'PAID', 'ORGANIC']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ALL')),
          ),
          source: Schema.Literals(['ALL', 'YOUR_PINS', 'OTHER_PINS']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ALL')),
          ),
          metric_types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(QuerymetrictypesItemsSchema)),
            ),
          ),
          split_field: Schema.Literals([
            'NO_SPLIT',
            'APP_TYPE',
            'OWNED_CONTENT',
            'SOURCE',
            'PIN_FORMAT',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('NO_SPLIT'))),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/analytics/top_pins',
    describeRoute({
      operationId: 'user_account/analytics/top_pins',
      summary: 'Get user account top pins analytics',
      description:
        'Gets analytics data about a user\'s top pins (limited to the top 50).\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TopPinsAnalyticsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
      },
      security: [
        { pinterest_oauth2: ['pins:read', 'user_accounts:read'] },
        { client_credentials: ['pins:read', 'user_accounts:read'] },
      ],
      tags: ['user_account'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          sort_by: TopPinsSortBySchema,
          from_claimed_content: Schema.Literals(['OTHER', 'CLAIMED', 'BOTH']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('BOTH')),
          ),
          pin_format: Schema.Literals([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          app_types: Schema.Literals(['ALL', 'MOBILE', 'TABLET', 'WEB']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ALL')),
          ),
          content_type: Schema.Literals(['ALL', 'PAID', 'ORGANIC']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ALL')),
          ),
          source: Schema.Literals(['ALL', 'YOUR_PINS', 'OTHER_PINS']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ALL')),
          ),
          metric_types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(QuerymetrictypesItemsSchema)),
            ),
          ),
          num_of_pins: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          created_in_last_n_days: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literal(30))),
          ),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/analytics/top_video_pins',
    describeRoute({
      operationId: 'user_account/analytics/top_video_pins',
      summary: 'Get user account top video pins analytics',
      description:
        'Gets analytics data about a user\'s top video pins (limited to the top 50).\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TopVideoPinsAnalyticsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
      },
      security: [
        { pinterest_oauth2: ['pins:read', 'user_accounts:read'] },
        { client_credentials: ['pins:read', 'user_accounts:read'] },
      ],
      tags: ['user_account'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          sort_by: TopVideoPinsSortBySchema,
          from_claimed_content: Schema.Literals(['OTHER', 'CLAIMED', 'BOTH']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('BOTH')),
          ),
          pin_format: Schema.Literals([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          app_types: Schema.Literals(['ALL', 'MOBILE', 'TABLET', 'WEB']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ALL')),
          ),
          content_type: Schema.Literals(['ALL', 'PAID', 'ORGANIC']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ALL')),
          ),
          source: Schema.Literals(['ALL', 'YOUR_PINS', 'OTHER_PINS']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ALL')),
          ),
          metric_types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(QueryvideopinmetrictypesItemsSchema)),
            ),
          ),
          num_of_pins: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          created_in_last_n_days: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literal(30))),
          ),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/businesses',
    describeRoute({
      operationId: 'linked_business_accounts/get',
      summary: 'List linked businesses',
      description: 'Get a list of your linked business accounts.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LinkedBusinessSchema))),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
      },
      security: [
        { pinterest_oauth2: ['user_accounts:read'] },
        { client_credentials: ['user_accounts:read'] },
      ],
      tags: ['user_account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/followers',
    describeRoute({
      operationId: 'followers/list',
      summary: 'List followers',
      description: 'Get a list of your followers.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    items: Schema.Array(FollowUserSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
      },
      security: [
        { pinterest_oauth2: ['user_accounts:read'] },
        { client_credentials: ['user_accounts:read'] },
      ],
      tags: ['user_account'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/following',
    describeRoute({
      operationId: 'user_following/get',
      summary: 'List following',
      description: 'Get a list of who a certain user follows.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    items: Schema.Array(FollowUserSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
      },
      security: [
        { pinterest_oauth2: ['user_accounts:read'] },
        { client_credentials: ['user_accounts:read'] },
      ],
      tags: ['user_account'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          explicit_following: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          feed_type: Schema.Literals(['ALL', 'RANKED', 'CREATOR_ONLY', 'RANKED_CREATOR_ONLY'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL')))
            .annotate({
              description: 'Specifies the type of followees to be kept when filtering them.',
              jsonSchemaExamples: ['CREATOR_ONLY'],
            }),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/following/boards',
    describeRoute({
      operationId: 'boards_user_follows/list',
      summary: 'List following boards',
      description:
        'Get a list of the boards a user follows. The request returns a board summary object array.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    items: Schema.Array(BoardSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
      },
      security: [
        { pinterest_oauth2: ['user_accounts:read'] },
        { client_credentials: ['user_accounts:read'] },
      ],
      tags: ['user_account'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          explicit_following: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_account/following/:username',
    describeRoute({
      operationId: 'follow_user/update',
      summary: 'Follow user',
      description: 'Use this request, as a signed-in user, to follow another user.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FollowUserSchema)) },
          },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FollowUserSchema)) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
      },
      security: [{ pinterest_oauth2: ['user_accounts:write'] }],
      tags: ['user_account'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.check(Schema.isPattern(/(?!^\d+$)^.+$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FollowUserCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/websites',
    describeRoute({
      operationId: 'user_websites/get',
      summary: 'Get user websites',
      description: 'Get user websites, claimed or not',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    items: Schema.Array(UserWebsiteSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
      },
      security: [{ pinterest_oauth2: ['user_accounts:read'] }],
      tags: ['user_account'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_account/websites',
    describeRoute({
      operationId: 'verify_website/update',
      summary: 'Verify website',
      description: 'Verify a website as a signed-in user.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserWebsiteSchema)) },
          },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserWebsiteSchema)) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
      },
      security: [{ pinterest_oauth2: ['user_accounts:write'] }],
      tags: ['user_account'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserWebsiteCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user_account/websites',
    describeRoute({
      operationId: 'unverify_website/delete',
      summary: 'Unverify website',
      description: 'Unverify a website verified by the signed-in user.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserWebsiteSchema)) },
          },
        },
        '204': { description: 'Resource deleted successfully.' },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
      },
      security: [{ pinterest_oauth2: ['user_accounts:write'] }],
      tags: ['user_account'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ website: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/websites/verification',
    describeRoute({
      operationId: 'website_verification/get',
      summary: 'Get user verification code for website claiming',
      description: 'Get verification code for user to install on the website to claim it.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserWebsiteVerificationSchema)),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
      },
      security: [
        { pinterest_oauth2: ['user_accounts:read'] },
        { client_credentials: ['user_accounts:read'] },
      ],
      tags: ['user_account'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
