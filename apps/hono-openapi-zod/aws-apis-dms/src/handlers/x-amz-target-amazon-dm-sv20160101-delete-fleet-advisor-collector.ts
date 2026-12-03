import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidResourceStateFaultSchema,
  DeleteCollectorRequestSchema,
  CollectorNotFoundFaultSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DeleteFleetAdvisorCollectorHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector',
  describeRoute({
    operationId: 'DeleteFleetAdvisorCollector',
    description: 'Deletes the specified Fleet Advisor collector.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InvalidResourceStateFault',
        content: { 'application/json': { schema: resolver(InvalidResourceStateFaultSchema) } },
      },
      '481': {
        description: 'CollectorNotFoundFault',
        content: { 'application/json': { schema: resolver(CollectorNotFoundFaultSchema) } },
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
      'x-amz-target': z.literal('AmazonDMSv20160101.DeleteFleetAdvisorCollector'),
    }),
  ),
  validator('json', DeleteCollectorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
