import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StringSchema, BooleanSchema } from '../components'

export const profilingGroupsClientTokenHandler = new Hono().post(
  '/profilingGroups#clientToken',
  tbValidator(
    'query',
    Type.Object({
      clientToken: Type.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 64 }),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      agentOrchestrationConfig: Type.Optional(
        Type.Object(
          {
            profilingEnabled: Type.Optional(
              Type.Intersect([
                BooleanSchema,
                Type.Any({
                  description:
                    ' A <code>Boolean</code> that specifies whether the profiling agent collects profiling data or not. Set to <code>true</code> to enable profiling. ',
                }),
              ]),
            ),
          },
          {
            description:
              ' Specifies whether profiling is enabled or disabled for a profiling group. It is used by <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> to enable or disable profiling for a profiling group. ',
          },
        ),
      ),
      computePlatform: Type.Optional(
        Type.Union([Type.Literal('Default'), Type.Literal('AWSLambda')], {
          description:
            ' The compute platform of the profiling group. Use <code>AWSLambda</code> if your application runs on AWS Lambda. Use <code>Default</code> if your application runs on a compute platform that is not AWS Lambda, such an Amazon EC2 instance, an on-premises server, or a different platform. If not specified, <code>Default</code> is used. ',
        }),
      ),
      profilingGroupName: Type.String({
        pattern: '^[\\w-]+$',
        minLength: 1,
        maxLength: 255,
        description: 'The name of the profiling group to create.',
      }),
      tags: Type.Optional(
        Type.Record(Type.String(), StringSchema, {
          description: ' A list of tags to add to the created profiling group. ',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
