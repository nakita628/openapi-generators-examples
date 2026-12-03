import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { DomainForwardingCreateSchema, DomainRedeemV2Schema } from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String, fqdn: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeSubs: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String, fqdn: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DomainForwardingCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String, fqdn: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DomainForwardingCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String, fqdn: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/notifications',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/notifications/optIn',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customerId/domains/notifications/optIn',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          types: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/notifications/schemas/:type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String,
          type: Schema.Literals([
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
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/domains/notifications/:notificationId/acknowledge',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ customerId: Schema.String, notificationId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/:domain',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ customerId: Schema.String, domain: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['actions', 'contacts', 'dnssecRecords', 'registryStatusCodes']),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/:domain/actions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ customerId: Schema.String, domain: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/domains/:domain/actions/:type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String,
          domain: Schema.String,
          type: Schema.Literals([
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
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId/domains/:domain/actions/:type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String,
          domain: Schema.String,
          type: Schema.Literals([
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
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/domains/:domain/redeem',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ customerId: Schema.String, domain: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DomainRedeemV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/domains/:domain/transferOut',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ customerId: Schema.String, domain: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ registrar: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domains/maintenances',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.Literals(['ACTIVE', 'CANCELLED'])),
          modifiedAtAfter: Schema.optionalKey(Schema.String),
          startsAtAfter: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domains/maintenances/:maintenanceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ maintenanceId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
