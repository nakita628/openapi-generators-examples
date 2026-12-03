import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AdAccountsCountrySchema,
  BookClosedSchema,
  DeliveryMetricsResponseItemsItemsSchema,
  PinterestLibErrorSchema,
  PublicTargetingTypeSchema,
  ReportTypeSchema,
  SingleInterestTargetingOptionSchema,
  TargetingOptionSchema,
} from '../components'

export const resourcesHandler = new Hono()
  .get(
    '/resources/ad_account_countries',
    describeRoute({
      operationId: 'ad_account_countries/get',
      summary: 'Get ad accounts countries',
      description: 'Get Ad Accounts countries',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ items: Schema.Array(AdAccountsCountrySchema) }),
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
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['resources'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/delivery_metrics',
    describeRoute({
      operationId: 'delivery_metrics/get',
      summary: "Get available metrics' definitions",
      description:
        'Get the definitions for ads and organic metrics available across both synchronous and asynchronous report endpoints.\nThe `display_name` attribute will match how the metric is named in our native tools like Ads Manager.\nSee [Organic Analytics](/docs/api-features/analytics-overview/) and [Ads Analytics](/docs/api-features/ads-reporting/) for more information.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ items: Schema.Array(DeliveryMetricsResponseItemsItemsSchema) }),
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
        { pinterest_oauth2: ['ads:read', 'pins:read', 'user_accounts:read'] },
        { client_credentials: ['ads:read', 'pins:read', 'user_accounts:read'] },
      ],
      tags: ['resources'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ report_type: Schema.optionalKey(ReportTypeSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/lead_form_questions',
    describeRoute({
      operationId: 'lead_form_questions/get',
      summary: 'Get lead form questions',
      description:
        'Get a list of all lead form question type names. Some questions might not be used.\n\n**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**',
      responses: {
        '200': { description: 'The request has succeeded.' },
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
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['resources'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/metrics_ready_state',
    describeRoute({
      operationId: 'metrics_ready_state/get',
      summary: 'Get metrics ready state',
      description:
        'Learn whether conversion or non-conversion metrics are finalized and ready to query.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BookClosedSchema)) },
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
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['resources'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ date: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/targeting/interests/:interest_id',
    describeRoute({
      operationId: 'interest_targeting_options/get',
      summary: 'Get interest details',
      description:
        'Get details of a specific interest given interest ID.\n\nClick [here](https://docs.google.com/spreadsheets/d/1HxL-0Z3p2fgxis9YBP2HWC3tvPrs1hAuHDRtH-NJTIM/edit#gid=118370875) for a spreadsheet listing interests and their IDs.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SingleInterestTargetingOptionSchema)),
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
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['resources'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          interest_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/targeting/:targeting_type',
    describeRoute({
      operationId: 'targeting_options/get',
      summary: 'Get targeting options',
      description:
        '    You can use targeting values in ads placement to define your intended audience.\n\n    Targeting metrics are organized around targeting specifications.\n\n    For more information on ads targeting, see [Audience targeting](https://help.pinterest.com/en/business/article/audience-targeting).\n\n    **Sample return:**\n\n    ```\n    [{"36313": "Australia: Moreton Bay - North", "124735": "Canada: North Battleford", "36109": "Australia: Murray", "36108": "Australia: Mid North Coast", "36101": "Australia: Capital Region", "811": "U.S.: Reno", "36103": "Australia: Central West", "36102": "Australia: Central Coast", "36105": "Australia: Far West and Orana", "36104": "Australia: Coffs Harbour - Grafton", "36107": "Australia: Illawarra", "36106": "Australia: Hunter Valley Exc Newcastle", "554017": "New Zealand: Wanganui", "554016": "New Zealand: Marlborough", "554015": "New Zealand: Gisborne", "554014": "New Zealand: Tararua", "554013": "New Zealand: Invercargill", "GR": "Greece", "554011": "New Zealand: Whangarei", "554010": "New Zealand: Far North", "717": "U.S.: Quincy-Hannibal-Keokuk", "716": "U.S.: Baton Rouge",...}]\n    ```',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TargetingOptionSchema))),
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
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['resources'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ targeting_type: PublicTargetingTypeSchema })),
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
          client_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          oauth_signature: Schema.optionalKey(Schema.String),
          timestamp: Schema.optionalKey(Schema.String.check(Schema.isPattern(/\d+/))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
