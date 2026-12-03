import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ServiceQuotaExceededExceptionSchema,
  InternalServerExceptionSchema,
  ConflictExceptionSchema,
  ValidationExceptionSchema,
  ThrottlingExceptionSchema,
  StringSchema,
  CreateProfilingGroupResponseSchema,
  BooleanSchema,
} from '../components'

export const profilingGroupsClientTokenHandler = new Hono().post(
  '/profilingGroups#clientToken',
  describeRoute({
    operationId: 'CreateProfilingGroup',
    description: 'Creates a profiling group.',
    responses: {
      '201': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateProfilingGroupResponseSchema) } },
      },
      '480': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '482': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
      '483': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '484': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({
      clientToken: z
        .string()
        .regex(/^[\w-]+$/)
        .min(1)
        .max(64),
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
      agentOrchestrationConfig: z
        .object({
          profilingEnabled: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    ' A <code>Boolean</code> that specifies whether the profiling agent collects profiling data or not. Set to <code>true</code> to enable profiling. ',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            ' Specifies whether profiling is enabled or disabled for a profiling group. It is used by <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> to enable or disable profiling for a profiling group. ',
        })
        .exactOptional(),
      computePlatform: z
        .enum(['Default', 'AWSLambda'])
        .meta({
          description:
            ' The compute platform of the profiling group. Use <code>AWSLambda</code> if your application runs on AWS Lambda. Use <code>Default</code> if your application runs on a compute platform that is not AWS Lambda, such an Amazon EC2 instance, an on-premises server, or a different platform. If not specified, <code>Default</code> is used. ',
        })
        .exactOptional(),
      profilingGroupName: z
        .string()
        .regex(/^[\w-]+$/)
        .min(1)
        .max(255)
        .meta({ description: 'The name of the profiling group to create.' }),
      tags: z
        .record(z.string(), StringSchema)
        .meta({ description: ' A list of tags to add to the created profiling group. ' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
