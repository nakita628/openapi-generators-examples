import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  TagValueSchema,
  LimitExceededExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  StartSimulationJobBatchResponseSchema,
  BatchTimeoutInSecondsSchema,
  MaxConcurrencySchema,
  SimulationJobRequestSchema,
} from '../components'

export const startSimulationJobBatchHandler = new Hono().post(
  '/startSimulationJobBatch',
  describeRoute({
    operationId: 'StartSimulationJobBatch',
    description:
      'Starts a new simulation job batch. The batch is defined using one or more <code>SimulationJobRequest</code> objects. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(StartSimulationJobBatchResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '483': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': { schema: resolver(IdempotentParameterMismatchExceptionSchema) },
        },
      },
      '484': {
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
    }),
  ),
  validator(
    'json',
    type({
      'clientRequestToken?': type('string')
        .and(/[a-zA-Z0-9_\-=]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      'batchPolicy?': type({
        'timeoutInSeconds?': type(BatchTimeoutInSecondsSchema).and(
          type('unknown').describe(
            '<p>The amount of time, in seconds, to wait for the batch to complete. </p> <p>If a batch times out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), they will be moved to the failed list and the batch status will be <code>Failed</code>. If the pending requests were failing for any other reason, the failed pending requests will be moved to the failed list and the batch status will be <code>TimedOut</code>. </p>',
          ),
        ),
        'maxConcurrency?': type(MaxConcurrencySchema).and(
          type('unknown').describe(
            '<p>The number of active simulation jobs create as part of the batch that can be in an active state at the same time. </p> <p>Active states include: <code>Pending</code>,<code>Preparing</code>, <code>Running</code>, <code>Restarting</code>, <code>RunningFailed</code> and <code>Terminating</code>. All other states are terminal states. </p>',
          ),
        ),
      }).describe('Information about the batch policy.'),
      createSimulationJobRequests: type(type(SimulationJobRequestSchema).array())
        .and(type('1 <= unknown[] <= 1000'))
        .describe('A list of simulation job requests to create in the batch.'),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A map that contains tag keys and tag values that are attached to the deployment job batch.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
