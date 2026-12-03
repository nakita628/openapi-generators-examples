import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreativeTypeSchema,
  MultiPinsAnalyticsMetricTypesItemSchema,
  PinSchema,
  PinAnalyticsResponseSchema,
  PinCreateSchema,
  PinFilterSchema,
  PinTypeSchema,
  PinUpdateSchema,
  PinsSaveRequestCreateSchema,
  PinterestLibErrorSchema,
  PinterestLibIntegerFormatTypeSchema,
  ProductTagsBulkAddRequestSchema,
  ProductTagsBulkDeleteRequestSchema,
  ProductTagsErrorSchema,
  ProductTagsResponseSchema,
  QuerypinanalyticsmetrictypesItemsSchema,
} from '../components'

export const pinsHandler = new Hono()
  .get(
    '/pins',
    describeRoute({
      operationId: 'pins/list',
      summary: 'List Pins',
      description:
        '    Get a list of the Pins owned by the "operation user_account".\n    - By default, the "operation user_account" is the token user_account.\n    - All Pins owned by the "operation user_account" are included, regardless of who owns the board they are on.\n\n    Optional: Business Access: Specify an `ad_account_id` to use the owner of that ad_account as the "operation user_account".\n\n    Disclaimer: There are known performance issues when filtering by field `creative_type` and including protected pins.\n    If your request is timing out in this scenario, we encourage you to use [GET List Pins on Board](/docs/api/v5/#operation/boards/list_pins).',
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
        { pinterest_oauth2: ['boards:read', 'pins:read'] },
        { client_credentials: ['boards:read', 'pins:read'] },
      ],
      tags: ['pins'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pin_filter: Schema.optionalKey(PinFilterSchema),
          pin_metrics: Schema.String.check(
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
          include_protected_pins: Schema.String.check(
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
          pin_type: Schema.optionalKey(PinTypeSchema),
          creative_types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(CreativeTypeSchema)),
            ),
          ),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          domain: Schema.optionalKey(Schema.String),
          domains: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
              ),
            ),
          ),
          include_product_tag_obj: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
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
    '/pins',
    describeRoute({
      operationId: 'pins/create',
      summary: 'Create Pin',
      description:
        ' Create a Pin on a board or board section owned by the "operation user_account".\n\n Note: If the current "operation user_account" (defined by the access token) has access to another user\'s Ad Accounts via Pinterest Business Access, you can modify your request to make use of the current operation_user_account\'s permissions to those Ad Accounts by including the ad_account_id in the path parameters for the request (e.g. .../?ad_account_id=12345&...).\n\n- This function is intended solely for publishing new content created by the user. If you are interested in saving content created by others to your Pinterest boards, sometimes called \'curated content\', please use our [Save button](/docs/web-features/add-ons-overview/) instead. For more tips on creating fresh content for Pinterest, review our [Content App Solutions Guide](/docs/api-features/content-overview/).\n\n**[Learn more](/docs/api-features/creating-boards-and-pins/#creating-video-pins)** about video Pin creation.\n\n**[Learn more](/docs/api-features/creating-boards-and-pins/#creating-image-pins)** about image Pin creation.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PinSchema)) },
          },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PinSchema)) },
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
        { pinterest_oauth2: ['boards:read', 'boards:write', 'pins:read', 'pins:write'] },
        { client_credentials: ['boards:read', 'boards:write', 'pins:read', 'pins:write'] },
      ],
      tags: ['pins'],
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
    validator('json', Schema.toStandardSchemaV1(PinCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pins/analytics',
    describeRoute({
      operationId: 'multi_pins/analytics',
      summary: 'Get multiple Pin analytics',
      description:
        '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nGet analytics for multiple pins owned by the "operation user_account" - or on a group board that has been shared with this account.\n- The maximum number of pins supported in a single request is 100.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n- For Pins on public or protected boards: Admin, Analyst.\n- For Pins on secret boards: Admin.\n\nIf Pin was created before `2023-03-20` lifetime metrics will only be available for Video and Idea Pin formats. Lifetime metrics are available for all Pin formats since then.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, PinAnalyticsResponseSchema)),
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
        { pinterest_oauth2: ['boards:read', 'pins:read'] },
        { client_credentials: ['boards:read', 'pins:read'] },
      ],
      tags: ['pins'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pin_ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(PinterestLibIntegerFormatTypeSchema).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(100),
              ),
            ),
          ),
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
          app_types: Schema.Literals(['ALL', 'MOBILE', 'TABLET', 'WEB']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ALL')),
          ),
          metric_types: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(MultiPinsAnalyticsMetricTypesItemSchema)),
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
    '/pins/:pin_id',
    describeRoute({
      operationId: 'pins/get',
      summary: 'Get Pin',
      description:
        '  Get a Pin owned by the "operation user_account" - or on a group board that has been shared with this account.\n  - By default, the "operation user_account" is the token user_account.\n\n  Optional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n  - For Pins on public or protected boards: Owner, Admin, Analyst, Campaign Manager.\n  - For Pins on secret boards: Owner, Admin.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PinSchema)) },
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
        { pinterest_oauth2: ['boards:read', 'pins:read'] },
        { client_credentials: ['boards:read', 'pins:read'] },
      ],
      tags: ['pins'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pin_id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    ),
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
          pin_metrics: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pins/:pin_id',
    describeRoute({
      operationId: 'pins/delete',
      summary: 'Delete Pin',
      description:
        '  Delete a Pins owned by the "operation user_account" - or on a group board that has been shared with this account.\n  - By default, the "operation user_account" is the token user_account.\n\n  Optional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n  - For Pins on public or protected boards: Owner, Admin, Analyst, Campaign Manager.\n  - For Pins on secret boards: Owner, Admin.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PinSchema)) },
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
      security: [
        { pinterest_oauth2: ['boards:read', 'boards:write', 'pins:read', 'pins:write'] },
        { client_credentials: ['boards:read', 'boards:write', 'pins:read', 'pins:write'] },
      ],
      tags: ['pins'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pin_id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    ),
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
  .patch(
    '/pins/:pin_id',
    describeRoute({
      operationId: 'pins/update',
      summary: 'Update Pin',
      description:
        'Update a pin owned by the "operating user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n- For Pins on public or protected boards: Owner, Admin, Analyst, Campaign Manager.\n- For Pins on secret boards: Owner, Admin.\n\n**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PinSchema)) },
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
        { pinterest_oauth2: ['boards:read', 'boards:write', 'pins:read', 'pins:write'] },
        { client_credentials: ['boards:read', 'boards:write', 'pins:read', 'pins:write'] },
      ],
      tags: ['pins'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pin_id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    ),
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
    validator('json', Schema.toStandardSchemaV1(PinUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pins/:pin_id/analytics',
    describeRoute({
      operationId: 'pins/analytics',
      summary: 'Get Pin analytics',
      description:
        'Get analytics for a Pin owned by the "operation user_account" - or on a group board that has been shared with this account.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n- For Pins on public or protected boards: Admin, Analyst.\n- For Pins on secret boards: Admin.\n\nIf Pin was created before `2023-03-20` lifetime metrics will only be available for Video and Idea Pin formats. Lifetime metrics are available for all Pin formats since then.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinAnalyticsResponseSchema)),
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
        { pinterest_oauth2: ['boards:read', 'pins:read'] },
        { client_credentials: ['boards:read', 'pins:read'] },
      ],
      tags: ['pins'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ pin_id: Schema.String }))),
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
          app_types: Schema.Literals(['ALL', 'MOBILE', 'TABLET', 'WEB']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ALL')),
          ),
          metric_types: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(QuerypinanalyticsmetrictypesItemsSchema)),
          ),
          split_field: Schema.Literals(['NO_SPLIT', 'APP_TYPE']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('NO_SPLIT')),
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
    '/pins/:pin_id/product_tags',
    describeRoute({
      operationId: 'product_tags/list',
      summary: 'Get product tags for pin',
      description:
        'Retrieve all product tags for a pin.\n- Returns an empty array if the pin has no product tags.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProductTagsResponseSchema)),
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
      tags: ['product_tags'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pin_id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    ),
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
  .post(
    '/pins/:pin_id/product_tags',
    describeRoute({
      operationId: 'product_tags/bulk_add',
      summary: 'Add product tags to pin',
      description:
        'Add product tags to a pin. Product tags allow you to tag product pins onto a hero pin.\n- Maximum 24 product tags can be added in a single request.\n- Duplicate pin_ids in the request will result in an error.\n- If any product tag fails eligibility check, the entire request fails (all-or-nothing).\n- If a product tag is already tagged on the pin, it is treated as a no-op success.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProductTagsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The request contains ineligible product tags.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProductTagsErrorSchema)),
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
      security: [{ pinterest_oauth2: ['boards:read', 'boards:write', 'pins:read', 'pins:write'] }],
      tags: ['product_tags'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pin_id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    ),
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
    validator('json', Schema.toStandardSchemaV1(ProductTagsBulkAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pins/:pin_id/product_tags/bulk-delete',
    describeRoute({
      operationId: 'product_tags/bulk_delete',
      summary: 'Delete product tags from pin',
      description:
        'Delete product tags from a pin.\n- If a product tag is not found on the pin, it is treated as a no-op success.',
      responses: {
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
      security: [{ pinterest_oauth2: ['boards:read', 'boards:write', 'pins:read', 'pins:write'] }],
      tags: ['product_tags'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pin_id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    ),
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
    validator('json', Schema.toStandardSchemaV1(ProductTagsBulkDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pins/:pin_id/save',
    describeRoute({
      operationId: 'pins/save',
      summary: 'Save Pin',
      description:
        'Save a Pin on a board or board section owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n- For Pins on public or protected boards: Owner, Admin, Analyst, Campaign Manager.\n- For Pins on secret boards: Owner, Admin.\n\n- Any Pin type can be saved: image Pin, video Pin, Idea Pin, product Pin, etc.\n- Any public Pin can be saved given a pin ID.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PinSchema)) },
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
      security: [{ pinterest_oauth2: ['boards:read', 'boards:write', 'pins:read', 'pins:write'] }],
      tags: ['pins'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ pin_id: Schema.String }))),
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
    validator('json', Schema.toStandardSchemaV1(PinsSaveRequestCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
