import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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

export const v2Handler = new Hono()
  .get(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    describeRoute({
      description:
        '<strong>Notes:</strong><ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'domainsForwardsGet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(DomainForwardingSchema)) } },
          description: 'Request was successful',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Resource not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'A valid `fqdn` must be specified',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorLimitSchema) } },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve the forwarding information for the given fqdn',
      tags: ['Domains'],
    }),
    validator('param', v.object({ customerId: v.string(), fqdn: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          includeSubs: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Resource not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The domain status does not allow performing the operation',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: "Request body doesn't fulfill schema, see details in `fields`",
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorLimitSchema) } },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Modify the forwarding information for the given fqdn',
      tags: ['Domains'],
    }),
    validator('param', v.object({ customerId: v.string(), fqdn: v.string() })),
    validator('json', DomainForwardingCreateSchema),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Resource not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Provided `fqdn` already has forwarding setup',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: "Request body doesn't fulfill schema, see details in `fields`",
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorLimitSchema) } },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Create a new forwarding configuration for the given FQDN',
      tags: ['Domains'],
    }),
    validator('param', v.object({ customerId: v.string(), fqdn: v.string() })),
    validator('json', DomainForwardingCreateSchema),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Resource not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The domain status does not allow performing the operation',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'A valid `fqdn` must be specified',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorLimitSchema) } },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Submit a forwarding cancellation request for the given fqdn',
      tags: ['Domains'],
    }),
    validator('param', v.object({ customerId: v.string(), fqdn: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/notifications',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DomainNotificationSchema) } },
          description: 'Request was successful',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The customer does not exist',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorLimitSchema) } },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve the next domain notification',
      tags: ['Notifications'],
    }),
    validator('param', v.object({ customerId: v.string() })),
    validator('header', v.partial(v.object({ 'x-request-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/notifications/optIn',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(DomainNotificationSchema)) } },
          description: 'Request was successful',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The customer does not exist',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorLimitSchema) } },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve a list of notification types that are opted in',
      tags: ['Notifications'],
    }),
    validator('param', v.object({ customerId: v.string() })),
    validator('header', v.partial(v.object({ 'x-request-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customerId/domains/notifications/optIn',
    describeRoute({
      responses: {
        '204': { description: 'Command successful' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The customer does not exist',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '`type` must be specified',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorLimitSchema) } },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Opt in to recieve notifications for the submitted notification types',
      tags: ['Notifications'],
    }),
    validator('param', v.object({ customerId: v.string() })),
    validator(
      'query',
      v.object({
        types: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'AUTH_CODE_PURCHASE',
              'AUTH_CODE_REGENERATE',
              'AUTO_RENEWAL',
              'BACKORDER',
              'BACKORDER_PURCHASE',
              'BACKORDER_DELETE',
              'BACKORDER_UPDATE',
              'CONTACT_CREATE',
              'CONTACT_DELETE',
              'CONTACT_UPDATE',
              'DNS_VERIFICATION',
              'DNSSEC_CREATE',
              'DNSSEC_DELETE',
              'DOMAIN_DELETE',
              'DOMAIN_UPDATE',
              'DOMAIN_UPDATE_CONTACTS',
              'DOMAIN_UPDATE_NAME_SERVERS',
              'EXPIRY',
              'HOST_CREATE',
              'HOST_DELETE',
              'ICANN_VERIFICATION',
              'MIGRATE',
              'MIGRATE_IN',
              'PREMIUM',
              'PRIVACY_PURCHASE',
              'PRIVACY_DELETE',
              'REDEEM',
              'REGISTER',
              'RENEW',
              'RENEW_UNDO',
              'TRADE',
              'TRADE_CANCEL',
              'TRADE_PURCHASE',
              'TRADE_PURCHASE_AUTH_TEXT_MESSAGE',
              'TRADE_RESEND_AUTH_EMAIL',
              'TRANSFER',
              'TRANSFER_IN',
              'TRANSFER_IN_CANCEL',
              'TRANSFER_OUT',
              'TRANSFER_OUT_ACCEPT',
              'TRANSFER_OUT_REJECT',
              'TRANSFER_OUT_REQUESTED',
              'TRANSIT',
            ]),
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-request-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/notifications/schemas/:type',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JsonSchemaSchema) } },
          description: 'Request was successful',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The schema type does not exist',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '`type` must be specified',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorLimitSchema) } },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve the schema for the notification data for the specified notification type',
      tags: ['Notifications'],
    }),
    validator(
      'param',
      v.object({
        customerId: v.string(),
        type: v.picklist([
          'AUTO_RENEWAL',
          'BACKORDER',
          'BACKORDER_PURCHASE',
          'EXPIRY',
          'PREMIUM',
          'PRIVACY_PURCHASE',
          'REDEEM',
          'REGISTER',
          'RENEW',
          'TRADE',
          'TRANSFER',
        ]),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-request-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/domains/notifications/:notificationId/acknowledge',
    describeRoute({
      responses: {
        '204': { description: 'Message acknowledged' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The domain does not exist',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorLimitSchema) } },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Acknowledge a domain notification',
      tags: ['Notifications'],
    }),
    validator('param', v.object({ customerId: v.string(), notificationId: v.string() })),
    validator('header', v.partial(v.object({ 'x-request-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/:domain',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DomainDetailV2Schema) } },
          description: 'Request was successful',
        },
        '203': {
          content: { 'application/json': { schema: resolver(DomainDetailV2Schema) } },
          description:
            'Request was partially successful, but actions, contacts, and/or verifications may not be included.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The contact does not exist',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '`domain` must be specified',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorLimitSchema) } },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve details for the specified Domain',
      tags: ['Domains'],
    }),
    validator('param', v.object({ customerId: v.string(), domain: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          includes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['actions', 'contacts', 'dnssecRecords', 'registryStatusCodes'])),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-request-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/:domain/actions',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ActionSchema)) } },
          description: 'Request was successful',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The domain does not exist',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorLimitSchema) } },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieves a list of the most recent actions for the specified domain',
      tags: ['Actions'],
    }),
    validator('param', v.object({ customerId: v.string(), domain: v.string() })),
    validator('header', v.partial(v.object({ 'x-request-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/:domain/actions/:type',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ActionSchema) } },
          description: 'Request was successful',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The domain does not exist',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The domain status does not allow performing the operation',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorLimitSchema) } },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieves the most recent action for the specified domain',
      tags: ['Actions'],
    }),
    validator(
      'param',
      v.object({
        customerId: v.string(),
        domain: v.string(),
        type: v.picklist([
          'AUTH_CODE_PURCHASE',
          'AUTH_CODE_REGENERATE',
          'AUTO_RENEWAL',
          'BACKORDER_PURCHASE',
          'BACKORDER_DELETE',
          'BACKORDER_UPDATE',
          'DNS_VERIFICATION',
          'DNSSEC_CREATE',
          'DNSSEC_DELETE',
          'DOMAIN_DELETE',
          'DOMAIN_UPDATE',
          'DOMAIN_UPDATE_CONTACTS',
          'DOMAIN_UPDATE_NAME_SERVERS',
          'EXPIRY',
          'ICANN_VERIFICATION',
          'MIGRATE',
          'MIGRATE_IN',
          'PREMIUM',
          'PRIVACY_PURCHASE',
          'PRIVACY_DELETE',
          'REDEEM',
          'REGISTER',
          'RENEW',
          'RENEW_UNDO',
          'TRADE',
          'TRADE_CANCEL',
          'TRADE_PURCHASE',
          'TRADE_PURCHASE_AUTH_TEXT_MESSAGE',
          'TRADE_RESEND_AUTH_EMAIL',
          'TRANSFER',
          'TRANSFER_IN',
          'TRANSFER_IN_CANCEL',
          'TRANSFER_OUT',
          'TRANSFER_OUT_ACCEPT',
          'TRANSFER_OUT_REJECT',
          'TRANSFER_OUT_REQUESTED',
          'TRANSIT',
        ]),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-request-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId/domains/:domain/actions/:type',
    describeRoute({
      responses: {
        '204': { description: 'Request was successful' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The domain does not exist',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The action status does not allow performing the operation',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorLimitSchema) } },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Cancel the most recent user action for the specified domain',
      tags: ['Actions'],
    }),
    validator(
      'param',
      v.object({
        customerId: v.string(),
        domain: v.string(),
        type: v.picklist([
          'AUTH_CODE_PURCHASE',
          'AUTH_CODE_REGENERATE',
          'BACKORDER_PURCHASE',
          'BACKORDER_DELETE',
          'BACKORDER_UPDATE',
          'DNSSEC_CREATE',
          'DNSSEC_DELETE',
          'DOMAIN_DELETE',
          'DOMAIN_UPDATE',
          'DOMAIN_UPDATE_CONTACTS',
          'DOMAIN_UPDATE_NAME_SERVERS',
          'MIGRATE',
          'PRIVACY_PURCHASE',
          'PRIVACY_DELETE',
          'REDEEM',
          'REGISTER',
          'RENEW',
          'RENEW_UNDO',
          'TRADE',
          'TRADE_CANCEL',
          'TRADE_PURCHASE',
          'TRADE_PURCHASE_AUTH_TEXT_MESSAGE',
          'TRADE_RESEND_AUTH_EMAIL',
          'TRANSFER',
          'TRANSFER_IN_CANCEL',
          'TRANSFER_OUT_ACCEPT',
          'TRANSFER_OUT_REJECT',
          'TRANSFER_OUT_REQUESTED',
          'TRANSIT',
        ]),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-request-id': v.string() }))),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The domain does not exist',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'There is already a similar action processing',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Domain invalid',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorLimitSchema) } },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Purchase a restore for the given domain to bring it out of redemption',
      tags: ['Domains'],
    }),
    validator('param', v.object({ customerId: v.string(), domain: v.string() })),
    validator('header', v.partial(v.object({ 'x-request-id': v.string() }))),
    validator('json', DomainRedeemV2Schema),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The domain does not exist',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'There is already a similar action processing',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Domain invalid. TLD must be .uk',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorLimitSchema) } },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Initiate transfer out to another registrar for a .uk domain.',
      tags: ['Domains'],
    }),
    validator('param', v.object({ customerId: v.string(), domain: v.string() })),
    validator('query', v.object({ registrar: v.string() })),
    validator('header', v.partial(v.object({ 'x-request-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domains/maintenances',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MaintenanceSchema) } },
          description: 'Request was successful',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Request was malformed',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authenticated user is not allowed access',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: "Filter parameters don't match schema and/or restrictions",
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorLimitSchema) } },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve a list of upcoming system Maintenances',
      tags: ['Domains'],
    }),
    validator(
      'query',
      v.object({
        status: v.optional(v.picklist(['ACTIVE', 'CANCELLED'])),
        modifiedAtAfter: v.optional(v.string()),
        startsAtAfter: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-request-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domains/maintenances/:maintenanceId',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MaintenanceDetailSchema) } },
          description: 'Request was successful',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Request was malformed',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The maintenance does not exist',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorLimitSchema) } },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve the details for an upcoming system Maintenances',
      tags: ['Domains'],
    }),
    validator('param', v.object({ maintenanceId: v.string() })),
    validator('header', v.partial(v.object({ 'x-request-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
