import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  AccessDeniedFaultSchema,
  StartRecommendationsRequestSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101StartRecommendationsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.StartRecommendations',
  describeRoute({
    operationId: 'StartRecommendations',
    description:
      '<p>Starts the analysis of your source database to provide recommendations of target engines.</p> <p>You can create recommendations for multiple source databases using <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_BatchStartRecommendations.html">BatchStartRecommendations</a>.</p>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InvalidResourceStateFault',
        content: { 'application/json': { schema: resolver(InvalidResourceStateFaultSchema) } },
      },
      '481': {
        description: 'AccessDeniedFault',
        content: { 'application/json': { schema: resolver(AccessDeniedFaultSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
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
      'x-amz-target': z.literal('AmazonDMSv20160101.StartRecommendations'),
    }),
  ),
  validator('json', StartRecommendationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
