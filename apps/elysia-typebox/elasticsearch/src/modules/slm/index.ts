import { Elysia } from 'elysia'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesDateTimeSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesIdSchema,
  TypesIndexNameSchema,
  TypesIndicesSchema,
  TypesLifecycleOperationModeSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesUnitMillisSchema,
  TypesUuidSchema,
  TypesVersionNumberSchema,
  SlmTypesConfigurationSchema,
  SlmTypesInProgressSchema,
  SlmTypesInvocationSchema,
  SlmTypesPolicySchema,
  SlmTypesRetentionSchema,
  SlmTypesSnapshotLifecycleSchema,
  SlmTypesSnapshotPolicyStatsSchema,
  SlmTypesStatisticsSchema,
  WatcherTypesCronExpressionSchema,
} from '../../components/schemas'
import { SlmModel } from './model'

export const slm = new Elysia()
  .model({
    TypesAcknowledgedResponseBase: TypesAcknowledgedResponseBaseSchema,
    TypesDateTime: TypesDateTimeSchema,
    TypesDuration: TypesDurationSchema,
    TypesDurationValueUnitMillis: TypesDurationValueUnitMillisSchema,
    TypesEpochTimeUnitMillis: TypesEpochTimeUnitMillisSchema,
    TypesId: TypesIdSchema,
    TypesIndexName: TypesIndexNameSchema,
    TypesIndices: TypesIndicesSchema,
    TypesLifecycleOperationMode: TypesLifecycleOperationModeSchema,
    TypesMetadata: TypesMetadataSchema,
    TypesName: TypesNameSchema,
    TypesUnitMillis: TypesUnitMillisSchema,
    TypesUuid: TypesUuidSchema,
    TypesVersionNumber: TypesVersionNumberSchema,
    SlmTypesConfiguration: SlmTypesConfigurationSchema,
    SlmTypesInProgress: SlmTypesInProgressSchema,
    SlmTypesInvocation: SlmTypesInvocationSchema,
    SlmTypesPolicy: SlmTypesPolicySchema,
    SlmTypesRetention: SlmTypesRetentionSchema,
    SlmTypesSnapshotLifecycle: SlmTypesSnapshotLifecycleSchema,
    SlmTypesSnapshotPolicyStats: SlmTypesSnapshotPolicyStatsSchema,
    SlmTypesStatistics: SlmTypesStatisticsSchema,
    WatcherTypesCronExpression: WatcherTypesCronExpressionSchema,
  })
  .get('/_slm/policy/:policy_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SlmModel.slmGetLifecycleParams,
    query: SlmModel.slmGetLifecycleQuery,
    response: { 200: SlmModel.slmGetLifecycleResponse200 },
    detail: {
      tags: ['slm'],
      summary: 'Get policy information',
      description:
        'Get snapshot lifecycle policy definitions and information about the latest snapshot attempts.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
      operationId: 'slm-get-lifecycle',
    },
  })
  .put('/_slm/policy/:policy_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SlmModel.slmPutLifecycleParams,
    query: SlmModel.slmPutLifecycleQuery,
    body: SlmModel.slmPutLifecycleBody,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['slm'],
      summary: 'Create or update a policy',
      description:
        'Create or update a snapshot lifecycle policy.\nIf the policy already exists, this request increments the policy version.\nOnly the latest version of a policy is stored.\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage_slm`\n',
      operationId: 'slm-put-lifecycle',
    },
  })
  .delete('/_slm/policy/:policy_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SlmModel.slmDeleteLifecycleParams,
    query: SlmModel.slmDeleteLifecycleQuery,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['slm'],
      summary: 'Delete a policy',
      description:
        'Delete a snapshot lifecycle policy definition.\nThis operation prevents any future snapshots from being taken but does not cancel in-progress snapshots or remove previously-taken snapshots.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
      operationId: 'slm-delete-lifecycle',
    },
  })
  .put('/_slm/policy/:policy_id/_execute', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SlmModel.slmExecuteLifecycleParams,
    query: SlmModel.slmExecuteLifecycleQuery,
    response: { 200: SlmModel.slmExecuteLifecycleResponse200 },
    detail: {
      tags: ['slm'],
      summary: 'Run a policy',
      description:
        'Immediately create a snapshot according to the snapshot lifecycle policy without waiting for the scheduled time.\nThe snapshot policy is normally applied according to its schedule, but you might want to manually run a policy before performing an upgrade or other maintenance.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
      operationId: 'slm-execute-lifecycle',
    },
  })
  .post('/_slm/_execute_retention', ({ query }) => { throw new Error('Not implemented') }, {
    query: SlmModel.slmExecuteRetentionQuery,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['slm'],
      summary: 'Run a retention policy',
      description:
        'Manually apply the retention policy to force immediate removal of snapshots that are expired according to the snapshot lifecycle policy retention rules.\nThe retention policy is normally applied according to its schedule.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
      operationId: 'slm-execute-retention',
    },
  })
  .get('/_slm/policy', ({ query }) => { throw new Error('Not implemented') }, {
    query: SlmModel.slmGetLifecycle1Query,
    response: { 200: SlmModel.slmGetLifecycle1Response200 },
    detail: {
      tags: ['slm'],
      summary: 'Get policy information',
      description:
        'Get snapshot lifecycle policy definitions and information about the latest snapshot attempts.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
      operationId: 'slm-get-lifecycle-1',
    },
  })
  .get('/_slm/stats', ({ query }) => { throw new Error('Not implemented') }, {
    query: SlmModel.slmGetStatsQuery,
    response: { 200: SlmModel.slmGetStatsResponse200 },
    detail: {
      tags: ['slm'],
      summary: 'Get snapshot lifecycle management statistics',
      description:
        'Get global and policy-level statistics about actions taken by snapshot lifecycle management.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
      operationId: 'slm-get-stats',
    },
  })
  .get('/_slm/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: SlmModel.slmGetStatusQuery,
    response: { 200: SlmModel.slmGetStatusResponse200 },
    detail: {
      tags: ['slm'],
      summary: 'Get the snapshot lifecycle management status',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `read_slm`\n',
      operationId: 'slm-get-status',
    },
  })
  .post('/_slm/start', ({ query }) => { throw new Error('Not implemented') }, {
    query: SlmModel.slmStartQuery,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['slm'],
      summary: 'Start snapshot lifecycle management',
      description:
        'Snapshot lifecycle management (SLM) starts automatically when a cluster is formed.\nManually starting SLM is necessary only if it has been stopped using the stop SLM API.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
      operationId: 'slm-start',
    },
  })
  .post('/_slm/stop', ({ query }) => { throw new Error('Not implemented') }, {
    query: SlmModel.slmStopQuery,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['slm'],
      summary: 'Stop snapshot lifecycle management',
      description:
        'Stop all snapshot lifecycle management (SLM) operations and the SLM plugin.\nThis API is useful when you are performing maintenance on a cluster and need to prevent SLM from performing any actions on your data streams or indices.\nStopping SLM does not stop any snapshots that are in progress.\nYou can manually trigger snapshots with the run snapshot lifecycle policy API even if SLM is stopped.\n\nThe API returns a response as soon as the request is acknowledged, but the plugin might continue to run until in-progress operations complete and it can be safely stopped.\nUse the get snapshot lifecycle management status API to see if SLM is running.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
      operationId: 'slm-stop',
    },
  })
