import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  AccessDeniedFaultSchema,
  CancelReplicationTaskAssessmentRunResponseSchema,
  CancelReplicationTaskAssessmentRunMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101CancelReplicationTaskAssessmentRunHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun',
    describeRoute({
      operationId: 'CancelReplicationTaskAssessmentRun',
      description:
        "<p>Cancels a single premigration assessment run.</p> <p>This operation prevents any individual assessments from running if they haven't started running. It also attempts to cancel any individual assessments that are currently running.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(CancelReplicationTaskAssessmentRunResponseSchema),
            },
          },
        },
        '480': {
          description: 'AccessDeniedFault',
          content: { 'application/json': { schema: resolver(AccessDeniedFaultSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundFault',
          content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidResourceStateFault',
          content: { 'application/json': { schema: resolver(InvalidResourceStateFaultSchema) } },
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
        'x-amz-target': z.literal('AmazonDMSv20160101.CancelReplicationTaskAssessmentRun'),
      }),
    ),
    validator('json', CancelReplicationTaskAssessmentRunMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
