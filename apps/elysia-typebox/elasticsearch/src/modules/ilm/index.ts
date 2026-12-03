import { Elysia } from 'elysia'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesByteSizeSchema,
  TypesDateTimeSchema,
  TypesDurationSchema,
  TypesDurationLargeSchema,
  TypesDurationValueUnitMillisSchema,
  TypesEmptyObjectSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesIndexNameSchema,
  TypesIndicesSchema,
  TypesLifecycleOperationModeSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesUnitMillisSchema,
  TypesVersionNumberSchema,
  IlmTypesActionsSchema,
  IlmTypesAllocateActionSchema,
  IlmTypesDeleteActionSchema,
  IlmTypesDownsampleActionSchema,
  IlmTypesForceMergeActionSchema,
  IlmTypesMigrateActionSchema,
  IlmTypesPhaseSchema,
  IlmTypesPhasesSchema,
  IlmTypesPolicySchema,
  IlmTypesRolloverActionSchema,
  IlmTypesSearchableSnapshotActionSchema,
  IlmTypesSetPriorityActionSchema,
  IlmTypesShrinkActionSchema,
  IlmTypesWaitForSnapshotActionSchema,
  IlmExplainLifecycleLifecycleExplainSchema,
  IlmExplainLifecycleLifecycleExplainManagedSchema,
  IlmExplainLifecycleLifecycleExplainPhaseExecutionSchema,
  IlmExplainLifecycleLifecycleExplainUnmanagedSchema,
  IlmGetLifecycleLifecycleSchema,
  IlmMoveToStepStepKeySchema,
} from '../../components/schemas'
import { IlmModel } from './model'

