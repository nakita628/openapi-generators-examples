import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidResourceExceptionSchema,
  WAFExpiredManagedRuleGroupVersionExceptionSchema,
  DescribeManagedRuleGroupResponseSchema,
  DescribeManagedRuleGroupRequestSchema,
} from '../components'

export const xAmzTargetAwswaf20190729DescribeManagedRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup',
  describeRoute({
    operationId: 'DescribeManagedRuleGroup',
    description:
      'Provides high-level information for a managed rule group, including descriptions of the rules. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeManagedRuleGroupResponseSchema) },
        },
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
        description: 'WAFInvalidResourceException',
        content: { 'application/json': { schema: resolver(WAFInvalidResourceExceptionSchema) } },
      },
      '483': {
        description: 'WAFNonexistentItemException',
        content: { 'application/json': { schema: resolver(WAFNonexistentItemExceptionSchema) } },
      },
      '484': {
        description: 'WAFInvalidOperationException',
        content: { 'application/json': { schema: resolver(WAFInvalidOperationExceptionSchema) } },
      },
      '485': {
        description: 'WAFExpiredManagedRuleGroupVersionException',
        content: {
          'application/json': {
            schema: resolver(WAFExpiredManagedRuleGroupVersionExceptionSchema),
          },
        },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSWAF_20190729.DescribeManagedRuleGroup'),
    }),
  ),
  validator('json', DescribeManagedRuleGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
