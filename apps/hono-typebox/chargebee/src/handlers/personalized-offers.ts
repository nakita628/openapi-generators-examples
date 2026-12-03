import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const personalizedOffersHandler = new Hono().post(
  '/personalized_offers',
  tbValidator(
    'header',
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
        Type.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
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
  tbValidator(
    'form',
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
  (c) => { throw new Error('Not implemented') },
)
