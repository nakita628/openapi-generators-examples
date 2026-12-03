import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  ListWebACLsResponseSchema,
  ListWebACLsRequestSchema,
} from '../components'

export const xAmzTargetAwswaf20190729ListWebAcLsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.ListWebACLs',
  describeRoute({
    operationId: 'ListWebACLs',
    description:
      'Retrieves an array of <a>WebACLSummary</a> objects for the web ACLs that you manage.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListWebACLsResponseSchema) } },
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
      'x-amz-target': v.literal('AWSWAF_20190729.ListWebACLs'),
    }),
  ),
  validator('json', ListWebACLsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
