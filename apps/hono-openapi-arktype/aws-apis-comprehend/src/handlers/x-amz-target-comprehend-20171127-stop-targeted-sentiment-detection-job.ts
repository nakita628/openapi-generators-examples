import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalServerExceptionSchema,
  JobNotFoundExceptionSchema,
  StopTargetedSentimentDetectionJobResponseSchema,
  StopTargetedSentimentDetectionJobRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127StopTargetedSentimentDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.StopTargetedSentimentDetectionJob',
  describeRoute({
    operationId: 'StopTargetedSentimentDetectionJob',
    description:
      '<p>Stops a targeted sentiment detection job in progress.</p> <p>If the job state is <code>IN_PROGRESS</code>, the job is marked for termination and put into the <code>STOP_REQUESTED</code> state. If the job completes before it can be stopped, it is put into the <code>COMPLETED</code> state; otherwise the job is be stopped and put into the <code>STOPPED</code> state.</p> <p>If the job is in the <code>COMPLETED</code> or <code>FAILED</code> state when you call the <code>StopDominantLanguageDetectionJob</code> operation, the operation returns a 400 Internal Request Exception. </p> <p>When a job is stopped, any documents already processed are written to the output location.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(StopTargetedSentimentDetectionJobResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'JobNotFoundException',
        content: { 'application/json': { schema: resolver(JobNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'x-amz-target': "'Comprehend_20171127.StopTargetedSentimentDetectionJob'",
    }),
  ),
  validator('json', StopTargetedSentimentDetectionJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
