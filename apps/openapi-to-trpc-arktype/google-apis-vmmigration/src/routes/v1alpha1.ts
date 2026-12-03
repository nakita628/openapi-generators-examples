import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AvailableUpdatesSchema,
  AwsSourceDetailsSchema,
  AwsSourceVmDetailsSchema,
  CloneJobSchema,
  CloneStepSchema,
  ComputeEngineTargetDefaultsSchema,
  ComputeEngineTargetDetailsSchema,
  CutoverForecastSchema,
  CutoverJobSchema,
  CutoverStepSchema,
  FetchInventoryResponseSchema,
  ListCloneJobsResponseSchema,
  ListCutoverJobsResponseSchema,
  ListDatacenterConnectorsResponseSchema,
  ListGroupsResponseSchema,
  ListLocationsResponseSchema,
  ListMigratingVmsResponseSchema,
  ListOperationsResponseSchema,
  ListReplicationCyclesResponseSchema,
  ListSourcesResponseSchema,
  ListTargetProjectsResponseSchema,
  ListUtilizationReportsResponseSchema,
  OperationSchema,
  ReplicationCycleSchema,
  ReplicationSyncSchema,
  SchedulePolicySchema,
  StatusSchema,
  TargetProjectSchema,
  TargetVMDetailsSchema,
  UpgradeStatusSchema,
  VmUtilizationInfoSchema,
  VmwareSourceDetailsSchema,
} from '../components'

const t = initTRPC.create()

