import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputSchema,
  OperationLimitExceededSchema,
  UnsupportedTLDSchema,
  DuplicateRequestSchema,
  TLDRulesViolationSchema,
  EnableDomainTransferLockResponseSchema,
  EnableDomainTransferLockRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515EnableDomainTransferLockHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock',
  describeRoute({
    operationId: 'EnableDomainTransferLock',
    description:
      'This operation sets the transfer lock on the domain (specifically the <code>clientTransferProhibited</code> status) to prevent domain transfers. Successful submission returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant will be notified by email.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(EnableDomainTransferLockResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
      },
      '481': {
        description: 'DuplicateRequest',
        content: { 'application/json': { schema: resolver(DuplicateRequestSchema) } },
      },
      '482': {
        description: 'TLDRulesViolation',
        content: { 'application/json': { schema: resolver(TLDRulesViolationSchema) } },
      },
      '483': {
        description: 'OperationLimitExceeded',
        content: { 'application/json': { schema: resolver(OperationLimitExceededSchema) } },
      },
      '484': {
        description: 'UnsupportedTLD',
        content: { 'application/json': { schema: resolver(UnsupportedTLDSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Route53Domains_v20140515.EnableDomainTransferLock'),
    }),
  ),
  validator('json', EnableDomainTransferLockRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
