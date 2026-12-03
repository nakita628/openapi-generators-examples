import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      clientToken: v.pipe(v.string(), v.regex(/^[\w-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      agentOrchestrationConfig: v.optional(
        v.pipe(
          v.partial(
            v.object({
              profilingEnabled: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' A <code>Boolean</code> that specifies whether the profiling agent collects profiling data or not. Set to <code>true</code> to enable profiling. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            ' Specifies whether profiling is enabled or disabled for a profiling group. It is used by <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> to enable or disable profiling for a profiling group. ',
          ),
        ),
      ),
      computePlatform: v.optional(
        v.pipe(
          v.picklist(['Default', 'AWSLambda']),
          v.description(
            ' The compute platform of the profiling group. Use <code>AWSLambda</code> if your application runs on AWS Lambda. Use <code>Default</code> if your application runs on a compute platform that is not AWS Lambda, such an Amazon EC2 instance, an on-premises server, or a different platform. If not specified, <code>Default</code> is used. ',
          ),
        ),
      ),
      profilingGroupName: v.pipe(
        v.pipe(v.string(), v.regex(/^[\w-]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The name of the profiling group to create.'),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringSchema),
          v.description(' A list of tags to add to the created profiling group. '),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
