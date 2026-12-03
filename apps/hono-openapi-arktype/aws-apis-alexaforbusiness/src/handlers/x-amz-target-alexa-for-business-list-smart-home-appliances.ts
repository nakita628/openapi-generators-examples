import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.ListSmartHomeAppliances'",
    }),
  ),
  validator('json', ListSmartHomeAppliancesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
