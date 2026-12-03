import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              toStandardSchemaV1(
                Type.Object(
                  {
                    personalized_offers: Type.Array(PersonalizedOfferSchema, {
                      description:
                        'List of best offers to be shown to the customer. Currently this will always return one personalized offer. This will be empty if no best offers are found.\n',
                      examples: [null],
                    }),
                    brand: Type.Optional(BrandSchema),
                    expires_at: Type.Integer({
                      description:
                        'The timestamp until which the offer remains active. After this time, you must retrieve the offer again via the List Personalised Offers API to get the latest.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  },
                  { examples: [null] },
                ),
              ),
            ),
          },
        },
      },
      '400': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(_400Schema)) } },
      },
      '401': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(_401Schema)) } },
      },
      '403': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(_403Schema)) } },
      },
      '404': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(_404Schema)) } },
      },
      '405': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(_405Schema)) } },
      },
      '409': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(_409Schema)) } },
      },
      '422': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(_422Schema)) } },
      },
      '429': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(_429Schema)) } },
      },
      '500': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(_500Schema)) } },
      },
      '503': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(_503Schema)) } },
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
    toStandardSchemaV1(
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
  ),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object(
        {
          first_name: Type.Optional(
            Type.String({
              maxLength: 150,
              description:
                'First name of the customer.  \n**Note**\n\nThis parameter is ignored if it is not mapped to any field in the [settings](https://www.chargebee.com/docs/retention/chargebee-billing-integration.html#syncing-and-mapping-chargebee-fields-into-chargebee-retention).\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          last_name: Type.Optional(
            Type.String({
              maxLength: 150,
              description:
                'Last name of the customer.  \n**Note**\n\nThis parameter is ignored if it is not mapped to any field in the [settings](https://www.chargebee.com/docs/retention/chargebee-billing-integration.html#syncing-and-mapping-chargebee-fields-into-chargebee-retention).\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          email: Type.Optional(
            Type.String({
              format: 'email',
              maxLength: 70,
              description:
                "Customer's email address.  \n**Note**\n\nThis parameter is ignored if it is not mapped to any field in the [settings](https://www.chargebee.com/docs/retention/chargebee-billing-integration.html#syncing-and-mapping-chargebee-fields-into-chargebee-retention).\n",
              examples: [null],
              deprecated: false,
            }),
          ),
          roles: Type.Optional(
            Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
              description:
                'Roles or user types associated with the end user. (Useful in offer targeting for B2B scenarios with multiple user roles.).  \n**Note**\n\nThis parameter is ignored if it is not mapped to any field in the [settings](https://www.chargebee.com/docs/retention/chargebee-billing-integration.html#syncing-and-mapping-chargebee-fields-into-chargebee-retention).\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          external_user_id: Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'The unique identifier of the user in the your system. This is used to identify the user for whom the offer is being created.  \n**Note**\n\nThis parameter is ignored if it is not mapped to any field in the [settings](https://www.chargebee.com/docs/retention/chargebee-billing-integration.html#syncing-and-mapping-chargebee-fields-into-chargebee-retention).\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          subscription_id: Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'The unique identifier of the subscription for which the offer should be retrieved.\n**Notes:**\n\n* **Required** if multiple brands are configured in your Growth application.\n* **Recommended** to always provide.\n* If omitted and the customer has multiple subscriptions, the system attempts to retrieve the offer associated with one of their subscriptions.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          customer_id: Type.String({
            maxLength: 50,
            description: 'The ID of the customer in the billing system (Chargebee customer ID).\n',
            examples: [null],
            deprecated: false,
          }),
          custom: Type.Optional(
            Type.Any({
              description:
                'JSON object of custom attributes (key-value pairs) used for offer targeting or content. [Configure](https://www.chargebee.com/docs/retention/settings-and-installation/chargebee-retention-field-mappings) custom attributes in the dashboard.  \n**Note**\n\nThis parameter is ignored if it is not mapped to any field in the [settings](https://www.chargebee.com/docs/retention/chargebee-billing-integration.html#syncing-and-mapping-chargebee-fields-into-chargebee-retention).\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          request_context: Type.Optional(
            Type.Object(
              {
                user_agent: Type.Optional(
                  Type.String({
                    maxLength: 255,
                    description:
                      "The user's browser or device user agent string. Helps determine browser and platform details.\nFor example, chrome/7.10\n",
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                locale: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      "The user's locale setting (e.g., en-US, fr-FR). Useful for regional offer targeting.\n",
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                timezone: Type.Optional(
                  Type.String({
                    maxLength: 64,
                    description:
                      "The user's timezone identifier (e.g., America/New_York). Used for contextual targeting based on time.\n",
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                url: Type.Optional(
                  Type.String({
                    maxLength: 250,
                    description:
                      'The current page URL where the offer is being displayed. Useful for context-sensitive offers.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                referrer_url: Type.Optional(
                  Type.String({
                    maxLength: 250,
                    description:
                      'The referring page URL, i.e., the previous page that navigated the user to the current one. Can help with attribution analysis.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
              },
              {
                description:
                  "A JSON object with standard context attributes (browser, device, locale, etc.) of the end user's session. This can help in offer targeting based on user environment.\n",
                examples: [null],
                deprecated: false,
              },
            ),
          ),
        },
        { examples: [null] },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
