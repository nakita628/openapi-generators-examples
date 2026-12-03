import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AbandonReleaseResponseSchema,
  AdvanceRolloutResponseSchema,
  AnthosClusterSchema,
  ApproveRolloutResponseSchema,
  BuildArtifactSchema,
  CloudRunLocationSchema,
  DeliveryPipelineSchema,
  EmptySchema,
  ExecutionConfigSchema,
  GkeClusterSchema,
  IgnoreJobResponseSchema,
  ListDeliveryPipelinesResponseSchema,
  ListJobRunsResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListReleasesResponseSchema,
  ListRolloutsResponseSchema,
  ListTargetsResponseSchema,
  MetadataSchema,
  MultiTargetSchema,
  OperationSchema,
  PhaseSchema,
  PipelineConditionSchema,
  PolicySchema,
  ReleaseConditionSchema,
  RetryJobResponseSchema,
  SerialPipelineSchema,
  TargetArtifactSchema,
  TargetRenderSchema,
  TargetSchema,
  TerminateJobRunResponseSchema,
  TestIamPermissionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(TargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'allowMissing?': 'boolean',
        'etag?': 'string',
        'requestId?': 'string',
        'validateOnly?': 'boolean',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'allowMissing?': 'boolean',
        'requestId?': 'string',
        'updateMask?': 'string',
        'validateOnly?': 'boolean',
        'annotations?': type({ '[string]': 'string' }).describe(
          'Optional. User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
        ),
        'anthosCluster?': AnthosClusterSchema.describe('Information specifying an Anthos Cluster.'),
        'createTime?': type('string').describe(
          'Output only. Time at which the `Target` was created.',
        ),
        'description?': type('string').describe(
          'Optional. Description of the `Target`. Max length is 255 characters.',
        ),
        'etag?': type('string').describe(
          'Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
        ),
        'executionConfigs?': type(ExecutionConfigSchema)
          .array()
          .describe(
            'Configurations for all execution that relates to this `Target`. Each `ExecutionEnvironmentUsage` value may only be used in a single configuration; using the same value multiple times is an error. When one or more configurations are specified, they must include the `RENDER` and `DEPLOY` `ExecutionEnvironmentUsage` values. When no configurations are specified, execution will use the default specified in `DefaultPool`.',
          ),
        'gke?': GkeClusterSchema.describe('Information specifying a GKE Cluster.'),
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional. Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
        ),
        'multiTarget?': MultiTargetSchema.describe('Information specifying a multiTarget.'),
        'requireApproval?': type('boolean').describe(
          'Optional. Whether or not the `Target` requires approval.',
        ),
        'run?': CloudRunLocationSchema.describe(
          'Information specifying a Cloud Run deployment target.',
        ),
        'targetId?': type('string').describe('Output only. Resource id of the `Target`.'),
        'uid?': type('string').describe('Output only. Unique identifier of the `Target`.'),
        'updateTime?': type('string').describe(
          'Output only. Most recent time at which the `Target` was updated.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameOperations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameAbandon: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(AbandonReleaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameAdvance: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'phaseId?': type('string').describe('Required. The phase ID to advance the `Rollout` to.'),
      }),
    )
    .output(AdvanceRolloutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameApprove: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'approved?': type('boolean').describe('Required. True = approve; false = reject'),
      }),
    )
    .output(ApproveRolloutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCancel: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameTerminate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(TerminateJobRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDeliveryPipelines: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListDeliveryPipelinesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDeliveryPipelines: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'deliveryPipelineId?': 'string',
        'requestId?': 'string',
        'validateOnly?': 'boolean',
        'annotations?': type({ '[string]': 'string' }).describe(
          'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy.',
        ),
        'condition?': PipelineConditionSchema.describe(
          'Output only. Information around the state of the Delivery Pipeline.',
        ),
        'createTime?': type('string').describe(
          'Output only. Time at which the pipeline was created.',
        ),
        'description?': type('string').describe(
          'Description of the `DeliveryPipeline`. Max length is 255 characters.',
        ),
        'etag?': type('string').describe(
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
        ),
        'name?': type('string').describe(
          'Optional. Name of the `DeliveryPipeline`. Format is projects/{project}/ locations/{location}/deliveryPipelines/a-z{0,62}.',
        ),
        'serialPipeline?': SerialPipelineSchema.describe(
          'SerialPipeline defines a sequential set of stages for a `DeliveryPipeline`.',
        ),
        'suspended?': type('boolean').describe(
          'When suspended, no new releases or rollouts can be created, but in-progress ones will complete.',
        ),
        'uid?': type('string').describe(
          'Output only. Unique identifier of the `DeliveryPipeline`.',
        ),
        'updateTime?': type('string').describe(
          'Output only. Most recent time at which the pipeline was updated.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentJobRuns: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListJobRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentReleases: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListReleasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentReleases: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'releaseId?': 'string',
        'requestId?': 'string',
        'validateOnly?': 'boolean',
        'abandoned?': type('boolean').describe(
          'Output only. Indicates whether this is an abandoned release.',
        ),
        'annotations?': type({ '[string]': 'string' }).describe(
          'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
        ),
        'buildArtifacts?': type(BuildArtifactSchema)
          .array()
          .describe('List of artifacts to pass through to Skaffold command.'),
        'condition?': ReleaseConditionSchema.describe(
          'Output only. Information around the state of the Release.',
        ),
        'createTime?': type('string').describe(
          'Output only. Time at which the `Release` was created.',
        ),
        'deliveryPipelineSnapshot?': DeliveryPipelineSchema.describe(
          'Output only. Snapshot of the parent pipeline taken at release creation time.',
        ),
        'description?': type('string').describe(
          'Description of the `Release`. Max length is 255 characters.',
        ),
        'etag?': type('string').describe(
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
        ),
        'name?': type('string').describe(
          'Optional. Name of the `Release`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/a-z{0,62}.',
        ),
        'renderEndTime?': type('string').describe(
          'Output only. Time at which the render completed.',
        ),
        'renderStartTime?': type('string').describe('Output only. Time at which the render began.'),
        'renderState?': type(
          "'RENDER_STATE_UNSPECIFIED' | 'SUCCEEDED' | 'FAILED' | 'IN_PROGRESS'",
        ).describe('Output only. Current state of the render operation.'),
        'skaffoldConfigPath?': type('string').describe(
          'Filepath of the Skaffold config inside of the config URI.',
        ),
        'skaffoldConfigUri?': type('string').describe(
          'Cloud Storage URI of tar.gz archive containing Skaffold configuration.',
        ),
        'skaffoldVersion?': type('string').describe(
          'The Skaffold version to use when operating on this release, such as "1.20.0". Not all versions are valid; Google Cloud Deploy supports a specific set of versions. If unset, the most recent supported Skaffold version will be used.',
        ),
        'targetArtifacts?': type({ '[string]': TargetArtifactSchema }).describe(
          'Output only. Map from target ID to the target artifacts created during the render operation.',
        ),
        'targetRenders?': type({ '[string]': TargetRenderSchema }).describe(
          'Output only. Map from target ID to details of the render operation for that target.',
        ),
        'targetSnapshots?': type(TargetSchema)
          .array()
          .describe('Output only. Snapshot of the targets taken at release creation time.'),
        'uid?': type('string').describe('Output only. Unique identifier of the `Release`.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentRollouts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListRolloutsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentRollouts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'requestId?': 'string',
        'rolloutId?': 'string',
        'startingPhaseId?': 'string',
        'validateOnly?': 'boolean',
        'annotations?': type({ '[string]': 'string' }).describe(
          'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
        ),
        'approvalState?': type(
          "'APPROVAL_STATE_UNSPECIFIED' | 'NEEDS_APPROVAL' | 'DOES_NOT_NEED_APPROVAL' | 'APPROVED' | 'REJECTED'",
        ).describe('Output only. Approval state of the `Rollout`.'),
        'approveTime?': type('string').describe(
          'Output only. Time at which the `Rollout` was approved.',
        ),
        'controllerRollout?': type('string').describe(
          'Output only. Name of the `ControllerRollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
        ),
        'createTime?': type('string').describe(
          'Output only. Time at which the `Rollout` was created.',
        ),
        'deployEndTime?': type('string').describe(
          'Output only. Time at which the `Rollout` finished deploying.',
        ),
        'deployFailureCause?': type(
          "'FAILURE_CAUSE_UNSPECIFIED' | 'CLOUD_BUILD_UNAVAILABLE' | 'EXECUTION_FAILED' | 'DEADLINE_EXCEEDED' | 'RELEASE_FAILED' | 'RELEASE_ABANDONED' | 'VERIFICATION_CONFIG_NOT_FOUND' | 'CLOUD_BUILD_REQUEST_FAILED'",
        ).describe(
          'Output only. The reason this rollout failed. This will always be unspecified while the rollout is in progress.',
        ),
        'deployStartTime?': type('string').describe(
          'Output only. Time at which the `Rollout` started deploying.',
        ),
        'deployingBuild?': type('string').describe(
          'Output only. The resource name of the Cloud Build `Build` object that is used to deploy the Rollout. Format is `projects/{project}/locations/{location}/builds/{build}`.',
        ),
        'description?': type('string').describe(
          'Description of the `Rollout` for user purposes. Max length is 255 characters.',
        ),
        'enqueueTime?': type('string').describe(
          'Output only. Time at which the `Rollout` was enqueued.',
        ),
        'etag?': type('string').describe(
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
        ),
        'failureReason?': type('string').describe(
          'Output only. Additional information about the rollout failure, if available.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
        ),
        'metadata?': MetadataSchema.describe(
          'Output only. Metadata contains information about the rollout.',
        ),
        'name?': type('string').describe(
          'Optional. Name of the `Rollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
        ),
        'phases?': type(PhaseSchema)
          .array()
          .describe('Output only. The phases that represent the workflows of this `Rollout`.'),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'SUCCEEDED' | 'FAILED' | 'IN_PROGRESS' | 'PENDING_APPROVAL' | 'APPROVAL_REJECTED' | 'PENDING' | 'PENDING_RELEASE' | 'CANCELLING' | 'CANCELLED' | 'HALTED'",
        ).describe('Output only. Current state of the `Rollout`.'),
        'targetId?': type('string').describe(
          'Required. The ID of Target to which this `Rollout` is deploying.',
        ),
        'uid?': type('string').describe('Output only. Unique identifier of the `Rollout`.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentTargets: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListTargetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentTargets: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'requestId?': 'string',
        'targetId?': 'string',
        'validateOnly?': 'boolean',
        'annotations?': type({ '[string]': 'string' }).describe(
          'Optional. User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
        ),
        'anthosCluster?': AnthosClusterSchema.describe('Information specifying an Anthos Cluster.'),
        'createTime?': type('string').describe(
          'Output only. Time at which the `Target` was created.',
        ),
        'description?': type('string').describe(
          'Optional. Description of the `Target`. Max length is 255 characters.',
        ),
        'etag?': type('string').describe(
          'Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
        ),
        'executionConfigs?': type(ExecutionConfigSchema)
          .array()
          .describe(
            'Configurations for all execution that relates to this `Target`. Each `ExecutionEnvironmentUsage` value may only be used in a single configuration; using the same value multiple times is an error. When one or more configurations are specified, they must include the `RENDER` and `DEPLOY` `ExecutionEnvironmentUsage` values. When no configurations are specified, execution will use the default specified in `DefaultPool`.',
          ),
        'gke?': GkeClusterSchema.describe('Information specifying a GKE Cluster.'),
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional. Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
        ),
        'multiTarget?': MultiTargetSchema.describe('Information specifying a multiTarget.'),
        'name?': type('string').describe(
          'Optional. Name of the `Target`. Format is projects/{project}/locations/{location}/targets/a-z{0,62}.',
        ),
        'requireApproval?': type('boolean').describe(
          'Optional. Whether or not the `Target` requires approval.',
        ),
        'run?': CloudRunLocationSchema.describe(
          'Information specifying a Cloud Run deployment target.',
        ),
        'uid?': type('string').describe('Output only. Unique identifier of the `Target`.'),
        'updateTime?': type('string').describe(
          'Output only. Most recent time at which the `Target` was updated.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResourceGetIamPolicy: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'options.requestedPolicyVersion?': 'number.integer',
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceSetIamPolicy: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'policy?': PolicySchema.describe(
          'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
        'updateMask?': type('string').describe(
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceTestIamPermissions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'permissions?': type('string[]').describe(
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
        ),
      }),
    )
    .output(TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RolloutIgnoreJob: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        rollout: 'string',
        'jobId?': type('string').describe('Required. The job ID for the Job to ignore.'),
        'phaseId?': type('string').describe('Required. The phase ID the Job to ignore belongs to.'),
      }),
    )
    .output(IgnoreJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RolloutRetryJob: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        rollout: 'string',
        'jobId?': type('string').describe('Required. The job ID for the Job to retry.'),
        'phaseId?': type('string').describe('Required. The phase ID the Job to retry belongs to.'),
      }),
    )
    .output(RetryJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
