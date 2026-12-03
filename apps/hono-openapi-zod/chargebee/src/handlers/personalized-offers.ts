import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  BrandSchema,
  PersonalizedOfferSchema,
} from '../components'

export const personalizedOffersHandler = new Hono().post(
  '/personalized_offers',
  describeRoute({
    tags: ['personalized_offers'],
    summary: 'List personalized offers',
    description:
      'This API is used to retrieve a list of personalized offer(s) for a customer based on the context (such as customer or subscription details and end-user attributes). This allows you to retrieve any active offers targeted to the user.\nYou can pre-call this API as soon as you have the user context at the point of login, or can call this API at any other point in the user journey when an offer is to be shown.\n\nSystem evaluates eligibility and mapping to the right offer based on:\n\n* Customer profile and subscription information.\n* Device and browsing context.\n* Custom fields.\n* Play configurations.\n\n**Note**\n\n* Although the response is modeled as a list, the API currently returns at most one personalized offer (the best-matched offer for the user).\n* If no offers are available, the list will be empty. No error is thrown in this case; an empty result is a valid response.\n\n**Features of this API**\n\nThe List Personalized Offers endpoint allows you to:\n\n* Retrieve context-aware offers targeted to customers or end users.\n* Leverage multiple signals (profile, subscription, device/browser context, custom fields, and plays).\n* Call flexibly at login, checkout, renewal, or any point in the user journey.Handle gracefully when no offers are available (returns an empty list, not an error).\n* Support both B2C (single user per customer) and B2B (multiple end users per customer) scenarios.\n',
    operationId: 'list_personalized_offers',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z
                .object({
                  personalized_offers: z
                    .array(
                      PersonalizedOfferSchema.meta({
                        description: 'Resource object representing personalized_offer',
                      }),
                    )
                    .meta({
                      description:
                        'List of best offers to be shown to the customer. Currently this will always return one personalized offer. This will be empty if no best offers are found.\n',
                      examples: [null],
                    }),
                  brand: BrandSchema.meta({
                    description: 'Resource object representing brand\n',
                  }).exactOptional(),
                  expires_at: z
                    .int()
                    .meta({
                      description:
                        'The timestamp until which the offer remains active. After this time, you must retrieve the offer again via the List Personalised Offers API to get the latest.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                })
                .meta({ examples: [null] }),
            ),
          },
        },
      },
      '400': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_400Schema) } },
      },
      '401': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_401Schema) } },
      },
      '403': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_403Schema) } },
      },
      '404': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_404Schema) } },
      },
      '405': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_405Schema) } },
      },
      '409': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_409Schema) } },
      },
      '422': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_422Schema) } },
      },
      '429': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_429Schema) } },
      },
      '500': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_500Schema) } },
      },
      '503': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_503Schema) } },
      },
    },
    deprecated: false,
    security: [{ BasicAuth: [] }],
    servers: [
      {
        url: '{protocol}://{site}.grow.{environment}:{port}/api/v2',
        variables: {
          protocol: { default: 'https', enum: ['http', 'https'] },
          site: { default: 'demo' },
          environment: { default: 'chargebee.com', enum: ['chargebee.com'] },
          port: { default: '443', enum: ['443', '8080'] },
        },
      },
      {
        url: '{protocol}://{site}-test.grow.{environment}:{port}/api/v2',
        variables: {
          protocol: { default: 'https', enum: ['http', 'https'] },
          site: { default: 'demo' },
          environment: { default: 'chargebee.com', enum: ['chargebee.com'] },
          port: { default: '443', enum: ['443', '8080'] },
        },
      },
    ],
  }),
  validator(
    'header',
    z.object({
      'chargebee-request-origin-device': z
        .string()
        .meta({
          description: 'The device from which the customer has made the request',
          examples: ['Android'],
        })
        .exactOptional(),
      'chargebee-request-origin-user': z
        .email()
        .meta({
          description:
            'The email address of your customer/user. Use this when the email address has only ASCII characters.',
          examples: ['user@example.com'],
        })
        .exactOptional(),
      'chargebee-request-origin-user-encoded': z
        .email()
        .meta({
          description:
            'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
          examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
        })
        .exactOptional(),
      'chargebee-request-origin-ip': z
        .string()
        .regex(
          /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
        )
        .meta({
          description: 'The IP address of the customer where the request originated',
          examples: ['192.168.1.2'],
        })
        .exactOptional(),
      'chargebee-event-actions': z
        .literal('all-disabled')
        .meta({ description: 'skip all actions to be done on the events' })
        .exactOptional(),
      'chargebee-event-email': z
        .literal('all-disabled')
        .meta({ description: 'skip only emails' })
        .exactOptional(),
      'chargebee-event-webhook': z
        .literal('all-disabled')
        .meta({ description: ' skip only webhooks' })
        .exactOptional(),
      'chargebee-business-entity-id': z
        .string()
        .max(50)
        .meta({
          description:
            'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
        })
        .exactOptional(),
    }),
  ),
  validator(
    'form',
    z
      .object({
        first_name: z
          .string()
          .max(150)
          .meta({
            description:
              'First name of the customer.  \n**Note**\n\nThis parameter is ignored if it is not mapped to any field in the [settings](https://www.chargebee.com/docs/retention/chargebee-billing-integration.html#syncing-and-mapping-chargebee-fields-into-chargebee-retention).\n',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        last_name: z
          .string()
          .max(150)
          .meta({
            description:
              'Last name of the customer.  \n**Note**\n\nThis parameter is ignored if it is not mapped to any field in the [settings](https://www.chargebee.com/docs/retention/chargebee-billing-integration.html#syncing-and-mapping-chargebee-fields-into-chargebee-retention).\n',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        email: z
          .email()
          .max(70)
          .meta({
            description:
              "Customer's email address.  \n**Note**\n\nThis parameter is ignored if it is not mapped to any field in the [settings](https://www.chargebee.com/docs/retention/chargebee-billing-integration.html#syncing-and-mapping-chargebee-fields-into-chargebee-retention).\n",
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        roles: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .max(50)
                .meta({ examples: [null], deprecated: false }),
            ),
          )
          .meta({
            description:
              'Roles or user types associated with the end user. (Useful in offer targeting for B2B scenarios with multiple user roles.).  \n**Note**\n\nThis parameter is ignored if it is not mapped to any field in the [settings](https://www.chargebee.com/docs/retention/chargebee-billing-integration.html#syncing-and-mapping-chargebee-fields-into-chargebee-retention).\n',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        external_user_id: z
          .string()
          .max(50)
          .meta({
            description:
              'The unique identifier of the user in the your system. This is used to identify the user for whom the offer is being created.  \n**Note**\n\nThis parameter is ignored if it is not mapped to any field in the [settings](https://www.chargebee.com/docs/retention/chargebee-billing-integration.html#syncing-and-mapping-chargebee-fields-into-chargebee-retention).\n',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        subscription_id: z
          .string()
          .max(50)
          .meta({
            description:
              'The unique identifier of the subscription for which the offer should be retrieved.\n**Notes:**\n\n* **Required** if multiple brands are configured in your Growth application.\n* **Recommended** to always provide.\n* If omitted and the customer has multiple subscriptions, the system attempts to retrieve the offer associated with one of their subscriptions.\n',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        customer_id: z
          .string()
          .max(50)
          .meta({
            description: 'The ID of the customer in the billing system (Chargebee customer ID).\n',
            examples: [null],
            deprecated: false,
          }),
        custom: z
          .any()
          .meta({
            description:
              'JSON object of custom attributes (key-value pairs) used for offer targeting or content. [Configure](https://www.chargebee.com/docs/retention/settings-and-installation/chargebee-retention-field-mappings) custom attributes in the dashboard.  \n**Note**\n\nThis parameter is ignored if it is not mapped to any field in the [settings](https://www.chargebee.com/docs/retention/chargebee-billing-integration.html#syncing-and-mapping-chargebee-fields-into-chargebee-retention).\n',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        request_context: z
          .object({
            user_agent: z
              .string()
              .max(255)
              .meta({
                description:
                  "The user's browser or device user agent string. Helps determine browser and platform details.\nFor example, chrome/7.10\n",
                examples: [null],
                deprecated: false,
              })
              .exactOptional(),
            locale: z
              .string()
              .max(50)
              .meta({
                description:
                  "The user's locale setting (e.g., en-US, fr-FR). Useful for regional offer targeting.\n",
                examples: [null],
                deprecated: false,
              })
              .exactOptional(),
            timezone: z
              .string()
              .max(64)
              .meta({
                description:
                  "The user's timezone identifier (e.g., America/New_York). Used for contextual targeting based on time.\n",
                examples: [null],
                deprecated: false,
              })
              .exactOptional(),
            url: z
              .string()
              .max(250)
              .meta({
                description:
                  'The current page URL where the offer is being displayed. Useful for context-sensitive offers.\n',
                examples: [null],
                deprecated: false,
              })
              .exactOptional(),
            referrer_url: z
              .string()
              .max(250)
              .meta({
                description:
                  'The referring page URL, i.e., the previous page that navigated the user to the current one. Can help with attribution analysis.\n',
                examples: [null],
                deprecated: false,
              })
              .exactOptional(),
          })
          .meta({
            description:
              "A JSON object with standard context attributes (browser, device, locale, etc.) of the end user's session. This can help in offer targeting based on user environment.\n",
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
      })
      .meta({ examples: [null] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
