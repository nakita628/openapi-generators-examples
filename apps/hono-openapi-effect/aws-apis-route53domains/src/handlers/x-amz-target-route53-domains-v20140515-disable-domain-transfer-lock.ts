import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputSchema,
  OperationLimitExceededSchema,
  UnsupportedTLDSchema,
  DuplicateRequestSchema,
  TLDRulesViolationSchema,
  DisableDomainTransferLockResponseSchema,
  DisableDomainTransferLockRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515DisableDomainTransferLockHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock',
  describeRoute({
    operationId: 'DisableDomainTransferLock',
    description:
      'This operation removes the transfer lock on the domain (specifically the <code>clientTransferProhibited</code> status) to allow domain transfers. We recommend you refrain from performing this action unless you intend to transfer the domain to a different registrar. Successful submission returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant will be notified by email.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DisableDomainTransferLockResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidInput',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidInputSchema)) },
        },
      },
      '481': {
        description: 'DuplicateRequest',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DuplicateRequestSchema)),
          },
        },
      },
      '482': {
        description: 'TLDRulesViolation',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TLDRulesViolationSchema)),
          },
        },
      },
      '483': {
        description: 'OperationLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationLimitExceededSchema)),
          },
        },
      },
      '484': {
        description: 'UnsupportedTLD',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(UnsupportedTLDSchema)) },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('Route53Domains_v20140515.DisableDomainTransferLock'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DisableDomainTransferLockRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
