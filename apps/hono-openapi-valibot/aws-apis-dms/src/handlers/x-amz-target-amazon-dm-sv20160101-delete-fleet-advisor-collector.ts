import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDMSv20160101.DeleteFleetAdvisorCollector'),
    }),
  ),
  validator('json', DeleteCollectorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
