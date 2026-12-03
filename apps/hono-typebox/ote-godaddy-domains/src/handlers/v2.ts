import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { DomainForwardingCreateSchema, DomainRedeemV2Schema } from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    tbValidator('param', Type.Object({ customerId: Type.String(), fqdn: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    tbValidator('param', Type.Object({ customerId: Type.String(), fqdn: Type.String() })),
    tbValidator('json', DomainForwardingCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    tbValidator('param', Type.Object({ customerId: Type.String(), fqdn: Type.String() })),
    tbValidator('json', DomainForwardingCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    tbValidator('param', Type.Object({ customerId: Type.String(), fqdn: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/notifications',
    tbValidator('param', Type.Object({ customerId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/notifications/optIn',
    tbValidator('param', Type.Object({ customerId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customerId/domains/notifications/optIn',
    tbValidator('param', Type.Object({ customerId: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator('header', Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/notifications/schemas/:type',
    tbValidator(
      'param',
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
    tbValidator('header', Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/domains/notifications/:notificationId/acknowledge',
    tbValidator('param', Type.Object({ customerId: Type.String(), notificationId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/:domain',
    tbValidator('param', Type.Object({ customerId: Type.String(), domain: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator('header', Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/:domain/actions',
    tbValidator('param', Type.Object({ customerId: Type.String(), domain: Type.String() })),
    tbValidator('header', Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/:domain/actions/:type',
    tbValidator(
      'param',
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
    tbValidator('header', Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId/domains/:domain/actions/:type',
    tbValidator(
      'param',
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
    tbValidator('header', Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/domains/:domain/redeem',
    tbValidator('param', Type.Object({ customerId: Type.String(), domain: Type.String() })),
    tbValidator('header', Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    tbValidator('json', DomainRedeemV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/domains/:domain/transferOut',
    tbValidator('param', Type.Object({ customerId: Type.String(), domain: Type.String() })),
    tbValidator('query', Type.Object({ registrar: Type.String() })),
    tbValidator('header', Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domains/maintenances',
    tbValidator(
      'query',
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
    tbValidator('header', Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domains/maintenances/:maintenanceId',
    tbValidator('param', Type.Object({ maintenanceId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