export const v1alpha1Router = t.router({
  postV1alpha1DatacenterConnectorUpgradeAppliance: t.procedure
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
        datacenterConnector: 'string',
        'requestId?': type('string').describe(
          'A request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1GroupAddGroupMigration: t.procedure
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
        group: 'string',
        'migratingVm?': type('string').describe('The full path name of the MigratingVm to add.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1GroupRemoveGroupMigration: t.procedure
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
        group: 'string',
        'migratingVm?': type('string').describe('The MigratingVm to remove.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1MigratingVmFinalizeMigration: t.procedure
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
        migratingVm: 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1MigratingVmPauseMigration: t.procedure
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
        migratingVm: 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1MigratingVmResumeMigration: t.procedure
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
        migratingVm: 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1MigratingVmStartMigration: t.procedure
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
        migratingVm: 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1Name: t.procedure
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
        'view?': "'UTILIZATION_REPORT_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'",
      }),
    )
    .output(TargetProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1alpha1Name: t.procedure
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
        'requestId?': 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1alpha1Name: t.procedure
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
        'requestId?': 'string',
        'updateMask?': 'string',
        'createTime?': type('string').describe(
          'Output only. The time this target project resource was created (not related to when the Compute Engine project it points to was created).',
        ),
        'description?': type('string').describe("The target project's description."),
        'project?': type('string').describe('The target project ID (number) or project name.'),
        'updateTime?': type('string').describe(
          'Output only. The last time the target project resource was updated.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1NameLocations: t.procedure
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
  getV1alpha1NameOperations: t.procedure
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
  postV1alpha1NameCancel: t.procedure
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentCloneJobs: t.procedure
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
    .output(ListCloneJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentCloneJobs: t.procedure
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
        'cloneJobId?': 'string',
        'requestId?': 'string',
        'computeEngineTargetDetails?': ComputeEngineTargetDetailsSchema.describe(
          'Output only. Details of the target VM in Compute Engine.',
        ),
        'computeEngineVmDetails?': TargetVMDetailsSchema.describe(
          'Output only. Details of the VM in Compute Engine. Deprecated: Use compute_engine_target_details instead.',
        ),
        'createTime?': type('string').describe(
          'Output only. The time the clone job was created (as an API call, not when it was actually created in the target).',
        ),
        'endTime?': type('string').describe('Output only. The time the clone job was ended.'),
        'error?': StatusSchema.describe(
          "Output only. Provides details for the errors that led to the Clone Job's state.",
        ),
        'name?': type('string').describe('Output only. The name of the clone.'),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'PENDING' | 'ACTIVE' | 'FAILED' | 'SUCCEEDED' | 'CANCELLED' | 'CANCELLING' | 'ADAPTING_OS'",
        ).describe('Output only. State of the clone job.'),
        'stateTime?': type('string').describe('Output only. The time the state was last updated.'),
        'steps?': type(CloneStepSchema)
          .array()
          .describe('Output only. The clone steps list representing its progress.'),
        'targetDetails?': TargetVMDetailsSchema.describe(
          'Output only. Details of the VM to create as the target of this clone job. Deprecated: Use compute_engine_target_details instead.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentCutoverJobs: t.procedure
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
    .output(ListCutoverJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentCutoverJobs: t.procedure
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
        'cutoverJobId?': 'string',
        'requestId?': 'string',
        'computeEngineTargetDetails?': ComputeEngineTargetDetailsSchema.describe(
          'Output only. Details of the target VM in Compute Engine.',
        ),
        'computeEngineVmDetails?': TargetVMDetailsSchema.describe(
          'Output only. Details of the VM in Compute Engine. Deprecated: Use compute_engine_target_details instead.',
        ),
        'createTime?': type('string').describe(
          'Output only. The time the cutover job was created (as an API call, not when it was actually created in the target).',
        ),
        'endTime?': type('string').describe('Output only. The time the cutover job had finished.'),
        'error?': StatusSchema.describe(
          "Output only. Provides details for the errors that led to the Cutover Job's state.",
        ),
        'name?': type('string').describe('Output only. The name of the cutover job.'),
        'progress?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Output only. The current progress in percentage of the cutover job.',
        ),
        'progressPercent?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Output only. The current progress in percentage of the cutover job.'),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'PENDING' | 'FAILED' | 'SUCCEEDED' | 'CANCELLED' | 'CANCELLING' | 'ACTIVE' | 'ADAPTING_OS'",
        ).describe('Output only. State of the cutover job.'),
        'stateMessage?': type('string').describe(
          'Output only. A message providing possible extra details about the current state.',
        ),
        'stateTime?': type('string').describe('Output only. The time the state was last updated.'),
        'steps?': type(CutoverStepSchema)
          .array()
          .describe('Output only. The cutover steps list representing its progress.'),
        'targetDetails?': TargetVMDetailsSchema.describe(
          'Output only. Details of the VM to create as the target of this cutover job. Deprecated: Use compute_engine_target_details instead.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentDatacenterConnectors: t.procedure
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
    .output(ListDatacenterConnectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentDatacenterConnectors: t.procedure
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
        'datacenterConnectorId?': 'string',
        'requestId?': 'string',
        'applianceInfrastructureVersion?': type('string').describe(
          'Output only. Appliance OVA version. This is the OVA which is manually installed by the user and contains the infrastructure for the automatically updatable components on the appliance.',
        ),
        'applianceSoftwareVersion?': type('string').describe(
          'Output only. Appliance last installed update bundle version. This is the version of the automatically updatable components on the appliance.',
        ),
        'availableVersions?': AvailableUpdatesSchema.describe(
          'Output only. The available versions for updating this appliance.',
        ),
        'bucket?': type('string').describe(
          'Output only. The communication channel between the datacenter connector and Google Cloud.',
        ),
        'createTime?': type('string').describe(
          'Output only. The time the connector was created (as an API call, not when it was actually installed).',
        ),
        'error?': StatusSchema.describe(
          'Output only. Provides details on the state of the Datacenter Connector in case of an error.',
        ),
        'name?': type('string').describe("Output only. The connector's name."),
        'registrationId?': type('string').describe(
          'Immutable. A unique key for this connector. This key is internal to the OVA connector and is supplied with its creation during the registration process and can not be modified.',
        ),
        'serviceAccount?': type('string').describe(
          'The service account to use in the connector when communicating with the cloud.',
        ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'PENDING' | 'OFFLINE' | 'FAILED' | 'ACTIVE'",
        ).describe(
          'Output only. State of the DatacenterConnector, as determined by the health checks.',
        ),
        'stateTime?': type('string').describe('Output only. The time the state was last set.'),
        'updateTime?': type('string').describe(
          'Output only. The last time the connector was updated with an API call.',
        ),
        'upgradeStatus?': UpgradeStatusSchema.describe(
          'Output only. The status of the current / last upgradeAppliance operation.',
        ),
        'version?': type('string').describe(
          'The version running in the DatacenterConnector. This is supplied by the OVA connector during the registration process and can not be modified.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentGroups: t.procedure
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
    .output(ListGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentGroups: t.procedure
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
        'groupId?': 'string',
        'requestId?': 'string',
        'createTime?': type('string').describe('Output only. The create time timestamp.'),
        'description?': type('string').describe('User-provided description of the group.'),
        'displayName?': type('string').describe(
          'Display name is a user defined name for this group which can be updated.',
        ),
        'name?': type('string').describe('Output only. The Group name.'),
        'updateTime?': type('string').describe('Output only. The update time timestamp.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentMigratingVms: t.procedure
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
        'view?':
          "'MIGRATING_VM_VIEW_UNSPECIFIED' | 'MIGRATING_VM_VIEW_BASIC' | 'MIGRATING_VM_VIEW_FULL'",
      }),
    )
    .output(ListMigratingVmsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentMigratingVms: t.procedure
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
        'migratingVmId?': 'string',
        'requestId?': 'string',
        'awsSourceVmDetails?': AwsSourceVmDetailsSchema.describe(
          'Output only. Details of the VM from an AWS source.',
        ),
        'computeEngineTargetDefaults?': ComputeEngineTargetDefaultsSchema.describe(
          'Details of the target VM in Compute Engine.',
        ),
        'computeEngineVmDefaults?': TargetVMDetailsSchema.describe(
          'Details of the VM in Compute Engine. Deprecated: Use compute_engine_target_defaults instead.',
        ),
        'createTime?': type('string').describe(
          'Output only. The time the migrating VM was created (this refers to this resource and not to the time it was installed in the source).',
        ),
        'currentSyncInfo?': ReplicationCycleSchema.describe(
          'Output only. Details of the current running replication cycle.',
        ),
        'cutoverForecast?': CutoverForecastSchema.describe(
          'Output only. Provides details of future CutoverJobs of a MigratingVm. Set to empty when cutover forecast is unavailable.',
        ),
        'description?': type('string').describe(
          'The description attached to the migrating VM by the user.',
        ),
        'displayName?': type('string').describe(
          'The display name attached to the MigratingVm by the user.',
        ),
        'error?': StatusSchema.describe(
          'Output only. Provides details on the state of the Migrating VM in case of an error in replication.',
        ),
        'group?': type('string').describe(
          'Output only. The group this migrating vm is included in, if any. The group is represented by the full path of the appropriate Group resource.',
        ),
        'labels?': type({ '[string]': 'string' }).describe('The labels of the migrating VM.'),
        'lastReplicationCycle?': ReplicationCycleSchema.describe(
          'Output only. Details of the last replication cycle. This will be updated whenever a replication cycle is finished and is not to be confused with last_sync which is only updated on successful replication cycles.',
        ),
        'lastSync?': ReplicationSyncSchema.describe(
          'Output only. The most updated snapshot created time in the source that finished replication.',
        ),
        'name?': type('string').describe('Output only. The identifier of the MigratingVm.'),
        'policy?': SchedulePolicySchema.describe('The replication schedule policy.'),
        'recentCloneJobs?': type(CloneJobSchema)
          .array()
          .describe(
            'Output only. The recent clone jobs performed on the migrating VM. This field holds the vm\'s last completed clone job and the vm\'s running clone job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.',
          ),
        'recentCutoverJobs?': type(CutoverJobSchema)
          .array()
          .describe(
            'Output only. The recent cutover jobs performed on the migrating VM. This field holds the vm\'s last completed cutover job and the vm\'s running cutover job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.',
          ),
        'sourceVmId?': type('string').describe(
          "The unique ID of the VM in the source. The VM's name in vSphere can be changed, so this is not the VM's name but rather its moRef id. This id is of the form vm-.",
        ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'PENDING' | 'READY' | 'FIRST_SYNC' | 'ACTIVE' | 'CUTTING_OVER' | 'CUTOVER' | 'FINAL_SYNC' | 'PAUSED' | 'FINALIZING' | 'FINALIZED' | 'ERROR'",
        ).describe('Output only. State of the MigratingVm.'),
        'stateTime?': type('string').describe(
          'Output only. The last time the migrating VM state was updated.',
        ),
        'targetDefaults?': TargetVMDetailsSchema.describe(
          'The default configuration of the target VM that will be created in Google Cloud as a result of the migration. Deprecated: Use compute_engine_target_defaults instead.',
        ),
        'updateTime?': type('string').describe(
          'Output only. The last time the migrating VM resource was updated.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentReplicationCycles: t.procedure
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
    .output(ListReplicationCyclesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentSources: t.procedure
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
    .output(ListSourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentSources: t.procedure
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
        'sourceId?': 'string',
        'aws?': AwsSourceDetailsSchema.describe('AWS type source details.'),
        'createTime?': type('string').describe('Output only. The create time timestamp.'),
        'description?': type('string').describe('User-provided description of the source.'),
        'error?': StatusSchema.describe(
          'Output only. Provides details on the state of the Source in case of an error.',
        ),
        'labels?': type({ '[string]': 'string' }).describe('The labels of the source.'),
        'name?': type('string').describe('Output only. The Source name.'),
        'updateTime?': type('string').describe('Output only. The update time timestamp.'),
        'vmware?': VmwareSourceDetailsSchema.describe('Vmware type source details.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentTargetProjects: t.procedure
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
    .output(ListTargetProjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentTargetProjects: t.procedure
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
        'targetProjectId?': 'string',
        'createTime?': type('string').describe(
          'Output only. The time this target project resource was created (not related to when the Compute Engine project it points to was created).',
        ),
        'description?': type('string').describe("The target project's description."),
        'name?': type('string').describe('Output only. The name of the target project.'),
        'project?': type('string').describe('The target project ID (number) or project name.'),
        'updateTime?': type('string').describe(
          'Output only. The last time the target project resource was updated.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentUtilizationReports: t.procedure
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
        'view?': "'UTILIZATION_REPORT_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'",
      }),
    )
    .output(ListUtilizationReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentUtilizationReports: t.procedure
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
        'utilizationReportId?': 'string',
        'createTime?': type('string').describe(
          'Output only. The time the report was created (this refers to the time of the request, not the time the report creation completed).',
        ),
        'displayName?': type('string').describe(
          'The report display name, as assigned by the user.',
        ),
        'error?': StatusSchema.describe(
          'Output only. Provides details on the state of the report in case of an error.',
        ),
        'frameEndTime?': type('string').describe(
          'Output only. The point in time when the time frame ends. Notice that the time frame is counted backwards. For instance if the "frame_end_time" value is 2021/01/20 and the time frame is WEEK then the report covers the week between 2021/01/20 and 2021/01/14.',
        ),
        'name?': type('string').describe('Output only. The report unique name.'),
        'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'SUCCEEDED' | 'FAILED'").describe(
          'Output only. Current state of the report.',
        ),
        'stateTime?': type('string').describe('Output only. The time the state was last set.'),
        'timeFrame?': type("'TIME_FRAME_UNSPECIFIED' | 'WEEK' | 'MONTH' | 'YEAR'").describe(
          'Time frame of the report.',
        ),
        'vmCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Output only. Total number of VMs included in the report.',
        ),
        'vms?': type(VmUtilizationInfoSchema)
          .array()
          .describe(
            'List of utilization information per VM. When sent as part of the request, the "vm_id" field is used in order to specify which VMs to include in the report. In that case all other fields are ignored.',
          ),
        'vmsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Output only. Total number of VMs included in the report.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1SourceFetchInventory: t.procedure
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
        source: 'string',
        'forceRefresh?': 'boolean',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(FetchInventoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
