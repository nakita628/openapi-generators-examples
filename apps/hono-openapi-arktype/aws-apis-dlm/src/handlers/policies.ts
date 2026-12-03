import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateLifecyclePolicyResponseSchema,
  PolicyTypeValuesSchema,
  ResourceTypeValuesListSchema,
  ResourceLocationListSchema,
  TargetTagListSchema,
  ScheduleListSchema,
  ParametersSchema,
  EventSourceSchema,
  ActionListSchema,
  TagValueSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  InternalServerExceptionSchema,
  DeleteLifecyclePolicyResponseSchema,
  ResourceNotFoundExceptionSchema,
  GetLifecyclePoliciesResponseSchema,
  PolicyIdSchema,
  ResourceTypeValuesSchema,
  TagFilterSchema,
  GetLifecyclePolicyResponseSchema,
  UpdateLifecyclePolicyResponseSchema,
} from '../components'

export const policiesHandler = new Hono()
  .get(
    '/policies',
    describeRoute({
      operationId: 'GetLifecyclePolicies',
      description:
        '<p>Gets summary information about all or the specified data lifecycle policies.</p> <p>To get complete information about a policy, use <a>GetLifecyclePolicy</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetLifecyclePoliciesResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'policyIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PolicyIdSchema).array(),
        ),
        'state?': "'ENABLED' | 'DISABLED' | 'ERROR'",
        'resourceTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ResourceTypeValuesSchema).array()).and(type('unknown[] == 1')),
        ),
        'targetTags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagFilterSchema).array()).and(type('1 <= unknown[] <= 50')),
        ),
        'tagsToAdd?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagFilterSchema).array()).and(type('0 <= unknown[] <= 50')),
        ),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies',
    describeRoute({
      operationId: 'CreateLifecyclePolicy',
      description:
        'Creates a policy to manage the lifecycle of the specified Amazon Web Services resources. You can create up to 100 lifecycle policies.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateLifecyclePolicyResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      }),
    ),
    validator(
      'json',
      type({
        ExecutionRoleArn: type('string')
          .and(/arn:aws(-[a-z]{1,3}){0,2}:iam::\d+:role\/.*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
          ),
        Description: type('string')
          .and(/[0-9A-Za-z _-]+/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(
            'A description of the lifecycle policy. The characters ^[0-9A-Za-z _-]+$ are supported.',
          ),
        State: type("'ENABLED' | 'DISABLED'").describe(
          'The desired activation state of the lifecycle policy after creation.',
        ),
        PolicyDetails: type({
          'PolicyType?': type(PolicyTypeValuesSchema).and(
            type('unknown').describe(
              '<p> <b>[All policy types]</b> The valid target resource types and actions a policy can manage. Specify <code>EBS_SNAPSHOT_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of Amazon EBS snapshots. Specify <code>IMAGE_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of EBS-backed AMIs. Specify <code>EVENT_BASED_POLICY </code> to create an event-based policy that performs specific actions when a defined event occurs in your Amazon Web Services account.</p> <p>The default is <code>EBS_SNAPSHOT_MANAGEMENT</code>.</p>',
            ),
          ),
          'ResourceTypes?': type(ResourceTypeValuesListSchema).and(
            type('unknown').describe(
              ' <b>[Snapshot policies only]</b> The target resource type for snapshot and AMI lifecycle policies. Use <code>VOLUME </code>to create snapshots of individual volumes or use <code>INSTANCE</code> to create multi-volume snapshots from the volumes for an instance.',
            ),
          ),
          'ResourceLocations?': type(ResourceLocationListSchema).and(
            type('unknown').describe(
              '<p> <b>[Snapshot and AMI policies only]</b> The location of the resources to backup. If the source resources are located in an Amazon Web Services Region, specify <code>CLOUD</code>. If the source resources are located on an Outpost in your account, specify <code>OUTPOST</code>.</p> <p>If you specify <code>OUTPOST</code>, Amazon Data Lifecycle Manager backs up all resources of the specified type with matching target tags across all of the Outposts in your account.</p>',
            ),
          ),
          'TargetTags?': type(TargetTagListSchema).and(
            type('unknown').describe(
              ' <b>[Snapshot and AMI policies only]</b> The single tag that identifies targeted resources for this policy.',
            ),
          ),
          'Schedules?': type(ScheduleListSchema).and(
            type('unknown').describe(
              ' <b>[Snapshot and AMI policies only]</b> The schedules of policy-defined actions for snapshot and AMI lifecycle policies. A policy can have up to four schedules—one mandatory schedule and up to three optional schedules.',
            ),
          ),
          'Parameters?': type(ParametersSchema).and(
            type('unknown').describe(
              "<p> <b>[Snapshot and AMI policies only]</b> A set of optional parameters for snapshot and AMI lifecycle policies. </p> <note> <p>If you are modifying a policy that was created or previously modified using the Amazon Data Lifecycle Manager console, then you must include this parameter and specify either the default values or the new values that you require. You can't omit this parameter or set its values to null.</p> </note>",
            ),
          ),
          'EventSource?': type(EventSourceSchema).and(
            type('unknown').describe(
              ' <b>[Event-based policies only]</b> The event that activates the event-based policy.',
            ),
          ),
          'Actions?': type(ActionListSchema).and(
            type('unknown').describe(
              ' <b>[Event-based policies only]</b> The actions to be performed when the event-based policy is activated. You can specify only one action per policy.',
            ),
          ),
        }).describe(
          ' <b>[All policy types]</b> Specifies the configuration of a lifecycle policy.',
        ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags to apply to the lifecycle policy during creation.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/:policyId/',
    describeRoute({
      operationId: 'GetLifecyclePolicy',
      description: 'Gets detailed information about the specified lifecycle policy.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetLifecyclePolicyResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        policyId: type('string')
          .and(/policy-[A-Za-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/:policyId/',
    describeRoute({
      operationId: 'DeleteLifecyclePolicy',
      description:
        '<p>Deletes the specified lifecycle policy and halts the automated operations that the policy specified.</p> <p>For more information about deleting a policy, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/view-modify-delete.html#delete">Delete lifecycle policies</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteLifecyclePolicyResponseSchema) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        policyId: type('string')
          .and(/policy-[A-Za-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/:policyId',
    describeRoute({
      operationId: 'UpdateLifecyclePolicy',
      description:
        '<p>Updates the specified lifecycle policy.</p> <p>For more information about updating a policy, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/view-modify-delete.html#modify">Modify lifecycle policies</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateLifecyclePolicyResponseSchema) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        policyId: type('string')
          .and(/policy-[A-Za-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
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
        'ExecutionRoleArn?': type('string')
          .and(/arn:aws(-[a-z]{1,3}){0,2}:iam::\d+:role\/.*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
          ),
        'State?': type("'ENABLED' | 'DISABLED'").describe(
          'The desired activation state of the lifecycle policy after creation.',
        ),
        'Description?': type('string')
          .and(/[0-9A-Za-z _-]+/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('A description of the lifecycle policy.'),
        'PolicyDetails?': type({
          'PolicyType?': type(PolicyTypeValuesSchema).and(
            type('unknown').describe(
              '<p> <b>[All policy types]</b> The valid target resource types and actions a policy can manage. Specify <code>EBS_SNAPSHOT_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of Amazon EBS snapshots. Specify <code>IMAGE_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of EBS-backed AMIs. Specify <code>EVENT_BASED_POLICY </code> to create an event-based policy that performs specific actions when a defined event occurs in your Amazon Web Services account.</p> <p>The default is <code>EBS_SNAPSHOT_MANAGEMENT</code>.</p>',
            ),
          ),
          'ResourceTypes?': type(ResourceTypeValuesListSchema).and(
            type('unknown').describe(
              ' <b>[Snapshot policies only]</b> The target resource type for snapshot and AMI lifecycle policies. Use <code>VOLUME </code>to create snapshots of individual volumes or use <code>INSTANCE</code> to create multi-volume snapshots from the volumes for an instance.',
            ),
          ),
          'ResourceLocations?': type(ResourceLocationListSchema).and(
            type('unknown').describe(
              '<p> <b>[Snapshot and AMI policies only]</b> The location of the resources to backup. If the source resources are located in an Amazon Web Services Region, specify <code>CLOUD</code>. If the source resources are located on an Outpost in your account, specify <code>OUTPOST</code>.</p> <p>If you specify <code>OUTPOST</code>, Amazon Data Lifecycle Manager backs up all resources of the specified type with matching target tags across all of the Outposts in your account.</p>',
            ),
          ),
          'TargetTags?': type(TargetTagListSchema).and(
            type('unknown').describe(
              ' <b>[Snapshot and AMI policies only]</b> The single tag that identifies targeted resources for this policy.',
            ),
          ),
          'Schedules?': type(ScheduleListSchema).and(
            type('unknown').describe(
              ' <b>[Snapshot and AMI policies only]</b> The schedules of policy-defined actions for snapshot and AMI lifecycle policies. A policy can have up to four schedules—one mandatory schedule and up to three optional schedules.',
            ),
          ),
          'Parameters?': type(ParametersSchema).and(
            type('unknown').describe(
              "<p> <b>[Snapshot and AMI policies only]</b> A set of optional parameters for snapshot and AMI lifecycle policies. </p> <note> <p>If you are modifying a policy that was created or previously modified using the Amazon Data Lifecycle Manager console, then you must include this parameter and specify either the default values or the new values that you require. You can't omit this parameter or set its values to null.</p> </note>",
            ),
          ),
          'EventSource?': type(EventSourceSchema).and(
            type('unknown').describe(
              ' <b>[Event-based policies only]</b> The event that activates the event-based policy.',
            ),
          ),
          'Actions?': type(ActionListSchema).and(
            type('unknown').describe(
              ' <b>[Event-based policies only]</b> The actions to be performed when the event-based policy is activated. You can specify only one action per policy.',
            ),
          ),
        }).describe(
          ' <b>[All policy types]</b> Specifies the configuration of a lifecycle policy.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
