import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetLifecyclePoliciesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          policyIds: Type.Optional(Type.Array(PolicyIdSchema)),
          state: Type.Optional(
            Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED'), Type.Literal('ERROR')]),
          ),
          resourceTypes: Type.Optional(
            Type.Array(ResourceTypeValuesSchema, { minItems: 1, maxItems: 1 }),
          ),
          targetTags: Type.Optional(Type.Array(TagFilterSchema, { minItems: 1, maxItems: 50 })),
          tagsToAdd: Type.Optional(Type.Array(TagFilterSchema, { minItems: 0, maxItems: 50 })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateLifecyclePolicyResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ExecutionRoleArn: Type.String({
            pattern: 'arn:aws(-[a-z]{1,3}){0,2}:iam::\\d+:role/.*',
            minLength: 0,
            maxLength: 2048,
            description:
              'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
          }),
          Description: Type.String({
            pattern: '[0-9A-Za-z _-]+',
            minLength: 0,
            maxLength: 500,
            description:
              'A description of the lifecycle policy. The characters ^[0-9A-Za-z _-]+$ are supported.',
          }),
          State: Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
            description: 'The desired activation state of the lifecycle policy after creation.',
          }),
          PolicyDetails: Type.Object(
            {
              PolicyType: Type.Optional(
                Type.Intersect([
                  PolicyTypeValuesSchema,
                  Type.Any({
                    description:
                      '<p> <b>[All policy types]</b> The valid target resource types and actions a policy can manage. Specify <code>EBS_SNAPSHOT_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of Amazon EBS snapshots. Specify <code>IMAGE_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of EBS-backed AMIs. Specify <code>EVENT_BASED_POLICY </code> to create an event-based policy that performs specific actions when a defined event occurs in your Amazon Web Services account.</p> <p>The default is <code>EBS_SNAPSHOT_MANAGEMENT</code>.</p>',
                  }),
                ]),
              ),
              ResourceTypes: Type.Optional(
                Type.Intersect([
                  ResourceTypeValuesListSchema,
                  Type.Any({
                    description:
                      ' <b>[Snapshot policies only]</b> The target resource type for snapshot and AMI lifecycle policies. Use <code>VOLUME </code>to create snapshots of individual volumes or use <code>INSTANCE</code> to create multi-volume snapshots from the volumes for an instance.',
                  }),
                ]),
              ),
              ResourceLocations: Type.Optional(
                Type.Intersect([
                  ResourceLocationListSchema,
                  Type.Any({
                    description:
                      '<p> <b>[Snapshot and AMI policies only]</b> The location of the resources to backup. If the source resources are located in an Amazon Web Services Region, specify <code>CLOUD</code>. If the source resources are located on an Outpost in your account, specify <code>OUTPOST</code>.</p> <p>If you specify <code>OUTPOST</code>, Amazon Data Lifecycle Manager backs up all resources of the specified type with matching target tags across all of the Outposts in your account.</p>',
                  }),
                ]),
              ),
              TargetTags: Type.Optional(
                Type.Intersect([
                  TargetTagListSchema,
                  Type.Any({
                    description:
                      ' <b>[Snapshot and AMI policies only]</b> The single tag that identifies targeted resources for this policy.',
                  }),
                ]),
              ),
              Schedules: Type.Optional(
                Type.Intersect([
                  ScheduleListSchema,
                  Type.Any({
                    description:
                      ' <b>[Snapshot and AMI policies only]</b> The schedules of policy-defined actions for snapshot and AMI lifecycle policies. A policy can have up to four schedules—one mandatory schedule and up to three optional schedules.',
                  }),
                ]),
              ),
              Parameters: Type.Optional(
                Type.Intersect([
                  ParametersSchema,
                  Type.Any({
                    description:
                      "<p> <b>[Snapshot and AMI policies only]</b> A set of optional parameters for snapshot and AMI lifecycle policies. </p> <note> <p>If you are modifying a policy that was created or previously modified using the Amazon Data Lifecycle Manager console, then you must include this parameter and specify either the default values or the new values that you require. You can't omit this parameter or set its values to null.</p> </note>",
                  }),
                ]),
              ),
              EventSource: Type.Optional(
                Type.Intersect([
                  EventSourceSchema,
                  Type.Any({
                    description:
                      ' <b>[Event-based policies only]</b> The event that activates the event-based policy.',
                  }),
                ]),
              ),
              Actions: Type.Optional(
                Type.Intersect([
                  ActionListSchema,
                  Type.Any({
                    description:
                      ' <b>[Event-based policies only]</b> The actions to be performed when the event-based policy is activated. You can specify only one action per policy.',
                  }),
                ]),
              ),
            },
            {
              description:
                ' <b>[All policy types]</b> Specifies the configuration of a lifecycle policy.',
            },
          ),
          Tags: Type.Optional(
            Type.Record(Type.String(), TagValueSchema, {
              minProperties: 1,
              maxProperties: 200,
              description: 'The tags to apply to the lifecycle policy during creation.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetLifecyclePolicyResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          policyId: Type.String({ pattern: 'policy-[A-Za-z0-9]+', minLength: 0, maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteLifecyclePolicyResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          policyId: Type.String({ pattern: 'policy-[A-Za-z0-9]+', minLength: 0, maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateLifecyclePolicyResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          policyId: Type.String({ pattern: 'policy-[A-Za-z0-9]+', minLength: 0, maxLength: 64 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ExecutionRoleArn: Type.Optional(
            Type.String({
              pattern: 'arn:aws(-[a-z]{1,3}){0,2}:iam::\\d+:role/.*',
              minLength: 0,
              maxLength: 2048,
              description:
                'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
            }),
          ),
          State: Type.Optional(
            Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
              description: 'The desired activation state of the lifecycle policy after creation.',
            }),
          ),
          Description: Type.Optional(
            Type.String({
              pattern: '[0-9A-Za-z _-]+',
              minLength: 0,
              maxLength: 500,
              description: 'A description of the lifecycle policy.',
            }),
          ),
          PolicyDetails: Type.Optional(
            Type.Object(
              {
                PolicyType: Type.Optional(
                  Type.Intersect([
                    PolicyTypeValuesSchema,
                    Type.Any({
                      description:
                        '<p> <b>[All policy types]</b> The valid target resource types and actions a policy can manage. Specify <code>EBS_SNAPSHOT_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of Amazon EBS snapshots. Specify <code>IMAGE_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of EBS-backed AMIs. Specify <code>EVENT_BASED_POLICY </code> to create an event-based policy that performs specific actions when a defined event occurs in your Amazon Web Services account.</p> <p>The default is <code>EBS_SNAPSHOT_MANAGEMENT</code>.</p>',
                    }),
                  ]),
                ),
                ResourceTypes: Type.Optional(
                  Type.Intersect([
                    ResourceTypeValuesListSchema,
                    Type.Any({
                      description:
                        ' <b>[Snapshot policies only]</b> The target resource type for snapshot and AMI lifecycle policies. Use <code>VOLUME </code>to create snapshots of individual volumes or use <code>INSTANCE</code> to create multi-volume snapshots from the volumes for an instance.',
                    }),
                  ]),
                ),
                ResourceLocations: Type.Optional(
                  Type.Intersect([
                    ResourceLocationListSchema,
                    Type.Any({
                      description:
                        '<p> <b>[Snapshot and AMI policies only]</b> The location of the resources to backup. If the source resources are located in an Amazon Web Services Region, specify <code>CLOUD</code>. If the source resources are located on an Outpost in your account, specify <code>OUTPOST</code>.</p> <p>If you specify <code>OUTPOST</code>, Amazon Data Lifecycle Manager backs up all resources of the specified type with matching target tags across all of the Outposts in your account.</p>',
                    }),
                  ]),
                ),
                TargetTags: Type.Optional(
                  Type.Intersect([
                    TargetTagListSchema,
                    Type.Any({
                      description:
                        ' <b>[Snapshot and AMI policies only]</b> The single tag that identifies targeted resources for this policy.',
                    }),
                  ]),
                ),
                Schedules: Type.Optional(
                  Type.Intersect([
                    ScheduleListSchema,
                    Type.Any({
                      description:
                        ' <b>[Snapshot and AMI policies only]</b> The schedules of policy-defined actions for snapshot and AMI lifecycle policies. A policy can have up to four schedules—one mandatory schedule and up to three optional schedules.',
                    }),
                  ]),
                ),
                Parameters: Type.Optional(
                  Type.Intersect([
                    ParametersSchema,
                    Type.Any({
                      description:
                        "<p> <b>[Snapshot and AMI policies only]</b> A set of optional parameters for snapshot and AMI lifecycle policies. </p> <note> <p>If you are modifying a policy that was created or previously modified using the Amazon Data Lifecycle Manager console, then you must include this parameter and specify either the default values or the new values that you require. You can't omit this parameter or set its values to null.</p> </note>",
                    }),
                  ]),
                ),
                EventSource: Type.Optional(
                  Type.Intersect([
                    EventSourceSchema,
                    Type.Any({
                      description:
                        ' <b>[Event-based policies only]</b> The event that activates the event-based policy.',
                    }),
                  ]),
                ),
                Actions: Type.Optional(
                  Type.Intersect([
                    ActionListSchema,
                    Type.Any({
                      description:
                        ' <b>[Event-based policies only]</b> The actions to be performed when the event-based policy is activated. You can specify only one action per policy.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  ' <b>[All policy types]</b> Specifies the configuration of a lifecycle policy.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