export const ilm = new Elysia()
  .model({
    TypesAcknowledgedResponseBase: TypesAcknowledgedResponseBaseSchema,
    TypesByteSize: TypesByteSizeSchema,
    TypesDateTime: TypesDateTimeSchema,
    TypesDuration: TypesDurationSchema,
    TypesDurationLarge: TypesDurationLargeSchema,
    TypesDurationValueUnitMillis: TypesDurationValueUnitMillisSchema,
    TypesEmptyObject: TypesEmptyObjectSchema,
    TypesEpochTimeUnitMillis: TypesEpochTimeUnitMillisSchema,
    TypesIndexName: TypesIndexNameSchema,
    TypesIndices: TypesIndicesSchema,
    TypesLifecycleOperationMode: TypesLifecycleOperationModeSchema,
    TypesMetadata: TypesMetadataSchema,
    TypesName: TypesNameSchema,
    TypesUnitMillis: TypesUnitMillisSchema,
    TypesVersionNumber: TypesVersionNumberSchema,
    IlmTypesActions: IlmTypesActionsSchema,
    IlmTypesAllocateAction: IlmTypesAllocateActionSchema,
    IlmTypesDeleteAction: IlmTypesDeleteActionSchema,
    IlmTypesDownsampleAction: IlmTypesDownsampleActionSchema,
    IlmTypesForceMergeAction: IlmTypesForceMergeActionSchema,
    IlmTypesMigrateAction: IlmTypesMigrateActionSchema,
    IlmTypesPhase: IlmTypesPhaseSchema,
    IlmTypesPhases: IlmTypesPhasesSchema,
    IlmTypesPolicy: IlmTypesPolicySchema,
    IlmTypesRolloverAction: IlmTypesRolloverActionSchema,
    IlmTypesSearchableSnapshotAction: IlmTypesSearchableSnapshotActionSchema,
    IlmTypesSetPriorityAction: IlmTypesSetPriorityActionSchema,
    IlmTypesShrinkAction: IlmTypesShrinkActionSchema,
    IlmTypesWaitForSnapshotAction: IlmTypesWaitForSnapshotActionSchema,
    IlmExplainLifecycleLifecycleExplain: IlmExplainLifecycleLifecycleExplainSchema,
    IlmExplainLifecycleLifecycleExplainManaged: IlmExplainLifecycleLifecycleExplainManagedSchema,
    IlmExplainLifecycleLifecycleExplainPhaseExecution:
      IlmExplainLifecycleLifecycleExplainPhaseExecutionSchema,
    IlmExplainLifecycleLifecycleExplainUnmanaged:
      IlmExplainLifecycleLifecycleExplainUnmanagedSchema,
    IlmGetLifecycleLifecycle: IlmGetLifecycleLifecycleSchema,
    IlmMoveToStepStepKey: IlmMoveToStepStepKeySchema,
  })
  .get('/_ilm/policy/:policy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IlmModel.ilmGetLifecycleParams,
    query: IlmModel.ilmGetLifecycleQuery,
    response: { 200: IlmModel.ilmGetLifecycleResponse200 },
    detail: {
      tags: ['ilm'],
      summary: 'Get lifecycle policies',
      description:
        '\n\n## Required authorization\n\n* Cluster privileges: `manage_ilm`,`read_ilm`\n',
      operationId: 'ilm-get-lifecycle',
    },
  })
  .put('/_ilm/policy/:policy', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: IlmModel.ilmPutLifecycleParams,
    query: IlmModel.ilmPutLifecycleQuery,
    body: IlmModel.ilmPutLifecycleBody,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['ilm'],
      summary: 'Create or update a lifecycle policy',
      description:
        'If the specified policy exists, it is replaced and the policy version is incremented.\n\nNOTE: Only the latest version of the policy is stored, you cannot revert to previous versions.\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage_ilm`\n',
      operationId: 'ilm-put-lifecycle',
    },
  })
  .delete('/_ilm/policy/:policy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IlmModel.ilmDeleteLifecycleParams,
    query: IlmModel.ilmDeleteLifecycleQuery,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['ilm'],
      summary: 'Delete a lifecycle policy',
      description:
        'You cannot delete policies that are currently in use. If the policy is being used to manage any indices, the request fails and returns an error.\n\n## Required authorization\n\n* Cluster privileges: `manage_ilm`\n',
      operationId: 'ilm-delete-lifecycle',
    },
  })
  .get('/:alias/_ilm/explain', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IlmModel.ilmExplainLifecycleParams,
    query: IlmModel.ilmExplainLifecycleQuery,
    response: { 200: IlmModel.ilmExplainLifecycleResponse200 },
    detail: {
      tags: ['ilm'],
      summary: 'Explain the lifecycle state',
      description:
        "Get the current lifecycle status for one or more indices.\nFor data streams, the API retrieves the current lifecycle status for the stream's backing indices.\n\nThe response indicates when the index entered each lifecycle state, provides the definition of the running phase, and information about any failures.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`,`manage_ilm`\n",
      operationId: 'ilm-explain-lifecycle',
    },
  })
  .get('/_ilm/policy', ({ query }) => { throw new Error('Not implemented') }, {
    query: IlmModel.ilmGetLifecycle1Query,
    response: { 200: IlmModel.ilmGetLifecycle1Response200 },
    detail: {
      tags: ['ilm'],
      summary: 'Get lifecycle policies',
      description:
        '\n\n## Required authorization\n\n* Cluster privileges: `manage_ilm`,`read_ilm`\n',
      operationId: 'ilm-get-lifecycle-1',
    },
  })
  .get('/_ilm/status', () => { throw new Error('Not implemented') }, {
    response: { 200: IlmModel.ilmGetStatusResponse200 },
    detail: {
      tags: ['ilm'],
      summary: 'Get the ILM status',
      description:
        'Get the current index lifecycle management status.\n\n## Required authorization\n\n* Cluster privileges: `read_ilm`\n',
      operationId: 'ilm-get-status',
    },
  })
  .post('/_ilm/migrate_to_data_tiers', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: IlmModel.ilmMigrateToDataTiersQuery,
    body: IlmModel.ilmMigrateToDataTiersBody,
    response: { 200: IlmModel.ilmMigrateToDataTiersResponse200 },
    detail: {
      tags: ['ilm'],
      summary: 'Migrate to data tiers routing',
      description:
        'Switch the indices, ILM policies, and legacy, composable, and component templates from using custom node attributes and attribute-based allocation filters to using data tiers.\nOptionally, delete one legacy index template.\nUsing node roles enables ILM to automatically move the indices between data tiers.\n\nMigrating away from custom node attributes routing can be manually performed.\nThis API provides an automated way of performing three out of the four manual steps listed in the migration guide:\n\n1. Stop setting the custom hot attribute on new indices.\n1. Remove custom allocation settings from existing ILM policies.\n1. Replace custom allocation settings from existing indices with the corresponding tier preference.\n\nILM must be stopped before performing the migration.\nUse the stop ILM and get ILM status APIs to wait until the reported operation mode is `STOPPED`.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'ilm-migrate-to-data-tiers',
    },
  })
  .post('/_ilm/move/:index', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IlmModel.ilmMoveToStepParams,
    body: IlmModel.ilmMoveToStepBody,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['ilm'],
      summary: 'Move to a lifecycle step',
      description:
        'Manually move an index into a specific step in the lifecycle policy and run that step.\n\nWARNING: This operation can result in the loss of data. Manually moving an index into a specific step runs that step even if it has already been performed. This is a potentially destructive action and this should be considered an expert level API.\n\nYou must specify both the current step and the step to be executed in the body of the request.\nThe request will fail if the current step does not match the step currently running for the index\nThis is to prevent the index from being moved from an unexpected step into the next step.\n\nWhen specifying the target (`next_step`) to which the index will be moved, either the name or both the action and name fields are optional.\nIf only the phase is specified, the index will move to the first step of the first action in the target phase.\nIf the phase and action are specified, the index will move to the first step of the specified action in the specified phase.\nOnly actions specified in the ILM policy are considered valid.\nAn index cannot move to a step that is not part of its policy.\n\n## Required authorization\n\n* Index privileges: `manage_ilm`\n',
      operationId: 'ilm-move-to-step',
    },
  })
  .post('/:alias/_ilm/remove', ({ params }) => { throw new Error('Not implemented') }, {
    params: IlmModel.ilmRemovePolicyParams,
    response: { 200: IlmModel.ilmRemovePolicyResponse200 },
    detail: {
      tags: ['ilm'],
      summary: 'Remove policies from an index',
      description:
        "Remove the assigned lifecycle policies from an index or a data stream's backing indices.\nIt also stops managing the indices.\n\n## Required authorization\n\n* Index privileges: `manage_ilm`\n",
      operationId: 'ilm-remove-policy',
    },
  })
  .post('/:alias/_ilm/retry', ({ params }) => { throw new Error('Not implemented') }, {
    params: IlmModel.ilmRetryParams,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['ilm'],
      summary: 'Retry a policy',
      description:
        'Retry running the lifecycle policy for an index that is in the ERROR step.\nThe API sets the policy back to the step where the error occurred and runs the step.\nUse the explain lifecycle state API to determine whether an index is in the ERROR step.\n\n## Required authorization\n\n* Index privileges: `manage_ilm`\n',
      operationId: 'ilm-retry',
    },
  })
  .post('/_ilm/start', ({ query }) => { throw new Error('Not implemented') }, {
    query: IlmModel.ilmStartQuery,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['ilm'],
      summary: 'Start the ILM plugin',
      description:
        'Start the index lifecycle management plugin if it is currently stopped.\nILM is started automatically when the cluster is formed.\nRestarting ILM is necessary only when it has been stopped using the stop ILM API.\n\n## Required authorization\n\n* Cluster privileges: `manage_ilm`\n',
      operationId: 'ilm-start',
    },
  })
  .post('/_ilm/stop', ({ query }) => { throw new Error('Not implemented') }, {
    query: IlmModel.ilmStopQuery,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['ilm'],
      summary: 'Stop the ILM plugin',
      description:
        'Halt all lifecycle management operations and stop the index lifecycle management plugin.\nThis is useful when you are performing maintenance on the cluster and need to prevent ILM from performing any actions on your indices.\n\nThe API returns as soon as the stop request has been acknowledged, but the plugin might continue to run until in-progress operations complete and the plugin can be safely stopped.\nUse the get ILM status API to check whether ILM is running.\n\n## Required authorization\n\n* Cluster privileges: `manage_ilm`\n',
      operationId: 'ilm-stop',
    },
  })
