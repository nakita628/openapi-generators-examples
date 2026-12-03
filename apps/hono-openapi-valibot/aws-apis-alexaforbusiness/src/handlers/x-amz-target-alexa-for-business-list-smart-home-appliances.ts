import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NotFoundExceptionSchema,
  ListSmartHomeAppliancesResponseSchema,
  ListSmartHomeAppliancesRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessListSmartHomeAppliancesHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances',
  describeRoute({
    operationId: 'ListSmartHomeAppliances',
    description: 'Lists all of the smart home appliances associated with a room.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListSmartHomeAppliancesResponseSchema) },
        },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('AlexaForBusiness.ListSmartHomeAppliances'),
    }),
  ),
  validator('json', ListSmartHomeAppliancesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
