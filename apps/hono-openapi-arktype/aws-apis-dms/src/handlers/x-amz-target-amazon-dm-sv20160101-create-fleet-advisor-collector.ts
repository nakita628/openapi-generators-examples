import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidResourceStateFaultSchema,
  AccessDeniedFaultSchema,
  ResourceQuotaExceededFaultSchema,
  S3AccessDeniedFaultSchema,
  CreateFleetAdvisorCollectorResponseSchema,
  CreateFleetAdvisorCollectorRequestSchema,
  S3ResourceNotFoundFaultSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101CreateFleetAdvisorCollectorHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector',
  describeRoute({
    operationId: 'CreateFleetAdvisorCollector',
    description: 'Creates a Fleet Advisor collector using the specified parameters.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateFleetAdvisorCollectorResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidResourceStateFault',
        content: { 'application/json': { schema: resolver(InvalidResourceStateFaultSchema) } },
      },
      '481': {
        description: 'AccessDeniedFault',
        content: { 'application/json': { schema: resolver(AccessDeniedFaultSchema) } },
      },
      '482': {
        description: 'S3AccessDeniedFault',
        content: { 'application/json': { schema: resolver(S3AccessDeniedFaultSchema) } },
      },
      '483': {
        description: 'S3ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(S3ResourceNotFoundFaultSchema) } },
      },
      '484': {
        description: 'ResourceQuotaExceededFault',
        content: { 'application/json': { schema: resolver(ResourceQuotaExceededFaultSchema) } },
      },
    },
  }),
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
      'x-amz-target': "'AmazonDMSv20160101.CreateFleetAdvisorCollector'",
    }),
  ),
  validator('json', CreateFleetAdvisorCollectorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
