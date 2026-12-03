import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonDMSv20160101.CancelReplicationTaskAssessmentRun'",
      }),
    ),
    validator('json', CancelReplicationTaskAssessmentRunMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
