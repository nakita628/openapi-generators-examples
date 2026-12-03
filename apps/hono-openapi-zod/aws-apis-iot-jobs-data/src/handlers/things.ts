import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DescribeJobExecutionResponseSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ServiceUnavailableExceptionSchema,
  CertificateValidationExceptionSchema,
  TerminalStateExceptionSchema,
  GetPendingJobExecutionsResponseSchema,
  StartNextPendingJobExecutionResponseSchema,
  DetailsValueSchema,
  UpdateJobExecutionResponseSchema,
  InvalidStateTransitionExceptionSchema,
} from '../components'

export const thingsHandler = new Hono()
  .get(
    '/things/:thingName/jobs/:jobId',
    describeRoute({
      operationId: 'DescribeJobExecution',
      description: 'Gets details of a job execution.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeJobExecutionResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'CertificateValidationException',
          content: {
            'application/json': { schema: resolver(CertificateValidationExceptionSchema) },
          },
        },
        '485': {
          description: 'TerminalStateException',
          content: { 'application/json': { schema: resolver(TerminalStateExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        jobId: z.string().regex(/[a-zA-Z0-9_-]+|^\$next/),
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'query',
      z.object({
        includeJobDocument: z.stringbool().exactOptional(),
        executionNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/things/:thingName/jobs/:jobId',
    describeRoute({
      operationId: 'UpdateJobExecution',
      description: 'Updates the status of a job execution.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateJobExecutionResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'CertificateValidationException',
          content: {
            'application/json': { schema: resolver(CertificateValidationExceptionSchema) },
          },
        },
        '485': {
          description: 'InvalidStateTransitionException',
          content: {
            'application/json': { schema: resolver(InvalidStateTransitionExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        jobId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
    ),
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
      }),
    ),
    validator(
      'json',
      z.object({
        status: z
          .enum([
            'QUEUED',
            'IN_PROGRESS',
            'SUCCEEDED',
            'FAILED',
            'TIMED_OUT',
            'REJECTED',
            'REMOVED',
            'CANCELED',
          ])
          .meta({
            description:
              'The new status for the job execution (IN_PROGRESS, FAILED, SUCCESS, or REJECTED). This must be specified on every update.',
          }),
        statusDetails: z
          .record(z.string(), DetailsValueSchema)
          .meta({
            description:
              ' Optional. A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged.',
          })
          .exactOptional(),
        stepTimeoutInMinutes: z
          .int()
          .meta({
            description:
              'Specifies the amount of time this device has to finish execution of this job. If the job execution status is not set to a terminal state before this timer expires, or before the timer is reset (by again calling <code>UpdateJobExecution</code>, setting the status to <code>IN_PROGRESS</code> and specifying a new timeout value in this field) the job execution status will be automatically set to <code>TIMED_OUT</code>. Note that setting or resetting this timeout has no effect on that job execution timeout which may have been specified when the job was created (<code>CreateJob</code> using field <code>timeoutConfig</code>).',
          })
          .exactOptional(),
        expectedVersion: z
          .int()
          .meta({
            description:
              'Optional. The expected current version of the job execution. Each time you update the job execution, its version is incremented. If the version of the job execution stored in Jobs does not match, the update is rejected with a VersionMismatch error, and an ErrorResponse that contains the current job execution status data is returned. (This makes it unnecessary to perform a separate DescribeJobExecution request in order to obtain the job execution status data.)',
          })
          .exactOptional(),
        includeJobExecutionState: z
          .boolean()
          .meta({
            description:
              'Optional. When included and set to true, the response contains the JobExecutionState data. The default is false.',
          })
          .exactOptional(),
        includeJobDocument: z
          .boolean()
          .meta({
            description:
              'Optional. When set to true, the response contains the job document. The default is false.',
          })
          .exactOptional(),
        executionNumber: z
          .int()
          .meta({
            description:
              'Optional. A number that identifies a particular job execution on a particular device.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/things/:thingName/jobs',
    describeRoute({
      operationId: 'GetPendingJobExecutions',
      description: 'Gets the list of all jobs for a thing that are not in a terminal status.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetPendingJobExecutionsResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'CertificateValidationException',
          content: {
            'application/json': { schema: resolver(CertificateValidationExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/things/:thingName/jobs/$next',
    describeRoute({
      operationId: 'StartNextPendingJobExecution',
      description:
        'Gets and starts the next pending (status IN_PROGRESS or QUEUED) job execution for a thing.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(StartNextPendingJobExecutionResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'CertificateValidationException',
          content: {
            'application/json': { schema: resolver(CertificateValidationExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
    ),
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
      }),
    ),
    validator(
      'json',
      z.object({
        statusDetails: z
          .record(z.string(), DetailsValueSchema)
          .meta({
            description:
              'A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged.',
          })
          .exactOptional(),
        stepTimeoutInMinutes: z
          .int()
          .meta({
            description:
              'Specifies the amount of time this device has to finish execution of this job. If the job execution status is not set to a terminal state before this timer expires, or before the timer is reset (by calling <code>UpdateJobExecution</code>, setting the status to <code>IN_PROGRESS</code> and specifying a new timeout value in field <code>stepTimeoutInMinutes</code>) the job execution status will be automatically set to <code>TIMED_OUT</code>. Note that setting this timeout has no effect on that job execution timeout which may have been specified when the job was created (<code>CreateJob</code> using field <code>timeoutConfig</code>).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
