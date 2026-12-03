import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ActionSchema,
  DomainDetailV2Schema,
  DomainForwardingSchema,
  DomainForwardingCreateSchema,
  DomainNotificationSchema,
  DomainRedeemV2Schema,
  ErrorSchema,
  ErrorLimitSchema,
  JsonSchemaSchema,
  MaintenanceSchema,
  MaintenanceDetailSchema,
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

export const v2Handler = new Hono()
  .get(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    describeRoute({
      description:
        '<strong>Notes:</strong><ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'domainsForwardsGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DomainForwardingSchema))),
            },
          },
          description: 'Request was successful',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Resource not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'A valid `fqdn` must be specified',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve the forwarding information for the given fqdn',
      tags: ['Domains'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customerId: Type.String(), fqdn: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeSubs: Type.Optional(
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
  .put(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    describeRoute({
      description:
        '<strong>Notes:</strong><ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'domainsForwardsPut',
      responses: {
        '204': { description: 'Request was successful' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Resource not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The domain status does not allow performing the operation',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: "Request body doesn't fulfill schema, see details in `fields`",
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal server error',
        },
      },
      summary: 'Modify the forwarding information for the given fqdn',
      tags: ['Domains'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customerId: Type.String(), fqdn: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(DomainForwardingCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    describeRoute({
      description:
        '<strong>Notes:</strong><ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'domainsForwardsPost',
      responses: {
        '204': { description: 'Request was successful' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Resource not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Provided `fqdn` already has forwarding setup',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: "Request body doesn't fulfill schema, see details in `fields`",
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal server error',
        },
      },
      summary: 'Create a new forwarding configuration for the given FQDN',
      tags: ['Domains'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customerId: Type.String(), fqdn: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(DomainForwardingCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    describeRoute({
      description:
        '<strong>Notes:</strong><ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'domainsForwardsDelete',
      responses: {
        '204': { description: 'Request was successful' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Resource not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The domain status does not allow performing the operation',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'A valid `fqdn` must be specified',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal server error',
        },
      },
      summary: 'Submit a forwarding cancellation request for the given fqdn',
      tags: ['Domains'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customerId: Type.String(), fqdn: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/notifications',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DomainNotificationSchema)) },
          },
          description: 'Request was successful',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The customer does not exist',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve the next domain notification',
      tags: ['Notifications'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ customerId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/notifications/optIn',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DomainNotificationSchema))),
            },
          },
          description: 'Request was successful',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The customer does not exist',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve a list of notification types that are opted in',
      tags: ['Notifications'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ customerId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customerId/domains/notifications/optIn',
    describeRoute({
      responses: {
        '204': { description: 'Command successful' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The customer does not exist',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: '`type` must be specified',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal server error',
        },
      },
      summary: 'Opt in to recieve notifications for the submitted notification types',
      tags: ['Notifications'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ customerId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          types: Type.Array(
            Type.Union([
              Type.Literal('AUTH_CODE_PURCHASE'),
              Type.Literal('AUTH_CODE_REGENERATE'),
              Type.Literal('AUTO_RENEWAL'),
              Type.Literal('BACKORDER'),
              Type.Literal('BACKORDER_PURCHASE'),
              Type.Literal('BACKORDER_DELETE'),
              Type.Literal('BACKORDER_UPDATE'),
              Type.Literal('CONTACT_CREATE'),
              Type.Literal('CONTACT_DELETE'),
              Type.Literal('CONTACT_UPDATE'),
              Type.Literal('DNS_VERIFICATION'),
              Type.Literal('DNSSEC_CREATE'),
              Type.Literal('DNSSEC_DELETE'),
              Type.Literal('DOMAIN_DELETE'),
              Type.Literal('DOMAIN_UPDATE'),
              Type.Literal('DOMAIN_UPDATE_CONTACTS'),
              Type.Literal('DOMAIN_UPDATE_NAME_SERVERS'),
              Type.Literal('EXPIRY'),
              Type.Literal('HOST_CREATE'),
              Type.Literal('HOST_DELETE'),
              Type.Literal('ICANN_VERIFICATION'),
              Type.Literal('MIGRATE'),
              Type.Literal('MIGRATE_IN'),
              Type.Literal('PREMIUM'),
              Type.Literal('PRIVACY_PURCHASE'),
              Type.Literal('PRIVACY_DELETE'),
              Type.Literal('REDEEM'),
              Type.Literal('REGISTER'),
              Type.Literal('RENEW'),
              Type.Literal('RENEW_UNDO'),
              Type.Literal('TRADE'),
              Type.Literal('TRADE_CANCEL'),
              Type.Literal('TRADE_PURCHASE'),
              Type.Literal('TRADE_PURCHASE_AUTH_TEXT_MESSAGE'),
              Type.Literal('TRADE_RESEND_AUTH_EMAIL'),
              Type.Literal('TRANSFER'),
              Type.Literal('TRANSFER_IN'),
              Type.Literal('TRANSFER_IN_CANCEL'),
              Type.Literal('TRANSFER_OUT'),
              Type.Literal('TRANSFER_OUT_ACCEPT'),
              Type.Literal('TRANSFER_OUT_REJECT'),
              Type.Literal('TRANSFER_OUT_REQUESTED'),
              Type.Literal('TRANSIT'),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/notifications/schemas/:type',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JsonSchemaSchema)) },
          },
          description: 'Request was successful',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The schema type does not exist',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: '`type` must be specified',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve the schema for the notification data for the specified notification type',
      tags: ['Notifications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Type.String(),
          type: Type.Union([
            Type.Literal('AUTO_RENEWAL'),
            Type.Literal('BACKORDER'),
            Type.Literal('BACKORDER_PURCHASE'),
            Type.Literal('EXPIRY'),
            Type.Literal('PREMIUM'),
            Type.Literal('PRIVACY_PURCHASE'),
            Type.Literal('REDEEM'),
            Type.Literal('REGISTER'),
            Type.Literal('RENEW'),
            Type.Literal('TRADE'),
            Type.Literal('TRANSFER'),
          ]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/domains/notifications/:notificationId/acknowledge',
    describeRoute({
      responses: {
        '204': { description: 'Message acknowledged' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The domain does not exist',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal server error',
        },
      },
      summary: 'Acknowledge a domain notification',
      tags: ['Notifications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customerId: Type.String(), notificationId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/:domain',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DomainDetailV2Schema)) },
          },
          description: 'Request was successful',
        },
        '203': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DomainDetailV2Schema)) },
          },
          description:
            'Request was partially successful, but actions, contacts, and/or verifications may not be included.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The contact does not exist',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: '`domain` must be specified',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve details for the specified Domain',
      tags: ['Domains'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customerId: Type.String(), domain: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includes: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('actions'),
                Type.Literal('contacts'),
                Type.Literal('dnssecRecords'),
                Type.Literal('registryStatusCodes'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/:domain/actions',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ActionSchema))) },
          },
          description: 'Request was successful',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The domain does not exist',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieves a list of the most recent actions for the specified domain',
      tags: ['Actions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customerId: Type.String(), domain: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/:domain/actions/:type',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ActionSchema)) } },
          description: 'Request was successful',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The domain does not exist',
        },
        '409': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The domain status does not allow performing the operation',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieves the most recent action for the specified domain',
      tags: ['Actions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Type.String(),
          domain: Type.String(),
          type: Type.Union([
            Type.Literal('AUTH_CODE_PURCHASE'),
            Type.Literal('AUTH_CODE_REGENERATE'),
            Type.Literal('AUTO_RENEWAL'),
            Type.Literal('BACKORDER_PURCHASE'),
            Type.Literal('BACKORDER_DELETE'),
            Type.Literal('BACKORDER_UPDATE'),
            Type.Literal('DNS_VERIFICATION'),
            Type.Literal('DNSSEC_CREATE'),
            Type.Literal('DNSSEC_DELETE'),
            Type.Literal('DOMAIN_DELETE'),
            Type.Literal('DOMAIN_UPDATE'),
            Type.Literal('DOMAIN_UPDATE_CONTACTS'),
            Type.Literal('DOMAIN_UPDATE_NAME_SERVERS'),
            Type.Literal('EXPIRY'),
            Type.Literal('ICANN_VERIFICATION'),
            Type.Literal('MIGRATE'),
            Type.Literal('MIGRATE_IN'),
            Type.Literal('PREMIUM'),
            Type.Literal('PRIVACY_PURCHASE'),
            Type.Literal('PRIVACY_DELETE'),
            Type.Literal('REDEEM'),
            Type.Literal('REGISTER'),
            Type.Literal('RENEW'),
            Type.Literal('RENEW_UNDO'),
            Type.Literal('TRADE'),
            Type.Literal('TRADE_CANCEL'),
            Type.Literal('TRADE_PURCHASE'),
            Type.Literal('TRADE_PURCHASE_AUTH_TEXT_MESSAGE'),
            Type.Literal('TRADE_RESEND_AUTH_EMAIL'),
            Type.Literal('TRANSFER'),
            Type.Literal('TRANSFER_IN'),
            Type.Literal('TRANSFER_IN_CANCEL'),
            Type.Literal('TRANSFER_OUT'),
            Type.Literal('TRANSFER_OUT_ACCEPT'),
            Type.Literal('TRANSFER_OUT_REJECT'),
            Type.Literal('TRANSFER_OUT_REQUESTED'),
            Type.Literal('TRANSIT'),
          ]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId/domains/:domain/actions/:type',
    describeRoute({
      responses: {
        '204': { description: 'Request was successful' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The domain does not exist',
        },
        '409': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The action status does not allow performing the operation',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal server error',
        },
      },
      summary: 'Cancel the most recent user action for the specified domain',
      tags: ['Actions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Type.String(),
          domain: Type.String(),
          type: Type.Union([
            Type.Literal('AUTH_CODE_PURCHASE'),
            Type.Literal('AUTH_CODE_REGENERATE'),
            Type.Literal('BACKORDER_PURCHASE'),
            Type.Literal('BACKORDER_DELETE'),
            Type.Literal('BACKORDER_UPDATE'),
            Type.Literal('DNSSEC_CREATE'),
            Type.Literal('DNSSEC_DELETE'),
            Type.Literal('DOMAIN_DELETE'),
            Type.Literal('DOMAIN_UPDATE'),
            Type.Literal('DOMAIN_UPDATE_CONTACTS'),
            Type.Literal('DOMAIN_UPDATE_NAME_SERVERS'),
            Type.Literal('MIGRATE'),
            Type.Literal('PRIVACY_PURCHASE'),
            Type.Literal('PRIVACY_DELETE'),
            Type.Literal('REDEEM'),
            Type.Literal('REGISTER'),
            Type.Literal('RENEW'),
            Type.Literal('RENEW_UNDO'),
            Type.Literal('TRADE'),
            Type.Literal('TRADE_CANCEL'),
            Type.Literal('TRADE_PURCHASE'),
            Type.Literal('TRADE_PURCHASE_AUTH_TEXT_MESSAGE'),
            Type.Literal('TRADE_RESEND_AUTH_EMAIL'),
            Type.Literal('TRANSFER'),
            Type.Literal('TRANSFER_IN_CANCEL'),
            Type.Literal('TRANSFER_OUT_ACCEPT'),
            Type.Literal('TRANSFER_OUT_REJECT'),
            Type.Literal('TRANSFER_OUT_REQUESTED'),
            Type.Literal('TRANSIT'),
          ]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/domains/:domain/redeem',
    describeRoute({
      responses: {
        '202': {
          description:
            'Request Accepted. You may use GET /v2/customers/{customerId}/domains/{domain}/actions/REDEEM to poll status',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The domain does not exist',
        },
        '409': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'There is already a similar action processing',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Domain invalid',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal server error',
        },
      },
      summary: 'Purchase a restore for the given domain to bring it out of redemption',
      tags: ['Domains'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customerId: Type.String(), domain: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(DomainRedeemV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/domains/:domain/transferOut',
    describeRoute({
      responses: {
        '202': {
          description:
            'Request Accepted. You may use GET /v2/customers/{customerId}/domains/{domain}/actions/TRANSFER_OUT_REQUESTED to poll status',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The domain does not exist',
        },
        '409': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'There is already a similar action processing',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Domain invalid. TLD must be .uk',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal server error',
        },
      },
      summary: 'Initiate transfer out to another registrar for a .uk domain.',
      tags: ['Domains'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customerId: Type.String(), domain: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ registrar: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domains/maintenances',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MaintenanceSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Request was malformed',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: "Filter parameters don't match schema and/or restrictions",
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve a list of upcoming system Maintenances',
      tags: ['Domains'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(Type.Union([Type.Literal('ACTIVE'), Type.Literal('CANCELLED')])),
          modifiedAtAfter: Type.Optional(Type.String()),
          startsAtAfter: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domains/maintenances/:maintenanceId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MaintenanceDetailSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Request was malformed',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The maintenance does not exist',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve the details for an upcoming system Maintenances',
      tags: ['Domains'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ maintenanceId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
