import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DomainForwardingCreateSchema, DomainRedeemV2Schema } from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    sValidator('param', z.object({ customerId: z.string(), fqdn: z.string() })),
    sValidator('query', z.object({ includeSubs: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    sValidator('param', z.object({ customerId: z.string(), fqdn: z.string() })),
    sValidator('json', DomainForwardingCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    sValidator('param', z.object({ customerId: z.string(), fqdn: z.string() })),
    sValidator('json', DomainForwardingCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    sValidator('param', z.object({ customerId: z.string(), fqdn: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/notifications',
    sValidator('param', z.object({ customerId: z.string() })),
    sValidator('header', z.object({ 'x-request-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/notifications/optIn',
    sValidator('param', z.object({ customerId: z.string() })),
    sValidator('header', z.object({ 'x-request-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customerId/domains/notifications/optIn',
    sValidator('param', z.object({ customerId: z.string() })),
    sValidator(
      'query',
      z.object({
        types: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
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
    sValidator('header', z.object({ 'x-request-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/notifications/schemas/:type',
    sValidator(
      'param',
      z.object({
        customerId: z.string(),
        type: z.enum([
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
    sValidator('header', z.object({ 'x-request-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/domains/notifications/:notificationId/acknowledge',
    sValidator('param', z.object({ customerId: z.string(), notificationId: z.string() })),
    sValidator('header', z.object({ 'x-request-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/:domain',
    sValidator('param', z.object({ customerId: z.string(), domain: z.string() })),
    sValidator(
      'query',
      z.object({
        includes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['actions', 'contacts', 'dnssecRecords', 'registryStatusCodes'])),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/:domain/actions',
    sValidator('param', z.object({ customerId: z.string(), domain: z.string() })),
    sValidator('header', z.object({ 'x-request-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/:domain/actions/:type',
    sValidator(
      'param',
      z.object({
        customerId: z.string(),
        domain: z.string(),
        type: z.enum([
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
    sValidator('header', z.object({ 'x-request-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId/domains/:domain/actions/:type',
    sValidator(
      'param',
      z.object({
        customerId: z.string(),
        domain: z.string(),
        type: z.enum([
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
    sValidator('header', z.object({ 'x-request-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/domains/:domain/redeem',
    sValidator('param', z.object({ customerId: z.string(), domain: z.string() })),
    sValidator('header', z.object({ 'x-request-id': z.string().exactOptional() })),
    sValidator('json', DomainRedeemV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/domains/:domain/transferOut',
    sValidator('param', z.object({ customerId: z.string(), domain: z.string() })),
    sValidator('query', z.object({ registrar: z.string() })),
    sValidator('header', z.object({ 'x-request-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domains/maintenances',
    sValidator(
      'query',
      z.object({
        status: z.enum(['ACTIVE', 'CANCELLED']).exactOptional(),
        modifiedAtAfter: z.string().exactOptional(),
        startsAtAfter: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domains/maintenances/:maintenanceId',
    sValidator('param', z.object({ maintenanceId: z.string() })),
    sValidator('header', z.object({ 'x-request-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
