import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const v1Handler = new Hono()
  .get(
    '/v1/domains',
    describeRoute({
      operationId: 'list',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(toStandardSchemaV1(Type.Array(DomainSummarySchema))),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DomainSummarySchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(DomainSummarySchema))),
            },
            'text/javascript': {
              schema: resolver(toStandardSchemaV1(Type.Array(DomainSummarySchema))),
            },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(DomainSummarySchema))) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Limit must have a value no greater than 1000',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve a list of Domains for the specified Shopper',
      tags: ['v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          statuses: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('ACTIVE'),
                Type.Literal('AWAITING_CLAIM_ACK'),
                Type.Literal('AWAITING_DOCUMENT_AFTER_TRANSFER'),
                Type.Literal('AWAITING_DOCUMENT_AFTER_UPDATE_ACCOUNT'),
                Type.Literal('AWAITING_DOCUMENT_UPLOAD'),
                Type.Literal('AWAITING_FAILED_TRANSFER_WHOIS_PRIVACY'),
                Type.Literal('AWAITING_PAYMENT'),
                Type.Literal('AWAITING_RENEWAL_TRANSFER_IN_COMPLETE'),
                Type.Literal('AWAITING_TRANSFER_IN_ACK'),
                Type.Literal('AWAITING_TRANSFER_IN_AUTH'),
                Type.Literal('AWAITING_TRANSFER_IN_AUTO'),
                Type.Literal('AWAITING_TRANSFER_IN_WHOIS'),
                Type.Literal('AWAITING_TRANSFER_IN_WHOIS_FIX'),
                Type.Literal('AWAITING_VERIFICATION_ICANN'),
                Type.Literal('AWAITING_VERIFICATION_ICANN_MANUAL'),
                Type.Literal('CANCELLED'),
                Type.Literal('CANCELLED_HELD'),
                Type.Literal('CANCELLED_REDEEMABLE'),
                Type.Literal('CANCELLED_TRANSFER'),
                Type.Literal('CONFISCATED'),
                Type.Literal('DISABLED_SPECIAL'),
                Type.Literal('EXCLUDED_INVALID_CLAIM_FIREHOSE'),
                Type.Literal('EXPIRED_REASSIGNED'),
                Type.Literal('FAILED_BACKORDER_CAPTURE'),
                Type.Literal('FAILED_DROP_IMMEDIATE_THEN_ADD'),
                Type.Literal('FAILED_PRE_REGISTRATION'),
                Type.Literal('FAILED_REDEMPTION'),
                Type.Literal('FAILED_REDEMPTION_REPORT'),
                Type.Literal('FAILED_REGISTRATION'),
                Type.Literal('FAILED_REGISTRATION_FIREHOSE'),
                Type.Literal('FAILED_RESTORATION_REDEMPTION_MOCK'),
                Type.Literal('FAILED_SETUP'),
                Type.Literal('FAILED_TRANSFER_IN'),
                Type.Literal('FAILED_TRANSFER_IN_BAD_STATUS'),
                Type.Literal('FAILED_TRANSFER_IN_REGISTRY'),
                Type.Literal('HELD_COURT_ORDERED'),
                Type.Literal('HELD_DISPUTED'),
                Type.Literal('HELD_EXPIRATION_PROTECTION'),
                Type.Literal('HELD_EXPIRED_REDEMPTION_MOCK'),
                Type.Literal('HELD_REGISTRAR_ADD'),
                Type.Literal('HELD_REGISTRAR_REMOVE'),
                Type.Literal('HELD_SHOPPER'),
                Type.Literal('HELD_TEMPORARY'),
                Type.Literal('LOCKED_ABUSE'),
                Type.Literal('LOCKED_COPYRIGHT'),
                Type.Literal('LOCKED_REGISTRY'),
                Type.Literal('LOCKED_SUPER'),
                Type.Literal('PARKED_AND_HELD'),
                Type.Literal('PARKED_EXPIRED'),
                Type.Literal('PARKED_VERIFICATION_ICANN'),
                Type.Literal('PENDING_ABORT_CANCEL_SETUP'),
                Type.Literal('PENDING_AGREEMENT_PRE_REGISTRATION'),
                Type.Literal('PENDING_APPLY_RENEWAL_CREDITS'),
                Type.Literal('PENDING_BACKORDER_CAPTURE'),
                Type.Literal('PENDING_BLOCKED_REGISTRY'),
                Type.Literal('PENDING_CANCEL_REGISTRANT_PROFILE'),
                Type.Literal('PENDING_COMPLETE_REDEMPTION_WITHOUT_RECEIPT'),
                Type.Literal('PENDING_COMPLETE_REGISTRANT_PROFILE'),
                Type.Literal('PENDING_COO'),
                Type.Literal('PENDING_COO_COMPLETE'),
                Type.Literal('PENDING_DNS'),
                Type.Literal('PENDING_DNS_ACTIVE'),
                Type.Literal('PENDING_DNS_INACTIVE'),
                Type.Literal('PENDING_DOCUMENT_VALIDATION'),
                Type.Literal('PENDING_DOCUMENT_VERIFICATION'),
                Type.Literal('PENDING_DROP_IMMEDIATE'),
                Type.Literal('PENDING_DROP_IMMEDIATE_THEN_ADD'),
                Type.Literal('PENDING_EPP_CREATE'),
                Type.Literal('PENDING_EPP_DELETE'),
                Type.Literal('PENDING_EPP_UPDATE'),
                Type.Literal('PENDING_ESCALATION_REGISTRY'),
                Type.Literal('PENDING_EXPIRATION'),
                Type.Literal('PENDING_EXPIRATION_RESPONSE'),
                Type.Literal('PENDING_EXPIRATION_SYNC'),
                Type.Literal('PENDING_EXPIRED_REASSIGNMENT'),
                Type.Literal('PENDING_EXPIRE_AUTO_ADD'),
                Type.Literal('PENDING_EXTEND_REGISTRANT_PROFILE'),
                Type.Literal('PENDING_FAILED_COO'),
                Type.Literal('PENDING_FAILED_EPP_CREATE'),
                Type.Literal('PENDING_FAILED_HELD'),
                Type.Literal('PENDING_FAILED_PURCHASE_PREMIUM'),
                Type.Literal('PENDING_FAILED_RECONCILE_FIREHOSE'),
                Type.Literal('PENDING_FAILED_REDEMPTION_WITHOUT_RECEIPT'),
                Type.Literal('PENDING_FAILED_RELEASE_PREMIUM'),
                Type.Literal('PENDING_FAILED_RENEW_EXPIRATION_PROTECTION'),
                Type.Literal('PENDING_FAILED_RESERVE_PREMIUM'),
                Type.Literal('PENDING_FAILED_SUBMIT_FIREHOSE'),
                Type.Literal('PENDING_FAILED_TRANSFER_ACK_PREMIUM'),
                Type.Literal('PENDING_FAILED_TRANSFER_IN_ACK_PREMIUM'),
                Type.Literal('PENDING_FAILED_TRANSFER_IN_PREMIUM'),
                Type.Literal('PENDING_FAILED_TRANSFER_PREMIUM'),
                Type.Literal('PENDING_FAILED_TRANSFER_SUBMIT_PREMIUM'),
                Type.Literal('PENDING_FAILED_UNLOCK_PREMIUM'),
                Type.Literal('PENDING_FAILED_UPDATE_API'),
                Type.Literal('PENDING_FRAUD_VERIFICATION'),
                Type.Literal('PENDING_FRAUD_VERIFIED'),
                Type.Literal('PENDING_GET_CONTACTS'),
                Type.Literal('PENDING_GET_HOSTS'),
                Type.Literal('PENDING_GET_NAME_SERVERS'),
                Type.Literal('PENDING_GET_STATUS'),
                Type.Literal('PENDING_HOLD_ESCROW'),
                Type.Literal('PENDING_HOLD_REDEMPTION'),
                Type.Literal('PENDING_LOCK_CLIENT_REMOVE'),
                Type.Literal('PENDING_LOCK_DATA_QUALITY'),
                Type.Literal('PENDING_LOCK_THEN_HOLD_REDEMPTION'),
                Type.Literal('PENDING_PARKING_DETERMINATION'),
                Type.Literal('PENDING_PARK_INVALID_WHOIS'),
                Type.Literal('PENDING_PARK_INVALID_WHOIS_REMOVAL'),
                Type.Literal('PENDING_PURCHASE_PREMIUM'),
                Type.Literal('PENDING_RECONCILE'),
                Type.Literal('PENDING_RECONCILE_FIREHOSE'),
                Type.Literal('PENDING_REDEMPTION'),
                Type.Literal('PENDING_REDEMPTION_REPORT'),
                Type.Literal('PENDING_REDEMPTION_REPORT_COMPLETE'),
                Type.Literal('PENDING_REDEMPTION_REPORT_SUBMITTED'),
                Type.Literal('PENDING_REDEMPTION_WITHOUT_RECEIPT'),
                Type.Literal('PENDING_REDEMPTION_WITHOUT_RECEIPT_MOCK'),
                Type.Literal('PENDING_RELEASE_PREMIUM'),
                Type.Literal('PENDING_REMOVAL'),
                Type.Literal('PENDING_REMOVAL_HELD'),
                Type.Literal('PENDING_REMOVAL_PARKED'),
                Type.Literal('PENDING_REMOVAL_UNPARK'),
                Type.Literal('PENDING_RENEWAL'),
                Type.Literal('PENDING_RENEW_EXPIRATION_PROTECTION'),
                Type.Literal('PENDING_RENEW_INFINITE'),
                Type.Literal('PENDING_RENEW_LOCKED'),
                Type.Literal('PENDING_RENEW_WITHOUT_RECEIPT'),
                Type.Literal('PENDING_REPORT_REDEMPTION_WITHOUT_RECEIPT'),
                Type.Literal('PENDING_RESERVE_PREMIUM'),
                Type.Literal('PENDING_RESET_VERIFICATION_ICANN'),
                Type.Literal('PENDING_RESPONSE_FIREHOSE'),
                Type.Literal('PENDING_RESTORATION'),
                Type.Literal('PENDING_RESTORATION_INACTIVE'),
                Type.Literal('PENDING_RESTORATION_REDEMPTION_MOCK'),
                Type.Literal('PENDING_RETRY_EPP_CREATE'),
                Type.Literal('PENDING_RETRY_HELD'),
                Type.Literal('PENDING_SEND_AUTH_CODE'),
                Type.Literal('PENDING_SETUP'),
                Type.Literal('PENDING_SETUP_ABANDON'),
                Type.Literal('PENDING_SETUP_AGREEMENT_LANDRUSH'),
                Type.Literal('PENDING_SETUP_AGREEMENT_SUNRISE2_A'),
                Type.Literal('PENDING_SETUP_AGREEMENT_SUNRISE2_B'),
                Type.Literal('PENDING_SETUP_AGREEMENT_SUNRISE2_C'),
                Type.Literal('PENDING_SETUP_AUTH'),
                Type.Literal('PENDING_SETUP_DNS'),
                Type.Literal('PENDING_SETUP_FAILED'),
                Type.Literal('PENDING_SETUP_REVIEW'),
                Type.Literal('PENDING_SETUP_SUNRISE'),
                Type.Literal('PENDING_SETUP_SUNRISE_PRE'),
                Type.Literal('PENDING_SETUP_SUNRISE_RESPONSE'),
                Type.Literal('PENDING_SUBMIT_FAILURE'),
                Type.Literal('PENDING_SUBMIT_FIREHOSE'),
                Type.Literal('PENDING_SUBMIT_HOLD_FIREHOSE'),
                Type.Literal('PENDING_SUBMIT_HOLD_LANDRUSH'),
                Type.Literal('PENDING_SUBMIT_HOLD_SUNRISE'),
                Type.Literal('PENDING_SUBMIT_LANDRUSH'),
                Type.Literal('PENDING_SUBMIT_RESPONSE_FIREHOSE'),
                Type.Literal('PENDING_SUBMIT_RESPONSE_LANDRUSH'),
                Type.Literal('PENDING_SUBMIT_RESPONSE_SUNRISE'),
                Type.Literal('PENDING_SUBMIT_SUCCESS_FIREHOSE'),
                Type.Literal('PENDING_SUBMIT_SUCCESS_LANDRUSH'),
                Type.Literal('PENDING_SUBMIT_SUCCESS_SUNRISE'),
                Type.Literal('PENDING_SUBMIT_SUNRISE'),
                Type.Literal('PENDING_SUBMIT_WAITING_LANDRUSH'),
                Type.Literal('PENDING_SUCCESS_PRE_REGISTRATION'),
                Type.Literal('PENDING_SUSPENDED_DATA_QUALITY'),
                Type.Literal('PENDING_TRANSFER_ACK_PREMIUM'),
                Type.Literal('PENDING_TRANSFER_IN'),
                Type.Literal('PENDING_TRANSFER_IN_ACK'),
                Type.Literal('PENDING_TRANSFER_IN_ACK_PREMIUM'),
                Type.Literal('PENDING_TRANSFER_IN_BAD_REGISTRANT'),
                Type.Literal('PENDING_TRANSFER_IN_CANCEL'),
                Type.Literal('PENDING_TRANSFER_IN_CANCEL_REGISTRY'),
                Type.Literal('PENDING_TRANSFER_IN_COMPLETE_ACK'),
                Type.Literal('PENDING_TRANSFER_IN_DELETE'),
                Type.Literal('PENDING_TRANSFER_IN_LOCK'),
                Type.Literal('PENDING_TRANSFER_IN_NACK'),
                Type.Literal('PENDING_TRANSFER_IN_NOTIFICATION'),
                Type.Literal('PENDING_TRANSFER_IN_PREMIUM'),
                Type.Literal('PENDING_TRANSFER_IN_RELEASE'),
                Type.Literal('PENDING_TRANSFER_IN_RESPONSE'),
                Type.Literal('PENDING_TRANSFER_IN_UNDERAGE'),
                Type.Literal('PENDING_TRANSFER_OUT'),
                Type.Literal('PENDING_TRANSFER_OUT_ACK'),
                Type.Literal('PENDING_TRANSFER_OUT_NACK'),
                Type.Literal('PENDING_TRANSFER_OUT_PREMIUM'),
                Type.Literal('PENDING_TRANSFER_OUT_UNDERAGE'),
                Type.Literal('PENDING_TRANSFER_OUT_VALIDATION'),
                Type.Literal('PENDING_TRANSFER_PREMIUM'),
                Type.Literal('PENDING_TRANSFER_PREMUIM'),
                Type.Literal('PENDING_TRANSFER_SUBMIT_PREMIUM'),
                Type.Literal('PENDING_UNLOCK_DATA_QUALITY'),
                Type.Literal('PENDING_UNLOCK_PREMIUM'),
                Type.Literal('PENDING_UPDATE'),
                Type.Literal('PENDING_UPDATED_REGISTRANT_DATA_QUALITY'),
                Type.Literal('PENDING_UPDATE_ACCOUNT'),
                Type.Literal('PENDING_UPDATE_API'),
                Type.Literal('PENDING_UPDATE_API_RESPONSE'),
                Type.Literal('PENDING_UPDATE_AUTH'),
                Type.Literal('PENDING_UPDATE_CONTACTS'),
                Type.Literal('PENDING_UPDATE_CONTACTS_PRIVACY'),
                Type.Literal('PENDING_UPDATE_DNS'),
                Type.Literal('PENDING_UPDATE_DNS_SECURITY'),
                Type.Literal('PENDING_UPDATE_ELIGIBILITY'),
                Type.Literal('PENDING_UPDATE_EPP_CONTACTS'),
                Type.Literal('PENDING_UPDATE_MEMBERSHIP'),
                Type.Literal('PENDING_UPDATE_OWNERSHIP'),
                Type.Literal('PENDING_UPDATE_OWNERSHIP_AUTH_AUCTION'),
                Type.Literal('PENDING_UPDATE_OWNERSHIP_HELD'),
                Type.Literal('PENDING_UPDATE_REGISTRANT'),
                Type.Literal('PENDING_UPDATE_REPO'),
                Type.Literal('PENDING_VALIDATION_DATA_QUALITY'),
                Type.Literal('PENDING_VERIFICATION_FRAUD'),
                Type.Literal('PENDING_VERIFICATION_STATUS'),
                Type.Literal('PENDING_VERIFY_REGISTRANT_DATA_QUALITY'),
                Type.Literal('RESERVED'),
                Type.Literal('RESERVED_PREMIUM'),
                Type.Literal('REVERTED'),
                Type.Literal('SUSPENDED_VERIFICATION_ICANN'),
                Type.Literal('TRANSFERRED_OUT'),
                Type.Literal('UNLOCKED_ABUSE'),
                Type.Literal('UNLOCKED_SUPER'),
                Type.Literal('UNPARKED_AND_UNHELD'),
                Type.Literal('UPDATED_OWNERSHIP'),
                Type.Literal('UPDATED_OWNERSHIP_HELD'),
              ]),
            ),
          ),
          statusGroups: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('INACTIVE'),
                Type.Literal('PRE_REGISTRATION'),
                Type.Literal('REDEMPTION'),
                Type.Literal('RENEWABLE'),
                Type.Literal('VERIFICATION_ICANN'),
                Type.Literal('VISIBLE'),
              ]),
            ),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          marker: Type.Optional(Type.String()),
          includes: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('authCode'),
                Type.Literal('contacts'),
                Type.Literal('nameServers'),
              ]),
            ),
          ),
          modifiedDate: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-shopper-id': Type.Optional(Type.String()) })),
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
              schema: resolver(toStandardSchemaV1(Type.Array(LegalAgreementSchema))),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(LegalAgreementSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(LegalAgreementSchema))),
            },
            'text/javascript': {
              schema: resolver(toStandardSchemaV1(Type.Array(LegalAgreementSchema))),
            },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(LegalAgreementSchema))) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve the legal agreement(s) required to purchase the specified TLD and add-ons',
      tags: ['v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          tlds: Type.Array(Type.String()),
          privacy: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          forTransfer: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-market-id': Type.Optional(Type.String({ default: 'en-US' })) }),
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
              schema: resolver(toStandardSchemaV1(DomainAvailableResponseSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(DomainAvailableResponseSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(DomainAvailableResponseSchema)),
            },
            'text/javascript': {
              schema: resolver(toStandardSchemaV1(DomainAvailableResponseSchema)),
            },
            'text/xml': { schema: resolver(toStandardSchemaV1(DomainAvailableResponseSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Cannot convert domain label error<br>Domain is missing IDN script<br>Domain segment ends with dash<br>Domain starts with dashbr>Domain uses unsupported IDN script<br>FQDN fails generic validity regex<br>Invalid character(s) error<br>Invalid tld error<br>Non-IDN domain name must not have dashes at the third and fourth position<br>Reserved name error<br>domain must be specified',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Determine whether or not the specified domain is available for purchase',
      tags: ['v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          domain: Type.String(),
          checkType: Type.Optional(
            Type.Union(
              [
                Type.Literal('FAST'),
                Type.Literal('FULL'),
                Type.Literal('fast'),
                Type.Literal('full'),
              ],
              { default: 'FAST' },
            ),
          ),
          forTransfer: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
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
  .post(
    '/v1/domains/available',
    describeRoute({
      operationId: 'availableBulk',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(toStandardSchemaV1(DomainAvailableBulkSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(DomainAvailableBulkSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(DomainAvailableBulkSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(DomainAvailableBulkSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(DomainAvailableBulkSchema)) },
          },
          description: 'Request was successful',
        },
        '203': {
          content: {
            'application/javascript': {
              schema: resolver(toStandardSchemaV1(DomainAvailableBulkMixedSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(DomainAvailableBulkMixedSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(DomainAvailableBulkMixedSchema)),
            },
            'text/javascript': {
              schema: resolver(toStandardSchemaV1(DomainAvailableBulkMixedSchema)),
            },
            'text/xml': { schema: resolver(toStandardSchemaV1(DomainAvailableBulkMixedSchema)) },
          },
          description: 'Request was partially successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Cannot convert domain label error<br>Domain is missing IDN script<br>Domain segment ends with dash<br>Domain starts with dash<br>Domain uses unsupported IDN script<br>FQDN fails generic validity regex<br>Invalid character(s) error<br>Invalid tld error<br>Non-IDN domain name must not have dashes at the third and fourth position<br>Reserved name error<br>Reserved name error<br>domain must be specified',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Determine whether or not the specified domains are available for purchase',
      tags: ['v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          checkType: Type.Optional(
            Type.Union(
              [
                Type.Literal('FAST'),
                Type.Literal('FULL'),
                Type.Literal('fast'),
                Type.Literal('full'),
              ],
              { default: 'FAST' },
            ),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Array(Type.String()))),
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
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '422': {
          content: {
            'application/javascript': {
              schema: resolver(toStandardSchemaV1(ErrorDomainContactsValidateSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorDomainContactsValidateSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ErrorDomainContactsValidateSchema)),
            },
            'text/javascript': {
              schema: resolver(toStandardSchemaV1(ErrorDomainContactsValidateSchema)),
            },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorDomainContactsValidateSchema)) },
          },
          description: "Request body doesn't fulfill schema, see details in `fields`",
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({ marketId: Type.Optional(Type.String({ default: 'en-US' })) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-private-label-id': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DomainsContactsBulkSchema)),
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
              schema: resolver(toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'text/javascript': {
              schema: resolver(toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'text/xml': { schema: resolver(toStandardSchemaV1(DomainPurchaseResponseSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'domain must be specified<br>Based on restrictions declared in JSON schema returned by `./schema/{tld}`<br>Cannot convert domain label error<br>Domain is missing IDN script<br>Domain segment ends with dash<br>Domain starts with dash<br>Domain uses unsupported IDN script<br>FQDN fails generic validity regex<br>Invalid character(s) error<br>Invalid tld error<br>Non-IDN domain name must not have dashes at the third and fourth position<br>Reserved name error<br>`body` must be specified',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Purchase and register the specified Domain',
      tags: ['v1'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-shopper-id': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(DomainPurchaseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/domains/purchase/schema/:tld',
    describeRoute({
      operationId: 'schema',
      responses: {
        '200': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(JsonSchemaSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(JsonSchemaSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(JsonSchemaSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(JsonSchemaSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(JsonSchemaSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`tld` must be specified',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary:
        'Retrieve the schema to be submitted when registering a Domain for the specified TLD',
      tags: ['v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tld: Type.String() }))),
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
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Based on restrictions declared in JSON schema returned by `./schema/{tld}`',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Validate the request body using the Domain Purchase Schema for the specified TLD',
      tags: ['v1'],
    }),
    validator('json', toStandardSchemaV1(DomainPurchaseSchema)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(DomainSuggestionSchema))),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DomainSuggestionSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(DomainSuggestionSchema))),
            },
            'text/javascript': {
              schema: resolver(toStandardSchemaV1(Type.Array(DomainSuggestionSchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(DomainSuggestionSchema))),
            },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`query` must be specified',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          query: Type.Optional(Type.String()),
          country: Type.Optional(
            Type.Union([
              Type.Literal('AC'),
              Type.Literal('AD'),
              Type.Literal('AE'),
              Type.Literal('AF'),
              Type.Literal('AG'),
              Type.Literal('AI'),
              Type.Literal('AL'),
              Type.Literal('AM'),
              Type.Literal('AO'),
              Type.Literal('AQ'),
              Type.Literal('AR'),
              Type.Literal('AS'),
              Type.Literal('AT'),
              Type.Literal('AU'),
              Type.Literal('AW'),
              Type.Literal('AX'),
              Type.Literal('AZ'),
              Type.Literal('BA'),
              Type.Literal('BB'),
              Type.Literal('BD'),
              Type.Literal('BE'),
              Type.Literal('BF'),
              Type.Literal('BG'),
              Type.Literal('BH'),
              Type.Literal('BI'),
              Type.Literal('BJ'),
              Type.Literal('BM'),
              Type.Literal('BN'),
              Type.Literal('BO'),
              Type.Literal('BQ'),
              Type.Literal('BR'),
              Type.Literal('BS'),
              Type.Literal('BT'),
              Type.Literal('BV'),
              Type.Literal('BW'),
              Type.Literal('BY'),
              Type.Literal('BZ'),
              Type.Literal('CA'),
              Type.Literal('CC'),
              Type.Literal('CD'),
              Type.Literal('CF'),
              Type.Literal('CG'),
              Type.Literal('CH'),
              Type.Literal('CI'),
              Type.Literal('CK'),
              Type.Literal('CL'),
              Type.Literal('CM'),
              Type.Literal('CN'),
              Type.Literal('CO'),
              Type.Literal('CR'),
              Type.Literal('CV'),
              Type.Literal('CW'),
              Type.Literal('CX'),
              Type.Literal('CY'),
              Type.Literal('CZ'),
              Type.Literal('DE'),
              Type.Literal('DJ'),
              Type.Literal('DK'),
              Type.Literal('DM'),
              Type.Literal('DO'),
              Type.Literal('DZ'),
              Type.Literal('EC'),
              Type.Literal('EE'),
              Type.Literal('EG'),
              Type.Literal('EH'),
              Type.Literal('ER'),
              Type.Literal('ES'),
              Type.Literal('ET'),
              Type.Literal('FI'),
              Type.Literal('FJ'),
              Type.Literal('FK'),
              Type.Literal('FM'),
              Type.Literal('FO'),
              Type.Literal('FR'),
              Type.Literal('GA'),
              Type.Literal('GB'),
              Type.Literal('GD'),
              Type.Literal('GE'),
              Type.Literal('GF'),
              Type.Literal('GG'),
              Type.Literal('GH'),
              Type.Literal('GI'),
              Type.Literal('GL'),
              Type.Literal('GM'),
              Type.Literal('GN'),
              Type.Literal('GP'),
              Type.Literal('GQ'),
              Type.Literal('GR'),
              Type.Literal('GS'),
              Type.Literal('GT'),
              Type.Literal('GU'),
              Type.Literal('GW'),
              Type.Literal('GY'),
              Type.Literal('HK'),
              Type.Literal('HM'),
              Type.Literal('HN'),
              Type.Literal('HR'),
              Type.Literal('HT'),
              Type.Literal('HU'),
              Type.Literal('ID'),
              Type.Literal('IE'),
              Type.Literal('IL'),
              Type.Literal('IM'),
              Type.Literal('IN'),
              Type.Literal('IO'),
              Type.Literal('IQ'),
              Type.Literal('IS'),
              Type.Literal('IT'),
              Type.Literal('JE'),
              Type.Literal('JM'),
              Type.Literal('JO'),
              Type.Literal('JP'),
              Type.Literal('KE'),
              Type.Literal('KG'),
              Type.Literal('KH'),
              Type.Literal('KI'),
              Type.Literal('KM'),
              Type.Literal('KN'),
              Type.Literal('KR'),
              Type.Literal('KV'),
              Type.Literal('KW'),
              Type.Literal('KY'),
              Type.Literal('KZ'),
              Type.Literal('LA'),
              Type.Literal('LB'),
              Type.Literal('LC'),
              Type.Literal('LI'),
              Type.Literal('LK'),
              Type.Literal('LR'),
              Type.Literal('LS'),
              Type.Literal('LT'),
              Type.Literal('LU'),
              Type.Literal('LV'),
              Type.Literal('LY'),
              Type.Literal('MA'),
              Type.Literal('MC'),
              Type.Literal('MD'),
              Type.Literal('ME'),
              Type.Literal('MG'),
              Type.Literal('MH'),
              Type.Literal('MK'),
              Type.Literal('ML'),
              Type.Literal('MM'),
              Type.Literal('MN'),
              Type.Literal('MO'),
              Type.Literal('MP'),
              Type.Literal('MQ'),
              Type.Literal('MR'),
              Type.Literal('MS'),
              Type.Literal('MT'),
              Type.Literal('MU'),
              Type.Literal('MV'),
              Type.Literal('MW'),
              Type.Literal('MX'),
              Type.Literal('MY'),
              Type.Literal('MZ'),
              Type.Literal('NA'),
              Type.Literal('NC'),
              Type.Literal('NE'),
              Type.Literal('NF'),
              Type.Literal('NG'),
              Type.Literal('NI'),
              Type.Literal('NL'),
              Type.Literal('NO'),
              Type.Literal('NP'),
              Type.Literal('NR'),
              Type.Literal('NU'),
              Type.Literal('NZ'),
              Type.Literal('OM'),
              Type.Literal('PA'),
              Type.Literal('PE'),
              Type.Literal('PF'),
              Type.Literal('PG'),
              Type.Literal('PH'),
              Type.Literal('PK'),
              Type.Literal('PL'),
              Type.Literal('PM'),
              Type.Literal('PN'),
              Type.Literal('PR'),
              Type.Literal('PS'),
              Type.Literal('PT'),
              Type.Literal('PW'),
              Type.Literal('PY'),
              Type.Literal('QA'),
              Type.Literal('RE'),
              Type.Literal('RO'),
              Type.Literal('RS'),
              Type.Literal('RU'),
              Type.Literal('RW'),
              Type.Literal('SA'),
              Type.Literal('SB'),
              Type.Literal('SC'),
              Type.Literal('SE'),
              Type.Literal('SG'),
              Type.Literal('SH'),
              Type.Literal('SI'),
              Type.Literal('SJ'),
              Type.Literal('SK'),
              Type.Literal('SL'),
              Type.Literal('SM'),
              Type.Literal('SN'),
              Type.Literal('SO'),
              Type.Literal('SR'),
              Type.Literal('ST'),
              Type.Literal('SV'),
              Type.Literal('SX'),
              Type.Literal('SZ'),
              Type.Literal('TC'),
              Type.Literal('TD'),
              Type.Literal('TF'),
              Type.Literal('TG'),
              Type.Literal('TH'),
              Type.Literal('TJ'),
              Type.Literal('TK'),
              Type.Literal('TL'),
              Type.Literal('TM'),
              Type.Literal('TN'),
              Type.Literal('TO'),
              Type.Literal('TP'),
              Type.Literal('TR'),
              Type.Literal('TT'),
              Type.Literal('TV'),
              Type.Literal('TW'),
              Type.Literal('TZ'),
              Type.Literal('UA'),
              Type.Literal('UG'),
              Type.Literal('UM'),
              Type.Literal('US'),
              Type.Literal('UY'),
              Type.Literal('UZ'),
              Type.Literal('VA'),
              Type.Literal('VC'),
              Type.Literal('VE'),
              Type.Literal('VG'),
              Type.Literal('VI'),
              Type.Literal('VN'),
              Type.Literal('VU'),
              Type.Literal('WF'),
              Type.Literal('WS'),
              Type.Literal('YE'),
              Type.Literal('YT'),
              Type.Literal('ZA'),
              Type.Literal('ZM'),
              Type.Literal('ZW'),
            ]),
          ),
          city: Type.Optional(Type.String()),
          sources: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('CC_TLD'),
                Type.Literal('EXTENSION'),
                Type.Literal('KEYWORD_SPIN'),
                Type.Literal('PREMIUM'),
                Type.Literal('cctld'),
                Type.Literal('extension'),
                Type.Literal('keywordspin'),
                Type.Literal('premium'),
              ]),
            ),
          ),
          tlds: Type.Optional(Type.Array(Type.String())),
          lengthMax: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          lengthMin: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          waitMs: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
      toStandardSchemaV1(Type.Object({ 'x-shopper-id': Type.Optional(Type.String()) })),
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
              schema: resolver(toStandardSchemaV1(Type.Array(TldSummarySchema))),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TldSummarySchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(TldSummarySchema))),
            },
            'text/javascript': {
              schema: resolver(toStandardSchemaV1(Type.Array(TldSummarySchema))),
            },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(TldSummarySchema))) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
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
            'application/javascript': { schema: resolver(toStandardSchemaV1(DomainDetailSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(DomainDetailSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(DomainDetailSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(DomainDetailSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(DomainDetailSchema)) },
          },
          description: 'Request was successful',
        },
        '203': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(DomainDetailSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(DomainDetailSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(DomainDetailSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(DomainDetailSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(DomainDetailSchema)) },
          },
          description:
            'Request was partially successful, see verifications.status for further detail',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`domain` must be specified',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve details for the specified Domain',
      tags: ['v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-shopper-id': Type.Optional(Type.String()) })),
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
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The domain does not exist',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Unknown domain error<br>At least two apex (aka @) `nameServers` must be specified',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Cancel a purchased domain',
      tags: ['v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain: Type.String() }))),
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
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Specified Subaccount not owned by authenticated Shopper',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '409': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The given domain is not eligible to have its nameservers changed',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'At least two apex (aka @) `nameServers` must be specified<br>Failed to update nameservers',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Update details for the specified Domain',
      tags: ['v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-shopper-id': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(DomainUpdateSchema)),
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
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Domain not found<br>Identity document not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`domain` is not a valid Domain name',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Update domain',
      tags: ['v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-shopper-id': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(DomainContactsSchema)),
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
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The domain does not exist',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Customer has purchased Domain Ownership Protection and the domain has expired<br>The domain status does not allow performing the operation<br>Unknown domain error',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Submit a privacy cancellation request for the given domain',
      tags: ['v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-shopper-id': Type.Optional(Type.String()) })),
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
              schema: resolver(toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'text/javascript': {
              schema: resolver(toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'text/xml': { schema: resolver(toStandardSchemaV1(DomainPurchaseResponseSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '409': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The domain status does not allow performing the operation',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'End-user must read and consent to all of the following legal agreements<br>`domain` must match `sld.tld`',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Purchase privacy for a specified domain',
      tags: ['v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-shopper-id': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(PrivacyPurchaseSchema)),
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
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            '`domain` is not a valid Domain name<br>`record` does not fulfill the schema',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Replace all DNS Records for the specified Domain',
      tags: ['v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-shopper-id': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(Type.Array(DNSRecordSchema))),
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
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`domain` is not a valid Domain name',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Add the specified DNS Records to the specified Domain',
      tags: ['v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-shopper-id': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ArrayOfDNSRecordSchema)),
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
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`record` does not fulfill the schema',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Replace all DNS Records for the specified Domain with the specified Type',
      tags: ['v1'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          domain: Type.String(),
          type: Type.Union([
            Type.Literal('A'),
            Type.Literal('AAAA'),
            Type.Literal('CNAME'),
            Type.Literal('MX'),
            Type.Literal('NS'),
            Type.Literal('SOA'),
            Type.Literal('SRV'),
            Type.Literal('TXT'),
          ]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-shopper-id': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(Type.Array(DNSRecordCreateTypeSchema))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(DNSRecordSchema))),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DNSRecordSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(DNSRecordSchema))),
            },
            'text/javascript': {
              schema: resolver(toStandardSchemaV1(Type.Array(DNSRecordSchema))),
            },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(DNSRecordSchema))) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            '`record` does not fulfill the schema<br>`domain` is not a valid Domain name',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          domain: Type.String(),
          type: Type.Union([
            Type.Literal('A'),
            Type.Literal('AAAA'),
            Type.Literal('CNAME'),
            Type.Literal('MX'),
            Type.Literal('NS'),
            Type.Literal('SOA'),
            Type.Literal('SRV'),
            Type.Literal('TXT'),
          ]),
          name: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
      toStandardSchemaV1(Type.Object({ 'x-shopper-id': Type.Optional(Type.String()) })),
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
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`record` does not fulfill the schema',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Replace all DNS Records for the specified Domain with the specified Type and Name',
      tags: ['v1'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          domain: Type.String(),
          type: Type.Union([
            Type.Literal('A'),
            Type.Literal('AAAA'),
            Type.Literal('CNAME'),
            Type.Literal('MX'),
            Type.Literal('NS'),
            Type.Literal('SOA'),
            Type.Literal('SRV'),
            Type.Literal('TXT'),
          ]),
          name: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-shopper-id': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(Type.Array(DNSRecordCreateTypeNameSchema))),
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
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Domain not found',
        },
        '409': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The given domain is not eligible to have its records changed',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`domain` is not a valid Domain name',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Delete all DNS Records for the specified Domain with the specified Type and Name',
      tags: ['v1'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          domain: Type.String(),
          type: Type.Union([
            Type.Literal('A'),
            Type.Literal('AAAA'),
            Type.Literal('CNAME'),
            Type.Literal('MX'),
            Type.Literal('SRV'),
            Type.Literal('TXT'),
          ]),
          name: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-shopper-id': Type.Optional(Type.String()) })),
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
              schema: resolver(toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'text/javascript': {
              schema: resolver(toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'text/xml': { schema: resolver(toStandardSchemaV1(DomainPurchaseResponseSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '409': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The domain status does not allow performing the operation',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'End-user must read and consent to all of the following legal agreements<br>`domain` must match `sld.tld`',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Renew the specified Domain',
      tags: ['v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-shopper-id': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(DomainRenewSchema)),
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
              schema: resolver(toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'text/javascript': {
              schema: resolver(toStandardSchemaV1(DomainPurchaseResponseSchema)),
            },
            'text/xml': { schema: resolver(toStandardSchemaV1(DomainPurchaseResponseSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '409': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: "`domain` (domain) isn't available for transfer",
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Based on restrictions declared in JSON schema returned by `./schema/{tld}`<br>Cannot convert domain label error<br>Domain is missing IDN script<br>Domain segment ends with dash<br>Domain starts with dash<br>Domain uses unsupported IDN script<br>End-user must read and consent to all of the following legal agreements<br>FQDN fails generic validity regex<br>Invalid character(s) error<br>Invalid period range<br>Invalid tld error<br>Non-IDN domain name must not have dashes at the third and fourth position<br>Reserved name error<br>`authCode` cannot be empty<br>`domain` must match `sld.tld`<br>domain must be specified',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Purchase and start or restart transfer process',
      tags: ['v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-shopper-id': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(DomainTransferInSchema)),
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
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`domain` is not a valid Domain name',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Re-send Contact E-mail Verification for specified Domain',
      tags: ['v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-shopper-id': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
