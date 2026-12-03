import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
  UserFollowingFeedTypeSchema,
  UserWebsiteSchema,
  UserWebsiteCreateSchema,
  UserWebsiteVerificationSchema,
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(AnalyticsResponseSchema)) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
      },
      security: [{ pinterest_oauth2: ['user_accounts:read'] }],
      tags: ['user_account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_date: Type.String({ format: 'date' }),
          end_date: Type.String({ format: 'date' }),
          from_claimed_content: Type.Optional(
            Type.Union([Type.Literal('OTHER'), Type.Literal('CLAIMED'), Type.Literal('BOTH')], {
              default: 'BOTH',
            }),
          ),
          pin_format: Type.Optional(
            Type.Union(
              [
                Type.Literal('ALL'),
                Type.Literal('ORGANIC_IMAGE'),
                Type.Literal('ORGANIC_PRODUCT'),
                Type.Literal('ORGANIC_VIDEO'),
                Type.Literal('ADS_STANDARD'),
                Type.Literal('ADS_PRODUCT'),
                Type.Literal('ADS_VIDEO'),
                Type.Literal('ADS_IDEA'),
              ],
              { default: 'ALL' },
            ),
          ),
          app_types: Type.Optional(
            Type.Union(
              [
                Type.Literal('ALL'),
                Type.Literal('MOBILE'),
                Type.Literal('TABLET'),
                Type.Literal('WEB'),
              ],
              { default: 'ALL' },
            ),
          ),
          content_type: Type.Optional(
            Type.Union([Type.Literal('ALL'), Type.Literal('PAID'), Type.Literal('ORGANIC')], {
              default: 'ALL',
            }),
          ),
          source: Type.Optional(
            Type.Union(
              [Type.Literal('ALL'), Type.Literal('YOUR_PINS'), Type.Literal('OTHER_PINS')],
              { default: 'ALL' },
            ),
          ),
          metric_types: Type.Optional(Type.Array(QuerymetrictypesItemsSchema)),
          split_field: Type.Optional(
            Type.Union(
              [
                Type.Literal('NO_SPLIT'),
                Type.Literal('APP_TYPE'),
                Type.Literal('OWNED_CONTENT'),
                Type.Literal('SOURCE'),
                Type.Literal('PIN_FORMAT'),
              ],
              { default: 'NO_SPLIT' },
            ),
          ),
          ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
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
              schema: resolver(toStandardSchemaV1(TopPinsAnalyticsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          start_date: Type.String({ format: 'date' }),
          end_date: Type.String({ format: 'date' }),
          sort_by: TopPinsSortBySchema,
          from_claimed_content: Type.Optional(
            Type.Union([Type.Literal('OTHER'), Type.Literal('CLAIMED'), Type.Literal('BOTH')], {
              default: 'BOTH',
            }),
          ),
          pin_format: Type.Optional(
            Type.Union(
              [
                Type.Literal('ALL'),
                Type.Literal('ORGANIC_IMAGE'),
                Type.Literal('ORGANIC_PRODUCT'),
                Type.Literal('ORGANIC_VIDEO'),
                Type.Literal('ADS_STANDARD'),
                Type.Literal('ADS_PRODUCT'),
                Type.Literal('ADS_VIDEO'),
                Type.Literal('ADS_IDEA'),
              ],
              { default: 'ALL' },
            ),
          ),
          app_types: Type.Optional(
            Type.Union(
              [
                Type.Literal('ALL'),
                Type.Literal('MOBILE'),
                Type.Literal('TABLET'),
                Type.Literal('WEB'),
              ],
              { default: 'ALL' },
            ),
          ),
          content_type: Type.Optional(
            Type.Union([Type.Literal('ALL'), Type.Literal('PAID'), Type.Literal('ORGANIC')], {
              default: 'ALL',
            }),
          ),
          source: Type.Optional(
            Type.Union(
              [Type.Literal('ALL'), Type.Literal('YOUR_PINS'), Type.Literal('OTHER_PINS')],
              { default: 'ALL' },
            ),
          ),
          metric_types: Type.Optional(Type.Array(QuerymetrictypesItemsSchema)),
          num_of_pins: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          created_in_last_n_days: Type.Optional(Type.Literal(30)),
          ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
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
              schema: resolver(toStandardSchemaV1(TopVideoPinsAnalyticsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          start_date: Type.String({ format: 'date' }),
          end_date: Type.String({ format: 'date' }),
          sort_by: TopVideoPinsSortBySchema,
          from_claimed_content: Type.Optional(
            Type.Union([Type.Literal('OTHER'), Type.Literal('CLAIMED'), Type.Literal('BOTH')], {
              default: 'BOTH',
            }),
          ),
          pin_format: Type.Optional(
            Type.Union(
              [
                Type.Literal('ALL'),
                Type.Literal('ORGANIC_IMAGE'),
                Type.Literal('ORGANIC_PRODUCT'),
                Type.Literal('ORGANIC_VIDEO'),
                Type.Literal('ADS_STANDARD'),
                Type.Literal('ADS_PRODUCT'),
                Type.Literal('ADS_VIDEO'),
                Type.Literal('ADS_IDEA'),
              ],
              { default: 'ALL' },
            ),
          ),
          app_types: Type.Optional(
            Type.Union(
              [
                Type.Literal('ALL'),
                Type.Literal('MOBILE'),
                Type.Literal('TABLET'),
                Type.Literal('WEB'),
              ],
              { default: 'ALL' },
            ),
          ),
          content_type: Type.Optional(
            Type.Union([Type.Literal('ALL'), Type.Literal('PAID'), Type.Literal('ORGANIC')], {
              default: 'ALL',
            }),
          ),
          source: Type.Optional(
            Type.Union(
              [Type.Literal('ALL'), Type.Literal('YOUR_PINS'), Type.Literal('OTHER_PINS')],
              { default: 'ALL' },
            ),
          ),
          metric_types: Type.Optional(Type.Array(QueryvideopinmetrictypesItemsSchema)),
          num_of_pins: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          created_in_last_n_days: Type.Optional(Type.Literal(30)),
          ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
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
              schema: resolver(toStandardSchemaV1(Type.Array(LinkedBusinessSchema))),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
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
                toStandardSchemaV1(
                  Type.Object({
                    bookmark: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    items: Type.Array(FollowUserSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          bookmark: Type.Optional(Type.String()),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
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
                toStandardSchemaV1(
                  Type.Object({
                    bookmark: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    items: Type.Array(FollowUserSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
          explicit_following: Type.Optional(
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
          feed_type: Type.Optional(UserFollowingFeedTypeSchema),
          bookmark: Type.Optional(Type.String()),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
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
                toStandardSchemaV1(
                  Type.Object({
                    bookmark: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    items: Type.Array(BoardSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
          explicit_following: Type.Optional(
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
          bookmark: Type.Optional(Type.String()),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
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
    '/user_account/following/:username',
    describeRoute({
      operationId: 'follow_user/update',
      summary: 'Follow user',
      description: 'Use this request, as a signed-in user, to follow another user.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FollowUserSchema)) },
          },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FollowUserSchema)) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
      },
      security: [{ pinterest_oauth2: ['user_accounts:write'] }],
      tags: ['user_account'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ username: Type.String({ pattern: '(?!^\\d+$)^.+$' }) })),
    ),
    validator('json', toStandardSchemaV1(FollowUserCreateSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    bookmark: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    items: Type.Array(UserWebsiteSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
      },
      security: [{ pinterest_oauth2: ['user_accounts:read'] }],
      tags: ['user_account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          bookmark: Type.Optional(Type.String()),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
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
    '/user_account/websites',
    describeRoute({
      operationId: 'verify_website/update',
      summary: 'Verify website',
      description: 'Verify a website as a signed-in user.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserWebsiteSchema)) },
          },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserWebsiteSchema)) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
      },
      security: [{ pinterest_oauth2: ['user_accounts:write'] }],
      tags: ['user_account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserWebsiteCreateSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(UserWebsiteSchema)) },
          },
        },
        '204': { description: 'Resource deleted successfully.' },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
      },
      security: [{ pinterest_oauth2: ['user_accounts:write'] }],
      tags: ['user_account'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ website: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(UserWebsiteVerificationSchema)),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
