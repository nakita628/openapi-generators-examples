import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DomainForwardingCreateSchema, DomainRedeemV2Schema } from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    sValidator('param', type({ customerId: 'string', fqdn: 'string' })),
    sValidator(
      'query',
      type({
        'includeSubs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    sValidator('param', type({ customerId: 'string', fqdn: 'string' })),
    sValidator('json', DomainForwardingCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    sValidator('param', type({ customerId: 'string', fqdn: 'string' })),
    sValidator('json', DomainForwardingCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    sValidator('param', type({ customerId: 'string', fqdn: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/notifications',
    sValidator('param', type({ customerId: 'string' })),
    sValidator('header', type({ 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/notifications/optIn',
    sValidator('param', type({ customerId: 'string' })),
    sValidator('header', type({ 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customerId/domains/notifications/optIn',
    sValidator('param', type({ customerId: 'string' })),
    sValidator(
      'query',
      type({
        types: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/notifications/schemas/:type',
    sValidator(
      'param',
      type({
        customerId: 'string',
        type: "'AUTO_RENEWAL' | 'BACKORDER' | 'BACKORDER_PURCHASE' | 'EXPIRY' | 'PREMIUM' | 'PRIVACY_PURCHASE' | 'REDEEM' | 'REGISTER' | 'RENEW' | 'TRADE' | 'TRANSFER'",
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/domains/notifications/:notificationId/acknowledge',
    sValidator('param', type({ customerId: 'string', notificationId: 'string' })),
    sValidator('header', type({ 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/:domain',
    sValidator('param', type({ customerId: 'string', domain: 'string' })),
    sValidator(
      'query',
      type({
        'includes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'actions' | 'contacts' | 'dnssecRecords' | 'registryStatusCodes'").array(),
        ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/:domain/actions',
    sValidator('param', type({ customerId: 'string', domain: 'string' })),
    sValidator('header', type({ 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/:domain/actions/:type',
    sValidator(
      'param',
      type({
        customerId: 'string',
        domain: 'string',
        type: type.enumerated(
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
        ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId/domains/:domain/actions/:type',
    sValidator(
      'param',
      type({
        customerId: 'string',
        domain: 'string',
        type: type.enumerated(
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
        ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/domains/:domain/redeem',
    sValidator('param', type({ customerId: 'string', domain: 'string' })),
    sValidator('header', type({ 'x-request-id?': 'string' })),
    sValidator('json', DomainRedeemV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/domains/:domain/transferOut',
    sValidator('param', type({ customerId: 'string', domain: 'string' })),
    sValidator('query', type({ registrar: 'string' })),
    sValidator('header', type({ 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domains/maintenances',
    sValidator(
      'query',
      type({
        'status?': "'ACTIVE' | 'CANCELLED'",
        'modifiedAtAfter?': 'string',
        'startsAtAfter?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domains/maintenances/:maintenanceId',
    sValidator('param', type({ maintenanceId: 'string' })),
    sValidator('header', type({ 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
