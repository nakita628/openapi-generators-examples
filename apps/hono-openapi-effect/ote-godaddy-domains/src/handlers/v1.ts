import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ArrayOfDNSRecordSchema,
  DNSRecordSchema,
  DNSRecordCreateTypeSchema,
  DNSRecordCreateTypeNameSchema,
  DomainAvailableBulkSchema,
  DomainAvailableBulkMixedSchema,
  DomainAvailableResponseSchema,
  DomainContactsSchema,
  DomainDetailSchema,
  DomainPurchaseSchema,
  DomainPurchaseResponseSchema,
  DomainRenewSchema,
  DomainSuggestionSchema,
  DomainSummarySchema,
  DomainTransferInSchema,
  DomainUpdateSchema,
  DomainsContactsBulkSchema,
  ErrorSchema,
  ErrorDomainContactsValidateSchema,
  ErrorLimitSchema,
  JsonSchemaSchema,
  LegalAgreementSchema,
  PrivacyPurchaseSchema,
  TldSummarySchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/domains',
    describeRoute({
      operationId: 'list',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DomainSummarySchema))),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DomainSummarySchema))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DomainSummarySchema))),
            },
            'text/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DomainSummarySchema))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DomainSummarySchema))),
            },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Limit must have a value no greater than 1000',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve a list of Domains for the specified Shopper',
      tags: ['v1'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          statuses: Schema.optionalKey(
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
                  Schema.Literals([
                    'ACTIVE',
                    'AWAITING_CLAIM_ACK',
                    'AWAITING_DOCUMENT_AFTER_TRANSFER',
                    'AWAITING_DOCUMENT_AFTER_UPDATE_ACCOUNT',
                    'AWAITING_DOCUMENT_UPLOAD',
                    'AWAITING_FAILED_TRANSFER_WHOIS_PRIVACY',
                    'AWAITING_PAYMENT',
                    'AWAITING_RENEWAL_TRANSFER_IN_COMPLETE',
                    'AWAITING_TRANSFER_IN_ACK',
                    'AWAITING_TRANSFER_IN_AUTH',
                    'AWAITING_TRANSFER_IN_AUTO',
                    'AWAITING_TRANSFER_IN_WHOIS',
                    'AWAITING_TRANSFER_IN_WHOIS_FIX',
                    'AWAITING_VERIFICATION_ICANN',
                    'AWAITING_VERIFICATION_ICANN_MANUAL',
                    'CANCELLED',
                    'CANCELLED_HELD',
                    'CANCELLED_REDEEMABLE',
                    'CANCELLED_TRANSFER',
                    'CONFISCATED',
                    'DISABLED_SPECIAL',
                    'EXCLUDED_INVALID_CLAIM_FIREHOSE',
                    'EXPIRED_REASSIGNED',
                    'FAILED_BACKORDER_CAPTURE',
                    'FAILED_DROP_IMMEDIATE_THEN_ADD',
                    'FAILED_PRE_REGISTRATION',
                    'FAILED_REDEMPTION',
                    'FAILED_REDEMPTION_REPORT',
                    'FAILED_REGISTRATION',
                    'FAILED_REGISTRATION_FIREHOSE',
                    'FAILED_RESTORATION_REDEMPTION_MOCK',
                    'FAILED_SETUP',
                    'FAILED_TRANSFER_IN',
                    'FAILED_TRANSFER_IN_BAD_STATUS',
                    'FAILED_TRANSFER_IN_REGISTRY',
                    'HELD_COURT_ORDERED',
                    'HELD_DISPUTED',
                    'HELD_EXPIRATION_PROTECTION',
                    'HELD_EXPIRED_REDEMPTION_MOCK',
                    'HELD_REGISTRAR_ADD',
                    'HELD_REGISTRAR_REMOVE',
                    'HELD_SHOPPER',
                    'HELD_TEMPORARY',
                    'LOCKED_ABUSE',
                    'LOCKED_COPYRIGHT',
                    'LOCKED_REGISTRY',
                    'LOCKED_SUPER',
                    'PARKED_AND_HELD',
                    'PARKED_EXPIRED',
                    'PARKED_VERIFICATION_ICANN',
                    'PENDING_ABORT_CANCEL_SETUP',
                    'PENDING_AGREEMENT_PRE_REGISTRATION',
                    'PENDING_APPLY_RENEWAL_CREDITS',
                    'PENDING_BACKORDER_CAPTURE',
                    'PENDING_BLOCKED_REGISTRY',
                    'PENDING_CANCEL_REGISTRANT_PROFILE',
                    'PENDING_COMPLETE_REDEMPTION_WITHOUT_RECEIPT',
                    'PENDING_COMPLETE_REGISTRANT_PROFILE',
                    'PENDING_COO',
                    'PENDING_COO_COMPLETE',
                    'PENDING_DNS',
                    'PENDING_DNS_ACTIVE',
                    'PENDING_DNS_INACTIVE',
                    'PENDING_DOCUMENT_VALIDATION',
                    'PENDING_DOCUMENT_VERIFICATION',
                    'PENDING_DROP_IMMEDIATE',
                    'PENDING_DROP_IMMEDIATE_THEN_ADD',
                    'PENDING_EPP_CREATE',
                    'PENDING_EPP_DELETE',
                    'PENDING_EPP_UPDATE',
                    'PENDING_ESCALATION_REGISTRY',
                    'PENDING_EXPIRATION',
                    'PENDING_EXPIRATION_RESPONSE',
                    'PENDING_EXPIRATION_SYNC',
                    'PENDING_EXPIRED_REASSIGNMENT',
                    'PENDING_EXPIRE_AUTO_ADD',
                    'PENDING_EXTEND_REGISTRANT_PROFILE',
                    'PENDING_FAILED_COO',
                    'PENDING_FAILED_EPP_CREATE',
                    'PENDING_FAILED_HELD',
                    'PENDING_FAILED_PURCHASE_PREMIUM',
                    'PENDING_FAILED_RECONCILE_FIREHOSE',
                    'PENDING_FAILED_REDEMPTION_WITHOUT_RECEIPT',
                    'PENDING_FAILED_RELEASE_PREMIUM',
                    'PENDING_FAILED_RENEW_EXPIRATION_PROTECTION',
                    'PENDING_FAILED_RESERVE_PREMIUM',
                    'PENDING_FAILED_SUBMIT_FIREHOSE',
                    'PENDING_FAILED_TRANSFER_ACK_PREMIUM',
                    'PENDING_FAILED_TRANSFER_IN_ACK_PREMIUM',
                    'PENDING_FAILED_TRANSFER_IN_PREMIUM',
                    'PENDING_FAILED_TRANSFER_PREMIUM',
                    'PENDING_FAILED_TRANSFER_SUBMIT_PREMIUM',
                    'PENDING_FAILED_UNLOCK_PREMIUM',
                    'PENDING_FAILED_UPDATE_API',
                    'PENDING_FRAUD_VERIFICATION',
                    'PENDING_FRAUD_VERIFIED',
                    'PENDING_GET_CONTACTS',
                    'PENDING_GET_HOSTS',
                    'PENDING_GET_NAME_SERVERS',
                    'PENDING_GET_STATUS',
                    'PENDING_HOLD_ESCROW',
                    'PENDING_HOLD_REDEMPTION',
                    'PENDING_LOCK_CLIENT_REMOVE',
                    'PENDING_LOCK_DATA_QUALITY',
                    'PENDING_LOCK_THEN_HOLD_REDEMPTION',
                    'PENDING_PARKING_DETERMINATION',
                    'PENDING_PARK_INVALID_WHOIS',
                    'PENDING_PARK_INVALID_WHOIS_REMOVAL',
                    'PENDING_PURCHASE_PREMIUM',
                    'PENDING_RECONCILE',
                    'PENDING_RECONCILE_FIREHOSE',
                    'PENDING_REDEMPTION',
                    'PENDING_REDEMPTION_REPORT',
                    'PENDING_REDEMPTION_REPORT_COMPLETE',
                    'PENDING_REDEMPTION_REPORT_SUBMITTED',
                    'PENDING_REDEMPTION_WITHOUT_RECEIPT',
                    'PENDING_REDEMPTION_WITHOUT_RECEIPT_MOCK',
                    'PENDING_RELEASE_PREMIUM',
                    'PENDING_REMOVAL',
                    'PENDING_REMOVAL_HELD',
                    'PENDING_REMOVAL_PARKED',
                    'PENDING_REMOVAL_UNPARK',
                    'PENDING_RENEWAL',
                    'PENDING_RENEW_EXPIRATION_PROTECTION',
                    'PENDING_RENEW_INFINITE',
                    'PENDING_RENEW_LOCKED',
                    'PENDING_RENEW_WITHOUT_RECEIPT',
                    'PENDING_REPORT_REDEMPTION_WITHOUT_RECEIPT',
                    'PENDING_RESERVE_PREMIUM',
                    'PENDING_RESET_VERIFICATION_ICANN',
                    'PENDING_RESPONSE_FIREHOSE',
                    'PENDING_RESTORATION',
                    'PENDING_RESTORATION_INACTIVE',
                    'PENDING_RESTORATION_REDEMPTION_MOCK',
                    'PENDING_RETRY_EPP_CREATE',
                    'PENDING_RETRY_HELD',
                    'PENDING_SEND_AUTH_CODE',
                    'PENDING_SETUP',
                    'PENDING_SETUP_ABANDON',
                    'PENDING_SETUP_AGREEMENT_LANDRUSH',
                    'PENDING_SETUP_AGREEMENT_SUNRISE2_A',
                    'PENDING_SETUP_AGREEMENT_SUNRISE2_B',
                    'PENDING_SETUP_AGREEMENT_SUNRISE2_C',
                    'PENDING_SETUP_AUTH',
                    'PENDING_SETUP_DNS',
                    'PENDING_SETUP_FAILED',
                    'PENDING_SETUP_REVIEW',
                    'PENDING_SETUP_SUNRISE',
                    'PENDING_SETUP_SUNRISE_PRE',
                    'PENDING_SETUP_SUNRISE_RESPONSE',
                    'PENDING_SUBMIT_FAILURE',
                    'PENDING_SUBMIT_FIREHOSE',
                    'PENDING_SUBMIT_HOLD_FIREHOSE',
                    'PENDING_SUBMIT_HOLD_LANDRUSH',
                    'PENDING_SUBMIT_HOLD_SUNRISE',
                    'PENDING_SUBMIT_LANDRUSH',
                    'PENDING_SUBMIT_RESPONSE_FIREHOSE',
                    'PENDING_SUBMIT_RESPONSE_LANDRUSH',
                    'PENDING_SUBMIT_RESPONSE_SUNRISE',
                    'PENDING_SUBMIT_SUCCESS_FIREHOSE',
                    'PENDING_SUBMIT_SUCCESS_LANDRUSH',
                    'PENDING_SUBMIT_SUCCESS_SUNRISE',
                    'PENDING_SUBMIT_SUNRISE',
                    'PENDING_SUBMIT_WAITING_LANDRUSH',
                    'PENDING_SUCCESS_PRE_REGISTRATION',
                    'PENDING_SUSPENDED_DATA_QUALITY',
                    'PENDING_TRANSFER_ACK_PREMIUM',
                    'PENDING_TRANSFER_IN',
                    'PENDING_TRANSFER_IN_ACK',
                    'PENDING_TRANSFER_IN_ACK_PREMIUM',
                    'PENDING_TRANSFER_IN_BAD_REGISTRANT',
                    'PENDING_TRANSFER_IN_CANCEL',
                    'PENDING_TRANSFER_IN_CANCEL_REGISTRY',
                    'PENDING_TRANSFER_IN_COMPLETE_ACK',
                    'PENDING_TRANSFER_IN_DELETE',
                    'PENDING_TRANSFER_IN_LOCK',
                    'PENDING_TRANSFER_IN_NACK',
                    'PENDING_TRANSFER_IN_NOTIFICATION',
                    'PENDING_TRANSFER_IN_PREMIUM',
                    'PENDING_TRANSFER_IN_RELEASE',
                    'PENDING_TRANSFER_IN_RESPONSE',
                    'PENDING_TRANSFER_IN_UNDERAGE',
                    'PENDING_TRANSFER_OUT',
                    'PENDING_TRANSFER_OUT_ACK',
                    'PENDING_TRANSFER_OUT_NACK',
                    'PENDING_TRANSFER_OUT_PREMIUM',
                    'PENDING_TRANSFER_OUT_UNDERAGE',
                    'PENDING_TRANSFER_OUT_VALIDATION',
                    'PENDING_TRANSFER_PREMIUM',
                    'PENDING_TRANSFER_PREMUIM',
                    'PENDING_TRANSFER_SUBMIT_PREMIUM',
                    'PENDING_UNLOCK_DATA_QUALITY',
                    'PENDING_UNLOCK_PREMIUM',
                    'PENDING_UPDATE',
                    'PENDING_UPDATED_REGISTRANT_DATA_QUALITY',
                    'PENDING_UPDATE_ACCOUNT',
                    'PENDING_UPDATE_API',
                    'PENDING_UPDATE_API_RESPONSE',
                    'PENDING_UPDATE_AUTH',
                    'PENDING_UPDATE_CONTACTS',
                    'PENDING_UPDATE_CONTACTS_PRIVACY',
                    'PENDING_UPDATE_DNS',
                    'PENDING_UPDATE_DNS_SECURITY',
                    'PENDING_UPDATE_ELIGIBILITY',
                    'PENDING_UPDATE_EPP_CONTACTS',
                    'PENDING_UPDATE_MEMBERSHIP',
                    'PENDING_UPDATE_OWNERSHIP',
                    'PENDING_UPDATE_OWNERSHIP_AUTH_AUCTION',
                    'PENDING_UPDATE_OWNERSHIP_HELD',
                    'PENDING_UPDATE_REGISTRANT',
                    'PENDING_UPDATE_REPO',
                    'PENDING_VALIDATION_DATA_QUALITY',
                    'PENDING_VERIFICATION_FRAUD',
                    'PENDING_VERIFICATION_STATUS',
                    'PENDING_VERIFY_REGISTRANT_DATA_QUALITY',
                    'RESERVED',
                    'RESERVED_PREMIUM',
                    'REVERTED',
                    'SUSPENDED_VERIFICATION_ICANN',
                    'TRANSFERRED_OUT',
                    'UNLOCKED_ABUSE',
                    'UNLOCKED_SUPER',
                    'UNPARKED_AND_UNHELD',
                    'UPDATED_OWNERSHIP',
                    'UPDATED_OWNERSHIP_HELD',
                  ]),
                ),
              ),
            ),
          ),
          statusGroups: Schema.optionalKey(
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
                  Schema.Literals([
                    'INACTIVE',
                    'PRE_REGISTRATION',
                    'REDEMPTION',
                    'RENEWABLE',
                    'VERIFICATION_ICANN',
                    'VISIBLE',
                  ]),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          marker: Schema.optionalKey(Schema.String),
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
                Schema.Array(Schema.Literals(['authCode', 'contacts', 'nameServers'])),
              ),
            ),
          ),
          modifiedDate: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/domains/agreements',
    describeRoute({
      operationId: 'getAgreement',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LegalAgreementSchema))),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LegalAgreementSchema))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LegalAgreementSchema))),
            },
            'text/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LegalAgreementSchema))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LegalAgreementSchema))),
            },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve the legal agreement(s) required to purchase the specified TLD and add-ons',
      tags: ['v1'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tlds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          privacy: Schema.String.check(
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
          forTransfer: Schema.optionalKey(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-market-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/domains/available',
    describeRoute({
      operationId: 'available',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(DomainAvailableResponseSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DomainAvailableResponseSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DomainAvailableResponseSchema)),
            },
            'text/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(DomainAvailableResponseSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DomainAvailableResponseSchema)),
            },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Cannot convert domain label error<br>Domain is missing IDN script<br>Domain segment ends with dash<br>Domain starts with dashbr>Domain uses unsupported IDN script<br>FQDN fails generic validity regex<br>Invalid character(s) error<br>Invalid tld error<br>Non-IDN domain name must not have dashes at the third and fourth position<br>Reserved name error<br>domain must be specified',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Determine whether or not the specified domain is available for purchase',
      tags: ['v1'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String,
          checkType: Schema.Literals(['FAST', 'FULL', 'fast', 'full']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('FAST')),
          ),
          forTransfer: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domains/available',
    describeRoute({
      operationId: 'availableBulk',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(DomainAvailableBulkSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DomainAvailableBulkSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DomainAvailableBulkSchema)),
            },
            'text/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(DomainAvailableBulkSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(DomainAvailableBulkSchema)) },
          },
          description: 'Request was successful',
        },
        '203': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(DomainAvailableBulkMixedSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DomainAvailableBulkMixedSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DomainAvailableBulkMixedSchema)),
            },
            'text/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(DomainAvailableBulkMixedSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DomainAvailableBulkMixedSchema)),
            },
          },
          description: 'Request was partially successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Cannot convert domain label error<br>Domain is missing IDN script<br>Domain segment ends with dash<br>Domain starts with dash<br>Domain uses unsupported IDN script<br>FQDN fails generic validity regex<br>Invalid character(s) error<br>Invalid tld error<br>Non-IDN domain name must not have dashes at the third and fourth position<br>Reserved name error<br>Reserved name error<br>domain must be specified',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Determine whether or not the specified domains are available for purchase',
      tags: ['v1'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          checkType: Schema.Literals(['FAST', 'FULL', 'fast', 'full']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('FAST')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domains/contacts/validate',
    describeRoute({
      description:
        'All contacts specified in request will be validated against all domains specifed in "domains". As an alternative, you can also pass in tlds, with the exception of `uk`, which requires full domain names',
      operationId: 'ContactsValidate',
      responses: {
        '200': { description: 'No response was specified' },
        '204': { description: 'Request was successful' },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '422': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorDomainContactsValidateSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorDomainContactsValidateSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorDomainContactsValidateSchema)),
            },
            'text/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorDomainContactsValidateSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorDomainContactsValidateSchema)),
            },
          },
          description: "Request body doesn't fulfill schema, see details in `fields`",
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary:
        'Validate the request body using the Domain Contact Validation Schema for specified domains.',
      tags: ['v1'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en-US'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-private-label-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DomainsContactsBulkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domains/purchase',
    describeRoute({
      operationId: 'purchase',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'text/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'domain must be specified<br>Based on restrictions declared in JSON schema returned by `./schema/{tld}`<br>Cannot convert domain label error<br>Domain is missing IDN script<br>Domain segment ends with dash<br>Domain starts with dash<br>Domain uses unsupported IDN script<br>FQDN fails generic validity regex<br>Invalid character(s) error<br>Invalid tld error<br>Non-IDN domain name must not have dashes at the third and fourth position<br>Reserved name error<br>`body` must be specified',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Purchase and register the specified Domain',
      tags: ['v1'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DomainPurchaseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/domains/purchase/schema/:tld',
    describeRoute({
      operationId: 'schema',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(JsonSchemaSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JsonSchemaSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(JsonSchemaSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(JsonSchemaSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(JsonSchemaSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`tld` must be specified',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary:
        'Retrieve the schema to be submitted when registering a Domain for the specified TLD',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tld: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domains/purchase/validate',
    describeRoute({
      operationId: 'validate',
      responses: {
        '200': { description: 'Request was successful' },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Based on restrictions declared in JSON schema returned by `./schema/{tld}`',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Validate the request body using the Domain Purchase Schema for the specified TLD',
      tags: ['v1'],
    }),
    validator('json', Schema.toStandardSchemaV1(DomainPurchaseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/domains/suggest',
    describeRoute({
      operationId: 'suggest',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DomainSuggestionSchema))),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DomainSuggestionSchema))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DomainSuggestionSchema))),
            },
            'text/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DomainSuggestionSchema))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DomainSuggestionSchema))),
            },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`query` must be specified',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary:
        "Suggest alternate Domain names based on a seed Domain, a set of keywords, or the shopper's purchase history",
      tags: ['v1'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(
            Schema.Literals([
              'AC',
              'AD',
              'AE',
              'AF',
              'AG',
              'AI',
              'AL',
              'AM',
              'AO',
              'AQ',
              'AR',
              'AS',
              'AT',
              'AU',
              'AW',
              'AX',
              'AZ',
              'BA',
              'BB',
              'BD',
              'BE',
              'BF',
              'BG',
              'BH',
              'BI',
              'BJ',
              'BM',
              'BN',
              'BO',
              'BQ',
              'BR',
              'BS',
              'BT',
              'BV',
              'BW',
              'BY',
              'BZ',
              'CA',
              'CC',
              'CD',
              'CF',
              'CG',
              'CH',
              'CI',
              'CK',
              'CL',
              'CM',
              'CN',
              'CO',
              'CR',
              'CV',
              'CW',
              'CX',
              'CY',
              'CZ',
              'DE',
              'DJ',
              'DK',
              'DM',
              'DO',
              'DZ',
              'EC',
              'EE',
              'EG',
              'EH',
              'ER',
              'ES',
              'ET',
              'FI',
              'FJ',
              'FK',
              'FM',
              'FO',
              'FR',
              'GA',
              'GB',
              'GD',
              'GE',
              'GF',
              'GG',
              'GH',
              'GI',
              'GL',
              'GM',
              'GN',
              'GP',
              'GQ',
              'GR',
              'GS',
              'GT',
              'GU',
              'GW',
              'GY',
              'HK',
              'HM',
              'HN',
              'HR',
              'HT',
              'HU',
              'ID',
              'IE',
              'IL',
              'IM',
              'IN',
              'IO',
              'IQ',
              'IS',
              'IT',
              'JE',
              'JM',
              'JO',
              'JP',
              'KE',
              'KG',
              'KH',
              'KI',
              'KM',
              'KN',
              'KR',
              'KV',
              'KW',
              'KY',
              'KZ',
              'LA',
              'LB',
              'LC',
              'LI',
              'LK',
              'LR',
              'LS',
              'LT',
              'LU',
              'LV',
              'LY',
              'MA',
              'MC',
              'MD',
              'ME',
              'MG',
              'MH',
              'MK',
              'ML',
              'MM',
              'MN',
              'MO',
              'MP',
              'MQ',
              'MR',
              'MS',
              'MT',
              'MU',
              'MV',
              'MW',
              'MX',
              'MY',
              'MZ',
              'NA',
              'NC',
              'NE',
              'NF',
              'NG',
              'NI',
              'NL',
              'NO',
              'NP',
              'NR',
              'NU',
              'NZ',
              'OM',
              'PA',
              'PE',
              'PF',
              'PG',
              'PH',
              'PK',
              'PL',
              'PM',
              'PN',
              'PR',
              'PS',
              'PT',
              'PW',
              'PY',
              'QA',
              'RE',
              'RO',
              'RS',
              'RU',
              'RW',
              'SA',
              'SB',
              'SC',
              'SE',
              'SG',
              'SH',
              'SI',
              'SJ',
              'SK',
              'SL',
              'SM',
              'SN',
              'SO',
              'SR',
              'ST',
              'SV',
              'SX',
              'SZ',
              'TC',
              'TD',
              'TF',
              'TG',
              'TH',
              'TJ',
              'TK',
              'TL',
              'TM',
              'TN',
              'TO',
              'TP',
              'TR',
              'TT',
              'TV',
              'TW',
              'TZ',
              'UA',
              'UG',
              'UM',
              'US',
              'UY',
              'UZ',
              'VA',
              'VC',
              'VE',
              'VG',
              'VI',
              'VN',
              'VU',
              'WF',
              'WS',
              'YE',
              'YT',
              'ZA',
              'ZM',
              'ZW',
            ]),
          ),
          city: Schema.optionalKey(Schema.String),
          sources: Schema.optionalKey(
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
                  Schema.Literals([
                    'CC_TLD',
                    'EXTENSION',
                    'KEYWORD_SPIN',
                    'PREMIUM',
                    'cctld',
                    'extension',
                    'keywordspin',
                    'premium',
                  ]),
                ),
              ),
            ),
          ),
          tlds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          lengthMax: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          lengthMin: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          waitMs: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/domains/tlds',
    describeRoute({
      operationId: 'tlds',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TldSummarySchema))),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TldSummarySchema))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TldSummarySchema))),
            },
            'text/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TldSummarySchema))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TldSummarySchema))),
            },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieves a list of TLDs supported and enabled for sale',
      tags: ['v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/domains/:domain',
    describeRoute({
      operationId: 'get',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(DomainDetailSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DomainDetailSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(DomainDetailSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(DomainDetailSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(DomainDetailSchema)) },
          },
          description: 'Request was successful',
        },
        '203': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(DomainDetailSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DomainDetailSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(DomainDetailSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(DomainDetailSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(DomainDetailSchema)) },
          },
          description:
            'Request was partially successful, see verifications.status for further detail',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`domain` must be specified',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve details for the specified Domain',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/domains/:domain',
    describeRoute({
      operationId: 'cancel',
      responses: {
        '200': { description: 'Request was successful' },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The domain does not exist',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Unknown domain error<br>At least two apex (aka @) `nameServers` must be specified',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Cancel a purchased domain',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/domains/:domain',
    describeRoute({
      operationId: 'update',
      responses: {
        '200': { description: 'Request was successful' },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Specified Subaccount not owned by authenticated Shopper',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '409': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The given domain is not eligible to have its nameservers changed',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'At least two apex (aka @) `nameServers` must be specified<br>Failed to update nameservers',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Update details for the specified Domain',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DomainUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/domains/:domain/contacts',
    describeRoute({
      operationId: 'updateContacts',
      responses: {
        '200': { description: 'No response was specified' },
        '204': { description: 'Request was successful' },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Domain not found<br>Identity document not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`domain` is not a valid Domain name',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Update domain',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DomainContactsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/domains/:domain/privacy',
    describeRoute({
      operationId: 'cancelPrivacy',
      responses: {
        '200': { description: 'Request was successful' },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The domain does not exist',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Customer has purchased Domain Ownership Protection and the domain has expired<br>The domain status does not allow performing the operation<br>Unknown domain error',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Submit a privacy cancellation request for the given domain',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domains/:domain/privacy/purchase',
    describeRoute({
      operationId: 'purchasePrivacy',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'text/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '409': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The domain status does not allow performing the operation',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'End-user must read and consent to all of the following legal agreements<br>`domain` must match `sld.tld`',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Purchase privacy for a specified domain',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PrivacyPurchaseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/domains/:domain/records',
    describeRoute({
      operationId: 'recordReplace',
      responses: {
        '200': { description: 'Request was successful' },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            '`domain` is not a valid Domain name<br>`record` does not fulfill the schema',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Replace all DNS Records for the specified Domain',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(DNSRecordSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/domains/:domain/records',
    describeRoute({
      operationId: 'recordAdd',
      responses: {
        '200': { description: 'Request was successful' },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`domain` is not a valid Domain name',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Add the specified DNS Records to the specified Domain',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ArrayOfDNSRecordSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/domains/:domain/records/:type',
    describeRoute({
      operationId: 'recordReplaceType',
      responses: {
        '200': { description: 'Request was successful' },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`record` does not fulfill the schema',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Replace all DNS Records for the specified Domain with the specified Type',
      tags: ['v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String,
          type: Schema.Literals(['A', 'AAAA', 'CNAME', 'MX', 'NS', 'SOA', 'SRV', 'TXT']),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(DNSRecordCreateTypeSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/domains/:domain/records/:type/:name',
    describeRoute({
      operationId: 'recordGet',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DNSRecordSchema))),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DNSRecordSchema))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DNSRecordSchema))),
            },
            'text/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DNSRecordSchema))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DNSRecordSchema))),
            },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            '`record` does not fulfill the schema<br>`domain` is not a valid Domain name',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary:
        'Retrieve DNS Records for the specified Domain, optionally with the specified Type and/or Name',
      tags: ['v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String,
          type: Schema.Literals(['A', 'AAAA', 'CNAME', 'MX', 'NS', 'SOA', 'SRV', 'TXT']),
          name: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/domains/:domain/records/:type/:name',
    describeRoute({
      operationId: 'recordReplaceTypeName',
      responses: {
        '200': { description: 'Request was successful' },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`record` does not fulfill the schema',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Replace all DNS Records for the specified Domain with the specified Type and Name',
      tags: ['v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String,
          type: Schema.Literals(['A', 'AAAA', 'CNAME', 'MX', 'NS', 'SOA', 'SRV', 'TXT']),
          name: Schema.String,
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(DNSRecordCreateTypeNameSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/domains/:domain/records/:type/:name',
    describeRoute({
      operationId: 'recordDeleteTypeName',
      responses: {
        '204': { description: 'Request was successful' },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Domain not found',
        },
        '409': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The given domain is not eligible to have its records changed',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`domain` is not a valid Domain name',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Delete all DNS Records for the specified Domain with the specified Type and Name',
      tags: ['v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String,
          type: Schema.Literals(['A', 'AAAA', 'CNAME', 'MX', 'SRV', 'TXT']),
          name: Schema.String,
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domains/:domain/renew',
    describeRoute({
      operationId: 'renew',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'text/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '409': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The domain status does not allow performing the operation',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'End-user must read and consent to all of the following legal agreements<br>`domain` must match `sld.tld`',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Renew the specified Domain',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DomainRenewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domains/:domain/transfer',
    describeRoute({
      operationId: 'transferIn',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'text/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '409': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: "`domain` (domain) isn't available for transfer",
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Based on restrictions declared in JSON schema returned by `./schema/{tld}`<br>Cannot convert domain label error<br>Domain is missing IDN script<br>Domain segment ends with dash<br>Domain starts with dash<br>Domain uses unsupported IDN script<br>End-user must read and consent to all of the following legal agreements<br>FQDN fails generic validity regex<br>Invalid character(s) error<br>Invalid period range<br>Invalid tld error<br>Non-IDN domain name must not have dashes at the third and fourth position<br>Reserved name error<br>`authCode` cannot be empty<br>`domain` must match `sld.tld`<br>domain must be specified',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Purchase and start or restart transfer process',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DomainTransferInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domains/:domain/verifyRegistrantEmail',
    describeRoute({
      operationId: 'verifyEmail',
      responses: {
        '200': { description: 'Request was successful' },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`domain` is not a valid Domain name',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Re-send Contact E-mail Verification for specified Domain',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
