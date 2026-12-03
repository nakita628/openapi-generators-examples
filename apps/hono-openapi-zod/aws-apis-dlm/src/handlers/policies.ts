import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        policyIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PolicyIdSchema),
          )
          .exactOptional(),
        state: z.enum(['ENABLED', 'DISABLED', 'ERROR']).exactOptional(),
        resourceTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ResourceTypeValuesSchema).length(1),
          )
          .exactOptional(),
        targetTags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TagFilterSchema).min(1).max(50),
          )
          .exactOptional(),
        tagsToAdd: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TagFilterSchema).min(0).max(50),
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
        ExecutionRoleArn: z
          .string()
          .regex(/arn:aws(-[a-z]{1,3}){0,2}:iam::\d+:role\/.*/)
          .min(0)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
          }),
        Description: z
          .string()
          .regex(/[0-9A-Za-z _-]+/)
          .min(0)
          .max(500)
          .meta({
            description:
              'A description of the lifecycle policy. The characters ^[0-9A-Za-z _-]+$ are supported.',
          }),
        State: z
          .enum(['ENABLED', 'DISABLED'])
          .meta({
            description: 'The desired activation state of the lifecycle policy after creation.',
          }),
        PolicyDetails: z
          .object({
            PolicyType: z
              .intersection(
                PolicyTypeValuesSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p> <b>[All policy types]</b> The valid target resource types and actions a policy can manage. Specify <code>EBS_SNAPSHOT_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of Amazon EBS snapshots. Specify <code>IMAGE_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of EBS-backed AMIs. Specify <code>EVENT_BASED_POLICY </code> to create an event-based policy that performs specific actions when a defined event occurs in your Amazon Web Services account.</p> <p>The default is <code>EBS_SNAPSHOT_MANAGEMENT</code>.</p>',
                  }),
              )
              .exactOptional(),
            ResourceTypes: z
              .intersection(
                ResourceTypeValuesListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' <b>[Snapshot policies only]</b> The target resource type for snapshot and AMI lifecycle policies. Use <code>VOLUME </code>to create snapshots of individual volumes or use <code>INSTANCE</code> to create multi-volume snapshots from the volumes for an instance.',
                  }),
              )
              .exactOptional(),
            ResourceLocations: z
              .intersection(
                ResourceLocationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p> <b>[Snapshot and AMI policies only]</b> The location of the resources to backup. If the source resources are located in an Amazon Web Services Region, specify <code>CLOUD</code>. If the source resources are located on an Outpost in your account, specify <code>OUTPOST</code>.</p> <p>If you specify <code>OUTPOST</code>, Amazon Data Lifecycle Manager backs up all resources of the specified type with matching target tags across all of the Outposts in your account.</p>',
                  }),
              )
              .exactOptional(),
            TargetTags: z
              .intersection(
                TargetTagListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' <b>[Snapshot and AMI policies only]</b> The single tag that identifies targeted resources for this policy.',
                  }),
              )
              .exactOptional(),
            Schedules: z
              .intersection(
                ScheduleListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' <b>[Snapshot and AMI policies only]</b> The schedules of policy-defined actions for snapshot and AMI lifecycle policies. A policy can have up to four schedules—one mandatory schedule and up to three optional schedules.',
                  }),
              )
              .exactOptional(),
            Parameters: z
              .intersection(
                ParametersSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p> <b>[Snapshot and AMI policies only]</b> A set of optional parameters for snapshot and AMI lifecycle policies. </p> <note> <p>If you are modifying a policy that was created or previously modified using the Amazon Data Lifecycle Manager console, then you must include this parameter and specify either the default values or the new values that you require. You can't omit this parameter or set its values to null.</p> </note>",
                  }),
              )
              .exactOptional(),
            EventSource: z
              .intersection(
                EventSourceSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' <b>[Event-based policies only]</b> The event that activates the event-based policy.',
                  }),
              )
              .exactOptional(),
            Actions: z
              .intersection(
                ActionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' <b>[Event-based policies only]</b> The actions to be performed when the event-based policy is activated. You can specify only one action per policy.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' <b>[All policy types]</b> Specifies the configuration of a lifecycle policy.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The tags to apply to the lifecycle policy during creation.' })
          .exactOptional(),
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
      z.object({
        policyId: z
          .string()
          .regex(/policy-[A-Za-z0-9]+/)
          .min(0)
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
      z.object({
        policyId: z
          .string()
          .regex(/policy-[A-Za-z0-9]+/)
          .min(0)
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
      z.object({
        policyId: z
          .string()
          .regex(/policy-[A-Za-z0-9]+/)
          .min(0)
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
        ExecutionRoleArn: z
          .string()
          .regex(/arn:aws(-[a-z]{1,3}){0,2}:iam::\d+:role\/.*/)
          .min(0)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
          })
          .exactOptional(),
        State: z
          .enum(['ENABLED', 'DISABLED'])
          .meta({
            description: 'The desired activation state of the lifecycle policy after creation.',
          })
          .exactOptional(),
        Description: z
          .string()
          .regex(/[0-9A-Za-z _-]+/)
          .min(0)
          .max(500)
          .meta({ description: 'A description of the lifecycle policy.' })
          .exactOptional(),
        PolicyDetails: z
          .object({
            PolicyType: z
              .intersection(
                PolicyTypeValuesSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p> <b>[All policy types]</b> The valid target resource types and actions a policy can manage. Specify <code>EBS_SNAPSHOT_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of Amazon EBS snapshots. Specify <code>IMAGE_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of EBS-backed AMIs. Specify <code>EVENT_BASED_POLICY </code> to create an event-based policy that performs specific actions when a defined event occurs in your Amazon Web Services account.</p> <p>The default is <code>EBS_SNAPSHOT_MANAGEMENT</code>.</p>',
                  }),
              )
              .exactOptional(),
            ResourceTypes: z
              .intersection(
                ResourceTypeValuesListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' <b>[Snapshot policies only]</b> The target resource type for snapshot and AMI lifecycle policies. Use <code>VOLUME </code>to create snapshots of individual volumes or use <code>INSTANCE</code> to create multi-volume snapshots from the volumes for an instance.',
                  }),
              )
              .exactOptional(),
            ResourceLocations: z
              .intersection(
                ResourceLocationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p> <b>[Snapshot and AMI policies only]</b> The location of the resources to backup. If the source resources are located in an Amazon Web Services Region, specify <code>CLOUD</code>. If the source resources are located on an Outpost in your account, specify <code>OUTPOST</code>.</p> <p>If you specify <code>OUTPOST</code>, Amazon Data Lifecycle Manager backs up all resources of the specified type with matching target tags across all of the Outposts in your account.</p>',
                  }),
              )
              .exactOptional(),
            TargetTags: z
              .intersection(
                TargetTagListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' <b>[Snapshot and AMI policies only]</b> The single tag that identifies targeted resources for this policy.',
                  }),
              )
              .exactOptional(),
            Schedules: z
              .intersection(
                ScheduleListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' <b>[Snapshot and AMI policies only]</b> The schedules of policy-defined actions for snapshot and AMI lifecycle policies. A policy can have up to four schedules—one mandatory schedule and up to three optional schedules.',
                  }),
              )
              .exactOptional(),
            Parameters: z
              .intersection(
                ParametersSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p> <b>[Snapshot and AMI policies only]</b> A set of optional parameters for snapshot and AMI lifecycle policies. </p> <note> <p>If you are modifying a policy that was created or previously modified using the Amazon Data Lifecycle Manager console, then you must include this parameter and specify either the default values or the new values that you require. You can't omit this parameter or set its values to null.</p> </note>",
                  }),
              )
              .exactOptional(),
            EventSource: z
              .intersection(
                EventSourceSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' <b>[Event-based policies only]</b> The event that activates the event-based policy.',
                  }),
              )
              .exactOptional(),
            Actions: z
              .intersection(
                ActionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' <b>[Event-based policies only]</b> The actions to be performed when the event-based policy is activated. You can specify only one action per policy.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' <b>[All policy types]</b> Specifies the configuration of a lifecycle policy.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
