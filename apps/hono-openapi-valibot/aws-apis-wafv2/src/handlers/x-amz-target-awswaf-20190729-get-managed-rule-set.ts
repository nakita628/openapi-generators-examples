import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  GetManagedRuleSetResponseSchema,
  GetManagedRuleSetRequestSchema,
} from '../components'

export const xAmzTargetAwswaf20190729GetManagedRuleSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet',
  describeRoute({
    operationId: 'GetManagedRuleSet',
    description:
      '<p>Retrieves the specified managed rule set. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetManagedRuleSetResponseSchema) } },
      },
      '480': {
        description: 'WAFInternalErrorException',
        content: { 'application/json': { schema: resolver(WAFInternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'WAFInvalidParameterException',
        content: { 'application/json': { schema: resolver(WAFInvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'WAFNonexistentItemException',
        content: { 'application/json': { schema: resolver(WAFNonexistentItemExceptionSchema) } },
      },
      '483': {
        description: 'WAFInvalidOperationException',
        content: { 'application/json': { schema: resolver(WAFInvalidOperationExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSWAF_20190729.GetManagedRuleSet'),
    }),
  ),
  validator('json', GetManagedRuleSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
