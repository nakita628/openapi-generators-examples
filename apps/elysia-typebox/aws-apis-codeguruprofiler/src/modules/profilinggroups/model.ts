import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanSchema,
  ChannelSchema,
  FrameMetricSchema,
  PrincipalSchema,
  StringSchema,
} from '../../components/schemas'

export const ProfilinggroupsModel = {
  GetNotificationConfigurationParams: t.Object({
    profilingGroupName: t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 255 }),
  }),
  GetNotificationConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AddNotificationChannelsParams: t.Object({
    profilingGroupName: t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 255 }),
  }),
  AddNotificationChannelsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AddNotificationChannelsBody: t.Object({
    channels: t.Array(ChannelSchema, {
      minItems: 1,
      maxItems: 2,
      description: 'One or 2 channels to report to when anomalies are detected.',
    }),
  }),
  BatchGetFrameMetricDataParams: t.Object({
    profilingGroupName: t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 255 }),
  }),
  BatchGetFrameMetricDataQuery: t.Object({
    endTime: t.Optional(t.Date()),
    period: t.Optional(t.String({ minLength: 1, maxLength: 64 })),
    startTime: t.Optional(t.Date()),
    targetResolution: t.Optional(t.UnionEnum(['PT5M', 'PT1H', 'P1D'], { default: undefined })),
  }),
  BatchGetFrameMetricDataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchGetFrameMetricDataBody: t.Object({
    frameMetrics: t.Optional(
      t.Array(FrameMetricSchema, {
        description:
          ' The details of the metrics that are used to request a time series of values. The metric includes the name of the frame, the aggregation type to calculate the metric value for the frame, and the thread states to use to get the count for the metric value of the frame.',
      }),
    ),
  }),
  ConfigureAgentParams: t.Object({
    profilingGroupName: t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 255 }),
  }),
  ConfigureAgentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ConfigureAgentBody: t.Object({
    fleetInstanceId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description:
          " A universally unique identifier (UUID) for a profiling instance. For example, if the profiling instance is an Amazon EC2 instance, it is the instance ID. If it is an AWS Fargate container, it is the container's task ID. ",
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          '<p> Metadata captured about the compute platform the agent is running on. It includes information about sampling and reporting. The valid fields are:</p> <ul> <li> <p> <code>COMPUTE_PLATFORM</code> - The compute platform on which the agent is running </p> </li> <li> <p> <code>AGENT_ID</code> - The ID for an agent instance. </p> </li> <li> <p> <code>AWS_REQUEST_ID</code> - The AWS request ID of a Lambda invocation. </p> </li> <li> <p> <code>EXECUTION_ENVIRONMENT</code> - The execution environment a Lambda function is running on. </p> </li> <li> <p> <code>LAMBDA_FUNCTION_ARN</code> - The Amazon Resource Name (ARN) that is used to invoke a Lambda function. </p> </li> <li> <p> <code>LAMBDA_MEMORY_LIMIT_IN_MB</code> - The memory allocated to a Lambda function. </p> </li> <li> <p> <code>LAMBDA_REMAINING_TIME_IN_MILLISECONDS</code> - The time in milliseconds before execution of a Lambda function times out. </p> </li> <li> <p> <code>LAMBDA_TIME_GAP_BETWEEN_INVOKES_IN_MILLISECONDS</code> - The time in milliseconds between two invocations of a Lambda function. </p> </li> <li> <p> <code>LAMBDA_PREVIOUS_EXECUTION_TIME_IN_MILLISECONDS</code> - The time in milliseconds for the previous Lambda invocation. </p> </li> </ul>',
      }),
    ),
  }),
  DescribeProfilingGroupParams: t.Object({
    profilingGroupName: t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 255 }),
  }),
  DescribeProfilingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateProfilingGroupParams: t.Object({
    profilingGroupName: t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 255 }),
  }),
  UpdateProfilingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateProfilingGroupBody: t.Object({
    agentOrchestrationConfig: t.Object(
      { profilingEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
      {
        description:
          ' Specifies whether profiling is enabled or disabled for a profiling group. It is used by <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> to enable or disable profiling for a profiling group. ',
      },
    ),
  }),
  DeleteProfilingGroupParams: t.Object({
    profilingGroupName: t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 255 }),
  }),
  DeleteProfilingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetPolicyParams: t.Object({
    profilingGroupName: t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 255 }),
  }),
  GetPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetProfileParams: t.Object({
    profilingGroupName: t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 255 }),
  }),
  GetProfileQuery: t.Object({
    endTime: t.Optional(t.Date()),
    maxDepth: t.Optional(t.Integer({ minimum: 1, maximum: 10000 })),
    period: t.Optional(t.String({ minLength: 1, maxLength: 64 })),
    startTime: t.Optional(t.Date()),
  }),
  GetProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    accept: t.Optional(t.String()),
  }),
  ListProfileTimesParams: t.Object({
    profilingGroupName: t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 255 }),
  }),
  ListProfileTimesQuery: t.Object({
    endTime: t.Date(),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    nextToken: t.Optional(t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 64 })),
    orderBy: t.Optional(
      t.UnionEnum(['TimestampDescending', 'TimestampAscending'], { default: undefined }),
    ),
    period: t.UnionEnum(['PT5M', 'PT1H', 'P1D'], { default: undefined }),
    startTime: t.Date(),
  }),
  ListProfileTimesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListProfilingGroupsQuery: t.Object({
    includeDescription: t.Optional(t.Boolean()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    nextToken: t.Optional(t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 64 })),
  }),
  ListProfilingGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PostAgentProfileParams: t.Object({
    profilingGroupName: t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 255 }),
  }),
  PostAgentProfileQuery: t.Object({
    profileToken: t.Optional(t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 64 })),
  }),
  PostAgentProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'content-type': t.String(),
  }),
  PostAgentProfileBody: t.Object({
    agentProfile: t.String({ description: ' The submitted profiling data. ' }),
  }),
  PutPermissionParams: t.Object({
    actionGroup: t.Literal('agentPermissions'),
    profilingGroupName: t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 255 }),
  }),
  PutPermissionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutPermissionBody: t.Object({
    principals: t.Array(PrincipalSchema, {
      minItems: 1,
      maxItems: 50,
      description:
        ' A list ARNs for the roles and users you want to grant access to the profiling group. Wildcards are not are supported in the ARNs. ',
    }),
    revisionId: t.Optional(
      t.String({
        pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
        description:
          ' A universally unique identifier (UUID) for the revision of the policy you are adding to the profiling group. Do not specify this when you add permissions to a profiling group for the first time. If a policy already exists on the profiling group, you must specify the <code>revisionId</code>. ',
      }),
    ),
  }),
  RemoveNotificationChannelParams: t.Object({
    channelId: t.String({
      pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
    }),
    profilingGroupName: t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 255 }),
  }),
  RemoveNotificationChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ProfilinggroupsModel = {
  [k in keyof typeof ProfilinggroupsModel]: UnwrapSchema<(typeof ProfilinggroupsModel)[k]>
}
