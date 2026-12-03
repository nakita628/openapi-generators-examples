import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { BoardSchema, PinSchema, PinterestLibErrorSchema, SummaryPinSchema } from '../components'

export const searchHandler = new Hono()
  .get(
    '/search/boards',
    describeRoute({
      operationId: 'search_user_boards/get',
      summary: "Search user's boards",
      description:
        'Search for boards for the "operation user_account". This includes boards of all board types.\n- By default, the "operation user_account" is the token user_account.\n\nIf using Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". See [Understanding Business Access](/docs/getting-started/using-business-access/) for more information.',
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
        { pinterest_oauth2: ['boards:read', 'boards:read_secret'] },
        { client_credentials: ['boards:read', 'boards:read_secret'] },
      ],
      tags: ['search'],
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
          query: Schema.optionalKey(Schema.String),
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
    '/search/partner/pins',
    describeRoute({
      operationId: 'search_partner_pins',
      summary: 'Search pins by a given search term',
      description:
        '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nGet the top 10 Pins by a given search term.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    items: Schema.Array(SummaryPinSchema),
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
      security: [{ pinterest_oauth2: ['boards:read', 'pins:read'] }],
      tags: ['search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          term: Schema.String,
          country_code: Schema.String,
          bookmark: Schema.optionalKey(Schema.String),
          locale: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/pins',
    describeRoute({
      operationId: 'search_user_pins/list',
      summary: "Search user's Pins",
      description:
        'Search for pins for the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nIf using Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". See [Understanding Business Access](/docs/getting-started/using-business-access/) for more information.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    items: Schema.Array(PinSchema),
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
        {
          pinterest_oauth2: ['boards:read', 'boards:read_secret', 'pins:read', 'pins:read_secret'],
        },
      ],
      tags: ['search'],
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
          query: Schema.String,
          bookmark: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
