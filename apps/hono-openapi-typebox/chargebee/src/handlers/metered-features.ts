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
  MeterSchema,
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

export const meteredFeaturesHandler = new Hono()
  .post(
    '/metered_features/:metered-feature-id/reactivate_command',
    describeRoute({
      tags: ['metered_features'],
      summary: 'Reactivate a metered feature',
      description:
        "Restores a previously archived metered feature `status` back to `active`.\n\nThe sample responses show metered features with and without group-by attributes.  \n\n### Prerequisites \\& Constraints\n\n* The metered feature `status` must be `archived`.  \n\n### Impacts\n\n**Metered feature**  \n* The metered feature `status` is changed to `active`.\n* The meter `status` is changed to `active`.\n* The meter's `query` and `column_definitions` remain unchanged. When `query` includes a `GROUP BY` clause, `group_by` also remains unchanged.  \n**Entitlements and subscription entitlements**  \n* New [entitlements](/docs/api/entitlements) and [subscription entitlements](/docs/api/subscription_entitlements) can be created for the feature when it's reactivated.\n",
      operationId: 'reactivate_a_metered_feature',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ meter: MeterSchema }, { examples: [null] })),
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
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'metered-feature-id': Type.String() }))),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metered_features/:metered-feature-id/delete',
    describeRoute({
      tags: ['metered_features'],
      summary: 'Delete a metered feature',
      description:
        "Permanently deletes a metered feature.\n\nThe sample responses show metered features with and without group-by attributes.  \n\n### Prerequisites \\& Constraints\n\n* The metered feature `status` must not be `active`.  \n\n### Impacts\n\n**Entitlements and subscription entitlements**  \nAny [entitlements](/docs/api/entitlements) and [subscription entitlements](/docs/api/subscription_entitlements) defined for the feature are removed.  \n**Feature and meter**  \n* The feature and meter `status` are changed to `deleted`.\n* The response retains the meter's `query` and `column_definitions`. When `query` includes a `GROUP BY` clause, the response also retains `group_by`.\n",
      operationId: 'delete_a_metered_feature',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ meter: MeterSchema }, { examples: [null] })),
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
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'metered-feature-id': Type.String() }))),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metered_features',
    describeRoute({
      tags: ['metered_features'],
      summary: 'Create a metered feature',
      description:
        'Creates a metered feature.\n\nUse `query` to define how Chargebee measures usage for the metered feature. The result is a single aggregate across all matching usage events. To report grouped usage, include attributes in a `GROUP BY` clause. Each distinct set of values forms one usage group. These attributes are the metered feature\'s group-by attributes.  \n\n### Use Cases\n\n##### Create a metered feature with grouped usage\n\nUse group-by attributes when customers need to view how usage is distributed across properties such as GPU type and region.\n\nFor example, the following query measures completed GPU hours and groups them by `gpu_type` and `region`:\n\n```sql\nSELECT SUM(hours)\nFROM events\nWHERE status = \'completed\'\nGROUP BY gpu_type, region;\n```\n\nChargebee creates a separate usage group for each distinct set of `gpu_type` and `region` values. For example:\n\n```text\ngpu_type = "h100", region = "us-east"  60 hours\ngpu_type = "a100", region = "eu-west"  40 hours\n```\n\nThese groups can be displayed in [Retrieve usage summary for a subscription](/docs/api/usage_summary/retrieve-usage-summary-for-a-subscription) and [Retrieve usages for an invoice as PDF](/docs/api/usages/retrieve-usages-for-an-invoice-as-pdf). Subscription billing uses the overall aggregate of 100 hours.\n\n**Null and empty group-by attribute values**\n\nChargebee stores usage in the null group in the following cases:\n\n* Usage recorded before the group-by attribute was added to the metered feature\'s `GROUP BY` clause. For example, if `region` is added to the `GROUP BY` clause later, usage recorded before `region` was added belongs to the null group for `region`.\n* Events that do not contain the group-by attribute. For example, an event without `region` belongs to the null group.\n* Events where the group-by attribute is JSON `null`, such as `"region": null`.\n* Events where the attribute is the exact string `"null"`, irrespective of capitalization, such as `"region": "null"`, `"region": "NULL"`, or `"region": "nULL"`.\n\nThe comparison with `"null"` is case-insensitive, but the entire value must match. Chargebee does not remove leading or trailing whitespace. Therefore, `"region": " null"` and `"region": "null "` remain separate string groups.\n\nAn explicit empty string is also kept separate. For example, `"region": ""` belongs to the empty-string group and not the null group.\n',
      operationId: 'create_a_metered_feature',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ meter: MeterSchema }, { examples: [null] })),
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
            name: Type.String({
              maxLength: 50,
              description:
                'A case-sensitive name for the metered feature. For example: `API Calls`, `Input Tokens`.\n',
              examples: [null],
              deprecated: false,
            }),
            description: Type.Optional(
              Type.String({
                maxLength: 250,
                description: 'A brief description of the metered feature.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            feature_unit: Type.String({
              maxLength: 50,
              description:
                'Unit of measure for the metered feature, in singular form. It is pluralized automatically as needed. For example, `request` or `token`.\n',
              examples: [null],
              deprecated: false,
            }),
            query: Type.String({
              maxLength: 1000,
              description:
                "The SQL query used to calculate usage from [`usage_event`](/docs/api/usage_events) properties. For example: `SELECT SUM(api_calls) FROM events WHERE status = 'completed'`.\n\nTo group usage by attribute values, include a `GROUP BY` clause. Each distinct set of group-by attribute values forms a separate usage group. For example: `SELECT SUM(hours) FROM events WHERE status = 'completed' GROUP BY gpu_type, region`. The response returns the group-by attribute names in [`group_by`](/docs/api/metered_features/metered-feature-object#group_by), in the same order.  \n**Constraints**\n\n* Properties used in the aggregate expression or `WHERE` clause must be listed in `column_definitions.column_name`.\n* A group-by attribute used only in the `GROUP BY` clause does not require a `column_definitions` entry. Its value is treated as a string.\n* The `GROUP BY` clause can contain up to 5 group-by attributes.\n* Exact duplicate group-by attribute names are not allowed. Names are case-sensitive, so `region, region` is invalid, while `region, Region` identifies two different attributes.  \n**Usage reporting and subscription billing**\n\nFor a metered feature whose `query` includes a `GROUP BY` clause, grouped usage is available in [Retrieve usage summary for a subscription](/docs/api/usage_summary/retrieve-usage-summary-for-a-subscription) and [Retrieve usages for an invoice as PDF](/docs/api/usages/retrieve-usages-for-an-invoice-as-pdf). These groups are for reporting only. Subscription billing uses the overall aggregate for the metered feature and does not bill each group separately.\n\nFor example, a `SUM` query can return 60 hours for `region=us-east` and 40 hours for `region=eu-west`. The reporting operations can display both groups. Subscription billing uses the overall aggregate of 100 hours.\n",
              examples: [null],
              deprecated: false,
            }),
            column_definitions: Type.Optional(
              Type.Object(
                {
                  column_name: Type.Array(
                    Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                    {
                      description:
                        'Name of the column or property used in the `query`.  \n**Constraint**:\n\n* Must be one of the [`properties`](/docs/api/usage_events#properties) of a [`usage_event`](/docs/api/usage_events) object in Chargebee.\n',
                      examples: [null],
                    },
                  ),
                  data_type: Type.Array(
                    Type.Union([Type.Literal('number'), Type.Literal('string')], {
                      description:
                        'Data type of the column or property.\n\n* number - The column or property holds a numeric value.\n* string - The column or property holds a string value.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                    { examples: [null] },
                  ),
                },
                {
                  description:
                    'Definitions of the columns or properties referenced by the `query`.\n',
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
  .post(
    '/metered_features/:metered-feature-id/archive_command',
    describeRoute({
      tags: ['metered_features'],
      summary: 'Archive a metered feature',
      description:
        "Archives a metered [feature](/docs/api/metered_features) and its associated [meter](/docs/api/meters).\n\nThe sample responses show metered features with and without group-by attributes.  \n\n### Prerequisites \\& Constraints\n\n* The metered feature must be `active`.  \n\n### Impacts\n\n**Entitlements and subscription entitlements**  \n* New entitlements and subscription entitlements cannot be created for the feature when it's archived.\n* Pre-existing entitlements and subscription entitlements remain effective.  \n**Feature and meter**  \n* The feature and meter `status` are changed to `archived`.\n* The meter's `query` and `column_definitions` remain unchanged. When `query` includes a `GROUP BY` clause, `group_by` also remains unchanged.\n",
      operationId: 'archive_a_metered_feature',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ meter: MeterSchema }, { examples: [null] })),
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
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'metered-feature-id': Type.String() }))),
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
    (c) => { throw new Error('Not implemented') },
  )
