import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  ListAvailableManagedRuleGroupVersionsResponseSchema,
  ListAvailableManagedRuleGroupVersionsRequestSchema,
} from '../components'

export const xAmzTargetAwswaf20190729ListAvailableManagedRuleGroupVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions',
  describeRoute({
    operationId: 'ListAvailableManagedRuleGroupVersions',
    description: 'Returns a list of the available versions for the specified managed rule group. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(ListAvailableManagedRuleGroupVersionsResponseSchema),
          },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSWAF_20190729.ListAvailableManagedRuleGroupVersions'),
    }),
  ),
  validator('json', ListAvailableManagedRuleGroupVersionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
