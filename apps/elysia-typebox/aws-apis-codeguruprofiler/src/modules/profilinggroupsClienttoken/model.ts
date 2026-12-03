import { t, type UnwrapSchema } from 'elysia'
import { BooleanSchema, StringSchema } from '../../components/schemas'

export const ProfilinggroupsClienttokenModel = {
  CreateProfilingGroupQuery: t.Object({
    clientToken: t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 64 }),
  }),
  CreateProfilingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateProfilingGroupBody: t.Object({
    agentOrchestrationConfig: t.Optional(
      t.Object(
        { profilingEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        {
          description:
            ' Specifies whether profiling is enabled or disabled for a profiling group. It is used by <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> to enable or disable profiling for a profiling group. ',
        },
      ),
    ),
    computePlatform: t.Optional(
      t.UnionEnum(['Default', 'AWSLambda'], {
        description:
          ' The compute platform of the profiling group. Use <code>AWSLambda</code> if your application runs on AWS Lambda. Use <code>Default</code> if your application runs on a compute platform that is not AWS Lambda, such an Amazon EC2 instance, an on-premises server, or a different platform. If not specified, <code>Default</code> is used. ',
        default: undefined,
      }),
    ),
    profilingGroupName: t.String({
      pattern: '^[\\w-]+$',
      minLength: 1,
      maxLength: 255,
      description: 'The name of the profiling group to create.',
    }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description: ' A list of tags to add to the created profiling group. ',
      }),
    ),
  }),
} as const

export type ProfilinggroupsClienttokenModel = {
  [k in keyof typeof ProfilinggroupsClienttokenModel]: UnwrapSchema<
    (typeof ProfilinggroupsClienttokenModel)[k]
  >
}
