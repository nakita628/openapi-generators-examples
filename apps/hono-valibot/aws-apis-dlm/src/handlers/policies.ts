import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  PolicyTypeValuesSchema,
  ResourceTypeValuesListSchema,
  ResourceLocationListSchema,
  TargetTagListSchema,
  ScheduleListSchema,
  ParametersSchema,
  EventSourceSchema,
  ActionListSchema,
  TagValueSchema,
  PolicyIdSchema,
  ResourceTypeValuesSchema,
  TagFilterSchema,
} from '../components'

export const policiesHandler = new Hono()
  .get(
    '/policies',
    sValidator(
      'query',
      v.partial(
        v.object({
          policyIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PolicyIdSchema),
          ),
          state: v.picklist(['ENABLED', 'DISABLED', 'ERROR']),
          resourceTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ResourceTypeValuesSchema),
            v.length(1),
          ),
          targetTags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagFilterSchema),
            v.minLength(1),
            v.maxLength(50),
          ),
          tagsToAdd: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagFilterSchema),
            v.minLength(0),
            v.maxLength(50),
          ),
        }),
      ),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies',
    sValidator(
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
    sValidator(
      'json',
      v.object({
        ExecutionRoleArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:aws(-[a-z]{1,3}){0,2}:iam::\d+:role\/.*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
          ),
        ),
        Description: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9A-Za-z _-]+/), v.minCodePoints(0), v.maxCodePoints(500)),
          v.description(
            'A description of the lifecycle policy. The characters ^[0-9A-Za-z _-]+$ are supported.',
          ),
        ),
        State: v.pipe(
          v.picklist(['ENABLED', 'DISABLED']),
          v.description('The desired activation state of the lifecycle policy after creation.'),
        ),
        PolicyDetails: v.pipe(
          v.partial(
            v.object({
              PolicyType: v.intersect([
                PolicyTypeValuesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p> <b>[All policy types]</b> The valid target resource types and actions a policy can manage. Specify <code>EBS_SNAPSHOT_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of Amazon EBS snapshots. Specify <code>IMAGE_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of EBS-backed AMIs. Specify <code>EVENT_BASED_POLICY </code> to create an event-based policy that performs specific actions when a defined event occurs in your Amazon Web Services account.</p> <p>The default is <code>EBS_SNAPSHOT_MANAGEMENT</code>.</p>',
                  ),
                ),
              ]),
              ResourceTypes: v.intersect([
                ResourceTypeValuesListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' <b>[Snapshot policies only]</b> The target resource type for snapshot and AMI lifecycle policies. Use <code>VOLUME </code>to create snapshots of individual volumes or use <code>INSTANCE</code> to create multi-volume snapshots from the volumes for an instance.',
                  ),
                ),
              ]),
              ResourceLocations: v.intersect([
                ResourceLocationListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p> <b>[Snapshot and AMI policies only]</b> The location of the resources to backup. If the source resources are located in an Amazon Web Services Region, specify <code>CLOUD</code>. If the source resources are located on an Outpost in your account, specify <code>OUTPOST</code>.</p> <p>If you specify <code>OUTPOST</code>, Amazon Data Lifecycle Manager backs up all resources of the specified type with matching target tags across all of the Outposts in your account.</p>',
                  ),
                ),
              ]),
              TargetTags: v.intersect([
                TargetTagListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' <b>[Snapshot and AMI policies only]</b> The single tag that identifies targeted resources for this policy.',
                  ),
                ),
              ]),
              Schedules: v.intersect([
                ScheduleListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' <b>[Snapshot and AMI policies only]</b> The schedules of policy-defined actions for snapshot and AMI lifecycle policies. A policy can have up to four schedules—one mandatory schedule and up to three optional schedules.',
                  ),
                ),
              ]),
              Parameters: v.intersect([
                ParametersSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "<p> <b>[Snapshot and AMI policies only]</b> A set of optional parameters for snapshot and AMI lifecycle policies. </p> <note> <p>If you are modifying a policy that was created or previously modified using the Amazon Data Lifecycle Manager console, then you must include this parameter and specify either the default values or the new values that you require. You can't omit this parameter or set its values to null.</p> </note>",
                  ),
                ),
              ]),
              EventSource: v.intersect([
                EventSourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' <b>[Event-based policies only]</b> The event that activates the event-based policy.',
                  ),
                ),
              ]),
              Actions: v.intersect([
                ActionListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' <b>[Event-based policies only]</b> The actions to be performed when the event-based policy is activated. You can specify only one action per policy.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            ' <b>[All policy types]</b> Specifies the configuration of a lifecycle policy.',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags to apply to the lifecycle policy during creation.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/:policyId/',
    sValidator(
      'param',
      v.object({
        policyId: v.pipe(
          v.string(),
          v.regex(/policy-[A-Za-z0-9]+/),
          v.minCodePoints(0),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/:policyId/',
    sValidator(
      'param',
      v.object({
        policyId: v.pipe(
          v.string(),
          v.regex(/policy-[A-Za-z0-9]+/),
          v.minCodePoints(0),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/:policyId',
    sValidator(
      'param',
      v.object({
        policyId: v.pipe(
          v.string(),
          v.regex(/policy-[A-Za-z0-9]+/),
          v.minCodePoints(0),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          ExecutionRoleArn: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/arn:aws(-[a-z]{1,3}){0,2}:iam::\d+:role\/.*/),
              v.minCodePoints(0),
              v.maxCodePoints(2048),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
            ),
          ),
          State: v.pipe(
            v.picklist(['ENABLED', 'DISABLED']),
            v.description('The desired activation state of the lifecycle policy after creation.'),
          ),
          Description: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[0-9A-Za-z _-]+/),
              v.minCodePoints(0),
              v.maxCodePoints(500),
            ),
            v.description('A description of the lifecycle policy.'),
          ),
          PolicyDetails: v.pipe(
            v.partial(
              v.object({
                PolicyType: v.intersect([
                  PolicyTypeValuesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p> <b>[All policy types]</b> The valid target resource types and actions a policy can manage. Specify <code>EBS_SNAPSHOT_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of Amazon EBS snapshots. Specify <code>IMAGE_MANAGEMENT</code> to create a lifecycle policy that manages the lifecycle of EBS-backed AMIs. Specify <code>EVENT_BASED_POLICY </code> to create an event-based policy that performs specific actions when a defined event occurs in your Amazon Web Services account.</p> <p>The default is <code>EBS_SNAPSHOT_MANAGEMENT</code>.</p>',
                    ),
                  ),
                ]),
                ResourceTypes: v.intersect([
                  ResourceTypeValuesListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' <b>[Snapshot policies only]</b> The target resource type for snapshot and AMI lifecycle policies. Use <code>VOLUME </code>to create snapshots of individual volumes or use <code>INSTANCE</code> to create multi-volume snapshots from the volumes for an instance.',
                    ),
                  ),
                ]),
                ResourceLocations: v.intersect([
                  ResourceLocationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p> <b>[Snapshot and AMI policies only]</b> The location of the resources to backup. If the source resources are located in an Amazon Web Services Region, specify <code>CLOUD</code>. If the source resources are located on an Outpost in your account, specify <code>OUTPOST</code>.</p> <p>If you specify <code>OUTPOST</code>, Amazon Data Lifecycle Manager backs up all resources of the specified type with matching target tags across all of the Outposts in your account.</p>',
                    ),
                  ),
                ]),
                TargetTags: v.intersect([
                  TargetTagListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' <b>[Snapshot and AMI policies only]</b> The single tag that identifies targeted resources for this policy.',
                    ),
                  ),
                ]),
                Schedules: v.intersect([
                  ScheduleListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' <b>[Snapshot and AMI policies only]</b> The schedules of policy-defined actions for snapshot and AMI lifecycle policies. A policy can have up to four schedules—one mandatory schedule and up to three optional schedules.',
                    ),
                  ),
                ]),
                Parameters: v.intersect([
                  ParametersSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p> <b>[Snapshot and AMI policies only]</b> A set of optional parameters for snapshot and AMI lifecycle policies. </p> <note> <p>If you are modifying a policy that was created or previously modified using the Amazon Data Lifecycle Manager console, then you must include this parameter and specify either the default values or the new values that you require. You can't omit this parameter or set its values to null.</p> </note>",
                    ),
                  ),
                ]),
                EventSource: v.intersect([
                  EventSourceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' <b>[Event-based policies only]</b> The event that activates the event-based policy.',
                    ),
                  ),
                ]),
                Actions: v.intersect([
                  ActionListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' <b>[Event-based policies only]</b> The actions to be performed when the event-based policy is activated. You can specify only one action per policy.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              ' <b>[All policy types]</b> Specifies the configuration of a lifecycle policy.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
